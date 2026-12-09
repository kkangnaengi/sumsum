// 기본 정보 카드: 사진 + 이름 + 학력·전공·경력 ("정보 수정"으로 바로 고치기)
// 모바일에서는 세로로, 넓은 화면에서는 사진 옆에 정보가 놓입니다.
import { useState } from 'react';
import { Box, Button, Paper, TextField, Typography } from '@mui/material';
import EditRoundedIcon from '@mui/icons-material/EditRounded';
import Kkangnaengi from '../Kkangnaengi.jsx';
import ProfilePhoto from './ProfilePhoto.jsx';
import { BASIC_INFO_LABELS } from '../../aboutMeData.js';
import { usePortfolio, usePortfolioActions } from '../../context/PortfolioContext.jsx';
import { DISPLAY_FONT, INK, INK_SOFT, PAPER, TONES } from './theme.js';

const INFO_TONES = { education: TONES.sky, major: TONES.pink, experience: TONES.yellow };
const FIELDS = [{ key: 'name', label: '이름' }, ...BASIC_INFO_LABELS];

export default function BasicInfoCard() {
  const { aboutMeData } = usePortfolio();
  const { updateBasicInfo } = usePortfolioActions();
  const { basicInfo } = aboutMeData;
  const [draft, setDraft] = useState(null); // null 이면 보기 모드

  const save = () => {
    updateBasicInfo(Object.fromEntries(FIELDS.map(({ key }) => [key, draft[key].trim()])));
    setDraft(null);
  };

  return (
    <Paper
      component="section"
      aria-labelledby="aboutme-name"
      elevation={0}
      sx={{
        position: 'relative',
        p: { xs: 3, sm: 4, md: 5 },
        bgcolor: PAPER,
        border: `3px solid ${INK}`,
        borderRadius: '28px',
        boxShadow: `0 8px 0 ${INK}`,
        display: 'flex',
        flexDirection: { xs: 'column', sm: 'row' },
        alignItems: 'center',
        gap: { xs: 3, md: 5 },
      }}
    >
      <ProfilePhoto photo={basicInfo.photo} onChange={(photo) => updateBasicInfo({ photo })} name={basicInfo.name} />

      <Box sx={{ flex: 1, width: '100%', minWidth: 0, textAlign: { xs: 'center', sm: 'left' } }}>
        {draft ? (
          <Box
            component="form"
            onSubmit={(e) => {
              e.preventDefault();
              save();
            }}
            sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 2 }}
          >
            {FIELDS.map(({ key, label }) => (
              <TextField
                key={key}
                label={label}
                value={draft[key]}
                onChange={(e) => setDraft((d) => ({ ...d, [key]: e.target.value }))}
                size="small"
                autoFocus={key === 'name'}
              />
            ))}
            <Box sx={{ gridColumn: '1 / -1', display: 'flex', gap: 1, justifyContent: { xs: 'center', sm: 'flex-end' } }}>
              <Button color="inherit" onClick={() => setDraft(null)} data-interactive>
                취소
              </Button>
              <Button type="submit" variant="contained" disableElevation data-interactive>
                저장
              </Button>
            </Box>
          </Box>
        ) : (
          <>
            <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: { xs: 'center', sm: 'space-between' }, gap: 1, flexWrap: 'wrap' }}>
              <Box>
                <Typography sx={{ fontFamily: DISPLAY_FONT, fontSize: 15, letterSpacing: '0.14em', color: '#c4687b' }}>
                  HELLO, I&apos;M
                </Typography>
                <Typography
                  component="h3"
                  id="aboutme-name"
                  sx={{ fontFamily: DISPLAY_FONT, fontSize: { xs: 40, md: 54 }, lineHeight: 1.15, color: INK }}
                >
                  {basicInfo.name || '이름을 입력해 주세요'}
                </Typography>
              </Box>
              <Button
                size="small"
                color="inherit"
                startIcon={<EditRoundedIcon />}
                onClick={() => setDraft({ ...basicInfo })}
                sx={{ border: `2px solid ${INK}`, mr: { md: 9 } }}
                data-interactive
              >
                정보 수정
              </Button>
            </Box>

            <Box
              component="dl"
              sx={{
                m: 0,
                mt: 3,
                display: 'grid',
                gridTemplateColumns: { xs: '1fr', md: 'repeat(3, minmax(0, 1fr))' },
                gap: 1.5,
              }}
            >
              {BASIC_INFO_LABELS.map(({ key, label }) => (
                <Box
                  key={key}
                  sx={{
                    px: 2,
                    py: 1.5,
                    borderRadius: '18px',
                    bgcolor: INFO_TONES[key].soft,
                    border: `2px solid ${INK}`,
                    display: 'flex',
                    flexDirection: { xs: 'row', md: 'column' },
                    justifyContent: { xs: 'space-between', md: 'flex-start' },
                    alignItems: { xs: 'center', md: 'flex-start' },
                    gap: 0.5,
                  }}
                >
                  <Typography component="dt" sx={{ fontSize: 14, fontWeight: 700, color: INK_SOFT }}>
                    {label}
                  </Typography>
                  <Typography component="dd" sx={{ m: 0, fontFamily: DISPLAY_FONT, fontSize: 20, color: INK }}>
                    {basicInfo[key] || '—'}
                  </Typography>
                </Box>
              ))}
            </Box>
          </>
        )}
      </Box>

      {/* 카드 모서리에서 인사하는 깡냉이 (장식) */}
      <Box
        aria-hidden="true"
        sx={{ position: 'absolute', right: { xs: 8, md: 18 }, top: { xs: -46, md: -58 }, width: { xs: 70, md: 92 }, transform: 'rotate(8deg)' }}
      >
        <Kkangnaengi palette="yellow" expression="wink" showSparkles={false} />
      </Box>
    </Paper>
  );
}
