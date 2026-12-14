// 커스텀 커서 (스타일은 src/cursor.css · 기본 커서 그림은 styles.css 의 cursor: url())
//  1) 마우스 팔로워: 커서 뒤를 부드럽게 따라오는 동그라미 (mix-blend-mode: difference → 어두운 Hero·밝은 섹션 모두 잘 보임)
//  2) 자기장 효과: 버튼·링크 근처에 가면 버튼이 커서 쪽으로 살짝 끌려오고, 동그라미는 버튼 모양으로 달라붙음
//  3) 커서 변형: 누를 수 있는 곳 → 커지고 채워짐 / 카드 → 크게 + 분홍 / 누르는 중 → 작아짐
//  4) 마우스 트레일: 파스텔 별 8개가 꼬리처럼 따라오며 점점 작아짐
//  + 안내 배지 (edle 참고): data-cursor="scroll" 영역은 "SCROLL ↓", "drag" 영역은 "← DRAG →"
//
//  - 위치는 mousemove(pointermove)로 받고, 그리기는 requestAnimationFrame 한 루프에서 처리합니다.
//  - 상태(커짐·자석 등)는 React 상태가 아니라 data-state 로 바꿔서 다시 그리기를 줄였습니다.
//  - 커서 레이어는 pointer-events: none 이라 클릭을 가로채지 않습니다.
//  - 마우스가 없는 기기(휴대폰·태블릿 터치), 동작 줄이기, 내용만 보기에서는 아무것도 그리지 않습니다.
import { useEffect, useRef, useState } from 'react';
import { useFancyPointer } from '../hidden.jsx';

const TRAIL = 8;
const INTERACTIVE = 'a, button, summary, label, [data-interactive]';
const CARD = '.work-card:not(.work-card--empty), .home-skill, .stat';
// 자석처럼 끌려오는 요소 (작고 동그란 버튼 위주)
const MAGNET = '.btn, .chip, .hero-btn, .hero-social, .works__arrow, .burger, .home-more';
const MAGNET_RANGE = 70; // 버튼 가장자리에서 이 거리(px) 안이면 끌림 시작
const MAGNET_PULL = 0.3; // 버튼이 커서 쪽으로 따라오는 비율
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

const lerp = (a, b, t) => a + (b - a) * t;

