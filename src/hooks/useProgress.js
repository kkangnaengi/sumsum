// 프로그래스 애니메이션 공통 도구
//  - useInView: 요소가 화면에 들어오면 true (Intersection Observer, 한 번만)
//  - useCountUp: 0 → 목표 숫자까지 requestAnimationFrame 으로 부드럽게 셈
//  "내용만 보기"·동작 줄이기에서는 기다리지 않고 바로 최종 값을 보여 줍니다.
import { useEffect, useRef, useState } from 'react';
import { useHidden } from '../hidden.jsx';

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** 효과를 생략해야 하는지 (내용만 보기 또는 동작 줄이기) */
export function useInstant() {
  const { calm } = useHidden();
  return calm || prefersReducedMotion();
}

/**
 * @param {number} threshold 요소가 얼마나 보여야 시작할지 (0~1)
 * @returns {[React.RefObject, boolean]} [붙일 ref, 화면에 들어왔는지]
 */
export function useInView(threshold = 0.35) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);

  return [ref, inView];
}

const easeOutCubic = (t) => 1 - (1 - t) ** 3;

/**
 * start 가 true 가 되는 순간 0 → target 으로 셉니다.
 * @param {number} target 목표 숫자
 * @param {boolean} start 시작 신호 (보통 useInView 결과)
 * @param {number} duration 걸리는 시간(ms) — CSS 바·원 애니메이션과 같은 값으로 맞춥니다
 */
export function useCountUp(target, start, duration = 1400) {
  const instant = useInstant();
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!start) return undefined;
    if (instant) {
      setValue(target);
      return undefined;
    }
    let frame = 0;
    const begin = performance.now();
    const tick = (now) => {
      const t = Math.min(1, (now - begin) / duration);
      setValue(Math.round(target * easeOutCubic(t)));
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [target, start, duration, instant]);

  return instant && start ? target : value;
}
