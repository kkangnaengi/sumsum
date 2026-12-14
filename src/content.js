// ─────────────────────────────────────────────────────────────
// 사이트의 모든 글은 이 파일 한 곳에서 고칩니다.
// 값이 null 인 항목은 화면에 "✏️ 작성 예정" 으로 표시됩니다.
// (기획서 8장 "확인 필요 항목" 참고)
// ─────────────────────────────────────────────────────────────

// 프로젝트 썸네일: 지금은 배포된 사이트의 첫 화면(로그인 화면)을 찍은 임시 이미지입니다.
import ttojjikThumb from './assets/thumbs/ttojjik.png';
import wagleThumb from './assets/thumbs/wagle.png';

export const SITE = {
  // 사이트 이름 "숨숨": 숨은 것을 숨김없이 (바꿀 때는 index.html 의 <title> 도 함께)
  logo: '숨숨',
  siteName: '숨숨',
  concept: 'FIND THE HIDDEN',
};

// 숨은 오브젝트 5개 (기획서 2장 표 순서)
export const OBJECTS = [
  { id: 'magnifier', name: '돋보기', meaning: '브랜드 발견력', section: 'hero' },
  { id: 'bulb', name: '전구', meaning: '아이디어 발상력', section: 'about' },
  { id: 'pencil', name: '연필', meaning: '콘셉트 기획력', section: 'skills' },
  { id: 'puzzle', name: '퍼즐', meaning: '전략적 사고력', section: 'works' },
  { id: 'gem', name: '보석', meaning: '브랜드 가치 확장력', section: 'contact' },
];

export const FINAL_MESSAGE = '숨겨진 가능성을 발견하는 일,\n그것이 제가 가장 잘하는 일입니다.';

export const NAV = [
  { id: 'hero', label: 'HOME' },
  { id: 'about', label: 'ABOUT' },
  { id: 'about-me', label: 'ABOUT ME' },
  { id: 'skills', label: 'SKILLS' },
  { id: 'works', label: 'WORKS' },
  { id: 'contact', label: 'CONTACT' },
];

export const HERO = {
  // 한 줄 안의 조각(배열)은 화면이 좁으면 조각 단위로만 줄이 바뀝니다.
  lines: [
    ['세상에는 아직', '발견되지 않은'],
    ['재미있는 가능성들이', '많습니다.'],
  ],
  // 첫 화면 '저는 ___ 입니다' 줄에서 타이핑·모핑으로 바뀌는 단어
  roles: ['개발자', '디자이너', '크리에이터'],
  sub: '저는 그 가능성을 발견하고, 새로운 이야기를 만드는 사람입니다.',
  // 첫 화면 소셜 버튼 (새 탭으로 여는 것은 newTab: true). 메일 주소는 아래 CONTACT.email 을 씁니다.
  social: [
    { label: 'GitHub', icon: 'github', href: 'https://github.com/kkangnaengi', newTab: true },
    { label: '메일 보내기', icon: 'mail', newTab: false }, // 주소는 CONTACT.email (비어 있으면 버튼이 숨겨짐)
  ],
  // 드래그하면 드러나는 보너스 단어
  hiddenWords: ['관찰', '발견', '인사이트', '콘셉트', '이야기', '확장'],
};

