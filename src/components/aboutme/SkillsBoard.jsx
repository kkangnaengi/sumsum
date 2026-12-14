// 스킬 섹션: 카테고리별 묶음 / 숙련도 순 보기, "스킬 추가" 버튼
import { useState } from 'react';
import { Box, Button, Paper, ToggleButton, ToggleButtonGroup, Typography } from '@mui/material';
import Grid from '@mui/material/Grid';
import AddRoundedIcon from '@mui/icons-material/AddRounded';
import SkillCard from './SkillCard.jsx';
import AddSkillDialog from './AddSkillDialog.jsx';
import { getCategory, groupByCategory, sortByLevel } from '../../aboutMeData.js';
import { usePortfolio, usePortfolioActions } from '../../context/PortfolioContext.jsx';
import { DISPLAY_FONT, INK, INK_SOFT, PAPER } from './theme.js';

/** 반응형 열 수: 모바일 1열 / 태블릿 2열 / 데스크톱 3열 */
const GRID_SIZE = { xs: 12, sm: 6, md: 4 };

export default function SkillsBoard() {
  const { aboutMeData } = usePortfolio();
  const { addSkill } = usePortfolioActions();
  const { skills } = aboutMeData;
  const [view, setView] = useState('category');
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const renderGrid = (list) => (
    <Grid container spacing={2.5}>
      {list.map((skill) => (
        <Grid key={skill.id} size={GRID_SIZE}>
          <SkillCard skill={skill} />
        </Grid>
      ))}
    </Grid>
  );

  return (
    <Paper
      component="section"
      id="about-me-skills"
      aria-labelledby="aboutme-skills-title"
      elevation={0}
      sx={{
        position: 'relative',
        p: { xs: 3, md: 5 },
        bgcolor: PAPER,
        border: `3px solid ${INK}`,
        borderRadius: '28px',
        boxShadow: '0 8px 0 #f8de8a',
      }}
    >
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 2, mb: 1 }}>
        <Typography component="h3" id="aboutme-skills-title" sx={{ fontFamily: DISPLAY_FONT, fontSize: { xs: 28, md: 34 }, color: INK }}>
          Skills
        </Typography>
        <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
          <ToggleButtonGroup
            size="small"
            exclusive
            value={view}
            onChange={(_, v) => v && setView(v)}
            aria-label="스킬 보기 방식"
            sx={{
              '& .MuiToggleButton-root': { px: 2, fontWeight: 700, color: INK_SOFT, borderColor: INK, borderWidth: 2 },
              '& .MuiToggleButton-root.Mui-selected': { bgcolor: '#fff3cc', color: '#3a322e' },
            }}
          >
            <ToggleButton value="category" data-interactive>
              카테고리별
            </ToggleButton>
            <ToggleButton value="level" data-interactive>
              숙련도 순
            </ToggleButton>
          </ToggleButtonGroup>
          <Button variant="contained" disableElevation startIcon={<AddRoundedIcon />} onClick={() => setIsDialogOpen(true)} data-interactive>
            스킬 추가
          </Button>
        </Box>
      </Box>
      <Typography sx={{ mb: 3.5, color: INK_SOFT, fontSize: 15 }}>
        카드에 마우스를 올리면 설명이 보여요. 연필 버튼으로 숙련도를 바꾸면 홈의 상위 4개도 바로 바뀌어요.
      </Typography>

      {view === 'level' ? (
        renderGrid(sortByLevel(skills))
      ) : (
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          {groupByCategory(skills).map(({ category, skills: list }) => {
            const { label, deep, soft } = getCategory(category);
            return (
              <Box key={category} component="section" aria-label={`${category} 스킬`}>
                <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 1, mb: 1.75 }}>
                  <Typography
                    component="h4"
                    sx={{
                      px: 1.5,
                      py: 0.25,
                      borderRadius: 999,
                      bgcolor: soft,
                      border: `2px solid ${deep}`,
                      color: deep,
                      fontFamily: DISPLAY_FONT,
                      fontSize: 16,
                      letterSpacing: '0.04em',
                    }}
                  >
                    {category}
                  </Typography>
                  {label !== category && <Typography sx={{ fontSize: 14, color: INK_SOFT, fontWeight: 600 }}>{label}</Typography>}
                  <Typography sx={{ fontSize: 14, color: INK_SOFT }}>· {list.length}개</Typography>
                </Box>
                {renderGrid(list)}
              </Box>
            );
          })}
        </Box>
      )}

      <AddSkillDialog
        open={isDialogOpen}
        onClose={() => setIsDialogOpen(false)}
        existingNames={skills.map((s) => s.name)}
        onAdd={addSkill}
      />
    </Paper>
  );
}
