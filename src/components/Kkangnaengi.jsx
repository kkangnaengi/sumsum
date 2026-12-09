// 대표 캐릭터 "깡냉이". assets/character 의 1차 시안 SVG 모양을 그대로 옮기고,
// 색(palette)·표정(expression)·눈동자 위치(look)만 바꿀 수 있게 했습니다.
// 2026-12-08: 사이트 색에 맞춰 파스텔 톤으로 바꾸고, 대비를 위해 몸 바깥에 코코아색 테두리를 둘렀습니다.
//   볼터치·알갱이는 몸보다 한 톤 진하게 해서 파스텔이어도 얼굴이 또렷하게 보이게 했습니다.

export const PALETTES = {
  yellow: { body: '#F8DE8A', light: '#FFF3CC', kernel: '#EFA96E', cheek: '#EC8DA0', tongue: '#EC8DA0' },
  pink: { body: '#F4A7B5', light: '#FBD5DC', kernel: '#F8DE8A', cheek: '#DF7389', tongue: '#FBD5DC' },
  sky: { body: '#A9CDE9', light: '#DAEAF6', kernel: '#F8DE8A', cheek: '#EC8DA0', tongue: '#EC8DA0' },
  orange: { body: '#F6C08F', light: '#FCE0C4', kernel: '#EC8DA0', cheek: '#DF7389', tongue: '#EC8DA0' },
};

const INK = '#3A322E';
const OUTLINE = 9; // 테두리 두께 (viewBox 400 기준)

// 몸 실루엣(팔·몽글몽글 몸·알갱이). 테두리용으로 한 번, 색칠용으로 한 번 그립니다.
function Silhouette({ fill, kernel, stroke }) {
  const s = stroke ? { stroke, strokeWidth: OUTLINE * 2, strokeLinejoin: 'round' } : {};
  return (
    <g {...s}>
      <ellipse cx="92" cy="252" rx="26" ry="18" transform="rotate(-28 92 252)" fill={fill} />
      <ellipse cx="308" cy="252" rx="26" ry="18" transform="rotate(28 308 252)" fill={fill} />
      <ellipse cx="200" cy="238" rx="112" ry="104" fill={fill} />
      <ellipse cx="118" cy="182" rx="74" ry="68" transform="rotate(-8 118 182)" fill={fill} />
      <ellipse cx="284" cy="180" rx="76" ry="66" transform="rotate(10 284 180)" fill={fill} />
      <ellipse cx="200" cy="112" rx="80" ry="74" transform="rotate(-4 200 112)" fill={fill} />
      <ellipse cx="136" cy="118" rx="58" ry="52" transform="rotate(-12 136 118)" fill={fill} />
      <ellipse cx="266" cy="116" rx="60" ry="52" transform="rotate(12 266 116)" fill={fill} />
      <path d="M156 304 Q200 288 244 304 Q250 346 200 354 Q150 346 156 304Z" fill={kernel ?? fill} />
    </g>
  );
}

function Eyes({ expression, look }) {
  const t = `translate(${look.x} ${look.y})`;
  if (expression === 'happy') {
    return (
      <g id="eyes">
        <path d="M144 234 Q158 214 172 234" fill="none" stroke={INK} strokeWidth="7" strokeLinecap="round" />
        <path d="M228 234 Q242 214 256 234" fill="none" stroke={INK} strokeWidth="7" strokeLinecap="round" />
      </g>
    );
  }
  const r = expression === 'surprised' ? 16 : 13;
  const cy = expression === 'surprised' ? 226 : 228;
  const hl = r * 0.3;
  return (
    <g id="eyes">
      <g transform={t}>
        <circle cx="158" cy={cy} r={r} fill={INK} />
        <circle cx="154" cy={cy - 5} r={hl} fill="#fff" />
      </g>
      {expression === 'wink' ? (
        <path d="M228 234 Q242 214 256 234" fill="none" stroke={INK} strokeWidth="7" strokeLinecap="round" />
      ) : (
        <g transform={t}>
          <circle cx="242" cy={cy} r={r} fill={INK} />
          <circle cx="238" cy={cy - 5} r={hl} fill="#fff" />
        </g>
      )}
    </g>
  );
}

function Mouth({ expression, palette }) {
  switch (expression) {
    case 'happy':
      return (
        <>
          <path d="M178 254 Q200 292 222 254 Z" fill={INK} stroke={INK} strokeWidth="5" strokeLinejoin="round" />
          <ellipse cx="200" cy="274" rx="11" ry="6" fill={PALETTES[palette].tongue} />
        </>
      );
    case 'surprised':
      return <ellipse cx="200" cy="270" rx="9" ry="12" fill={INK} />;
    case 'wink':
      return <path d="M180 256 Q200 280 220 256" fill="none" stroke={INK} strokeWidth="6" strokeLinecap="round" />;
    default:
      return <path d="M184 258 Q200 273 216 258" fill="none" stroke={INK} strokeWidth="6" strokeLinecap="round" />;
  }
}

export default function Kkangnaengi({
  palette = 'yellow',
  expression = 'default',
  look = { x: 0, y: 0 },
  showSparkles = true,
  className,
  title = '깡냉이',
}) {
  const c = PALETTES[palette];
  return (
    <svg viewBox="0 0 400 400" className={className} role="img" aria-label={title}>
      {showSparkles && (
        <g className="k-sparkles">
          <path d="M338 70 l7 20 l20 7 l-20 7 l-7 20 l-7 -20 l-20 -7 l20 -7z" fill="#EC8DA0" />
          <circle cx="62" cy="104" r="9" fill="#8DB9DE" />
          <path d="M352 196 l4 11 l11 4 l-11 4 l-4 11 l-4 -11 l-11 -4 l11 -4z" fill="#EFA96E" />
          <circle cx="48" cy="290" r="6" fill="#F8DE8A" />
        </g>
      )}
      <ellipse cx="166" cy="360" rx="22" ry="12" fill={INK} />
      <ellipse cx="234" cy="360" rx="22" ry="12" fill={INK} />
      <g className="k-body">
        <Silhouette fill={INK} stroke={INK} />
        <Silhouette fill={c.body} kernel={c.kernel} />
        <g fill={c.light}>
          <ellipse cx="128" cy="104" rx="26" ry="16" transform="rotate(-30 128 104)" />
          <ellipse cx="84" cy="168" rx="16" ry="10" transform="rotate(-40 84 168)" />
        </g>
        <path d="M160 306 Q200 292 240 306" fill="none" stroke={INK} strokeWidth="5" strokeLinecap="round" opacity="0.35" />
        <ellipse cx="120" cy="258" rx="20" ry="12" fill={c.cheek} />
        <ellipse cx="280" cy="258" rx="20" ry="12" fill={c.cheek} />
        <Eyes expression={expression} look={look} />
        <Mouth expression={expression} palette={palette} />
      </g>
    </svg>
  );
}
