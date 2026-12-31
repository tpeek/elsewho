/**
 * How soon a reader meets the same line of the library twice.
 *
 *   npm run repetition                    everything, about a minute
 *   npm run repetition -- world           one part: world, feed, people or comments
 *   npm run repetition -- lines           the lines people see most
 *
 * "Same line" counts two posts made from one template as a repeat even when the
 * words differ, so it is stricter than what a reader would notice. "Same words"
 * compares the finished text without case, punctuation or emoji.
 */
import {
  localDayIndex,
  postsOnDay,
  postWindow,
  seatOf,
  streamTier,
  type PostRef,
} from '../src/engine/activity'
import { POPULATION } from '../src/engine/config'
import { contentOf, plainText } from '../src/engine/content/compose'
import { commentsAt } from '../src/engine/conversations'
import { viralPost } from '../src/engine/engagement'
import { homeFeed } from '../src/engine/feed'
import { hash2, within } from '../src/engine/hash'
import { ZONES } from '../src/engine/partition'

const NOW = Date.UTC(2026, 11, 28, 15)
const DAY = 86_400_000
/** One post every nine seconds or so for an hour. */
const HOUR = 400
const parts = process.argv.slice(2)
const wants = (part: string): boolean => (parts.length ? parts.includes(part) : part !== 'lines')

const line = (r: PostRef): string => contentOf(r).line
const bare = (text: string): string =>
  plainText(text)
    .toLowerCase()
    .replace(/[^\p{L}\p{N} ]/gu, '')
    .replace(/\s+/g, ' ')
    .trim()
const words = (r: PostRef): string => bare(contentOf(r).text)
/** Captions such as "No filter." are meant to be short and shared. */
const written = (r: PostRef): boolean =>
  !['photo', 'meme', 'article'].includes(contentOf(r).category)
const pct = (x: number): string => `${(100 * x).toFixed(1)}%`

/** Share of posts whose key already came up among the `back` before them. */
function repeats(refs: PostRef[], key: (r: PostRef) => string, back = refs.length): number {
  const last = new Map<string, number>()
  let n = 0
  refs.forEach((r, i) => {
    const before = last.get(key(r))
    if (before !== undefined && i - before <= back) n++
    last.set(key(r), i)
  })
  return refs.length ? n / refs.length : 0
}
const mean = (xs: number[]): number => xs.reduce((a, x) => a + x, 0) / xs.length
const row = (name: string, sets: PostRef[][], back?: number): void =>
  console.log(
    name.padEnd(44),
    pct(mean(sets.map((x) => repeats(x, line, back)))).padStart(7),
    pct(mean(sets.map((x) => repeats(x, words, back)))).padStart(11),
  )

const world = (sessions: number, size: number): PostRef[][] =>
  Array.from({ length: sessions }, (_, s) => {
    const now = NOW - s * 37.3 * DAY
    const w = postWindow(now - DAY, now)
    return Array.from({ length: size }, (_, i) =>
      w.at(within(hash2(0x3ade68b1, s, i), w.total)),
    ).filter(written)
  })

