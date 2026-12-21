import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  // dist 정리는 scripts/clean.mjs가 한다 (Windows 한글 경로에서 Vite의 비우기 단계가 죽는 문제 회피)
  build: { emptyOutDir: false },
})
