// 프로필 사진 업로드 영역: 눌러서 고르거나 끌어다 놓으면 미리보기로 바뀝니다.
// (브라우저 안에서만 보이고 서버에 저장하지 않습니다)
import { useRef, useState } from 'react';
import { Avatar, Box, ButtonBase, Typography } from '@mui/material';
import AddAPhotoOutlinedIcon from '@mui/icons-material/AddAPhotoOutlined';
import { INK, INK_SOFT, PAPER } from './theme.js';

const MAX_SIZE_MB = 5;

/**
 * @param {string} photo - 현재 사진 주소 (없으면 빈 문자열)
 * @param {function} onChange - 새 사진 주소를 받는 함수
 * @param {string} name - 대체 텍스트에 쓸 이름
 */
export default function ProfilePhoto({ photo, onChange, name }) {
  const inputRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState('');

  const readFile = (file) => {
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setError('이미지 파일만 올릴 수 있어요.');
      return;
    }
    if (file.size > MAX_SIZE_MB * 1024 * 1024) {
      setError(`${MAX_SIZE_MB}MB 이하의 이미지를 올려 주세요.`);
      return;
    }
    setError('');
    const reader = new FileReader();
    reader.onload = () => onChange(reader.result);
    reader.readAsDataURL(file);
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 1, flexShrink: 0 }}>
      <ButtonBase
        onClick={() => inputRef.current?.click()}
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setIsDragging(false);
          readFile(e.dataTransfer.files?.[0]);
        }}
        aria-label={photo ? '프로필 사진 바꾸기' : '프로필 사진 올리기'}
        data-interactive
        sx={{
          width: { xs: 148, md: 180 },
          height: { xs: 148, md: 180 },
          borderRadius: '50%',
          overflow: 'hidden',
          border: `3px ${photo ? 'solid' : 'dashed'} ${INK}`,
          bgcolor: isDragging ? '#fff3cc' : PAPER,
          boxShadow: '0 6px 0 #f4a7b5',
          transition: 'background-color 0.2s, transform 0.2s',
          '&:hover': { transform: 'translateY(-2px)' },
          '&:focus-visible': { outline: `3px solid ${INK}`, outlineOffset: 4 },
          '&:hover .photo-hint, &:focus-visible .photo-hint': { opacity: 1 },
        }}
      >
        {photo ? (
          <>
            <Avatar src={photo} alt={`${name} 프로필 사진`} sx={{ width: '100%', height: '100%' }} />
            <Box
              className="photo-hint"
              sx={{
                position: 'absolute',
                inset: 0,
                display: 'grid',
                placeItems: 'center',
                bgcolor: 'rgba(58, 50, 46, 0.55)',
                color: PAPER,
                fontWeight: 700,
                opacity: 0,
                transition: 'opacity 0.2s',
              }}
            >
              사진 바꾸기
            </Box>
          </>
        ) : (
          <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 0.5, color: INK_SOFT, px: 2 }}>
            <AddAPhotoOutlinedIcon sx={{ fontSize: 38, color: INK }} />
            <Typography sx={{ fontSize: 14, lineHeight: 1.45, fontWeight: 600 }}>
              눌러서 사진 올리기
              <br />
              또는 끌어다 놓기
            </Typography>
          </Box>
        )}
      </ButtonBase>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        hidden
        onChange={(e) => {
          readFile(e.target.files?.[0]);
          e.target.value = '';
        }}
      />
      {error && (
        <Typography role="alert" sx={{ fontSize: 14, color: '#b3261e', fontWeight: 600 }}>
          {error}
        </Typography>
      )}
    </Box>
  );
}
