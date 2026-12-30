import { expect, test } from '@playwright/test'

const PAGES = [
  '',
  'explore',
  'people',
  'trending',
  'map',
  'stats',
  'time',
  'saved',
  'about',
  'person/7654321',
  'person/7654321/about',
  'person/7654321/friends',
  'person/7654321/life',
  'second',
]

for (const half of [0, 1]) {
  test(`no page is wider than the phone (${half + 1} of 2)`, async ({ page }) => {
    for (const path of PAGES.filter((_, i) => i % 2 === half)) {
      await page.goto(`/#/${path}`)
      await expect(page.locator('main .card').first()).toBeVisible()
      await page.waitForTimeout(500)
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth - innerWidth),
        path || 'home',
      ).toBeLessThanOrEqual(0)
    }
  })
}

test('everything is reachable by thumb', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('article.post').first()).toBeVisible()
  const tabs = page.locator('nav.tabs')
  await tabs.getByRole('link', { name: 'Trending' }).tap()
  await expect(page.getByRole('heading', { name: 'Trending' })).toBeVisible()
  await tabs.getByRole('button', { name: 'More' }).tap()
  await page.getByRole('dialog').getByRole('link', { name: 'Time machine' }).tap()
  await expect(page.getByRole('heading', { name: 'Time machine' })).toBeVisible()
  for (const b of await tabs.locator('a, button').all())
    expect((await b.boundingBox())!.height).toBeGreaterThanOrEqual(44)
})
