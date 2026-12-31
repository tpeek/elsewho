/**
 * Throughput of the engine outside the browser, one thread.
 *
 *   npm run bench            all kinds, 2 s each
 *   npm run bench -- posts   one kind
 */
import { postsUpTo, postWindow } from '../src/engine/activity'
import { api } from '../src/engine/api'
import { bench, type BenchKind } from '../src/engine/bench'
import { later } from '../src/engine/later'

const now = Date.UTC(2026, 11, 28, 15)
const kinds = (
  process.argv[2]
    ? [process.argv[2]]
    : ['events', 'posts', 'profiles', 'friends', 'engagement', 'avatars', 'pictures']
) as BenchKind[]
for (const kind of kinds) {
  bench(kind, 400, now, 1)
  const c0 = process.cpuUsage()
  const r = bench(kind, 2000, now, 2)
  const cpu = process.cpuUsage(c0).user / 1000
  console.log(
    kind.padEnd(12),
    `${Math.round((r.made / r.ms) * 1000).toLocaleString('en')} per second`.padEnd(24),
    `${(cpu / r.made).toFixed(4)} ms CPU each`,
  )
}
if (!process.argv[2]) {
  const time = (name: string, n: number, f: (i: number) => unknown) => {
    const all: number[] = []
    for (let i = 0; i < n; i++) {
      const t = performance.now()
      f(i)
      all.push(performance.now() - t)
    }
    all.sort((a, b) => a - b)
    console.log(
      name.padEnd(34),
      `median ${all[n >> 1].toFixed(2)} ms`.padEnd(20),
      `p95 ${all[Math.floor(n * 0.95)].toFixed(2)} ms`,
    )
  }
  time('count every post since launch', 60, (i) => postsUpTo(now + i * 977))
  time('list one second of the world', 40, (i) =>
    postWindow(now + i * 1e7, now + i * 1e7 + 1000).at(5),
  )
  time('open a profile (cold)', 120, (i) => api.person(1 + ((i * 16_777_213) % 2_000_000_000), now))
  time('open a post with its counts (cold)', 120, (i) => {
    const key = api.randomPost(i, now)
    api.post(key, now)
    later.commentTimes(key)
  })
  time('build a page of the feed', 25, (i) => api.feed(now - i * 1e8, now - i * 1e8, 10, null))
}
