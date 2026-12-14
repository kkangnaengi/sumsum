// Hero 반응형 설정: 화면 크기(useMediaQuery)에 따라 아래 표에서 값을 골라 sx 로 넘깁니다.
//  - 데스크톱 1200px 이상: 여유로운 2단 (글 7 : 캐릭터 5)
//  - 태블릿 768~1199px: 2단 유지, 간격·글자 크기를 한 단계 줄임
//  - 모바일 767px 이하: 세로 1단 (캐릭터 → 글 → 버튼), 버튼은 전체 너비
// 숫자만 바꾸면 화면별 크기를 손쉽게 조정할 수 있습니다.
import { useMediaQuery } from '@mui/material';

export const HERO_QUERIES = {
  mobile: '(max-width: 767.98px)',
  tablet: '(min-width: 768px) and (max-width: 1199.98px)',
};

export const HERO_LAYOUT = {
  desktop: {
    padX: '72px',
    padTop: 'calc(var(--header-h) + 34px)',
    padBottom: '84px',
    columns: [7, 5], // 글 : 캐릭터
    columnGap: 6, // MUI 간격 단위 (1 = 8px)
    // 헤드라인: 데스크톱은 h1 크기
    title: { fontSize: 'clamp(38px, min(5.4vw, 6.6vh), 78px)', lineHeight: 1.16 },
    eyebrow: { fontSize: '15px', mb: '14px' },
    sub: { fontSize: 'clamp(16px, 2.4vh, 21px)', lineHeight: 1.6, mt: '14px' },
    cta: { direction: 'row', mt: '22px', gap: '14px', fullWidth: false, height: '54px', fontSize: '19px' },
    social: 48,
    charWidth: '440px',
  },
  tablet: {
    padX: '40px',
    padTop: 'calc(var(--header-h) + 28px)',
    padBottom: '112px',
    columns: [7, 5],
    columnGap: 3,
    title: { fontSize: 'clamp(38px, 5.1vw, 58px)', lineHeight: 1.2 },
    eyebrow: { fontSize: '14px', mb: '18px' },
    sub: { fontSize: '18px', lineHeight: 1.65, mt: '22px' },
    cta: { direction: 'row', mt: '26px', gap: '12px', fullWidth: false, height: '50px', fontSize: '18px' },
    social: 46,
    charWidth: '340px',
  },
  mobile: {
    padX: '20px',
    padTop: 'calc(var(--header-h) + 12px)',
    padBottom: '100px',
    columns: [12, 12],
    columnGap: 0,
    // 헤드라인: 모바일은 h2 크기
    title: { fontSize: 'clamp(30px, 8.6vw, 38px)', lineHeight: 1.28 },
    eyebrow: { fontSize: '12px', mb: '16px' },
    sub: { fontSize: '16px', lineHeight: 1.7, mt: '18px' },
    cta: { direction: 'column', mt: '24px', gap: '12px', fullWidth: true, height: '52px', fontSize: '18px' },
    social: 48, // 터치 영역 44px 이상
    charWidth: 'min(250px, 66vw)',
  },
};

/** 지금 화면이 desktop / tablet / mobile 중 어디인지와 그 설정값을 돌려줍니다. */
export function useHeroLayout() {
  const isMobile = useMediaQuery(HERO_QUERIES.mobile, { noSsr: true });
  const isTablet = useMediaQuery(HERO_QUERIES.tablet, { noSsr: true });
  const device = isMobile ? 'mobile' : isTablet ? 'tablet' : 'desktop';
  return { device, layout: HERO_LAYOUT[device] };
}
