// 이야기 탭: 나의 개발 스토리 / 개발 철학 / 개인적인 이야기
// - "수정하기"로 글을 고치고 저장하면 홈 탭 요약이 바로 바뀝니다.
// - "홈에 보이기" 스위치 = showInHome
import { useState } from 'react';
import { Box, Button, FormControlLabel, Paper, Switch, Tab, Tabs, TextField, Typography } from '@mui/material';
import EditRoundedIcon from '@mui/icons-material/EditRounded';
import { usePortfolio, usePortfolioActions } from '../../context/PortfolioContext.jsx';
import { DISPLAY_FONT, INK, INK_SOFT, PAPER, TONES } from './theme.js';

function StoryPanel({ section, tone }) {
  const { updateSection } = usePortfolioActions();
  const [draft, setDraft] = useState(null); // null 이면 보기 모드

  return (
    <>
      <Box sx={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', flexWrap: 'wrap', gap: 1.5, mb: 2.5 }}>
        <Box>
          <Typography
            component="span"
            sx={{
              display: 'inline-block',
              px: 1.5,
              py: 0.25,
              borderRadius: 999,
              bgcolor: tone.tone,
              fontFamily: DISPLAY_FONT,
              fontSize: 14,
              letterSpacing: '0.1em',
            }}
          >
            {section.label}
          </Typography>
          <Typography component="h3" sx={{ mt: 1, fontFamily: DISPLAY_FONT, fontSize: { xs: 26, md: 32 }, color: INK }}>
            {section.title}
          </Typography>
        </Box>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexWrap: 'wrap' }}>
          <FormControlLabel
            control={
              <Switch
                checked={section.showInHome}
                onChange={(e) => updateSection(section.id, { showInHome: e.target.checked })}
                data-interactive
              />
            }
            label="홈에 보이기"
            sx={{ mr: 0, '& .MuiFormControlLabel-label': { fontWeight: 700, fontSize: 15 } }}
          />
          {draft === null && (
            <Button
              size="small"
              color="inherit"
              startIcon={<EditRoundedIcon />}
              onClick={() => setDraft(section.content)}
              sx={{ border: `2px solid ${INK}` }}
              data-interactive
            >
              수정하기
            </Button>
          )}
        </Box>
      </Box>

      {draft !== null ? (
        <Box
          component="form"
          onSubmit={(e) => {
            e.preventDefault();
            updateSection(section.id, { content: draft.trim() });
            setDraft(null);
          }}
        >
          <TextField
            label={`${section.title} 내용`}
            placeholder={section.placeholder}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            multiline
            minRows={5}
            fullWidth
            autoFocus
            helperText={`${draft.trim().length}자 · 홈에는 앞 100자까지 요약돼요`}
          />
          <Box sx={{ mt: 2, display: 'flex', gap: 1, justifyContent: 'flex-end' }}>
            <Button color="inherit" onClick={() => setDraft(null)} data-interactive>
              취소
            </Button>
            <Button type="submit" variant="contained" disableElevation data-interactive>
              저장
            </Button>
          </Box>
        </Box>
      ) : section.content ? (
        <Typography sx={{ fontSize: { xs: 16, md: 18 }, lineHeight: 1.85, whiteSpace: 'pre-line' }}>{section.content}</Typography>
      ) : (
        <Typography
          sx={{
            p: 2.5,
            border: `2px dashed ${INK_SOFT}`,
            borderRadius: '18px',
            color: INK_SOFT,
            fontSize: { xs: 15, md: 16 },
            fontWeight: 600,
          }}
        >
          ✏️ {section.placeholder}
        </Typography>
      )}
    </>
  );
}

export default function StoryTabs() {
  const { aboutMeData } = usePortfolio();
  const { sections } = aboutMeData;
  const [activeId, setActiveId] = useState(sections[0]?.id);
  const active = sections.find((s) => s.id === activeId) ?? sections[0];
  const tone = TONES[active.tone] ?? TONES.pink;

  return (
    <Paper
      component="section"
      aria-label="나의 이야기"
      elevation={0}
      sx={{
        bgcolor: PAPER,
        border: `3px solid ${INK}`,
        borderRadius: '28px',
        boxShadow: `0 8px 0 ${tone.tone}`,
        overflow: 'hidden',
        transition: 'box-shadow 0.3s',
      }}
    >
      <Tabs
        value={active.id}
        onChange={(_, id) => setActiveId(id)}
        variant="scrollable"
        scrollButtons="auto"
        allowScrollButtonsMobile
        aria-label="나의 이야기 탭"
        sx={{
          px: { xs: 1, md: 3 },
          pt: 1,
          bgcolor: tone.soft,
          borderBottom: `3px solid ${INK}`,
          transition: 'background-color 0.3s',
          '& .MuiTab-root': { color: INK_SOFT, minHeight: 56 },
          '& .MuiTab-root.Mui-selected': { color: INK },
          '& .MuiTabs-indicator': { height: 5, borderRadius: '5px 5px 0 0', bgcolor: INK },
        }}
      >
        {sections.map((s) => (
          <Tab
            key={s.id}
            value={s.id}
            id={`aboutme-tab-${s.id}`}
            aria-controls={`aboutme-panel-${s.id}`}
            label={s.title}
            data-interactive
          />
        ))}
      </Tabs>

      {sections.map((s) => (
        <Box
          key={s.id}
          role="tabpanel"
          id={`aboutme-panel-${s.id}`}
          aria-labelledby={`aboutme-tab-${s.id}`}
          hidden={s.id !== active.id}
          sx={{ p: { xs: 3, md: 5 } }}
        >
          {/* 탭을 바꾸면 수정 중이던 상태는 초기화됩니다 */}
          {s.id === active.id && <StoryPanel key={s.id} section={s} tone={tone} />}
        </Box>
      ))}
    </Paper>
  );
}
