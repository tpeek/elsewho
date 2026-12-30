/**
 * What a visitor's browser experiences, measured on the production build.
 *
 *   npm run build && npm run perf
 */
import { spawn } from 'node:child_process'
import { chromium } from '@playwright/test'

const PORT = 4180
const server = spawn('npx', ['vite', 'preview', '--port', String(PORT), '--strictPort'], {
  stdio: 'ignore',
})
const url = `http://localhost:${PORT}/`
for (let i = 0; i < 50; i++) {
  try {
    await fetch(url)
    break
  } catch {
    await new Promise((r) => setTimeout(r, 100))
  }
}
const mid = (a) => [...a].sort((x, y) => x - y)[a.length >> 1]
const p95 = (a) => [...a].sort((x, y) => x - y)[Math.floor(a.length * 0.95)]
const say = (k, v) => console.log(k.padEnd(48), v)
const browser = await chromium.launch()
try {
  for (const slow of [1, 4]) {
    const shell = []
    const first = []
    for (let i = 0; i < 5; i++) {
      const page = await (
        await browser.newContext({ viewport: { width: 1360, height: 900 } })
      ).newPage()
      const cdp = await page.context().newCDPSession(page)
      if (slow > 1) await cdp.send('Emulation.setCPUThrottlingRate', { rate: slow })
      const t = Date.now()
      await page.goto(url, { waitUntil: 'commit' })
      await page.waitForSelector('.top')
      shell.push(Date.now() - t)
      await page.waitForSelector('article.post')
      first.push(Date.now() - t)
      await page.context().close()
    }
    say(
      `${slow > 1 ? `page thread slowed ${slow}×: ` : ''}page frame / first post`,
      `${mid(shell)} ms / ${mid(first)} ms (median of 5)`,
    )
  }
  const page = await (
    await browser.newContext({ viewport: { width: 1360, height: 900 } })
  ).newPage()
  const cdp = await page.context().newCDPSession(page)
  await cdp.send('Performance.enable')
  const heap = async () => {
    await cdp.send('HeapProfiler.collectGarbage')
    const { metrics } = await cdp.send('Performance.getMetrics')
    const of = (n) => metrics.find((m) => m.name === n).value
    return `${(of('JSHeapUsedSize') / 1e6).toFixed(1)} MB, ${of('Nodes')} nodes`
  }
  await page.goto(url)
  await page.waitForSelector('article.post')
  say('page memory on arrival', await heap())
  await page.evaluate(() => {
    window.frames_ = []
    let last = performance.now()
    const f = (t) => {
      window.frames_.push(t - last)
      last = t
      requestAnimationFrame(f)
    }
    requestAnimationFrame(f)
  })
  for (let i = 0; i < 120; i++) {
    await page.mouse.wheel(0, 700)
    await page.waitForTimeout(60)
  }
  const frames = await page.evaluate(() => window.frames_.slice(5))
  const depth = await page.evaluate(() => Math.round(scrollY))
  say(
    `frame time over ${depth.toLocaleString('en')} px of scrolling`,
    `median ${mid(frames).toFixed(1)} ms, p95 ${p95(frames).toFixed(1)} ms`,
  )
  say('page memory after scrolling', await heap())
  const open = []
  for (let i = 0; i < 40; i++) {
    const id = 1 + ((i * 48_271_973) % 2_000_000_000)
    open.push(
      await page.evaluate(
        (n) =>
          new Promise((done) => {
            const t = performance.now()
            location.hash = `#/person/${n}`
            const look = () =>
              document.querySelector('.hero h1') &&
              location.hash.endsWith(`/${n}`) &&
              document
                .querySelector('.hero a[href*="/friends"]')
                ?.getAttribute('href')
                .includes(`/${n}/`)
                ? done(performance.now() - t)
                : requestAnimationFrame(look)
            look()
          }),
        id,
      ),
    )
  }
  say(
    'open a profile nobody has opened before',
    `median ${mid(open).toFixed(0)} ms, p95 ${p95(open).toFixed(0)} ms (40 people)`,
  )
  say('page memory after 40 profiles', await heap())
} finally {
  await browser.close()
  server.kill()
}
