import { expect, test, type Page } from '@playwright/test'
import { compact } from '../../src/app/format'

const number = (s: string | null): number => Number((s ?? '').replace(/[^\d]/g, ''))
const total = async (page: Page): Promise<number> =>
  number(await page.getByTestId('total-posts').textContent())

/** Fail a test on any uncaught error, and on any request to another host. */
test.beforeEach(async ({ page, baseURL }) => {
  page.on('pageerror', (e) => {
    throw e
  })
  page.on('request', (r) => {
    if (![baseURL!, 'data:', 'blob:'].some((from) => r.url().startsWith(from)))
      throw new Error(`Unexpected request to ${r.url()}`)
  })
})

/** Somebody about to click is already moving the pointer, which holds the live feed still. */
const point = (page: Page): Promise<void> => page.mouse.move(500, 500, { steps: 2 })

test('the feed fills, counts upwards and leads to people', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('article.post').first()).toBeVisible()
  const before = await total(page)
  await expect.poll(() => total(page)).toBeGreaterThan(before + 1000)
  await point(page)
  const author = page.locator('article.post').first().locator('.post-by b')
  const name = await author.textContent()
  await author.click()
  await expect(page.locator('h1')).toHaveText(name!)
  await page.goBack()
  await expect(page.locator('article.post').first()).toBeVisible()
})

// Regression: a post that arrived during a click pushed the target away, and nothing opened.
test('the live feed holds still under a click, then catches up', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('article.post').first()).toBeVisible()
  await point(page)
  const author = page.locator('article.post').first().locator('.post-by b')
  const name = await author.textContent()
  await author.hover()
  await page.mouse.down()
  await expect(page.locator('.pill')).toBeVisible()
  await page.mouse.up()
  await expect(page.locator('h1')).toHaveText(name!)
  await page.goBack()
  await expect(page.locator('article.post').first()).toBeVisible()
  await expect(page.locator('.pill')).toBeHidden()
  await expect(author).not.toHaveText(name!)
})

test('scrolling keeps only nearby posts in the document', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('article.post').first()).toBeVisible()
  for (let i = 0; i < 12; i++) {
    await page.mouse.wheel(0, 2500)
    await page.waitForTimeout(150)
  }
  await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(6000)
  expect(await page.locator('article.post').count()).toBeLessThan(22)
})

test('a link to a person gives everyone the same person', async ({ browser }) => {
  const read = async () => {
    const page = await (await browser.newContext()).newPage()
    await page.goto('/#/person/7654321/friends?at=2024-05-01T12:00:00Z')
    await expect(page.locator('.people-grid .person-row').first()).toBeVisible()
    return page.locator('.profile').innerText()
  }
  const [a, b] = await Promise.all([read(), read()])
  expect(a).toBe(b)
  expect(a).toContain('Harsh Yadav')
})

test('friendship reads the same from both sides', async ({ page }) => {
  await page.goto('/#/person/7654321/friends?at=2024-05-01T12:00:00Z')
  const link = await page.locator('.quiet-link').nth(6).getAttribute('href')
  const [, a, b] = /between\/(\d+)\/(\d+)/.exec(link!)!
  const since = async (x: string, y: string) => {
    await page.goto(`/#/between/${x}/${y}`)
    const line = page.locator('.between > p')
    await expect(line).toContainText('since')
    return /since (\w+ \d+).*?(\d+) mutual/.exec((await line.textContent())!)!.slice(1)
  }
  expect(await since(a, b)).toEqual(await since(b, a))
})

