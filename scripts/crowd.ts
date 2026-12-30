/**
 * Measures what viral posts and public figures add on top of ordinary
 * engagement: total crowd reactions on one local day, for the whole world.
 *
 *   npx vite-node scripts/crowd.ts 2026-06-10
 */
import { postsOnDay, postSeed, seatOf, streamDayCount, STREAMS } from '../src/engine/activity'
import { LAUNCH_DAY } from '../src/engine/config'
import { contentOf } from '../src/engine/content/compose'
import { crowdOf, viralReach, viralSlots, viralPost } from '../src/engine/engagement'
import { Rng } from '../src/engine/hash'
import { followersOn, notablesOf } from '../src/engine/notables'
import { COUNTRIES, ZONES } from '../src/engine/partition'

const e =
  Math.floor(Date.parse(`${process.argv[2] ?? '2026-06-10'}T00:00:00Z`) / 86_400_000) - LAUNCH_DAY
let posts = 0
for (let s = 0; s < STREAMS; s++) posts += streamDayCount(s, e)
let viral = 0
for (const z of ZONES)
  for (let k = 0; k < viralSlots(z.idx); k++) {
    const p = viralPost(z.idx, e, k)
    if (p) viral += viralReach(z.idx, k, postSeed(p), e)
  }
const stars = COUNTRIES.flatMap((c) => notablesOf(c.idx))
  .map((n) => ({ n, f: followersOn(n, LAUNCH_DAY + e) }))
  .filter((x) => x.f > 0)
  .sort((a, b) => b.f - a.f)
const crowdFor = (slot: number) =>
  postsOnDay(slot, seatOf(slot), e).reduce(
    (a, p) => a + (crowdOf(p, contentOf(p).quality)?.reactions ?? 0),
    0,
  )
let top = 0
for (const s of stars.slice(0, 700)) top += crowdFor(s.n.slot)
const rest = stars.slice(700)
const r = new Rng(3)
let part = 0
for (let i = 0; i < 900; i++) part += crowdFor(rest[r.int(rest.length)].n.slot)
const fans = top + (part / 900) * rest.length
console.log(
  JSON.stringify({
    posts,
    publicFigures: stars.length,
    topFollowers: stars.slice(0, 5).map((s) => s.f),
    viral,
    fans,
    perPost: (viral + fans) / posts,
  }),
)
