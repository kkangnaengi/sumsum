// FIND THE HIDDEN 게임 상태: 찾은 오브젝트, 내용만 보기 모드, 알림 메시지
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { OBJECTS } from './content.js';

// 찾은 오브젝트는 저장하지 않습니다 → 새로고침하면 0/5 부터 다시 시작.
// (예전 버전이 브라우저에 남겨 둔 기록은 아래 useEffect 에서 지웁니다)
const OLD_FOUND_KEY = 'find-the-hidden:found';
const CALM_KEY = 'find-the-hidden:calm';
const HINT_DELAY = 30000; // 30초 동안 못 찾으면 힌트

const HiddenContext = createContext(null);

export function HiddenProvider({ children }) {
  const [found, setFound] = useState([]);
  // '내용만 보기' 버튼은 없앴습니다. 예전에 켜 둔 기록이 남아 있어도 항상 효과를 켠 상태로 시작합니다.
  const [calm, setCalm] = useState(false);
  const [toast, setToast] = useState(null);
  const [showFinal, setShowFinal] = useState(false);
  const [hintId, setHintId] = useState(null);
  // 로고를 누를 때마다 1씩 늘어남 → 드래그 리빌 같은 다른 놀이도 이 값을 보고 처음 상태로 돌아갑니다
  const [resetCount, setResetCount] = useState(0);

  useEffect(() => {
    localStorage.removeItem(OLD_FOUND_KEY);
  }, []);

  useEffect(() => {
    localStorage.removeItem(CALM_KEY);
    document.documentElement.classList.toggle('calm', calm);
  }, [calm]);

  // 마지막으로 찾은 뒤 30초가 지나면 아직 못 찾은 첫 오브젝트에 힌트
  useEffect(() => {
    setHintId(null);
    const next = OBJECTS.find((o) => !found.includes(o.id));
    if (!next) return undefined;
    const timer = setTimeout(() => setHintId(next.id), HINT_DELAY);
    return () => clearTimeout(timer);
  }, [found]);

  // 알림은 3초 뒤 사라짐
  useEffect(() => {
    if (!toast) return undefined;
    const timer = setTimeout(() => setToast(null), 3200);
    return () => clearTimeout(timer);
  }, [toast]);

  const find = useCallback(
    (id) => {
      if (found.includes(id)) return;
      const next = [...found, id];
      const obj = OBJECTS.find((o) => o.id === id);
      setFound(next);
      setToast(`${obj.name} 발견! ${obj.meaning} (${next.length}/${OBJECTS.length})`);
      if (next.length === OBJECTS.length) setTimeout(() => setShowFinal(true), 700);
    },
    [found],
  );

  const reset = useCallback(() => {
    setFound([]);
    setShowFinal(false);
    setResetCount((n) => n + 1);
    setToast('처음부터 다시 찾아보세요!');
  }, []);

  const value = useMemo(
    () => ({
      found,
      find,
      reset,
      resetCount,
      calm,
      setCalm,
      toast,
      hintId,
      showFinal,
      setShowFinal,
      complete: found.length === OBJECTS.length,
    }),
    [found, find, reset, resetCount, calm, toast, hintId, showFinal],
  );

  return <HiddenContext.Provider value={value}>{children}</HiddenContext.Provider>;
}

export function useHidden() {
  return useContext(HiddenContext);
}

// 마우스 효과를 쓸 수 있는 환경인지 (터치 기기, 동작 줄이기, 내용만 보기 모드에서는 끔)
export function useFancyPointer() {
  const { calm } = useHidden();
  const [ok, setOk] = useState(false);
  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)');
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setOk(fine.matches && !motion.matches);
    update();
    fine.addEventListener('change', update);
    motion.addEventListener('change', update);
    return () => {
      fine.removeEventListener('change', update);
      motion.removeEventListener('change', update);
    };
  }, []);
  return ok && !calm;
}
