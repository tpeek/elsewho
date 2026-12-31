import { expect, test } from '@playwright/test'

/**
 * What a first visit loads, unpacked. The template's budget is 30 requests,
 * 1 MiB and 200 KiB of scripts. Elsewho has no server, so the world itself is
 * code: the page and the engine each get a budget of their own. The words of
 * comments are a third part. Here it is held back until a post can be read, so
 * the first budgets are what a reader really waits for. The three parts share
 * 1,040 KiB: room given to one is taken from another.
 */
const budgets = {
  requests: 12,
  bytes: 1024 * 1024,
  pageScript: 400 * 1024,
  engine: 496 * 1024,
  comments: 144 * 1024,
}

test('the first load stays within its budget', async ({ page, browserName }, info) => {
  test.skip(browserName !== 'chromium', 'Measure once, in Chromium')
  const totals = { requests: 0, bytes: 0, pageScript: 0, engine: 0, comments: 0 }
  const sizes: Promise<void>[] = []
  page.context().on('response', (r) => {
    if (!r.url().startsWith('http')) return
    const later = r.url().includes('/later-')
    if (!later) totals.requests++
    sizes.push(
      r.body().then((b) => {
        if (later) totals.comments += b.length
        else totals.bytes += b.length
        if (r.url().includes('engine.worker')) totals.engine += b.length
        else if (r.url().endsWith('.js') && !later) totals.pageScript += b.length
      }),
    )
  })
  let release = () => {}
  const read = new Promise<void>((resolve) => (release = resolve))
  await page.context().route('**/later-*.js', async (route) => {
    await read
    await route.continue()
  })
  await page.goto('/')
  await expect(page.locator('article.post').first()).toBeVisible()
  await Promise.all(sizes)
  expect(totals.comments, 'a post can be read without the words of comments').toBe(0)
  const comments = page.waitForResponse('**/later-*.js')
  release()
  await comments
  await Promise.all(sizes)
  await info.attach('initial load', {
    body: JSON.stringify({ totals, budgets }),
    contentType: 'application/json',
  })
  expect(totals.engine, 'the engine was measured').toBeGreaterThan(0)
  expect(totals.comments, 'the comments were measured').toBeGreaterThan(0)
  for (const key of Object.keys(budgets) as (keyof typeof budgets)[])
    expect.soft(totals[key], key).toBeLessThanOrEqual(budgets[key])
})