console.log(
  'Posts that repeat an earlier one'.padEnd(44),
  'line'.padStart(7),
  'same words'.padStart(11),
)
if (wants('world')) {
  const sets = world(8, HOUR)
  row(`${HOUR} posts from the world`, sets)
  const by = new Map<string, { n: number; again: number }>()
  for (const s of sets) {
    const had = new Set<string>()
    for (const r of s) {
      const { category, line: l } = contentOf(r)
      const b = by.get(category) ?? { n: 0, again: 0 }
      b.n++
      if (had.has(l)) b.again++
      had.add(l)
      by.set(category, b)
    }
  }
  const total = sets.flat().length
  for (const [k, v] of [...by].sort((a, b) => b[1].n - a[1].n))
    console.log(
      `  ${k}`.padEnd(30),
      `${pct(v.n / total)} of posts`.padStart(13),
      pct(v.again / v.n).padStart(7),
    )
}
if (wants('feed')) {
  row(
    `${HOUR} posts of the home feed`,
    [0, 1, 2].map((s) => {
      const now = NOW - s * 37.3 * DAY
      const refs: PostRef[] = []
      for (let before = now; refs.length < HOUR;) {
        const page = homeFeed(now, before, 10, null)
        refs.push(...page.refs)
        before = page.cursor
      }
      return refs.slice(0, HOUR).filter(written)
    }),
  )
}
if (wants('people')) {
  const today = localDayIndex(NOW, 0) - 1
  /** The last forty posts of people whose posting tier is in [low, high]. */
  const lastPosts = (low: number, high: number, count: number, back: number): PostRef[][] => {
    const people: PostRef[][] = []
    for (let i = 0; people.length < count; i++) {
      const slot = within(hash2(0x5f356495, i, 1), POPULATION)
      const seat = seatOf(slot)
      const tier = streamTier(seat.stream)
      if (tier < low || tier > high) continue
      const refs: PostRef[] = []
      for (let e = today; e > today - back && refs.length < 40; e--)
        refs.unshift(...postsOnDay(slot, seat, e))
      if (refs.length >= 20) people.push(refs.slice(-40))
    }
    return people
  }
  for (const [who, people] of [
    ['posts most days', lastPosts(3, 6, 200, 200)],
    ['posts now and then', lastPosts(1, 2, 200, 4000)],
  ] as const) {
    console.log(`one person who ${who}`)
    row(
      '  their last 40 posts',
      people.map((x) => x.filter(written)),
    )
    row(
      '  within 10 posts',
      people.map((x) => x.filter(written)),
      10,
    )
    row(
      '  posts about hobbies and work',
      people.map((x) => x.filter((r) => ['hobby', 'work'].includes(contentOf(r).category))),
    )
  }
}
if (wants('comments')) {
  /* Somebody opens eight viral posts in a row and reads the first ten strangers under each. */
  const POSTS = 8
  const zones = ZONES.filter((z) => z.blocks > 60_000)
  const today = localDayIndex(NOW, 0)
  const tally = [0, 1].map(() => Array.from({ length: POSTS }, () => ({ n: 0, again: 0 })))
  for (let s = 0; s < 60; s++) {
    const met = new Set<string>()
    for (let p = 0; p < POSTS; p++) {
      const zone = zones[within(hash2(0x2b1c6a5d, s, p), zones.length)].idx
      const ref = viralPost(zone, today - 2 - (s % 9), within(hash2(0x51d3e7f9, s, p), 12))
      if (!ref) continue
      const threads = commentsAt(ref, NOW, 0, 40).items.filter((x) => x.tie === 'crowd')
      const read = threads
        .slice(0, 10)
        .flatMap((x) => [x, ...x.replies].map((y, i) => [Math.min(i, 1), bare(y.text)] as const))
      for (const [answer, text] of read) {
        tally[answer][p].n++
        if (met.has(text)) tally[answer][p].again++
      }
      read.forEach(([, text]) => met.add(text))
    }
  }
  console.log('strangers under viral posts, seen before by the 2nd, 5th and 8th post')
  for (const [i, name] of ['comments', 'answers'].entries())
    console.log(
      `  ${name}`.padEnd(44),
      [1, 4, 7].map((p) => pct(tally[i][p].again / tally[i][p].n).padStart(7)).join(''),
    )
}
if (wants('lines')) {
  const seen = new Map<string, { n: number; category: string }>()
  const all = world(4, 1000).flat()
  for (const r of all) {
    const { line: l, category } = contentOf(r)
    const x = seen.get(l) ?? { n: 0, category }
    x.n++
    seen.set(l, x)
  }
  console.log('\nLines seen most, per thousand posts')
  for (const [k, v] of [...seen].sort((a, b) => b[1].n - a[1].n).slice(0, 60))
    console.log(
      ((1000 * v.n) / all.length).toFixed(1).padStart(5),
      v.category.padEnd(15),
      k.slice(0, 110),
    )
}
