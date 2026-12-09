// 드래그 리빌: 덮개를 긁어 내면 숨은 단어가 드러납니다. (기획서 4장 #10)
// 키보드·화면 낭독기 사용자는 "한 번에 보기" 버튼으로 같은 내용을 볼 수 있습니다.
import { useEffect, useRef, useState } from 'react';
import { useHidden } from '../hidden.jsx';

// 덮개: 버터색 바탕 + 크림 물방울 무늬 (팝콘 봉지 느낌)
const COVER = '#F8DE8A';
const DOT = 'rgba(255, 253, 248, 0.75)';
const INK = '#3A322E';
const BRUSH = 30;

export default function ScratchReveal({ words }) {
  const { calm, resetCount } = useHidden();
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);
  const last = useRef(null);
  const [cleared, setCleared] = useState(false);
  const showCover = !calm && !cleared;

  // 로고(숨숨)를 누르면 덮개를 다시 씌웁니다
  useEffect(() => {
    if (resetCount > 0) setCleared(false);
  }, [resetCount]);

  useEffect(() => {
    if (!showCover) return undefined;
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    const paint = () => {
      const dpr = window.devicePixelRatio || 1;
      const { width, height } = wrap.getBoundingClientRect();
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      const ctx = canvas.getContext('2d');
      ctx.scale(dpr, dpr);
      ctx.fillStyle = COVER;
      ctx.fillRect(0, 0, width, height);
      // 물방울 무늬 (줄마다 반 칸씩 엇갈리게)
      ctx.fillStyle = DOT;
      for (let y = 12, row = 0; y < height; y += 24, row += 1) {
        for (let x = row % 2 ? 24 : 12; x < width; x += 24) {
          ctx.beginPath();
          ctx.arc(x, y, 3.5, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      // 가운데 안내 딱지
      ctx.font = '20px Jua, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      const label = '슥슥 긁어서 숨은 단어 찾기!';
      const w = ctx.measureText(label).width + 44;
      const h = 42;
      const lx = (width - w) / 2;
      const ly = (height - h) / 2;
      ctx.fillStyle = '#FFFDF8';
      ctx.strokeStyle = INK;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(lx, ly, w, h, h / 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = INK;
      ctx.fillText(label, width / 2, height / 2 + 1);
      // 양옆 반짝이
      ctx.fillStyle = '#F4A7B5';
      ctx.font = '22px Jua, sans-serif';
      ctx.fillText('✦', lx - 18, height / 2 - 8);
      ctx.fillStyle = '#A9CDE9';
      ctx.fillText('✦', lx + w + 18, height / 2 + 8);
    };
    paint();
    // 서체가 늦게 도착하면 한 번 더 그립니다.
    document.fonts?.ready.then(paint);
    const ro = new ResizeObserver(paint);
    ro.observe(wrap);
    return () => ro.disconnect();
  }, [showCover, resetCount]);

  const scratch = (e) => {
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const ctx = canvas.getContext('2d');
    ctx.globalCompositeOperation = 'destination-out';
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = BRUSH * 2;
    ctx.beginPath();
    const from = last.current ?? { x, y };
    ctx.moveTo(from.x, from.y);
    ctx.lineTo(x, y);
    ctx.stroke();
    ctx.globalCompositeOperation = 'source-over';
    last.current = { x, y };
  };

  return (
    <div className={`scratch${showCover ? '' : ' is-open'}`} ref={wrapRef}>
      <span className="bubble scratch__bubble" aria-hidden="true">
        What&apos;s inside?
      </span>
      <ul className="scratch__words" aria-label="숨은 단어">
        {words.map((w, i) => (
          <li key={w} className={`scratch__word scratch__word--${i % 4}`}>
            {w}
          </li>
        ))}
      </ul>
      {showCover && (
        <>
          <canvas
            ref={canvasRef}
            className="scratch__cover"
            aria-hidden="true"
            data-interactive
            onPointerDown={(e) => {
              e.currentTarget.setPointerCapture(e.pointerId);
              last.current = null;
              scratch(e);
            }}
            onPointerMove={(e) => e.buttons === 1 && scratch(e)}
            onPointerUp={() => {
              last.current = null;
            }}
          />
          <button type="button" className="scratch__skip" onClick={() => setCleared(true)} data-interactive>
            한 번에 보기
          </button>
        </>
      )}
    </div>
  );
}
