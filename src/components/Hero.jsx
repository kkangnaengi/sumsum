// 첫 화면 (어두운 배경)
// - 레이아웃: MUI Container + Grid (데스크톱 글 7 : 캐릭터 5, 모바일은 캐릭터가 위)
// - 배경: 따뜻한 빛 그라데이션 + 점 패턴 + CSS 도형(원·고리·네모·세모·반원)
// - 글: 라벨 타이핑 효과 → 헤드라인 조각별 페이드업 → 설명
// - 깡냉이 시선 이동 + 클릭 변화 + 말풍선 + 드래그 리빌 + 돋보기(숨은 오브젝트)
// - CTA: 프로젝트 보기(주요) · 연락하기(보조) · GitHub·메일 아이콘 · SCROLL DOWN (MUI Button / IconButton)
import { useEffect, useRef, useState } from 'react';
import { Box, Button, Container, IconButton, Tooltip } from '@mui/material';
import ArrowForwardRounded from '@mui/icons-material/ArrowForwardRounded';
import GitHubIcon from '@mui/icons-material/GitHub';
import MailOutlineRounded from '@mui/icons-material/MailOutlineRounded';
import Grid from '@mui/material/Grid';
import { ThemeProvider } from '@mui/material/styles';
import { CONTACT, HERO } from '../content.js';
import { useFancyPointer, useHidden } from '../hidden.jsx';
import aboutMeTheme from './aboutme/theme.js';
import HiddenObject from './HiddenObject.jsx';
import Kkangnaengi from './Kkangnaengi.jsx';
import RoleTyper from './RoleTyper.jsx';
import ScratchReveal from './ScratchReveal.jsx';
import { useHeroLayout } from './heroLayout.js';

// 클릭할 때마다 표정과 색이 순서대로 바뀝니다. (기획서 4장 #9)
const STEPS = [
  { expression: 'default', palette: 'yellow', say: 'Touch me!' },
  { expression: 'happy', palette: 'pink', say: '헤헤, 간지러워요!' },
  { expression: 'wink', palette: 'yellow', say: '숨숨! 어디 숨었게?' },
  { expression: 'surprised', palette: 'sky', say: '앗, 들켰다!' },
  { expression: 'wink', palette: 'orange', say: '사이트 곳곳에 5개가 숨어 있어요!' },
  { expression: 'happy', palette: 'yellow', say: '같이 찾아봐요!' },
];
const LOOK_MAX = 7;
// 메일 버튼은 CONTACT.email 이 있을 때만 보여 줍니다.
const socialLinks = HERO.social
  .map((s) => (s.icon === 'mail' ? { ...s, href: CONTACT.email ? `mailto:${CONTACT.email}` : null } : s))
  .filter((s) => s.href);
const EYEBROW = 'PORTFOLIO';
const TYPE_MS = 55;

// 배경 도형 (위치·크기·색·떠다니는 속도). 모두 CSS 로 그립니다.
const SHAPES = [
  { kind: 'ring', color: 'var(--yellow)', size: 120, top: '12%', left: '-3%', dur: 9 },
  { kind: 'circle', color: 'var(--pink)', size: 18, top: '22%', left: '46%', dur: 6 },
  { kind: 'square', color: 'var(--sky)', size: 46, top: '70%', left: '6%', dur: 8 },
  { kind: 'triangle', color: 'var(--orange)', size: 40, top: '14%', left: '88%', dur: 7 },
  { kind: 'half', color: 'var(--lavender)', size: 90, top: '84%', left: '58%', dur: 10 },
  { kind: 'circle', color: 'var(--sky)', size: 12, top: '58%', left: '94%', dur: 5 },
  { kind: 'plus', color: 'var(--mint)', size: 28, top: '64%', left: '50%', dur: 7 },
  { kind: 'plus', color: 'var(--pink)', size: 22, top: '86%', left: '30%', dur: 9 },
];