test('a friendship that ended reads the same from both sides', async ({ page }) => {
  await page.goto('/#/person/7654321/friends?at=2026-12-28T12:00:00Z')
  const button = page.getByRole('button', { name: /No longer friends/ })
  const count = number(await button.textContent())
  await button.click()
  const rows = page.locator('.people-grid .person-row')
  await expect(rows).toHaveCount(Math.min(count, 30))
  await expect(rows.first()).toContainText(/Friends .* They (drifted apart|fell out|lost touch)/)
  const href = await page.locator('.quiet-link').first().getAttribute('href')
  const [, a, b] = /between\/(\d+)\/(\d+)/.exec(href!)!
  const told = async (x: string, y: string) => {
    await page.goto(`/#/between/${x}/${y}`)
    const line = page.locator('.between > p')
    await expect(line).toContainText('They')
    return /(from \w+ \d+ to|in) (\w+ \d+).*They ([^.]+)\./
      .exec((await line.textContent())!)!
      .slice(1)
  }
  expect(await told(a, b)).toEqual(await told(b, a))
})

test('two who fell out and made up are friends again on both pages', async ({ page }) => {
  await page.goto('/#/person/30654390/friends?at=2026-12-28T12:00:00Z')
  const button = page.getByRole('button', { name: /Made up/ })
  const count = number(await button.textContent())
  await button.click()
  const rows = page.locator('.people-grid .person-row')
  await expect(rows).toHaveCount(count)
  await expect(rows.first()).toContainText(/Friends since .* They fell out (in|and) .*made up in/)
  const href = await page.locator('.quiet-link').first().getAttribute('href')
  const [, a, b] = /between\/(\d+)\/(\d+)/.exec(href!)!
  const told = async (x: string, y: string) => {
    await page.goto(`/#/between/${x}/${y}`)
    const line = page.locator('.between > p')
    await expect(line).toContainText('made up')
    return /since \w+ \d+|They [^.]+\./g[Symbol.match]((await line.textContent())!)
  }
  expect(await told(a, b)).toEqual(await told(b, a))
})

test('a post is the same on the timeline and at its own address', async ({ page }) => {
  await page.goto('/#/person/7654321?at=2025-03-03T12:00:00Z')
  const card = page.locator('article.post').nth(1)
  const text = await card.locator('.post-text').textContent()
  const href = await card.locator('.post-by small a').getAttribute('href')
  await page.goto(`/${href}`)
  await expect(page.locator('article.post .post-text')).toHaveText(text!)
  await expect(page.getByText('Post number')).toBeVisible()
})

test('counts open into the people behind them', async ({ page }) => {
  await page.goto('/#/person/7654321?at=2025-03-03T12:00:00Z')
  const button = page.locator('.post-counts button[aria-label*="reactions"]').first()
  const n = number(await button.getAttribute('aria-label'))
  await button.click()
  await expect(page.locator('.who .person-row')).toHaveCount(Math.min(n, 12))
})

test('comments open into conversations, and the numbers add up', async ({ page }) => {
  await page.goto('/#/trending?at=2026-03-03T12:00:00Z')
  const post = page.locator('article.post').first()
  const button = post.locator('.post-counts button', { hasText: 'comments' })
  await button.click()
  const thread = post.locator('.thread')
  const more = thread.getByRole('button', { name: /^Show more comments/ })
  await more.click()
  await expect(thread.locator('> .comment')).toHaveCount(15)
  await expect(thread.locator('.replies .comment').first()).toBeVisible()
  // Replies count as comments, on the button as on the post.
  const link = await post.locator('.post-by small a').getAttribute('href')
  await page.goto(`/${link}`)
  await expect(more).toBeVisible()
  await expect(async () => {
    const shown = await thread.locator('.bubble').count()
    const left = number(await more.textContent())
    await expect(button).toHaveText(`${compact(shown + left)}comments`, { timeout: 500 })
  }).toPass()
})

test('a browser that refuses to start a worker shows the same world', async ({ page }) => {
  await page.addInitScript(() => {
    window.Worker = class {
      constructor() {
        throw new Error('No workers here')
      }
    } as unknown as typeof Worker
  })
  await page.goto('/#/trending?at=2026-03-03T12:00:00Z')
  const post = page.locator('article.post').first()
  const button = post.locator('.post-counts button', { hasText: 'comments' })
  await expect(button).toHaveText(/\dK?comments/)
  await button.click()
  await expect(post.locator('.thread .comment').first()).toBeVisible()
})

