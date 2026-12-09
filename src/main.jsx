import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource/jua/korean-400.css';
import '@fontsource/jua/latin-400.css';
import 'pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css';
import './styles.css';
import App from './App.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
