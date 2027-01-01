import { AxeBuilder } from '@axe-core/playwright'
import { expect, test, type Page } from '@playwright/test'
import { MOMENT, open, PAGES } from '../pages'

const TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']
const fits = (page: Page): Promise<number> =>
  page.evaluate(() => document.documentElement.scrollWidth - innerWidth)

for (const colorScheme of ['light', 'dark'] as const) {
  test.describe(colorScheme, () => {
    test.beforeEach(async ({ page }) => {
      await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' })
      await page.clock.setFixedTime(MOMENT)
    })
    const scan = async (page: Page, state: string, within = 'html') => {
      const results = await new AxeBuilder({ page }).include(within).withTags(TAGS).analyze()
      await test.info().attach(state, {
        body: JSON.stringify(results),
        contentType: 'application/json',
      })
      const found = results.violations.map(
        (v) =>
          `${v.id}: ${v.nodes.map((n) => `${n.target.join(' ')} (${n.any[0]?.message ?? n.failureSummary})`).join(' | ')}`,
      )
      expect.soft(found, state).toEqual([])
      expect.soft(await fits(page), `${state}: wider than the screen`).toBeLessThanOrEqual(0)
    }
    for (const path of PAGES)
      test(path || 'home', async ({ page }) => {
        await open(page, path)
        await scan(page, 'initial')
      })
    test('open menus', async ({ page }) => {
      await open(page, 'about')
      await page.getByRole('button', { name: /Change speed/ }).click()
      // The menu lies over the page, so only the menu itself is judged.
      await scan(page, 'speed menu', '.strip')
      await page.getByRole('button', { name: /^10×/ }).click()
      await scan(page, 'hurried')
      const more = page.getByRole('button', { name: 'More' })
      if (await more.isVisible()) {
        await more.click()
        await scan(page, 'more')
      }
    })
    /* Regression: white on pale grey while the mouse was still on the button. */
    test('former friends', async ({ page }) => {
      await open(page, 'person/7654321/friends')
      await page.getByRole('button', { name: /No longer friends/ }).click()
      await expect(page.getByText(/They (drifted apart|fell out)/).first()).toBeVisible()
      await scan(page, 'pressed, with the mouse on it')
    })
    test('another moment', async ({ page }) => {
      await open(page, 'person/7654321?at=2015-06-01T12:00:00Z')
      await scan(page, 'in the past')
    })
  })
}

for (const path of PAGES)
  test(`${path || 'home'} in forced colors`, async ({ page }) => {
    await page.emulateMedia({ forcedColors: 'active' })
    await page.clock.setFixedTime(MOMENT)
    await open(page, path)
    await expect(page.locator('main')).toBeVisible()
    expect(await fits(page)).toBeLessThanOrEqual(0)
  })