test('comments that fail to load can be asked for again', async ({ page }) => {
  let blocked = true
  await page
    .context()
    .route('**/later-*.js', (route) => (blocked ? route.abort() : route.continue()))
  await page.goto('/#/trending?at=2026-03-03T12:00:00Z')
  const post = page.locator('article.post').first()
  const button = post.locator('.post-counts button', { hasText: /comments/i })
  // The rest of the post is there, and nothing claims that nobody commented.
  await expect(post.locator('.post-counts button[aria-label*="reactions"]')).toBeVisible()
  await expect(button).toHaveText('Comments')
  await button.click()
  await expect(post.getByRole('alert')).toContainText('The comments didn’t load')
  blocked = false
  await post.getByRole('button', { name: 'Try again' }).click()
  await expect(post.locator('.thread .comment').first()).toBeVisible()
  await expect(button).toHaveText(/\dK?comments/)
})

test('the time machine takes the whole site into the past and back', async ({ page }) => {
  await page.goto('/#/time')
  await page.getByRole('button', { name: 'New Year 2012' }).click()
  await expect(page.getByTestId('clock')).toHaveClass(/past/)
  await expect(page.getByTestId('machine-time')).toContainText('2012')
  await expect.poll(() => total(page)).toBeLessThan(2e12)
  await page.getByRole('link', { name: 'Home', exact: true }).click()
  await expect(page.locator('article.post').first()).toBeVisible()
  // 7,654,321 opened the account in 2018.
  await page.goto('/#/person/7654321')
  await expect(page.getByRole('heading', { name: 'Harsh hasn’t joined yet' })).toBeVisible()
  await expect(page.locator('article.post')).toHaveCount(0)
  await page.getByRole('button', { name: 'Go to that day' }).click()
  await expect(page.getByRole('heading', { name: 'Harsh hasn’t joined yet' })).toHaveCount(0)
  await page.getByRole('button', { name: 'Return to now' }).click()
  await expect(page.getByTestId('clock')).not.toHaveClass(/past/)
})

test('time can be stopped and hurried', async ({ page }) => {
  await page.goto('/#/about')
  await expect(page.getByTestId('total-posts')).toBeVisible()
  await page.getByRole('button', { name: 'Pause the world' }).click()
  await page.waitForTimeout(400)
  const still = await page.getByTestId('clock').innerText()
  await page.waitForTimeout(1500)
  expect(await page.getByTestId('clock').innerText()).toBe(still)
  const before = await total(page)
  await page.getByRole('button', { name: /Change speed/ }).click()
  await page.getByRole('button', { name: /^1,000×/ }).click()
  await expect.poll(() => total(page)).toBeGreaterThan(before + 20_000_000)
})

/* Regression: a batch of live posts could reach back past the ones already shown. */
test('the live feed stays in order when time is hurried', async ({ page }) => {
  test.setTimeout(60_000)
  await page.goto('/')
  const times = page.locator('article.post .post-by time')
  await expect(times.first()).toBeVisible()
  const top = async () => (await times.first().getAttribute('datetime'))!
  await page.getByRole('button', { name: /Change speed/ }).click()
  await page.getByRole('button', { name: /^1,000×/ }).click()
  for (let round = 0; round < 2; round++) {
    const before = await top()
    // The feed takes a step every 6 s and skips a post older than the top one, so 12 s is a normal wait, not a slow one.
    await expect.poll(async () => (await top()) > before, { timeout: 22_000 }).toBe(true)
    const shown = await times.evaluateAll((all) => all.map((x) => (x as HTMLTimeElement).dateTime))
    expect(shown).toEqual([...shown].sort().reverse())
  }
})

test('filters describe what was searched and survive a reload', async ({ page }) => {
  await page.goto('/#/explore')
  const field = (name: string) => page.getByRole('combobox', { name, exact: true })
  await field('Country').selectOption({ label: 'Portugal' })
  await field('Age').selectOption({ label: '65 and over' })
  await expect(page.locator('.tile small').first()).toContainText('Portugal')
  for (const t of await page.locator('.tile small').allTextContents())
    expect(t).toContain('Portugal')
  await expect(page.getByTestId('explore-how')).toContainText('people match')
  await page.reload()
  await expect(field('Country')).toHaveValue(/\d+/)
  await expect(page.locator('.tile small').first()).toContainText('Portugal')
})

