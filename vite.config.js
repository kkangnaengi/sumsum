import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// base를 './'로 두면 GitHub Pages 저장소 이름이 정해지지 않아도 그대로 배포할 수 있습니다.
export default defineConfig({
  base: './',
  plugins: [react()],
});
