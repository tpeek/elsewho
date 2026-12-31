/**
 * Measures mean reactions, comments and shares per post on random samples of
 * the timeline. RATES in engagement.ts are tuned until 2026 matches TARGETS;
 * the per-year means printed here are pasted into data/calibration.ts so the
 * dashboard can turn exact post counts into engagement totals.
 *
 *   npm run calibrate -- <posts per year> <seed> <year> [year ...]
 */
import { postWindow } from '../src/engine/activity'
import { countsOf } from '../src/engine/live'
import { commentTimes } from '../src/engine/conversations'
import { momentsOf } from '../src/engine/engagement'
import { Rng } from '../src/engine/hash'

const n = Number(process.argv[2] ?? 700)
const r = new Rng(Number(process.argv[3] ?? 1))
const years = process.argv.slice(4).map(Number)
for (const year of years.length ? years : [2026]) {
  const w = postWindow(Date.UTC(year, year === 2009 ? 2 : 0, 2), Date.UTC(year, 11, 31))
  const sum = { reactions: 0, comments: 0, shares: 0, sq: 0, zero: 0 }
  for (let i = 0; i < n; i++) {
    const ref = w.at(Math.floor(r.f() * w.total))
    const c = countsOf({ ...momentsOf(ref), crowd: null }, commentTimes(ref), Infinity)
    sum.reactions += c.reactions
    sum.comments += c.comments
    sum.shares += c.shares
    sum.sq += c.reactions ** 2
    if (c.reactions === 0) sum.zero++
  }
  const mean = sum.reactions / n
  console.log(
    [
      year,
      n,
      mean.toFixed(3),
      Math.sqrt((sum.sq / n - mean ** 2) / n).toFixed(3),
      (sum.comments / n).toFixed(3),
      (sum.shares / n).toFixed(3),
      (sum.zero / n).toFixed(2),
    ].join('\t'),
  )
}
