import { expect, test } from '@playwright/test'

/**
 * What a first visit loads, unpacked. The template's budget is 30 requests,
 * 1 MiB and 200 KiB of scripts. Elsewho has no server, so the world itself is
 * code: the page and the engine each get a budget of their own.
 */
const budgets = { requests: 12, bytes: 1024 * 1024, pageScript: 400 * 1024, engine: 512 * 1024 }

test('the first load stays within its budget', async ({ page, browserName }, info) => {
  test.skip(browserName !== 'chromium', 'Measure once, in Chromium')
  const totals = { requests: 0, bytes: 0, pageScript: 0, engine: 0 }
  const sizes: Promise<void>[] = []
  page.context().on('response', (r) => {
    if (!r.url().startsWith('http')) return
    totals.requests++
    sizes.push(
      r.body().then((b) => {
        totals.bytes += b.length
        if (r.url().includes('engine.worker')) totals.engine += b.length
        else if (r.url().endsWith('.js')) totals.pageScript += b.length
      }),
    )
  })
  await page.goto('/')
  await expect(page.locator('article.post').first()).toBeVisible()
  await Promise.all(sizes)
  await info.attach('initial load', {
    body: JSON.stringify({ totals, budgets }),
    contentType: 'application/json',
  })
  expect(totals.engine, 'the engine was measured').toBeGreaterThan(0)
  for (const key of Object.keys(budgets) as (keyof typeof budgets)[])
    expect.soft(totals[key], key).toBeLessThanOrEqual(budgets[key])
})
