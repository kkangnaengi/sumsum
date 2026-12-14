import { lazy, Suspense, useEffect, useLayoutEffect, useRef, useState } from 'react';
import About from './components/About.jsx';
import Contact from './components/Contact.jsx';
import Cursor from './components/Cursor.jsx';
import FinalMessage, { Toast } from './components/FinalMessage.jsx';
import Header from './components/Header.jsx';
import LoadingSkeleton from './components/LoadingSkeleton.jsx';
import Hero from './components/Hero.jsx';
import Projects from './components/Projects.jsx';
import Skills from './components/Skills.jsx';
import { ThemeProvider } from './context/ThemeContext.jsx';
import { PortfolioProvider } from './context/PortfolioContext.jsx';
import { HiddenProvider } from './hidden.jsx';

// About Me 탭(MUI 포함)은 열 때만 불러와 홈 첫 화면을 가볍게 유지합니다.
const AboutMePage = lazy(() => import('./components/aboutme/AboutMePage.jsx'));

// 주소가 #about-me 로 시작하면 About Me 탭, 아니면 홈 탭(한 페이지 스크롤)
const readPage = () => (window.location.hash.startsWith('#about-me') ? 'about-me' : 'home');

export default function App() {
  const [page, setPage] = useState(readPage);
  const prevPage = useRef(page);

  useEffect(() => {
    const onHash = () => setPage(readPage());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  // 탭이 바뀌면 주소의 위치(#about, #about-me-skills 등)로, 없으면 맨 위로 이동
  useLayoutEffect(() => {
    if (prevPage.current === page) return;
    prevPage.current = page;
    const target = document.getElementById(window.location.hash.slice(1));
    if (target && target.id !== 'about-me') target.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [page]);

  return (
    <ThemeProvider>
    <HiddenProvider>
      <PortfolioProvider>
        {/* 스크롤 진행 바: 페이지를 얼마나 내려왔는지 (scrollFx.js 의 --scroll-progress) */}
        <div className="scroll-progress" aria-hidden="true" />
        <a href={page === 'home' ? '#about' : '#about-me-title'} className="skip-link">
          본문으로 건너뛰기
        </a>
        <Header page={page} />
        <main>
          {page === 'about-me' ? (
            <Suspense fallback={<LoadingSkeleton />}>
              <AboutMePage />
            </Suspense>
          ) : (
            <>
              <Hero />
              <About />
              <Skills />
              <Projects />
              <Contact />
            </>
          )}
        </main>
        <Toast />
        <FinalMessage />
        <Cursor />
      </PortfolioProvider>
    </HiddenProvider>
    </ThemeProvider>
  );
}
