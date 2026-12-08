import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Multi-page build so every page has a real URL that works on GitHub Pages:
//   /phiweCodePortfolio/, /phiweCodePortfolio/work/dpm-academy/, /phiweCodePortfolio/contact/
const page = (path) => fileURLToPath(new URL(path, import.meta.url))

export default defineConfig({
  plugins: [react()],
  base: '/phiweCodePortfolio/',
  build: {
    rollupOptions: {
      input: {
        home: page('index.html'),
        caseStudy: page('work/dpm-academy/index.html'),
        contact: page('contact/index.html'),
      },
    },
  },
  server: {
    watch: { usePolling: true },
    port: 3000,
  },
})
