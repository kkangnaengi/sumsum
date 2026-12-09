// ─────────────────────────────────────────────────────────────
// PortfolioContext: About Me 탭과 홈 탭이 함께 쓰는 데이터
// - About Me 탭에서 고치면 홈 탭이 바로 바뀝니다.
// - 리렌더링 최적화
//   1) 데이터(자주 바뀜)와 수정 함수(바뀌지 않음)를 서로 다른 Context 로 나눔
//      → 수정 버튼만 쓰는 컴포넌트는 데이터가 바뀌어도 다시 그려지지 않음
//   2) 홈 데이터(homeData)는 useMemo 로 데이터가 바뀔 때만 다시 계산
//   3) 수정 함수는 useCallback 으로 한 번만 만듦
// - 브라우저(localStorage)에 저장해서 새로고침해도 고친 내용이 남습니다.
// ─────────────────────────────────────────────────────────────
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { INITIAL_ABOUT_ME, getTopSkills, summarize } from '../aboutMeData.js';

const STORAGE_KEY = 'find-the-hidden:about-me:v2';
const HOME_SKILL_COUNT = 4;
const SUMMARY_LENGTH = 100;

const PortfolioDataContext = createContext(null);
const PortfolioActionsContext = createContext(null);

function loadSaved() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (saved?.basicInfo && saved?.sections && saved?.skills) return saved;
  } catch {
    // 저장된 값이 깨졌으면 처음 데이터로 시작
  }
  return INITIAL_ABOUT_ME;
}

/** 홈 탭용 데이터 만들기: showInHome 섹션 요약 + 숙련도 상위 4개 스킬 + 기본 정보 */
function buildHomeData(aboutMeData) {
  const content = aboutMeData.sections
    .filter((section) => section.showInHome)
    .map((section) => ({
      id: section.id,
      title: section.title,
      tone: section.tone,
      placeholder: section.placeholder,
      summary: summarize(section.content, SUMMARY_LENGTH), // 비어 있으면 ''
    }));

  return {
    content,
    skills: getTopSkills(aboutMeData.skills, HOME_SKILL_COUNT), // 복사본을 정렬하므로 원본 순서는 그대로
    basicInfo: aboutMeData.basicInfo,
  };
}

export function PortfolioProvider({ children }) {
  const [aboutMeData, setAboutMeData] = useState(loadSaved);

  // 바뀔 때마다 저장 (사진이 너무 커서 저장 공간을 넘으면 사진만 빼고 저장)
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(aboutMeData));
    } catch {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...aboutMeData, basicInfo: { ...aboutMeData.basicInfo, photo: '' } }));
      } catch {
        // 저장 실패는 화면 동작에 영향 없음
      }
    }
  }, [aboutMeData]);

  const homeData = useMemo(() => buildHomeData(aboutMeData), [aboutMeData]);
  const getHomeData = useCallback(() => homeData, [homeData]);

  const actions = useMemo(
    () => ({
      setAboutMeData,
      updateBasicInfo: (patch) => setAboutMeData((prev) => ({ ...prev, basicInfo: { ...prev.basicInfo, ...patch } })),
      updateSection: (id, patch) =>
        setAboutMeData((prev) => ({
          ...prev,
          sections: prev.sections.map((s) => (s.id === id ? { ...s, ...patch } : s)),
        })),
      updateSkill: (id, patch) =>
        setAboutMeData((prev) => ({
          ...prev,
          skills: prev.skills.map((s) => (s.id === id ? { ...s, ...patch } : s)),
        })),
      addSkill: (skill) =>
        setAboutMeData((prev) => ({
          ...prev,
          skills: [...prev.skills, { ...skill, id: Math.max(0, ...prev.skills.map((s) => s.id)) + 1 }],
        })),
      removeSkill: (id) => setAboutMeData((prev) => ({ ...prev, skills: prev.skills.filter((s) => s.id !== id) })),
      resetAll: () => setAboutMeData(INITIAL_ABOUT_ME),
    }),
    [],
  );

  const data = useMemo(() => ({ aboutMeData, homeData, getHomeData }), [aboutMeData, homeData, getHomeData]);

  return (
    <PortfolioActionsContext.Provider value={actions}>
      <PortfolioDataContext.Provider value={data}>{children}</PortfolioDataContext.Provider>
    </PortfolioActionsContext.Provider>
  );
}

/** 데이터 읽기: { aboutMeData, homeData, getHomeData } */
export function usePortfolio() {
  const ctx = useContext(PortfolioDataContext);
  if (!ctx) throw new Error('usePortfolio 는 PortfolioProvider 안에서만 쓸 수 있어요.');
  return ctx;
}

/** 수정 함수: { setAboutMeData, updateBasicInfo, updateSection, updateSkill, addSkill, removeSkill, resetAll } */
export function usePortfolioActions() {
  const ctx = useContext(PortfolioActionsContext);
  if (!ctx) throw new Error('usePortfolioActions 는 PortfolioProvider 안에서만 쓸 수 있어요.');
  return ctx;
}