test('search takes a name, a person’s number or a post’s', async ({ page }) => {
  await page.goto('/')
  const box = page.getByRole('textbox', { name: 'Search by name or ID' })
  await box.fill('7,654,321')
  await box.press('Enter')
  await expect(page.locator('h1')).toHaveText('Harsh Yadav')
  await box.fill('9000000000000')
  await box.press('Enter')
  await expect(page.locator('.details').getByText('9,000,000,000,000')).toBeVisible()
  await box.fill('Sofia Rossi')
  await box.press('Enter')
  await expect(page.locator('.tile b').first()).toContainText('Sofia')
})

test('saved people stay saved, with news since the last visit', async ({ page }) => {
  await page.goto('/#/person/7654321?at=2025-03-03T12:00:00Z')
  await page.getByRole('button', { name: 'Save Harsh Yadav' }).click()
  await page.goto('/#/saved?at=2025-06-03T12:00:00Z')
  await page.reload()
  await expect(page.getByText('Harsh Yadav').first()).toBeVisible()
  await expect(page.locator('.news').first()).toContainText('new post')
})

test('a second of the world lists every post made in it', async ({ page }) => {
  await page.goto('/#/second/2026-06-01T12:00:00Z')
  const count = number(await page.getByTestId('second-total').textContent())
  expect(count).toBeGreaterThan(20_000)
  const last = page.getByRole('spinbutton')
  await last.fill(String(Math.ceil(count / 20)))
  await expect(page.locator('article.post').first()).toBeVisible()
  await expect(page.locator('article.post')).toHaveCount(count % 20 || 20)
})

test('statistics separate the simulated from the measured, and the benchmark runs', async ({
  page,
}) => {
  // Eight seconds of work by design, and a busy machine takes much longer to get there.
  test.slow()
  await page.goto('/')
  await expect(page.locator('article.post').first()).toBeVisible()
  await page.getByRole('link', { name: 'Statistics' }).click()
  const [simulated, materialized, rendered] = [0, 1, 2].map((i) =>
    page.getByTestId('stages').locator('.stat b').nth(i),
  )
  await expect.poll(async () => number(await simulated.textContent())).toBeGreaterThan(10_000)
  await expect.poll(async () => number(await materialized.textContent())).toBeGreaterThan(0)
  expect(number(await rendered.textContent())).toBeLessThan(40)
  await page.getByRole('button', { name: 'Run on one core' }).click()
  await expect(page.getByText(/objects made on one core/)).toBeVisible({ timeout: 60_000 })
  // Every kind has a result. How high it is depends on the machine: `npm run bench` is for that.
  const rates = await page.getByTestId('bench').locator('tbody td:last-child').allTextContents()
  expect(rates).toHaveLength(7)
  for (const rate of rates) expect(number(rate)).toBeGreaterThan(0)
})

test('the map opens a city', async ({ page }) => {
  await page.goto('/#/map')
  await expect(page.getByText('The busiest city right now')).toBeVisible()
  const box = (await page.locator('.map canvas').boundingBox())!
  // São Paulo, by longitude and latitude.
  await page.mouse.click(
    box.x + ((-46.6 + 180) / 360) * box.width,
    box.y + ((74 + 23.5) / 130) * box.height,
  )
  await expect(page.locator('.topic-head h2')).toHaveText('São Paulo')
})

test('addresses that lead nowhere say so', async ({ page }) => {
  await page.goto('/#/person/2000000001')
  await expect(page.getByRole('heading', { name: 'No such person' })).toBeVisible()
  await page.goto('/#/post/12-3-9999')
  await expect(page.getByRole('heading', { name: 'There’s no such post' })).toBeVisible()
  await page.goto('/#/nowhere')
  await expect(page.getByRole('heading', { name: 'Page not found' })).toBeVisible()
})
