// ─────────────────────────────────────────────────────────────
// About Me 초기 데이터와 도우미 함수 (실제 상태는 src/context/PortfolioContext.jsx 가 관리)
// - 글을 바꾸려면 이 파일만 고치면 됩니다.
// - content 가 빈 문자열이면 화면에 작성 안내(placeholder)가 보입니다.
// ─────────────────────────────────────────────────────────────

export const INITIAL_ABOUT_ME = {
  basicInfo: {
    name: '강다현',
    education: '깡냉이 대학교',
    major: '시각디자인',
    experience: '신입',
    photo: '', // 이미지 주소. 비어 있으면 업로드 영역이 보입니다.
  },
  sections: [
    {
      id: 'dev-story',
      title: '나의 개발 스토리',
      label: 'STORY',
      tone: 'pink',
      content: '평소 주변의 사소한 것들을 관찰하고 새로운 방식으로 해석하는 것을 좋아했습니다. 단순히 예쁘고 멋진 것을 만드는 것보다 사람들의 관심을 끄는 이유와 브랜드만의 특별한 매력이 무엇인지 궁금해했습니다. 이러한 호기심을 바탕으로 브랜드가 가진 숨겨진 가치를 발견하고 새로운 콘셉트로 발전시키는 브랜드 기획에 관심을 갖게 되었습니다.', // content.js ABOUT 글을 옮겨 옴
      placeholder: '개발을 시작하게 된 계기나 경험을 작성해주세요',
      showInHome: true,
    },
    {
      id: 'philosophy',
      title: '개발 철학',
      label: 'PHILOSOPHY',
      tone: 'yellow',
      content: '익숙한 것도 새로운 시선으로 바라보며, 작은 디테일에서도 특별한 가능성을 발견하는 것을 중요하게 생각합니다. 아이디어를 제안하는 것에서 끝나지 않고 시장과 소비자의 관점에서 근거를 찾고, 실제 브랜드 가치로 연결할 수 있는 기획을 추구합니다.', // content.js ABOUT 글을 옮겨 옴
      placeholder: '개발할 때 중요하게 생각하는 가치나 원칙을 작성해주세요',
      showInHome: true,
    },
    {
      id: 'personal',
      title: '개인적인 이야기',
      label: 'PERSONAL',
      tone: 'sky',
      content: '호기심이 많고 관찰하는 것을 좋아하는 성격입니다. 귀여운 캐릭터와 패키지 디자인 수집, 새로운 공간 탐방 등을 즐깁니다. 다양한 취향과 경험에서 영감을 얻으며, 엉뚱한 상상도 구체적인 아이디어로 발전시키는 것이 저만의 매력입니다.', // content.js ABOUT 글을 옮겨 옴
      placeholder: '취미, 관심사 등 개인적인 내용을 작성해주세요',
      showInHome: false,
    },
  ],
  // 스킬: level 은 숙련도(0~100), description 은 툴팁 설명(임시 문구)
  skills: [
    { id: 1, icon: 'orange-diamond', name: 'HTML', level: 80, category: 'Frontend', description: '시맨틱 태그로 웹 페이지의 뼈대를 짜요.' },
    { id: 2, icon: 'palette', name: 'CSS', level: 75, category: 'Frontend', description: '레이아웃·반응형·애니메이션으로 화면을 꾸며요.' },
    { id: 3, icon: 'zap', name: 'JavaScript', level: 70, category: 'Frontend', description: '클릭·입력에 반응하는 동작을 만들어요.' },
    { id: 4, icon: 'atom', name: 'React', level: 60, category: 'Framework', description: '컴포넌트와 상태(useState)로 화면을 나눠 만들어요.' },
    { id: 5, icon: 'target', name: 'Figma', level: 65, category: 'Design', description: '화면 설계와 디자인 시안을 만들어요.' },
  ],
};

/** 기본 정보 카드에 보일 항목 */
export const BASIC_INFO_LABELS = [
  { key: 'education', label: '학력' },
  { key: 'major', label: '전공' },
  { key: 'experience', label: '경력' },
];

