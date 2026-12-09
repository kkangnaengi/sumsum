// About Me 화면 전용 MUI 테마: 사이트 파스텔·잉크색·Jua/Pretendard 에 맞춤
// (ThemeProvider 로 About Me 화면 안에서만 적용되어 기존 섹션 스타일에는 영향이 없습니다)
import { createTheme } from '@mui/material/styles';

export const INK = '#3a322e';
export const INK_SOFT = '#5f544c';
export const PAPER = '#fffdf8';
export const DISPLAY_FONT = "'Jua', 'Pretendard Variable', sans-serif";
const BODY_FONT = "'Pretendard Variable', Pretendard, -apple-system, 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif";

/** 파스텔 톤 (사이트 .tone-* 와 같은 값) */
export const TONES = {
  pink: { tone: '#f4a7b5', soft: '#fbd5dc', deep: '#c4687b' },
  yellow: { tone: '#f8de8a', soft: '#fff3cc', deep: '#a8791a' },
  sky: { tone: '#a9cde9', soft: '#daeaf6', deep: '#3f78a8' },
  orange: { tone: '#f6c08f', soft: '#fce0c4', deep: '#b8632a' },
};

const aboutMeTheme = createTheme({
  palette: {
    primary: { main: INK, contrastText: PAPER },
    secondary: { main: '#c4687b' },
    text: { primary: INK, secondary: INK_SOFT },
    background: { paper: PAPER, default: '#fbf7ef' },
    divider: 'rgba(58, 50, 46, 0.18)',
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
        tooltip: { backgroundColor: INK, color: PAPER, fontSize: 13, padding: '8px 12px', borderRadius: 10 },
        arrow: { color: INK },
      },
    },
    MuiDialog: { styleOverrides: { paper: { border: `3px solid ${INK}`, borderRadius: 24, boxShadow: `0 8px 0 ${INK}` } } },
  },
});

export default aboutMeTheme;
