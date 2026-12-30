import { expect, test } from '@playwright/test'
import { MOMENT, open } from '../pages'

for (const [name, path] of [
  ['about', 'about'],
  ['person', 'person/7654321'],
  ['statistics', 'stats'],
] as const)
  test(name, async ({ page }) => {
    await page.clock.setFixedTime(MOMENT)
    await open(page, path)
    await expect(page).toHaveScreenshot(`${name}.png`, { animations: 'disabled' })
  })
