/// <reference types="vitest/config" />
import { fileURLToPath } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, searchForWorkspaceRoot } from 'vite'

// O app lê ../data/roadmap.json (ADR-0005). Libera só o próprio app e a pasta data/:
// labs/ (onde fica o caderno exportado) continua fora do alcance do servidor de desenvolvimento.
const dataDir = fileURLToPath(new URL('../data', import.meta.url))

export default defineConfig({
  // No GitHub Pages a página fica em /<repositório>/; localmente, na raiz.
  base: process.env.ATLAS_BASE ?? '/',
  plugins: [react(), tailwindcss()],
  server: {
    host: 'localhost',
    fs: {
      allow: [searchForWorkspaceRoot(process.cwd()), dataDir],
    },
  },
  test: {
    environment: 'jsdom',
    include: ['src/**/*.test.{ts,tsx}'],
    restoreMocks: true,
    unstubGlobals: true,
  },
})
