import { defineConfig, devices } from '@playwright/test'

const port = Number(process.env.TEST_PORT || 48323)
const baseURL = `http://127.0.0.1:${port}`
const preview = `npx vite preview --host 127.0.0.1 --port ${port} --strictPort`

/** Browser tests run against the production build, served as static files. */
export default defineConfig({
  testDir: 'tests',
  testMatch: '**/*.spec.ts',
  fullyParallel: true,
  workers: process.env.CI ? 2 : 4,
  timeout: 45_000,
  expect: { timeout: 15_000 },
  reporter: [['list']],
  use: { baseURL, trace: 'retain-on-failure', screenshot: 'only-on-failure' },
  webServer: {
    // PREVIEW_ROOT serves a finished build from elsewhere, for visual comparisons.
    command: process.env.PREVIEW_ROOT
      ? `${preview} --outDir ${process.env.PREVIEW_ROOT}`
      : `npx vite build && ${preview}`,
    url: baseURL,
    timeout: 90_000,
  },
  projects: [
    ...(['chromium', 'firefox', 'webkit'] as const).map((browserName) => ({
      name: browserName,
      use: { browserName, viewport: { width: 1360, height: 900 } },
      testMatch: '**/browser/*.spec.ts',
      testIgnore: '**/phone.spec.ts',
    })),
    { name: 'phone', use: { ...devices['Pixel 7'] }, testMatch: '**/browser/phone.spec.ts' },
    ...[1280, 320].map((width) => ({
      name: `axe-${width}`,
      use: { viewport: { width, height: 800 } },
      testMatch: '**/accessibility/*.spec.ts',
    })),
  ],
})