export default function Cursor() {
  const fancy = useFancyPointer();
  const trailRefs = useRef([]);
  const ringRef = useRef(null);
  const badgeRef = useRef(null);
  const [badge, setBadge] = useState(null);

  useEffect(() => {
    if (!fancy) return undefined;

    const mouse = { x: -100, y: -100, inside: false };
    const ring = { x: -100, y: -100, w: 34, h: 34 };
    const badgePos = { x: -100, y: -100 };
    const trail = Array.from({ length: TRAIL }, () => ({ x: -100, y: -100 }));
    const pulled = new Map(); // 끌려온 버튼 → 현재 이동량 {x, y}
    let hoverEl = null; // 마우스 아래 요소
    let pressed = false;
    let frame = 0;

    const onMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.inside = true;
      hoverEl = e.target;
      setBadge(badgeFor(e.target));
    };
    const onLeave = () => {
      mouse.inside = false;
      setBadge(null);
    };
    const onDown = () => (pressed = true);
    const onUp = () => (pressed = false);

    // 가장 가까운 자석 버튼 찾기 (화면에 보이는 것만)
    const findMagnet = () => {
      // 다크 모드 토글 위(바로 옆 연락하기 버튼이 끌려오지 않게)에서는 자석을 끔
      if (hoverEl?.closest?.('.theme-toggle')) return null;
      let best = null;
      let bestDist = Infinity;
      document.querySelectorAll(MAGNET).forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.width === 0 || r.bottom < 0 || r.top > window.innerHeight) return;
        // 끌려온 만큼 빼고 원래 자리 기준으로 계산 (안 그러면 떨림)
        const off = pulled.get(el) ?? { x: 0, y: 0 };
        const cx = r.left + r.width / 2 - off.x;
        const cy = r.top + r.height / 2 - off.y;
        const gapX = Math.max(0, Math.abs(mouse.x - cx) - r.width / 2);
        const gapY = Math.max(0, Math.abs(mouse.y - cy) - r.height / 2);
        const dist = Math.hypot(gapX, gapY);
        if (dist < MAGNET_RANGE && dist < bestDist) {
          bestDist = dist;
          best = { el, cx, cy, w: r.width, h: r.height };
        }
      });
      return best;
    };

    const tick = () => {
      const magnet = mouse.inside ? findMagnet() : null;

      // 2) 자기장: 가까운 버튼은 커서 쪽으로, 나머지는 제자리로 부드럽게
      if (magnet) {
        const want = { x: (mouse.x - magnet.cx) * MAGNET_PULL, y: (mouse.y - magnet.cy) * MAGNET_PULL };
        const cur = pulled.get(magnet.el) ?? { x: 0, y: 0 };
        pulled.set(magnet.el, { x: lerp(cur.x, want.x, 0.25), y: lerp(cur.y, want.y, 0.25) });
      }
      pulled.forEach((off, el) => {
        if (magnet && el === magnet.el) {
          el.style.translate = `${off.x.toFixed(1)}px ${off.y.toFixed(1)}px`;
          return;
        }
        const next = { x: lerp(off.x, 0, 0.2), y: lerp(off.y, 0, 0.2) };
        if (Math.abs(next.x) < 0.2 && Math.abs(next.y) < 0.2) {
          el.style.translate = '';
          pulled.delete(el);
        } else {
          pulled.set(el, next);
          el.style.translate = `${next.x.toFixed(1)}px ${next.y.toFixed(1)}px`;
        }
      });

      // 1)·3) 팔로워 동그라미: 상태에 따라 목표 위치·크기가 바뀜
      let state = 'default';
      let tx = mouse.x;
      let ty = mouse.y;
      let tw = 34;
      let th = 34;
      if (magnet) {
        // 버튼 모양으로 달라붙기 (버튼 중심 + 끌려온 만큼)
        const off = pulled.get(magnet.el);
        state = 'magnet';
        tx = magnet.cx + off.x * 1.2;
        ty = magnet.cy + off.y * 1.2;
        tw = magnet.w + 14;
        th = magnet.h + 14;
      } else if (hoverEl?.closest?.(CARD)) {
        state = 'card';
        tw = th = 84;
      } else if (hoverEl?.closest?.(INTERACTIVE)) {
        state = 'hover';
        tw = th = 56;
      }
      if (pressed) {
        tw *= 0.8;
        th *= 0.8;
      }
      ring.x = lerp(ring.x, tx, magnet ? 0.3 : 0.18);
      ring.y = lerp(ring.y, ty, magnet ? 0.3 : 0.18);
      ring.w = lerp(ring.w, tw, 0.22);
      ring.h = lerp(ring.h, th, 0.22);
      const ringEl = ringRef.current;
      if (ringEl) {
        ringEl.dataset.state = mouse.inside ? state : 'hidden';
        ringEl.style.transform = `translate3d(${(ring.x - ring.w / 2).toFixed(1)}px, ${(ring.y - ring.h / 2).toFixed(1)}px, 0)`;
        ringEl.style.width = `${ring.w.toFixed(1)}px`;
        ringEl.style.height = `${ring.h.toFixed(1)}px`;
      }

      // 4) 트레일: 앞 별을 뒤 별이 차례로 따라감
      let lead = mouse;
      trail.forEach((p, i) => {
        p.x = lerp(p.x, lead.x, 0.42);
        p.y = lerp(p.y, lead.y, 0.42);
        const el = trailRefs.current[i];
        if (el) el.style.transform = `translate3d(${p.x.toFixed(1)}px, ${p.y.toFixed(1)}px, 0)`;
        lead = p;
      });

      badgePos.x = lerp(badgePos.x, mouse.x, 0.35);
      badgePos.y = lerp(badgePos.y, mouse.y, 0.35);
      if (badgeRef.current) {
        badgeRef.current.style.transform = `translate3d(${badgePos.x}px, ${badgePos.y}px, 0)`;
      }
      frame = requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });
    window.addEventListener('pointerup', onUp, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      document.documentElement.removeEventListener('pointerleave', onLeave);
      // 끌려가 있던 버튼은 제자리로
      pulled.forEach((_, el) => (el.style.translate = ''));
    };
  }, [fancy]);

  if (!fancy) return null;
  const b = badge && BADGES[badge];
  return (
    <div className="cursor-layer" aria-hidden="true">
      {Array.from({ length: TRAIL }, (_, i) => (
        <span
          key={i}
          className={`cursor-trail cursor-trail--${i % 4}`}
          style={{ '--i': i }}
          ref={(el) => (trailRefs.current[i] = el)}
        >
          ✦
        </span>
      ))}
      <span className="cursor-ring" data-state="hidden" ref={ringRef} />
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
