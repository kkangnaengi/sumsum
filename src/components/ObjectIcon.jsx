// 숨은 오브젝트 5개 일러스트.
// 2026-12-08: 사이트·깡냉이와 같은 파스텔로 바꾸고, 대비를 위해 코코아색 테두리를 둘렀습니다.
const INK = '#3A322E';
const LINE = { stroke: INK, strokeWidth: 3, strokeLinejoin: 'round', strokeLinecap: 'round' };

const DRAWINGS = {
  magnifier: (
    <>
      <rect x="35" y="36" width="10" height="24" rx="5" transform="rotate(-45 40 48)" fill="#F6C08F" {...LINE} />
      <circle cx="27" cy="27" r="19" fill="#A9CDE9" {...LINE} />
      <circle cx="27" cy="27" r="11.5" fill="#EEF6FC" {...LINE} strokeWidth="2.4" />
      <ellipse cx="23" cy="22" rx="4.5" ry="2.8" transform="rotate(-35 23 22)" fill="#fff" />
    </>
  ),
  bulb: (
    <>
      <g stroke="#EFA96E" strokeWidth="3.4" strokeLinecap="round">
        <path d="M32 2.5 v5" />
        <path d="M10 11 l4.5 3.5" />
        <path d="M54 11 l-4.5 3.5" />
        <path d="M3.5 30 h5.5" />
        <path d="M55 30 h5.5" />
      </g>
      <path
        d="M22.5 44 Q22.5 39 18.5 35 Q14.5 30.5 15 25 Q16 13 32 12.5 Q48 13 49 25 Q49.5 30.5 45.5 35 Q41.5 39 41.5 44 Z"
        fill="#F8DE8A"
        {...LINE}
      />
      <rect x="22.5" y="44" width="19" height="8" rx="3" fill="#F6C08F" {...LINE} />
      <rect x="26" y="52" width="12" height="6" rx="3" fill={INK} />
      <ellipse cx="24.5" cy="23" rx="4.5" ry="3" transform="rotate(-40 24.5 23)" fill="#FFF3CC" />
    </>
  ),
  pencil: (
    <g transform="rotate(-40 32 32)">
      <path d="M46 24 L58.5 32 L46 40 Z" fill="#FBEBD6" {...LINE} />
      <path d="M53.5 29 L58.5 32 L53.5 35 Z" fill={INK} />
      <rect x="9" y="24" width="11" height="16" rx="4.5" fill="#F4A7B5" {...LINE} />
      <rect x="18" y="24" width="5" height="16" fill="#DAEAF6" {...LINE} />
      <rect x="23" y="24" width="23" height="16" fill="#F6C08F" {...LINE} />
      <path d="M24.5 29.5 H44.5" stroke="#FCE0C4" strokeWidth="3" strokeLinecap="round" />
    </g>
  ),
  puzzle: (
    <>
      <path
        d="M12 16 h12 a6.5 6.5 0 1 1 13 0 h12 v12 a6.5 6.5 0 1 1 0 13 v12 h-37z"
        fill="#F4A7B5"
        {...LINE}
      />
      <ellipse cx="20" cy="24" rx="4" ry="2.6" transform="rotate(-30 20 24)" fill="#FBD5DC" />
    </>
  ),
  gem: (
    <>
      <path d="M8 24 L20 10 H44 L56 24 L32 56 Z" fill="#A9CDE9" {...LINE} />
      <path d="M8 24 H56" stroke={INK} strokeWidth="2.2" />
      <path d="M20 10 L26 24 L32 10 L38 24 L44 10" fill="none" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M26 24 L32 56 L38 24" fill="#CBBFE6" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M13 22 L20 14" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" />
    </>
  ),
};

export default function ObjectIcon({ id, className }) {
  return (
    <svg viewBox="-2 -2 68 68" className={className} aria-hidden="true" focusable="false">
      {DRAWINGS[id]}
    </svg>
  );
}
