// About Me 화면 전용 MUI 테마: 사이트 파스텔·잉크색·Jua/Pretendard 에 맞춤
// (ThemeProvider 로 About Me 화면 안에서만 적용되어 기존 섹션 스타일에는 영향이 없습니다)
import { createTheme } from '@mui/material/styles';

// sx 에서 쓰는 색은 CSS 변수라서 다크 모드에서 자동으로 바뀝니다. (MUI palette 는 hex 만 받으므로 아래 PALETTES 를 따로 둠)
export const INK = 'var(--ink)';
export const INK_SOFT = 'var(--ink-soft)';
export const PAPER = 'var(--paper)';
const PALETTES = {
  light: { ink: '#3a322e', soft: '#5f544c', paper: '#fffdf8', bg: '#fbf7ef', divider: 'rgba(58, 50, 46, 0.18)' },
  dark: { ink: '#f3ebe0', soft: '#c9bdb0', paper: '#2d2723', bg: '#211c19', divider: 'rgba(243, 235, 224, 0.22)' },
};
export const DISPLAY_FONT = "'Jua', 'Pretendard Variable', sans-serif";
const BODY_FONT = "'Pretendard Variable', Pretendard, -apple-system, 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif";

/** 파스텔 톤 (사이트 .tone-* 와 같은 값) */
export const TONES = {
  pink: { tone: '#f4a7b5', soft: 'var(--soft-pink)', deep: 'var(--deep-pink)' },
  yellow: { tone: '#f8de8a', soft: 'var(--soft-yellow)', deep: 'var(--deep-yellow)' },
  sky: { tone: '#a9cde9', soft: 'var(--soft-blue)', deep: 'var(--deep-blue)' },
  orange: { tone: '#f6c08f', soft: 'var(--soft-orange)', deep: 'var(--deep-orange)' },
};

export const createAboutMeTheme = (mode = 'light') => {
  const C = PALETTES[mode] || PALETTES.light;
  return createTheme({
  palette: {
    mode,
    primary: { main: C.ink, contrastText: C.paper },
    secondary: { main: mode === 'dark' ? '#ee95aa' : '#c4687b' },
    text: { primary: C.ink, secondary: C.soft },
    background: { paper: C.paper, default: C.bg },
    divider: C.divider,
  },
  typography: {
    fontFamily: BODY_FONT,
    button: { textTransform: 'none', fontWeight: 700 },
  },
  shape: { borderRadius: 16 },
  components: {
    MuiButton: { styleOverrides: { root: { borderRadius: 999, paddingInline: 18 } } },
    MuiTab: { styleOverrides: { root: { textTransform: 'none', fontFamily: DISPLAY_FONT, fontSize: 18, fontWeight: 400 } } },
    MuiTooltip: {
      styleOverrides: {
        tooltip: { backgroundColor: C.ink, color: C.paper, fontSize: 13, padding: '8px 12px', borderRadius: 10 },
        arrow: { color: C.ink },
      },
    },
    MuiDialog: { styleOverrides: { paper: { border: `3px solid ${INK}`, borderRadius: 24, boxShadow: `0 8px 0 ${INK}` } } },
  },
});
};

export default createAboutMeTheme('light');
