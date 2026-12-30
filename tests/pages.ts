import type { Page } from '@playwright/test'

/** One address of every kind of page. Add a line here when the site gains a page. */
export const PAGES = [
  '',
  'explore',
  'search/maria',
  'people',
  'trending',
  'map',
  'country/VN',
  'topic/w2972.1',
  'community/1.97.5',
  'between/7654321/1272634565',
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

/** A moment that never changes, so a finding can be looked at again. */
export const MOMENT = new Date('2026-12-28T15:00:00Z')

/** Open a page and wait until the engine has filled it. */
export async function open(page: Page, path: string): Promise<void> {
  await page.goto(`/#/${path}`)
  await page.locator('main h1').waitFor()
  await page.locator('.skeleton').first().waitFor({ state: 'detached' })
}
