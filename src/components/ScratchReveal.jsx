// 드래그 리빌: 덮개를 긁어 내면 숨은 단어가 드러납니다. (기획서 4장 #10)
// 키보드·화면 낭독기 사용자는 "한 번에 보기" 버튼으로 같은 내용을 볼 수 있습니다.
import { useEffect, useRef, useState } from 'react';
import { useHidden } from '../hidden.jsx';

const COVER = '#4A443F';
const BRUSH = 30;

export default function ScratchReveal({ words }) {
  const { calm } = useHidden();
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);
  const last = useRef(null);
  const [cleared, setCleared] = useState(false);
  const showCover = !calm && !cleared;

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
      // 덮개 위 점선 낙서
      ctx.strokeStyle = 'rgba(255, 249, 239, 0.18)';
      ctx.lineWidth = 2;
      ctx.setLineDash([6, 8]);
      ctx.strokeRect(10, 10, width - 20, height - 20);
      ctx.setLineDash([]);
      ctx.fillStyle = 'rgba(255, 249, 239, 0.75)';
      ctx.font = '20px Jua, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('여기를 드래그해서 긁어 보세요 ✦', width / 2, height / 2);
    };
    paint();
    // 서체가 늦게 도착하면 한 번 더 그립니다.
    document.fonts?.ready.then(paint);
    const ro = new ResizeObserver(paint);
    ro.observe(wrap);
    return () => ro.disconnect();
  }, [showCover]);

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
    <div className="scratch" ref={wrapRef}>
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
