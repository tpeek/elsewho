import config from './playwright.config'

/** Advisory screenshots, compared with a baseline made on the same machine. */
export default {
  ...config,
  testDir: 'tests/visual',
  snapshotPathTemplate: '{testDir}/../../.visual/{projectName}/{arg}{ext}',
  projects: [375, 1280].map((width) => ({
    name: `visual-${width}`,
    use: { viewport: { width, height: 800 }, reducedMotion: 'reduce' as const },
  })),
}
