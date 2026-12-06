import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  // GitHub Pages serves this project from /suntraya-technologies/.
  base: '/suntraya-technologies/',
  plugins: [react()],
})