// (현재 화면에서 쓰지 않음 — About 은 src/aboutMeData.js 로 바뀜. 직접 쓰신 글이라 보관만 합니다.)
// About: 각 블록의 summary 는 원문(9일차 레퍼런스 분석)을 한 문장으로 줄인 것입니다.
export const ABOUT = [
  {
    label: 'START',
    title: '시작 스토리',
    summary: '사람들이 왜 어떤 브랜드에 끌리는지, 그 숨은 이유가 늘 궁금했습니다.',
    full: '평소 주변의 사소한 것들을 관찰하고 새로운 방식으로 해석하는 것을 좋아했습니다. 단순히 예쁘고 멋진 것을 만드는 것보다 사람들의 관심을 끄는 이유와 브랜드만의 특별한 매력이 무엇인지 궁금해했습니다. 이러한 호기심을 바탕으로 브랜드가 가진 숨겨진 가치를 발견하고 새로운 콘셉트로 발전시키는 브랜드 기획에 관심을 갖게 되었습니다.',
    color: 'pink',
  },
  {
    label: 'VALUE',
    title: '핵심 가치관',
    summary: '익숙한 것에서 특별한 가능성을 찾고, 근거로 가치를 증명합니다.',
    full: '익숙한 것도 새로운 시선으로 바라보며, 작은 디테일에서도 특별한 가능성을 발견하는 것을 중요하게 생각합니다. 아이디어를 제안하는 것에서 끝나지 않고 시장과 소비자의 관점에서 근거를 찾고, 실제 브랜드 가치로 연결할 수 있는 기획을 추구합니다.',
    color: 'yellow',
  },
  {
    label: 'CHARM',
    title: '개인적 매력',
    summary: '캐릭터와 패키지를 모으고 새로운 공간을 탐방하며 영감을 얻습니다.',
    full: '호기심이 많고 관찰하는 것을 좋아하는 성격입니다. 귀여운 캐릭터와 패키지 디자인 수집, 새로운 공간 탐방 등을 즐깁니다. 다양한 취향과 경험에서 영감을 얻으며, 엉뚱한 상상도 구체적인 아이디어로 발전시키는 것이 저만의 매력입니다.',
    color: 'sky',
  },
  {
    label: 'GOAL',
    title: '성장 목표',
    summary: '브랜드의 본질을 발견해 소비자에게 새로운 경험으로 전하는 기획자가 되고 싶습니다.',
    full: '브랜드가 가진 본질적인 가치를 발견하고 소비자에게 새로운 경험으로 전달할 수 있는 브랜드 기획자로 성장하고 싶습니다. 시장과 소비자를 깊이 이해하고, 차별화된 아이디어를 실제 실행 가능한 전략으로 발전시켜 브랜드의 지속적인 성장에 기여하는 것이 목표입니다.',
    color: 'orange',
  },
];

// (현재 화면에서 쓰지 않음 — 스킬은 src/aboutMeData.js + PortfolioContext 로 관리. 기획 역량 글은 보관만 합니다.)
// Skill: level 은 근거가 정리되면 1~5 숫자로 넣어 주세요. null 이면 "레벨 정리 중" 으로 표시됩니다.
export const LEVEL_GUIDE = [
  'Level 1 · 개념을 이해하고 설명할 수 있음',
  'Level 2 · 자료 조사와 기초 분석을 할 수 있음',
  'Level 3 · 독립적으로 분석하고 기획안을 쓸 수 있음',
  'Level 4 · 실제 프로젝트에 적용해 결과물을 냄',
  'Level 5 · 새 관점으로 문제를 정의하고 전략을 제안함',
];

export const SKILLS = [
  {
    en: 'Brand Research',
    ko: '브랜드 분석력',
    desc: '브랜드의 현황과 시장 환경을 분석하고 새로운 기회를 발견합니다.',
    level: null,
    projects: [],
    role: null,
    tools: null,
    outputs: null,
    education: null,
    color: 'sky',
  },
  {
    en: 'Insight Discovery',
    ko: '인사이트 도출력',
    desc: '소비자의 니즈와 행동을 관찰해 숨겨진 문제와 기회를 찾습니다.',
    level: null,
    projects: ['또찍? TTOJJIK?'],
    role: null,
    tools: null,
    outputs: null,
    education: null,
    color: 'yellow',
  },
  {
    en: 'Concept Planning',
    ko: '콘셉트 기획력',
    desc: '발견한 인사이트로 차별화된 브랜드 콘셉트를 만듭니다.',
    level: null,
    projects: ['와글와구락부'],
    role: null,
    tools: null,
    outputs: null,
    education: null,
    color: 'pink',
  },
  {
    en: 'Creative Thinking',
    ko: '창의적 사고력',
    desc: '기존의 틀에서 벗어나 새로운 관점과 아이디어를 제안합니다.',
    level: null,
    projects: ['또찍? TTOJJIK?'],
    role: null,
    tools: null,
    outputs: null,
    education: null,
    color: 'orange',
  },
  {
    en: 'Brand Expansion',
    ko: '브랜드 확장력',
    desc: '하나의 콘셉트를 콘텐츠, 제품, 캠페인 등 여러 브랜드 경험으로 잇습니다.',
    level: null,
    projects: ['와글와구락부'],
    role: null,
    tools: null,
    outputs: null,
    education: null,
    color: 'sky',
  },
];

