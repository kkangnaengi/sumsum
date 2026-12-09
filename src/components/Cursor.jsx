// 커서 모양(화살표 → 손 → 꾹 누르는 손)은 styles.css 의 cursor: url() 로 바꿉니다.
// 이 컴포넌트는 두 가지를 그립니다.
//  1) 커서 뒤를 지연되며 따라오는 작은 별 (기획서 4장 #7)
//  2) 안내 배지 (edle 참고): data-cursor="scroll" 영역에서는 "SCROLL ↓",
//     data-cursor="drag" 영역에서는 "← DRAG →" 가 커서 옆에 따라다닙니다.
//     data-cursor 영역 안의 버튼·링크 위에서는 배지를 숨기고,
//     data-cursor-force 가 붙은 영역(슬라이드)은 카드 위에서도 배지를 보여 줍니다.
// 마우스가 있는 기기에서만 켜지고, 터치·동작 줄이기·내용만 보기에서는 꺼집니다.
import { useEffect, useRef, useState } from 'react';
import { useFancyPointer } from '../hidden.jsx';

const TRAIL = 3;
const INTERACTIVE = 'a, button, summary, label, [data-interactive]';
const BADGES = {
  scroll: { text: 'SCROLL', icon: '↓' },
  drag: { text: 'DRAG', icon: '⇆' },
};

function badgeFor(target) {
  const zone = target.closest?.('[data-cursor]');
  if (!zone) return null;
  const hit = target.closest(INTERACTIVE);
  if (hit && zone.contains(hit) && hit !== zone && !zone.hasAttribute('data-cursor-force')) return null;
  return zone.dataset.cursor in BADGES ? zone.dataset.cursor : null;
}

export default function Cursor() {
  const fancy = useFancyPointer();
  const trailRefs = useRef([]);
  const badgeRef = useRef(null);
  const [badge, setBadge] = useState(null);

  useEffect(() => {
    if (!fancy) return undefined;

    const target = { x: -100, y: -100 };
    const badgePos = { x: -100, y: -100 };
    const trail = Array.from({ length: TRAIL }, () => ({ x: -100, y: -100 }));
    let frame = 0;

    const onMove = (e) => {
      target.x = e.clientX;
      target.y = e.clientY;
      setBadge(badgeFor(e.target));
    };
    const onLeave = () => setBadge(null);

    const tick = () => {
      let lead = target;
      trail.forEach((p, i) => {
        p.x += (lead.x - p.x) * 0.22;
        p.y += (lead.y - p.y) * 0.22;
        const el = trailRefs.current[i];
        if (el) el.style.transform = `translate(${p.x}px, ${p.y}px)`;
        lead = p;
      });
      badgePos.x += (target.x - badgePos.x) * 0.35;
      badgePos.y += (target.y - badgePos.y) * 0.35;
      if (badgeRef.current) {
        badgeRef.current.style.transform = `translate(${badgePos.x}px, ${badgePos.y}px)`;
      }
      frame = requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', onMove);
    document.documentElement.addEventListener('pointerleave', onLeave);
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('pointerleave', onLeave);
    };
  }, [fancy]);

  if (!fancy) return null;
  const b = badge && BADGES[badge];
  return (
    <div className="cursor-layer" aria-hidden="true">
      {Array.from({ length: TRAIL }, (_, i) => (
        <span key={i} className={`cursor-trail cursor-trail--${i}`} ref={(el) => (trailRefs.current[i] = el)}>
          ✦
        </span>
      ))}
      <span className="cursor-badge-pos" ref={badgeRef}>
        <span className={`cursor-badge cursor-badge--${badge ?? 'none'} ${b ? 'is-on' : ''}`}>
          {b && (
            <>
              <span className="cursor-badge__icon">{b.icon}</span>
              {b.text}
            </>
          )}
        </span>
      </span>
    </div>
  );
}
