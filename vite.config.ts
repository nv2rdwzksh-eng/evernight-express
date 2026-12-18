import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// A single deferred classic bundle also works by double-clicking dist/index.html.
// In dev Vite still serves normal modules and React fast refresh.
export default defineConfig({
  base: './',
  plugins: [react(), {
    // The project root is also a double-click launcher. Vite serves the source
    // module instead, so local files never try to import TypeScript over file:.
    name: 'source-entry',
    transformIndexHtml: {
      order: 'pre',
      handler(html) {
        return html.replace(/<script id="local-entry">[^<]*<\/script>/,
          '<script type="module" src="/src/main.tsx"></script>')
      },
    },
  }, {
    name: 'offline-entry',
    apply: 'build',
    transformIndexHtml: {
      order: 'post',
      handler(html) {
        return html.replace('<script type="module" crossorigin src=', '<script defer src=')
          .replace('<link rel="stylesheet" crossorigin href=', '<link rel="stylesheet" href=')
      },
    },
  }],
  build: { cssCodeSplit: false, modulePreload: false, rolldownOptions: { output: { format: 'iife' } } },
})