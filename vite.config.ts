import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'
import { headers } from './scripts/headers'

// `base: './'` keeps every asset URL relative, so the build works from any
// sub-path (GitHub Pages project sites included) with no configuration.
export default defineConfig({
  base: './',
  plugins: [react()],
  worker: { format: 'es' },
  build: { target: 'es2022', chunkSizeWarningLimit: 900 },
  preview: { headers },
  test: {
    include: ['tests/engine/**/*.test.ts'],
    testTimeout: 120_000,
    coverage: { provider: 'v8', include: ['src/engine/**'], reporter: ['text'] },
  },
})
