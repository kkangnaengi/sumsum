// About Me 탭 (#about-me): 기본 정보 → 이야기 → 스킬, 모두 여기서 수정
// 데이터는 PortfolioContext — 고치면 홈 탭에 바로 반영됩니다.
import { useMemo } from 'react';
import { Box, Button } from '@mui/material';
import { ThemeProvider } from '@mui/material/styles';
import { usePortfolioActions } from '../../context/PortfolioContext.jsx';
import Section from '../Section.jsx';
import BasicInfoCard from './BasicInfoCard.jsx';
import StoryTabs from './StoryTabs.jsx';
import SkillsBoard from './SkillsBoard.jsx';
import { createAboutMeTheme } from './theme.js';
import { useThemeMode } from '../../context/ThemeContext.jsx';

export default function AboutMePage() {
  const { resetAll } = usePortfolioActions();
  const { mode } = useThemeMode();
  const aboutMeTheme = useMemo(() => createAboutMeTheme(mode), [mode]);

  return (
    <ThemeProvider theme={aboutMeTheme}>
      <Section
        id="about-me"
        label="ABOUT ME"
        title="조금 더 자세한 저의 이야기"
        lead="여기서 고친 내용은 홈 화면에 바로 반영돼요."
        className="aboutme"
      >
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: { xs: 4, md: 5 } }}>
          <BasicInfoCard />
          <StoryTabs />
          <SkillsBoard />
        </Box>
        <div className="aboutme__foot">
          <a href="#about" className="chip chip--solid" data-interactive>
            ← 홈에서 확인하기
          </a>
          <Button
            color="inherit"
            size="small"
            onClick={() => {
              if (window.confirm('고친 내용을 모두 지우고 처음 상태로 되돌릴까요?')) resetAll();
            }}
            sx={{ color: '#5f544c', textDecoration: 'underline' }}
            data-interactive
          >
            처음 상태로 되돌리기
          </Button>
        </div>
      </Section>
    </ThemeProvider>
  );
}
