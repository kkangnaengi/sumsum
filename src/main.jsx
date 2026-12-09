import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource/jua/korean-400.css';
import '@fontsource/jua/latin-400.css';
import 'pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css';
import './styles.css';
import './interactions.css';
import App from './App.jsx';
import { setupInteractions } from './interactions.js';

// 버튼 리플 + 휴대폰 터치 호버 (한 번만 설치)
setupInteractions();

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