/* ─────────────── 스킬 ─────────────── */

/** 아이콘 키 → 이모지 */
export const SKILL_ICONS = {
  'orange-diamond': '🔶',
  palette: '🎨',
  zap: '⚡',
  atom: '⚛️',
  target: '🎯',
  'green-heart': '💚',
  shield: '🛡️',
  'blue-diamond': '🔷',
  'green-square': '🟩',
  snake: '🐍',
  coffee: '☕',
  branch: '🌿',
  phone: '📱',
  leaf: '🍃',
};

/** 카테고리 순서와 색 (deep: 글씨·바, soft: 바 바탕) — 사이트 파스텔에 맞춤 */
export const SKILL_CATEGORIES = [
  { name: 'Frontend', label: '프론트엔드', deep: 'var(--deep-orange)', soft: 'var(--soft-orange)' },
  { name: 'Framework', label: '프레임워크', deep: 'var(--deep-blue)', soft: 'var(--soft-blue)' },
  { name: 'Design', label: '디자인', deep: 'var(--deep-pink)', soft: 'var(--soft-pink)' },
  { name: 'Backend', label: '백엔드', deep: 'var(--deep-green)', soft: 'var(--soft-green)' },
  { name: '도구 & 기타', label: '도구 & 기타', deep: 'var(--deep-purple)', soft: 'var(--soft-purple)' },
];

export const getCategory = (name) =>
  SKILL_CATEGORIES.find((c) => c.name === name) ?? { name, label: name, deep: 'var(--deep-gray)', soft: 'var(--soft-gray)' };

/** "스킬 추가"에서 고를 수 있는 기술 (숙련도는 추가할 때 정함) */
export const SKILL_TEMPLATES = [
  { icon: 'green-heart', name: 'Vue.js', category: 'Frontend', description: '템플릿 문법으로 화면을 만드는 프레임워크예요.' },
  { icon: 'shield', name: 'Angular', category: 'Frontend', description: '구조가 탄탄한 대규모 웹 앱용 프레임워크예요.' },
  { icon: 'blue-diamond', name: 'TypeScript', category: 'Frontend', description: '타입을 붙여 JavaScript 실수를 줄여요.' },
  { icon: 'green-square', name: 'Node.js', category: 'Backend', description: 'JavaScript로 서버를 만들어요.' },
  { icon: 'snake', name: 'Python', category: 'Backend', description: '데이터 처리와 자동화에 많이 쓰는 언어예요.' },
  { icon: 'coffee', name: 'Java', category: 'Backend', description: '기업 서비스에서 많이 쓰는 서버 언어예요.' },
  { icon: 'branch', name: 'Git', category: '도구 & 기타', description: '작업 기록을 남기고 협업해요.' },
  { icon: 'phone', name: 'React Native', category: '도구 & 기타', description: 'React로 모바일 앱을 만들어요.' },
  { icon: 'leaf', name: 'MongoDB', category: '도구 & 기타', description: '문서 형태로 데이터를 저장하는 데이터베이스예요.' },
];

/* ─────────────── 홈 연동용 도우미 ─────────────── */

/** 숙련도 높은 순으로 정렬한 새 배열 (원본은 그대로) */
export const sortByLevel = (skills) => [...skills].sort((a, b) => b.level - a.level);

/** 숙련도 상위 N개 */
export const getTopSkills = (skills, n = 4) => sortByLevel(skills).slice(0, n);

/** 글을 max 글자까지 줄이기 (넘치면 "...") */
export const summarize = (text, max = 100) => {
  const t = text.trim();
  return t.length > max ? `${t.slice(0, max)}...` : t;
};

/** 카테고리 순서대로 묶기 → [{ category, skills }] (빈 카테고리는 빠짐) */
export const groupByCategory = (skills) => {
  const known = SKILL_CATEGORIES.map((c) => c.name);
  const extra = [...new Set(skills.map((s) => s.category).filter((c) => !known.includes(c)))];
  return [...known, ...extra]
    .map((category) => ({ category, skills: skills.filter((s) => s.category === category) }))
    .filter((g) => g.skills.length > 0);
};