/** 라벨 타이핑 효과 (움직임을 줄인 환경·내용만 보기에서는 바로 전체 표시) */
function useTyping(text, enabled) {
  const [count, setCount] = useState(enabled ? 0 : text.length);
  useEffect(() => {
    if (!enabled) {
      setCount(text.length);
      return undefined;
    }
    setCount(0);
    const id = setInterval(() => {
      setCount((c) => {
        if (c >= text.length) clearInterval(id);
        return Math.min(c + 1, text.length);
      });
    }, TYPE_MS);
    return () => clearInterval(id);
  }, [text, enabled]);
  return { typed: text.slice(0, count), done: count >= text.length };
}

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// "프로젝트 보기": Works 섹션 맨 위(큰 위쪽 여백 포함)가 아니라 제목 바로 위로 이동해서
// 제목과 프로젝트 카드가 한 화면에 더 많이 보이게 합니다.
const WORKS_GAP = 62; // 상단 바 아래로 남길 여백(px). 작을수록 화면이 더 내려가서 내용이 위쪽에 보임
function scrollToWorks(e) {
  const section = document.getElementById('works');
  if (!section) return; // 섹션이 없으면 기본 링크(#works)로 이동
  e.preventDefault();
  const headerH = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--header-h')) || 68;
  const padTop = parseFloat(getComputedStyle(section).paddingTop) || 0;
  const top = section.getBoundingClientRect().top + window.scrollY + padTop - headerH - WORKS_GAP;
  window.scrollTo({ top, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
  window.history.pushState(null, '', '#works');
}

export default function Hero() {
  const fancy = useFancyPointer();
  const { calm } = useHidden();
  const charRef = useRef(null);
  const [step, setStep] = useState(0);
  const [bounce, setBounce] = useState(0);
  const [look, setLook] = useState({ x: 0, y: 0 });
  const { typed, done } = useTyping(EYEBROW, !calm && !prefersReducedMotion());
  // 반응형: 화면 크기별 설정값 (heroLayout.js 의 표)
  const { device, layout: L } = useHeroLayout();
  const isMobile = device === 'mobile';

  // 마우스 방향으로 눈동자 이동 (마우스가 있는 기기에서만)
  useEffect(() => {
    if (!fancy) {
      setLook({ x: 0, y: 0 });
      return undefined;
    }
    let frame = 0;
    const onMove = (e) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const r = charRef.current?.getBoundingClientRect();
        if (!r) return;
        const dx = e.clientX - (r.left + r.width / 2);
        const dy = e.clientY - (r.top + r.height * 0.58);
        const len = Math.hypot(dx, dy) || 1;
        const k = Math.min(1, len / 300);
        setLook({ x: (dx / len) * LOOK_MAX * k, y: (dy / len) * LOOK_MAX * k });
      });
    };
    window.addEventListener('pointermove', onMove);
    return () => {
      window.removeEventListener('pointermove', onMove);
      cancelAnimationFrame(frame);
    };
  }, [fancy]);

  const current = STEPS[step];
  let chunkIndex = 0; // 헤드라인 조각마다 등장 순서를 하나씩 늦춤

  return (
    <ThemeProvider theme={aboutMeTheme}>
      <Box
        component="section"
        id="hero"
        className={`hero hero--${device}`}
        aria-labelledby="hero-title"
        data-cursor="scroll"
        sx={{ pt: L.padTop, pb: L.padBottom, px: L.padX }}
      >
        {/* 배경: 빛 + 점 패턴 + 도형 */}
        <div className="hero__bg" aria-hidden="true">
          <span className="hero__glow hero__glow--a" />
          <span className="hero__glow hero__glow--b" />
          <span className="hero__dots" />
          {SHAPES.map((s, i) => (
            <span
              key={i}
              /* --depth: 패럴렉스 깊이 (클수록 스크롤할 때 더 많이 움직여 앞에 있는 것처럼 보임) */
              className={`hero-shape hero-shape--${s.kind}`}
              style={{ '--c': s.color, '--s': `${s.size}px`, '--dur': `${s.dur}s`, '--depth': 0.15 + (i % 3) * 0.15, top: s.top, left: s.left }}
            />
          ))}
        </div>

        <Container maxWidth="lg" disableGutters className="hero__inner">
          <Grid container columnSpacing={L.columnGap} rowSpacing={isMobile ? 1 : 0} alignItems="center" sx={{ width: '100%' }}>
            <Grid size={L.columns[0]} className="hero__copy">
              <Box component="p" className="hero__eyebrow" aria-label={EYEBROW} sx={L.eyebrow}>
                <span className="hero__eyebrow-dot" aria-hidden="true" />
                <span aria-hidden="true">{typed}</span>
                <span className={`hero__caret ${done ? 'is-done' : ''}`} aria-hidden="true" />
              </Box>
              <Box component="h1" id="hero-title" className="hero__title" sx={L.title}>
                {HERO.lines.map((chunks, i) => (
                  <span key={chunks.join()} className={`hero__line hero__line--${i + 1}`}>
                    {chunks.map((c) => {
                      const d = 0.35 + chunkIndex++ * 0.14;
                      return (
                        <span key={c} className="hero__chunk" style={{ '--d': `${d}s` }}>
                          {c}{' '}
                        </span>
                      );
                    })}
                  </span>
                ))}
              </Box>
              <RoleTyper roles={HERO.roles} />
              <Box component="p" className="hero__sub" sx={L.sub}>
                {HERO.sub}
              </Box>
              {/* 버튼: 데스크톱·태블릿은 가로, 모바일은 세로 + 전체 너비 */}
              <Box
                className="hero__cta"
                sx={{
                  flexDirection: L.cta.direction,
                  alignItems: L.cta.fullWidth ? 'stretch' : 'center',
                  gap: L.cta.gap,
                  mt: L.cta.mt,
                  '& .hero-btn': { minHeight: L.cta.height, fontSize: L.cta.fontSize },
                }}
              >
                <Button
                  href="#works"
                  onClick={scrollToWorks}
                  className="hero-btn hero-btn--primary"
                  endIcon={<ArrowForwardRounded />}
                  fullWidth={L.cta.fullWidth}
                  disableElevation
                  data-interactive
                >
                  프로젝트 보기
                </Button>
                <Button href="#contact" variant="outlined" className="hero-btn hero-btn--ghost" fullWidth={L.cta.fullWidth} data-interactive>
                  연락하기
                </Button>
                <Box
                  component="span"
                  className="hero__social"
                  sx={{
                    justifyContent: 'center',
                    gap: isMobile ? '16px' : '8px',
                    ml: isMobile ? 0 : '4px',
                    mt: isMobile ? '4px' : 0,
                    '& .hero-social': { width: L.social, height: L.social },
                  }}
                >
                  {socialLinks.map((s) => (
                    <Tooltip key={s.label} title={s.label} arrow>
                      <IconButton
                        href={s.href}
                        target={s.newTab ? '_blank' : undefined}
                        rel={s.newTab ? 'noopener noreferrer' : undefined}
                        aria-label={s.newTab ? `${s.label} (새 탭에서 열림)` : s.label}
                        className="hero-social"
                        data-interactive
                      >
                        {s.icon === 'github' ? <GitHubIcon /> : <MailOutlineRounded />}
                      </IconButton>
                    </Tooltip>
                  ))}
                </Box>
              </Box>
              <ScratchReveal words={HERO.hiddenWords} />
            </Grid>

            <Grid size={L.columns[1]} sx={{ order: isMobile ? -1 : 0, pt: isMobile ? '36px' : '40px' }} className="hero__stage">
              <div className="hero__figure" style={{ width: L.charWidth }}>
              <span className="bubble hero__bubble" key={step} aria-live="polite">
                {current.say}
              </span>
              <button
                type="button"
                ref={charRef}
                className="hero__char"
                onClick={() => {
                  setStep((s) => (s + 1) % STEPS.length);
                  setBounce((b) => b + 1);
                }}
                aria-label="깡냉이를 눌러 표정 바꾸기"
                data-interactive
              >
                <span className="hero__halo" aria-hidden="true" />
                <span className="hero__char-bounce" key={bounce}>
                  <Kkangnaengi
                    className="hero__char-svg"
                    palette={current.palette}
                    expression={current.expression}
                    look={look}
                    title={`깡냉이 (${current.expression})`}
                  />
                </span>
                <span className="hero__ground" aria-hidden="true" />
              </button>
              </div>
            </Grid>
          </Grid>
        </Container>

        <HiddenObject id="magnifier" className="hero__magnifier" />

        <a href="#about" className="scroll-down" data-interactive>
          <span>SCROLL DOWN</span>
          <span className="scroll-down__arrow" aria-hidden="true" />
        </a>
      </Box>
    </ThemeProvider>
  );
}
