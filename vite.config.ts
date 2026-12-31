import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'
import { headers } from './scripts/headers'

/** Where the site is published. Only link previews need it: they accept no relative addresses. */
const SITE = (process.env.SITE_URL || 'https://tpeek.github.io/elsewho').replace(/\/*$/, '/')
const linkPreview = {
  name: 'link-preview',
  transformIndexHtml: (html: string) =>
    html.replace('content="./link-preview.jpg"', `content="${SITE}link-preview.jpg"`),
}

// `base: './'` keeps every asset URL relative, so the build works from any
// sub-path (GitHub Pages project sites included) with no configuration.
export default defineConfig({
  base: './',
  plugins: [react(), linkPreview],
  worker: { format: 'es' },
  build: { target: 'es2022', chunkSizeWarningLimit: 900 },
  preview: { headers },
  test: {
    include: ['tests/engine/**/*.test.ts'],
    testTimeout: 120_000,
    coverage: { provider: 'v8', include: ['src/engine/**'], reporter: ['text'] },
  },
})
