// "스킬 추가" 창: 추가 가능한 기술을 고르고 숙련도를 정합니다.
import { useState } from 'react';
import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControl,
  InputLabel,
  ListSubheader,
  MenuItem,
  Select,
  Slider,
  Typography,
} from '@mui/material';
import { SKILL_ICONS, SKILL_TEMPLATES } from '../../aboutMeData.js';
import { DISPLAY_FONT, INK } from './theme.js';

const DEFAULT_LEVEL = 50;

/**
 * @param {boolean} open - 창 열림 여부
 * @param {function} onClose - 닫기 함수
 * @param {Array} existingNames - 이미 추가된 기술 이름 (목록에서 제외)
 * @param {function} onAdd - 새 스킬 객체를 받는 함수
 */
export default function AddSkillDialog({ open, onClose, existingNames, onAdd }) {
  const [name, setName] = useState('');
  const [level, setLevel] = useState(DEFAULT_LEVEL);

  const available = SKILL_TEMPLATES.filter((t) => !existingNames.includes(t.name));
  const categories = [...new Set(available.map((t) => t.category))];

  const close = () => {
    setName('');
    setLevel(DEFAULT_LEVEL);
    onClose();
  };

  const submit = () => {
    const template = SKILL_TEMPLATES.find((t) => t.name === name);
    if (!template) return;
    onAdd({ ...template, level });
    close();
  };

  return (
    <Dialog open={open} onClose={close} fullWidth maxWidth="xs">
      <DialogTitle sx={{ fontFamily: DISPLAY_FONT, fontSize: 26, fontWeight: 400 }}>스킬 추가</DialogTitle>
      <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 3, pt: '8px !important' }}>
        {available.length === 0 ? (
          <Typography>추가할 수 있는 기술을 모두 추가했어요.</Typography>
        ) : (
          <>
            <FormControl fullWidth>
              <InputLabel id="add-skill-label">기술 고르기</InputLabel>
              <Select labelId="add-skill-label" label="기술 고르기" value={name} onChange={(e) => setName(e.target.value)}>
                {categories.flatMap((category) => [
                  <ListSubheader key={`h-${category}`} sx={{ fontWeight: 800, color: INK }}>
                    {category}
                  </ListSubheader>,
                  ...available
                    .filter((t) => t.category === category)
                    .map((t) => (
                      <MenuItem key={t.name} value={t.name}>
                        {SKILL_ICONS[t.icon]}&nbsp;{t.name}
                      </MenuItem>
                    )),
                ])}
              </Select>
            </FormControl>

            <Box>
              <Typography id="add-skill-level" gutterBottom sx={{ fontWeight: 700 }}>
                숙련도 {level}%
              </Typography>
              <Slider
                value={level}
                onChange={(_, v) => setLevel(v)}
                step={5}
                min={0}
                max={100}
                valueLabelDisplay="auto"
                aria-labelledby="add-skill-level"
              />
            </Box>

          </>
        )}
      </DialogContent>
      <DialogActions sx={{ px: 3, pb: 2.5 }}>
        <Button onClick={close} color="inherit">
          취소
        </Button>
        <Button variant="contained" onClick={submit} disabled={!name} disableElevation>
          추가하기
        </Button>
      </DialogActions>
    </Dialog>
  );
}