// Projects: 문제·인사이트·결과의 null 은 본인 말로 채워야 하는 칸입니다. (기획서 3-4장)
export const PROJECTS = [
  {
    id: 'wagle',
    no: '01',
    title: '와글와구락부',
    titleEn: 'WAGLE',
    labels: ['COMMUNITY', 'BRAND CONCEPT'],
    oneLine: '90년대 천리안·PC통신 감성을 되살린 커뮤니티',
    insight: '말투, 메뉴 이름, 알림까지 하나의 콘셉트로 일관되게 확장했습니다.',
    link: 'https://kkangnaengi.github.io/my-community/',
    thumb: wagleThumb, // (임시) 비우면 색 카드로 보입니다
    color: 'sky',
    parts: ['게시판', '모임', '사진첩', '명예의전당', '방명록(삐삐 알림)', '마이페이지', '비회원 입장'],
    steps: {
      // (임시 문구) 본인 말로 바꿔 주세요
      problem: '요즘 커뮤니티는 기능도 분위기도 비슷해서, 굳이 들어가 머물고 싶은 이유가 잘 보이지 않았습니다.',
      insight: '사람들은 기능보다 "그 시절 그 동네" 같은 익숙한 분위기와 말투에서 소속감을 느낀다고 봤습니다.',
      concept: '"옛날 PC통신 동네에 놀러 온 느낌". 사투리와 PC통신 말투(~예, ~이소, ~니더), 삐삐, 이모지로 통일했습니다.',
      expand: '방명록은 삐삐 알림으로, 명예의전당과 비회원 입장까지 콘셉트를 기능 하나하나에 입혔습니다.',
      result: '배포 완료.',
    },
    skills: ['콘셉트 기획력', '브랜드 확장력'],
  },
  {
    id: 'ttojjik',
    no: '02',
    title: '또찍? TTOJJIK?',
    titleEn: 'TTOJJIK',
    labels: ['MOBILE APP', 'SERVICE PLANNING'],
    oneLine: '스크린샷을 모아 두는 모바일 스크랩북 + 커뮤니티 앱',
    insight: '"또 찍었어?"라는 일상 말투에서 이름과 마스코트를 끌어냈습니다.',
    link: 'https://kkangnaengi.github.io/my-appcommunity/',
    thumb: ttojjikThumb, // (임시) 비우면 색 카드로 보입니다
    color: 'pink',
    parts: ['스크린샷 보관함', '커뮤니티 글', '검색', '마이페이지', "마스코트 쥐 '또찌'"],
    steps: {
      // (임시 문구) 본인 말로 바꿔 주세요
      problem: '스크린샷은 매일 찍지만 사진첩에 쌓이기만 하고, 다시 찾거나 다른 사람과 나누기는 어렵습니다.',
      insight: '스크린샷은 "나중에 다시 볼 것"을 남기는 습관이라, 모아 두고 나누는 흐름이 생기면 다시 꺼내 보게 된다고 봤습니다.',
      concept: '"또 찍었어?"라는 일상 말투를 이름으로 삼고, 마스코트 \'또찌\'로 캐릭터화했습니다.',
      expand: '보관함에서 커뮤니티로 확장했습니다. AI 분류, 알림, 팔로우는 다음 단계입니다.',
      result: '배포 완료.',
    },
    skills: ['인사이트 도출력', '창의적 사고력'],
  },
];

// 직접 만들어 GitHub Pages 에 배포한 사이트 (숫자 카운터의 근거)
export const DEPLOYED_SITES = [
  { name: '와글와구락부', url: 'https://kkangnaengi.github.io/my-community/' },
  { name: '또찍? TTOJJIK?', url: 'https://kkangnaengi.github.io/my-appcommunity/' },
  { name: '옥수수 농장 포트폴리오', url: 'https://kkangnaengi.github.io/my-portfolio/' },
  { name: '숨숨', url: 'https://kkangnaengi.github.io/sumsum/' },
];

export const STEP_LABELS = [
  ['problem', 'PROBLEM', '문제'],
  ['insight', 'INSIGHT', '인사이트'],
  ['concept', 'CONCEPT', '콘셉트'],
  ['expand', 'EXPAND', '확장'],
  ['result', 'RESULT', '결과'],
];

export const CONTACT = {
  headline: '함께 새로운 이야기를 만들어요',
  sub: '숨은 가능성을 같이 찾아볼 팀을 기다리고 있습니다.',
  // 이메일을 넣으면 "메일 보내기" 버튼이 켜집니다. 예: 'name@example.com'
  email: 'yonyon012@naver.com',
  linkedin: null,
};
