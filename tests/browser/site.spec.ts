import { expect, test } from '@playwright/test'
import { open, PAGES } from '../pages'

test('every page has a heading, a title and no errors', async ({ page }) => {
  test.setTimeout(120_000)
  const errors: string[] = []
  page.on('pageerror', (e) => errors.push(e.message))
  page.on('console', (m) => {
    if (m.type() === 'error') errors.push(m.text())
  })
  page.on('response', (r) => {
    if (r.status() >= 400) errors.push(`${r.status()} ${r.url()}`)
  })
  await page.goto('/')
  await expect(page.locator('html')).toHaveAttribute('lang', /\S/)
  await expect(page.locator('meta[name=description]')).toHaveAttribute('content', /\S/)
  await expect(page.locator('meta[name=viewport]')).toHaveAttribute('content', /width=device-width/)
  for (const path of PAGES) {
    await open(page, path)
    await expect.soft(page.getByRole('heading', { level: 1 }), path || 'home').toHaveCount(1)
    await expect.soft(page).toHaveTitle(/\S/)
  }
  expect(errors).toEqual([])
})

test('the first stop of the keyboard can be seen', async ({ page, browserName }) => {
  await open(page, 'about')
  await page.keyboard.press(
    browserName === 'webkit' && process.platform === 'darwin' ? 'Alt+Tab' : 'Tab',
  )
  const target = page.locator(':focus-visible')
  await expect(target).toBeInViewport()
  expect(
    await target.evaluate((el) => {
      const s = getComputedStyle(el)
      return (s.outlineStyle !== 'none' && parseFloat(s.outlineWidth) > 0) || s.boxShadow !== 'none'
    }),
  ).toBe(true)
})

test('a shared link has a picture and a title', async ({ page, request }) => {
  await page.goto('/')
  const tag = (name: string) => page.locator(`meta[property="og:${name}"]`)
  await expect(tag('title')).toHaveAttribute('content', /\S/)
  await expect(tag('description')).toHaveAttribute('content', /\S/)
  // Sites that show previews accept only a full address.
  const image = (await tag('image').getAttribute('content')) ?? ''
  expect(image).toMatch(/^https:\/\/.+\/link-preview\.jpg$/)
  const file = await request.get('/link-preview.jpg')
  expect(file.headers()['content-type']).toBe('image/jpeg')
  // Some chat apps ignore pictures over 300 kB.
  expect((await file.body()).length).toBeLessThan(300_000)
  const size = await page.evaluate(async () => {
    const i = new Image()
    i.src = '/link-preview.jpg'
    await i.decode()
    return [i.naturalWidth, i.naturalHeight].map(String)
  })
  expect(size).toEqual([
    await tag('image:width').getAttribute('content'),
    await tag('image:height').getAttribute('content'),
  ])
})

/* Regression: between a phone and a desktop the name had 111 pixels, one word to a line. */
test('a name has room at every width', async ({ page }) => {
  await page.goto('/#/person/130652870')
  const name = page.locator('.hero-name')
  await expect(name).toBeVisible()
  for (const width of [340, 561, 640, 780, 1100]) {
    await page.setViewportSize({ width, height: 800 })
    const box = (await name.boundingBox())!
    expect(box.width, `${width} wide`).toBeGreaterThan(190)
    expect(box.height, `${width} wide`).toBeLessThan(190)
  }
})
