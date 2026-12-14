import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource/jua/korean-400.css';
import '@fontsource/jua/latin-400.css';
import 'pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css';
import './styles.css';
import './interactions.css';
import './progress.css';
import './scroll.css';
import './cursor.css';
import './role.css';
import './theme.css';
import App from './App.jsx';
import { setupInteractions } from './interactions.js';
import { setupScrollFx } from './scrollFx.js';

// 버튼 리플 + 휴대폰 터치 호버 (한 번만 설치)
setupInteractions();
// 스크롤 패럴렉스·진행 바 (CSS 변수만 갱신)
setupScrollFx();

// 새로고침(F5)하면 항상 홈 첫 화면에서 시작합니다.
// - 브라우저가 이전 스크롤 위치를 되살리지 않게 하고 (scrollRestoration)
// - 주소 끝의 #works, #about-me 같은 위치 표시를 지웁니다.
// 링크로 처음 들어온 경우(예: 공유한 …#contact 주소)는 그대로 그 위치로 갑니다.
if ('scrollRestoration' in window.history) window.history.scrollRestoration = 'manual';
const [nav] = performance.getEntriesByType?.('navigation') ?? [];
if (nav?.type === 'reload') {
  if (window.location.hash) window.history.replaceState(null, '', window.location.pathname + window.location.search);
  window.scrollTo(0, 0);
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
