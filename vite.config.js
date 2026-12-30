import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { metaCsp, securityHeaders } from './security-headers.js'

// Solo en build: el servidor de desarrollo necesita scripts en línea.
const security = () => ({
  name: 'security-headers',
  apply: 'build',
  transformIndexHtml: () => [
    {
      tag: 'meta',
      attrs: { 'http-equiv': 'Content-Security-Policy', content: metaCsp },
      injectTo: 'head-prepend',
    },
  ],
  generateBundle() {
    const lines = Object.entries(securityHeaders).map(([k, v]) => `  ${k}: ${v}`)
    this.emitFile({
      type: 'asset',
      fileName: '_headers',
      source: `/*\n${lines.join('\n')}\n`,
    })
  },
})

export default defineConfig({
  plugins: [react(), security()],
  build: {
    assetsInlineLimit: 0, // la CSP no permite URIs data:
    modulePreload: { polyfill: false },
    sourcemap: false,
    rolldownOptions: {
      input: ['index.html', 'privacidad/index.html'],
    },
  },
  preview: { headers: securityHeaders },
})
