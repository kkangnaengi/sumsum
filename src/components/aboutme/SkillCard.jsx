// 스킬 카드: 아이콘 + 기술명 + 숙련도 퍼센트 바
// - 카드가 화면에 보이면 바가 0%에서 숙련도까지 차오릅니다. (내용만 보기·동작 줄이기면 바로 채움)
// - 마우스를 올리거나 키보드로 포커스하면 설명 툴팁이 뜹니다.
// - 연필 버튼 → 슬라이더로 숙련도를 바꾸고 ✓로 저장하면 홈 탭에 바로 반영됩니다.
// - memo: 다른 스킬이 바뀔 때 이 카드는 다시 그리지 않습니다.
import { memo, useEffect, useRef, useState } from 'react';
import { Box, IconButton, LinearProgress, Slider, Tooltip, Typography } from '@mui/material';
import EditRoundedIcon from '@mui/icons-material/EditRounded';
import CheckRoundedIcon from '@mui/icons-material/CheckRounded';
import DeleteOutlineRoundedIcon from '@mui/icons-material/DeleteOutlineRounded';
import { SKILL_ICONS, getCategory } from '../../aboutMeData.js';
import { usePortfolioActions } from '../../context/PortfolioContext.jsx';
import { useHidden } from '../../hidden.jsx';
import { useCountUp } from '../../hooks/useProgress.js';
import { DISPLAY_FONT, INK, INK_SOFT, PAPER } from './theme.js';

/** @param {object} skill - { id, icon, name, level, category, description } */
function SkillCard({ skill }) {
  const ref = useRef(null);
  const { calm } = useHidden();
  const { updateSkill, removeSkill } = usePortfolioActions();
  const [isVisible, setIsVisible] = useState(false);
  const [draftLevel, setDraftLevel] = useState(null); // null 이면 보기 모드
  const { deep, soft } = getCategory(skill.category);
  const isEditing = draftLevel !== null;
  const level = isEditing ? draftLevel : skill.level;
  const shownLevel = calm || isVisible ? level : 0;
  // 바가 차오르는 1.2초 동안 숫자도 0 → 숙련도로 함께 셉니다
  const countedLevel = useCountUp(skill.level, isVisible, 1200);

  useEffect(() => {
    const el = ref.current;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <Tooltip title={isEditing ? '' : skill.description} arrow placement="top">
      <Box
        ref={ref}
        tabIndex={0}
        aria-label={`${skill.name}, 숙련도 ${skill.level}%. ${skill.description}`}
        sx={{
          height: '100%',
          p: 2.25,
          borderRadius: '18px',
          border: `2.5px solid ${INK}`,
          bgcolor: PAPER,
          boxShadow: `0 5px 0 ${deep}`,
          transition: 'transform 0.2s, box-shadow 0.2s',
          '&:hover, &:focus-visible': { transform: 'translateY(-3px)', boxShadow: `0 8px 0 ${deep}` },
          '&:focus-visible': { outline: `3px solid ${deep}`, outlineOffset: 3 },
          '@media (prefers-reduced-motion: reduce)': { transition: 'none', '&:hover, &:focus-visible': { transform: 'none' } },
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25 }}>
          <Box
            component="span"
            aria-hidden="true"
            sx={{ display: 'grid', placeItems: 'center', width: 40, height: 40, flexShrink: 0, borderRadius: '12px', bgcolor: soft, fontSize: 22 }}
          >
            {SKILL_ICONS[skill.icon] ?? '✨'}
          </Box>
          <Typography noWrap sx={{ flex: 1, minWidth: 0, fontFamily: DISPLAY_FONT, fontSize: 20, color: INK }}>
            {skill.name}
          </Typography>
          <Typography sx={{ fontWeight: 800, fontSize: 17, color: deep, fontVariantNumeric: 'tabular-nums' }}>{isEditing ? draftLevel : countedLevel}%</Typography>
          <IconButton
            size="small"
            onClick={(e) => {
              e.stopPropagation();
              if (isEditing) {
                updateSkill(skill.id, { level: draftLevel });
                setDraftLevel(null);
              } else {
                setDraftLevel(skill.level);
              }
            }}
            aria-label={isEditing ? `${skill.name} 숙련도 저장` : `${skill.name} 숙련도 수정`}
            data-interactive
            sx={{ color: isEditing ? deep : INK_SOFT, mr: -0.75 }}
          >
            {isEditing ? <CheckRoundedIcon /> : <EditRoundedIcon fontSize="small" />}
          </IconButton>
        </Box>

        {isEditing ? (
          <Box sx={{ mt: 1, px: 0.5, display: 'flex', alignItems: 'center', gap: 1 }}>
            <Slider
              value={draftLevel}
              onChange={(_, v) => setDraftLevel(v)}
              step={5}
              min={0}
              max={100}
              valueLabelDisplay="auto"
              aria-label={`${skill.name} 숙련도`}
              sx={{ color: deep, flex: 1 }}
            />
            <IconButton size="small" onClick={() => removeSkill(skill.id)} aria-label={`${skill.name} 삭제`} data-interactive sx={{ color: INK_SOFT }}>
              <DeleteOutlineRoundedIcon fontSize="small" />
            </IconButton>
          </Box>
        ) : (
          <LinearProgress
            variant="determinate"
            value={shownLevel}
            aria-hidden="true"
            sx={{
              mt: 1.75,
              height: 12,
              borderRadius: '28px',
              bgcolor: soft,
              border: `2px solid ${INK}`,
              '& .MuiLinearProgress-bar': {
                borderRadius: '28px',
                bgcolor: deep,
                transition: 'transform 1.2s cubic-bezier(0.22, 1, 0.36, 1)',
              },
              '@media (prefers-reduced-motion: reduce)': { '& .MuiLinearProgress-bar': { transition: 'none' } },
            }}
          />
        )}
      </Box>
    </Tooltip>
  );
}

export default memo(SkillCard);
