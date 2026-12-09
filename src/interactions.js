// 호버 인터랙션 도우미 (스타일은 src/interactions.css)
//  1) 리플: .btn · .chip--solid · [data-ripple] 를 누르면 누른 자리에서 물결이 퍼집니다.
//     (MUI Button 은 자체 리플이 있어서 따로 붙이지 않습니다)
//  2) 터치 호버: 마우스가 없는 휴대폰에서는 [data-touch] 요소를 손가락으로 누르는 동안
//     .is-touch 를 붙여 호버와 같은 효과를 보여 줍니다.

const RIPPLE_TARGET = '.btn, .chip--solid, [data-ripple]';
const TOUCH_TARGET = '[data-touch]';
const TOUCH_HOLD_MS = 650; // 손을 뗀 뒤에도 효과를 잠깐 더 보여 주는 시간

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function addRipple(e) {
  const el = e.target.closest?.(RIPPLE_TARGET);
  if (!el || el.matches('.is-disabled, :disabled') || reducedMotion()) return;
  const rect = el.getBoundingClientRect();
  const size = Math.hypot(rect.width, rect.height) * 2;
  const dot = document.createElement('span');
  dot.className = 'ripple';
  dot.style.width = `${size}px`;
  dot.style.height = `${size}px`;
  dot.style.left = `${e.clientX - rect.left - size / 2}px`;
  dot.style.top = `${e.clientY - rect.top - size / 2}px`;
  el.appendChild(dot);
  dot.addEventListener('animationend', () => dot.remove(), { once: true });
}

const touchTimers = new WeakMap();

function touchStart(e) {
  const el = e.target.closest?.(TOUCH_TARGET);
  if (!el) return;
  clearTimeout(touchTimers.get(el));
  el.classList.add('is-touch');
}

function touchEnd(e) {
  const el = e.target.closest?.(TOUCH_TARGET);
  if (!el) return;
  touchTimers.set(
    el,
    setTimeout(() => el.classList.remove('is-touch'), TOUCH_HOLD_MS),
  );
}

let installed = false;

/** 앱 시작 때 한 번만 호출합니다. (이벤트 위임: 나중에 생기는 버튼에도 적용) */
export function setupInteractions() {
  if (installed || typeof document === 'undefined') return;
  installed = true;
  document.addEventListener('pointerdown', addRipple, { passive: true });
  document.addEventListener('touchstart', touchStart, { passive: true });
  document.addEventListener('touchend', touchEnd, { passive: true });
  document.addEventListener('touchcancel', touchEnd, { passive: true });
}
