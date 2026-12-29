import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base를 './'로 두면 GitHub Pages의 하위 경로(/저장소이름/)에서도 파일을 올바르게 불러옵니다.
export default defineConfig({
  plugins: [react()],
  base: './',
})
