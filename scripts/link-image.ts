/**
 * Draw public/link-preview.jpg, the picture shown when someone shares a link to
 * the site. The faces are members, spread evenly over the world. Needs Chromium.
 */
import { readFileSync } from 'node:fs'
import { chromium } from '@playwright/test'
import { capital, PEOPLE } from '../src/app/format'
import { dayNumber, yearsBetween } from '../src/engine/calendar'
import { POPULATION } from '../src/engine/config'
import { getMember } from '../src/engine/family'
import { avatarSvg } from '../src/engine/visuals/avatar'
import { portraitOn } from '../src/engine/visuals/portrait'

const WIDTH = 1200
const HEIGHT = 630
const DAY = dayNumber(2027, 1, 1)
const COLUMNS = 5
const ROWS = 5

const file = (path: string): Buffer => readFileSync(new URL(path, import.meta.url))
const data = (type: string, content: Buffer | string): string =>
  `data:${type};base64,${Buffer.from(content).toString('base64')}`

/** Adults who show their face rather than a cat or a sunset. */
function faces(count: number): string[] {
  const out: string[] = []
  for (let i = 0; out.length < count; i++) {
    const m = getMember(Math.floor((POPULATION / count) * ((i * 0.618034 * count) % count)))
    const portrait = portraitOn(m, DAY)
    if (m.joined > DAY || yearsBetween(m.birth, DAY) < 21 || portrait.age < 21) continue
    if (portrait.kind === 'face') out.push(data('image/svg+xml', avatarSvg(portrait)))
  }
  return out
}

const font = data(
  'font/woff2',
  file(
    '../node_modules/@fontsource-variable/schibsted-grotesk/files/schibsted-grotesk-latin-wght-normal.woff2',
  ),
)
const logo = data('image/svg+xml', file('../public/favicon.svg'))
const wall = faces(COLUMNS * ROWS)
  .map((src) => `<img src="${src}" alt="">`)
  .join('')

const html = `<!doctype html><meta charset="utf-8"><style>
@font-face { font-family: G; src: url(${font}); font-weight: 400 900 }
* { box-sizing: border-box; margin: 0 }
body { width: ${WIDTH}px; height: ${HEIGHT}px; overflow: hidden; background: #0d4f4a; color: #fff;
  font: 400 34px/1.35 G; letter-spacing: -0.01em }
.text { position: absolute; inset: 0 auto 0 0; width: 610px; padding: 0 0 0 64px;
  display: flex; flex-direction: column; justify-content: center }
.name { display: flex; align-items: center; gap: 16px; font-size: 44px; font-weight: 800; letter-spacing: -0.03em }
.name img { width: 60px; border-radius: 15px; outline: 2px solid rgb(255 255 255 / 22%) }
h1 { margin: 34px 0 22px; font-size: 67px; line-height: 1.04; font-weight: 800; letter-spacing: -0.035em }
h1 b { font-weight: inherit; color: #f2b233 }
p { color: #cfe3df }
.wall { position: absolute; left: 668px; top: 50%; width: 700px; transform: translateY(-50%) rotate(-6deg);
  display: grid; grid-template-columns: repeat(${COLUMNS}, 1fr); gap: 16px }
.wall img { width: 100%; aspect-ratio: 1; border-radius: 50% }
</style>
<div class="wall">${wall}</div>
<div class="text">
  <div class="name"><img src="${logo}" alt="">elsewho</div>
  <h1>${capital(PEOPLE)}<br>strangers,<br><b>none of them real</b></h1>
  <p>A social network your browser makes up as you look.</p>
</div>`

const browser = await chromium.launch()
try {
  const page = await browser.newPage({ viewport: { width: WIDTH, height: HEIGHT } })
  await page.setContent(html)
  await page.evaluate(async () => {
    await document.fonts.ready
    await Promise.all([...document.images].map((i) => i.decode()))
  })
  const path = new URL('../public/link-preview.jpg', import.meta.url).pathname
  await page.screenshot({ path, type: 'jpeg', quality: 88 })
  console.log('Wrote', path)
} finally {
  await browser.close()
}
