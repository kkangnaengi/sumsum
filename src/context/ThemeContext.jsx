// 라이트/다크 테마 상태
// - 처음: 저장된 선택(localStorage) → 없으면 시스템 설정(prefers-color-scheme)
// - 사용자가 직접 고른 적이 없으면 시스템 설정이 바뀔 때 따라감
// - 실제 색은 <html data-theme> 에 따라 CSS 변수가 바꿉니다 (styles.css)
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

const KEY = 'find-the-hidden:theme';
const ThemeCtx = createContext(null);

const systemMode = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
const savedMode = () => {
  try {
    const v = localStorage.getItem(KEY);
    return v === 'dark' || v === 'light' ? v : null;
  } catch {
    return null;
  }
};

export function ThemeProvider({ children }) {
  const [saved, setSaved] = useState(savedMode); // null = 아직 직접 고르지 않음
  const [system, setSystem] = useState(systemMode);
  const mode = saved ?? system;

  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = (e) => setSystem(e.matches ? 'dark' : 'light');
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = mode;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', mode === 'dark' ? '#211c19' : '#3A322E');
  }, [mode]);

  const toggle = useCallback(() => {
    const next = mode === 'dark' ? 'light' : 'dark';
    const root = document.documentElement;
    // 누른 순간에만 색 전환 효과를 붙였다가 뗍니다 (동작 줄이기면 효과 없이 바로 바뀜)
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      root.classList.add('theme-fade');
      setTimeout(() => root.classList.remove('theme-fade'), 600);
    }
    try {
      localStorage.setItem(KEY, next);
    } catch {
      /* 저장이 막힌 환경이면 이번 방문에서만 적용 */
    }
    setSaved(next);
  }, [mode]);

  const value = useMemo(() => ({ mode, toggle }), [mode, toggle]);
  return <ThemeCtx.Provider value={value}>{children}</ThemeCtx.Provider>;
}

export const useThemeMode = () => useContext(ThemeCtx);
