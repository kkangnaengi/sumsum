// 해 ↔ 달 모핑 스위치 (role="switch": 켜짐 = 다크 모드)
import { useThemeMode } from '../context/ThemeContext.jsx';

export default function ThemeToggle() {
  const { mode, toggle } = useThemeMode();
  const dark = mode === 'dark';
  return (
    <button
      type="button"
      role="switch"
      aria-checked={dark}
      aria-label="다크 모드"
      title={dark ? '라이트 모드로 바꾸기' : '다크 모드로 바꾸기'}
      className={`theme-toggle ${dark ? 'is-dark' : ''}`}
      onClick={toggle}
      data-interactive
    >
      <span className="theme-toggle__stars" aria-hidden="true">✦</span>
      <span className="theme-toggle__knob" aria-hidden="true">
        <svg viewBox="0 0 24 24" width="26" height="26">
          {/* 해: 원 + 광선 / 달: 원이 안쪽 원에 가려 초승달이 됨 (mask 로 모핑) */}
          <mask id="tt-moon">
            <rect width="24" height="24" fill="#fff" />
            <circle className="tt-bite" cx="24" cy="2" r="7" fill="#000" />
          </mask>
          <g className="tt-rays" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d="M12 1.5v2.5M12 20v2.5M1.5 12H4M20 12h2.5M4.6 4.6l1.8 1.8M17.6 17.6l1.8 1.8M4.6 19.4l1.8-1.8M17.6 6.4l1.8-1.8" />
          </g>
          <circle className="tt-core" cx="12" cy="12" r="5.2" fill="currentColor" mask="url(#tt-moon)" />
        </svg>
      </span>
    </button>
  );
}
