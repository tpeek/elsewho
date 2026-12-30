import { pow } from './exact'
import { CALIBRATION_YEAR, DAY_MS, HORIZON_DAYS, LAUNCH_DAY, POPULATION, TARGETS } from './config'
import { Lru } from './cache'
import { CALENDARS, dayNumber, dayType, liftTable } from './calendar'
import {
  bucket,
  cumulative,
  hash1,
  hash2,
  namespace,
  permute,
  unit1,
  unpermute,
  hash3,
} from './hash'
import { BLOCK, COUNTRIES, ZONES, blockOf, zoneOfBlock } from './partition'

/**
 * The shared timeline.
 *
 * Every person belongs to exactly one *stream*: (time zone, birth class,
 * posting tier, chronotype). Within a stream, people are ordered by the day
 * they joined, and each holds K tickets per local day. On day `e`:
 *
 *   position = permute(key(stream, e), joined(e) * K, ticket)
 *   the ticket is a post  <=>  position < n(stream, e)
 *   its time              =    inverseDiurnal((position + 0.5) / n)
 *
 * Because the permutation is invertible, "what did this person post?" and
 * "who posted at this instant?" are the same table read in two directions.
 * Neither needs storage, and they cannot disagree.
 */

/* ------------------------------------------------------------ birth classes */

interface BirthClass {
  roles: number
  /** Birth years covered, [from, to). */
  from: number
  to: number
  /** Cumulative share of the class that has an account by (fractional) year. */
  join: [year: number, share: number][]
  tiers: number[]
  chrono: [early: number, day: number, night: number]
}

const OLD = [0.2, 0.26, 0.26, 0.15, 0.085, 0.035, 0.01]
const MID = [0.13, 0.21, 0.26, 0.2, 0.125, 0.055, 0.02]
const YNG = [0.09, 0.17, 0.25, 0.22, 0.15, 0.085, 0.035]

export const CLASSES: BirthClass[] = [
  {
    roles: 4,
    from: 1936,
    to: 1958,
    join: [
      [2009.17, 0.02],
      [2011, 0.07],
      [2013, 0.2],
      [2015, 0.36],
      [2017, 0.53],
      [2020, 0.78],
      [2023, 0.92],
      [2027, 0.985],
      [2036, 1],
    ],
    tiers: OLD,
    chrono: [0.5, 0.4, 0.1],
  },
  {
    roles: 6,
    from: 1958,
    to: 1971,
    join: [
      [2009.17, 0.02],
      [2011, 0.12],
      [2013, 0.3],
      [2015, 0.48],
      [2017, 0.64],
      [2020, 0.84],
      [2023, 0.94],
      [2027, 0.988],
      [2036, 1],
    ],
    tiers: OLD,
    chrono: [0.42, 0.45, 0.13],
  },
  {
    roles: 9,
    from: 1971,
    to: 1982,
    join: [
      [2009.17, 0.02],
      [2010, 0.1],
      [2011, 0.22],
      [2012, 0.36],
      [2013, 0.48],
      [2015, 0.66],
      [2018, 0.85],
      [2022, 0.95],
      [2027, 0.99],
      [2036, 1],
    ],
    tiers: MID,
    chrono: [0.34, 0.48, 0.18],
  },
  {
    roles: 12,
    from: 1982,
    to: 1990,
    join: [
      [2009.17, 0.02],
      [2010, 0.14],
      [2011, 0.3],
      [2012, 0.46],
      [2013, 0.59],
      [2015, 0.77],
      [2018, 0.91],
      [2022, 0.97],
      [2027, 0.992],
      [2036, 1],
    ],
    tiers: MID,
    chrono: [0.25, 0.5, 0.25],
  },
  {
    roles: 12,
    from: 1990,
    to: 1996,
    join: [
      [2009.17, 0.02],
      [2010, 0.13],
      [2011, 0.29],
      [2012, 0.45],
      [2013, 0.58],
      [2015, 0.77],
      [2018, 0.91],
      [2022, 0.97],
      [2027, 0.992],
      [2036, 1],
    ],
    tiers: YNG,
    chrono: [0.17, 0.48, 0.35],
  },
  {
    roles: 9,
    from: 1996,
    to: 2001,
    join: [
      [2009.6, 0.02],
      [2011, 0.14],
      [2012, 0.28],
      [2014, 0.55],
      [2016, 0.75],
      [2018, 0.87],
      [2021, 0.95],
      [2027, 0.992],
      [2036, 1],
    ],
    tiers: YNG,
    chrono: [0.14, 0.44, 0.42],
  },
  {
    roles: 7,
    from: 2001,
    to: 2006,
    join: [
      [2014.3, 0.02],
      [2015, 0.1],
      [2016, 0.24],
      [2018, 0.52],
      [2020, 0.76],
      [2022, 0.9],
      [2024, 0.96],
      [2027, 0.99],
      [2036, 1],
    ],
    tiers: YNG,
    chrono: [0.13, 0.42, 0.45],
  },
  {
    roles: 4,
    from: 2006,
    to: 2011,
    join: [
      [2019.3, 0.03],
      [2020, 0.13],
      [2021, 0.28],
      [2022, 0.45],
      [2023, 0.62],
      [2024, 0.77],
      [2025, 0.88],
      [2026, 0.95],
      [2027, 0.985],
      [2034, 1],
    ],
    tiers: YNG,
    chrono: [0.14, 0.44, 0.42],
  },
  {
    roles: 1,
    from: 2011,
    to: 2017,
    join: [
      [2024.3, 0.05],
      [2025, 0.12],
      [2026, 0.26],
      [2027, 0.42],
      [2028, 0.56],
      [2029, 0.68],
      [2030, 0.78],
      [2032, 0.92],
      [2036, 1],
    ],
    tiers: MID,
    chrono: [0.18, 0.5, 0.32],
  },
]
export const CLASS_COUNT = CLASSES.length

const roleClass = new Uint8Array(BLOCK)
const classStart = new Uint8Array(CLASS_COUNT)
{
  let r = 0
  CLASSES.forEach((c, k) => {
    classStart[k] = r
    for (let i = 0; i < c.roles; i++) roleClass[r++] = k
  })
  if (r !== BLOCK) throw new Error('birth classes must fill the block')
}
export const classOfRole = (role: number): number => roleClass[role]
export const firstRoleOfClass = (k: number): number => classStart[k]

/* -------------------------------------------------------------------- tiers */

export interface Tier {
  id: string
  name: string
  about: string
  /** Posting tickets per person per local day. */
  tickets: number
  /** Relative posts per day before normalisation. */
  rate: number
}
export const TIERS: Tier[] = [
  { id: 'silent', name: 'Silent', about: 'never posts', tickets: 0, rate: 0 },
  { id: 'rare', name: 'Rare', about: 'a few posts a year', tickets: 1, rate: 0.011 },
  { id: 'occasional', name: 'Occasional', about: 'a few posts a month', tickets: 1, rate: 0.1 },
  { id: 'regular', name: 'Regular', about: 'most days', tickets: 1, rate: 0.48 },
  { id: 'frequent', name: 'Frequent', about: 'a few posts a day', tickets: 5, rate: 2.2 },
  { id: 'heavy', name: 'Heavy', about: 'around ten posts a day', tickets: 18, rate: 8.2 },
  { id: 'constant', name: 'Constant', about: 'posts all day long', tickets: 48, rate: 22 },
]
const CHRONO = 3
export const CHRONOTYPES = ['Early bird', 'Daytime', 'Night owl']
/** Streams per (zone, class). */
export const CELLS = TIERS.length * CHRONO
export const STREAMS = ZONES.length * CLASS_COUNT * CELLS

/* ------------------------------------------------------------------ joining */

const yearToDay = (y: number): number => {
  const w = Math.floor(y)
  const a = dayNumber(w, 1, 1)
  return a + (y - w) * (dayNumber(w + 1, 1, 1) - a)
}

/** Join curves as (day, share) knots; the first arrivals of each cohort are spread over two months. */
const joinKnots = CLASSES.map((c, k) => {
  const start = Math.max(LAUNCH_DAY, Math.floor(yearToDay(c.join[0][0])))
  const first = k <= 4 ? LAUNCH_DAY : start
  return {
    day: [
      first,
      first + Math.min(60, c.join[1] ? (yearToDay(c.join[1][0]) - first) / 2 : 60),
      ...c.join.slice(1).map(([y]) => yearToDay(y)),
    ],
    share: [0, c.join[0][1], ...c.join.slice(1).map(([, s]) => s)],
  }
})

/** Share of class k with an account at a (fractional, local) day number. */
export function joinShare(k: number, day: number): number {
  const { day: xs, share: ys } = joinKnots[k]
  if (day <= xs[0]) return 0
  for (let i = 1; i < xs.length; i++) {
    if (day < xs[i])
      return ys[i - 1] + ((ys[i] - ys[i - 1]) * (day - xs[i - 1])) / (xs[i] - xs[i - 1])
  }
  return 1
}

function joinDay(k: number, share: number): number {
  const { day: xs, share: ys } = joinKnots[k]
  let i = 1
  while (i < ys.length - 1 && share >= ys[i]) i++
  return xs[i - 1] + ((xs[i] - xs[i - 1]) * (share - ys[i - 1])) / (ys[i] - ys[i - 1])
}

/** Members of a stream of size `u` who joined before `day`. */
const joinedBefore = (u: number, k: number, day: number): number => {
  const n = Math.ceil(u * joinShare(k, day) - 0.5)
  return n < 0 ? 0 : n > u ? u : n
}

/* ------------------------------------------------------------ stream layout */

const streamSize = new Float64Array(STREAMS)
const streamStart = new Float64Array(STREAMS)
const streamPhase = new Float64Array(STREAMS)
const cellShares = CLASSES.map((c) =>
  cumulative(c.tiers.flatMap((t) => c.chrono.map((x) => t * x))),
)

const NS_PHASE = namespace('stream-phase')
for (let g = 0; g < ZONES.length; g++) {
  for (let k = 0; k < CLASS_COUNT; k++) {
    const n = ZONES[g].blocks * CLASSES[k].roles
    const cum = cellShares[k]
    const total = cum[cum.length - 1]
    let from = 0
    for (let z = 0; z < CELLS; z++) {
      const s = (g * CLASS_COUNT + k) * CELLS + z
      const to = z === CELLS - 1 ? n : Math.floor((n * cum[z]) / total)
      streamStart[s] = from
      streamSize[s] = to - from
      streamPhase[s] = unit1(NS_PHASE, s)
      from = to
    }
  }
}

export const streamZone = (s: number): number => Math.floor(s / (CLASS_COUNT * CELLS))
export const streamClass = (s: number): number => Math.floor(s / CELLS) % CLASS_COUNT
export const streamTier = (s: number): number => Math.floor((s % CELLS) / CHRONO)
export const streamChrono = (s: number): number => (s % CELLS) % CHRONO
export const sizeOfStream = (s: number): number => streamSize[s]
export const streamIndex = (zone: number, k: number, tier: number, chrono: number): number =>
  (zone * CLASS_COUNT + k) * CELLS + tier * CHRONO + chrono

/* ------------------------------------------------------ person <-> stream seat */

const NS_SEAT = namespace('activity-seat')
export interface Seat {
  stream: number
  /** Order of joining within the stream. */
  rank: number
}

export function seatOf(slot: number): Seat {
  const block = blockOf(slot)
  const role = slot - block * BLOCK
  const g = zoneOfBlock(block)
  const k = roleClass[role]
  const m = CLASSES[k].roles
  const n = ZONES[g].blocks * m
  const a = permute(hash2(NS_SEAT, g, k), n, (block - ZONES[g].start) * m + role - classStart[k])
  const base = (g * CLASS_COUNT + k) * CELLS
  let lo = 0
  let hi = CELLS - 1
  while (lo < hi) {
    const mid = (lo + hi + 1) >> 1
    if (streamStart[base + mid] <= a) lo = mid
    else hi = mid - 1
  }
  return { stream: base + lo, rank: a - streamStart[base + lo] }
}

export function slotAt(stream: number, rank: number): number {
  const g = streamZone(stream)
  const k = streamClass(stream)
  const m = CLASSES[k].roles
  const n = ZONES[g].blocks * m
  const x = unpermute(hash2(NS_SEAT, g, k), n, streamStart[stream] + rank)
  const b = Math.floor(x / m)
  return (ZONES[g].start + b) * BLOCK + classStart[k] + (x - b * m)
}

/** Exact local day number (fractional) on which this seat's account opened. */
export const joinedOn = (seat: Seat): number =>
  joinDay(streamClass(seat.stream), (seat.rank + 0.5) / streamSize[seat.stream])

/* ------------------------------------------------------------ daily rhythms */

const HALF_HOURS = 48
function rhythm(points: [hour: number, level: number][]): Float64Array {
  const cum = new Float64Array(HALF_HOURS + 1)
  for (let i = 0; i < HALF_HOURS; i++) {
    const h = (i + 0.5) / 2
    let j = 1
    while (points[j][0] < h) j++
    const [h0, v0] = points[j - 1]
    const [h1, v1] = points[j]
    cum[i + 1] = cum[i] + v0 + ((v1 - v0) * (h - h0)) / (h1 - h0)
  }
  const total = cum[HALF_HOURS]
  for (let i = 0; i <= HALF_HOURS; i++) cum[i] /= total
  return cum
}
/** [chronotype][weekday | weekend] */
const DIURNAL: Float64Array[][] = [
  [
    rhythm([
      [0, 0.05],
      [3, 0.03],
      [5, 0.7],
      [7, 2.3],
      [9, 1.6],
      [12, 1.5],
      [14, 1],
      [17, 1.4],
      [19.5, 1.7],
      [21, 1],
      [22.5, 0.2],
      [24, 0.05],
    ]),
    rhythm([
      [0, 0.06],
      [3, 0.03],
      [5.5, 0.6],
      [8, 2.2],
      [10, 2],
      [13, 1.4],
      [16, 1.3],
      [19, 1.6],
      [21, 1],
      [22.5, 0.25],
      [24, 0.06],
    ]),
  ],
  [
    rhythm([
      [0, 0.25],
      [2, 0.06],
      [5.5, 0.06],
      [7.5, 1],
      [9, 0.9],
      [12.5, 1.7],
      [14.5, 1],
      [17.5, 1.5],
      [20.5, 2.4],
      [22.5, 1.3],
      [24, 0.25],
    ]),
    rhythm([
      [0, 0.35],
      [2, 0.1],
      [6, 0.06],
      [9, 0.9],
      [11, 1.6],
      [14, 1.5],
      [18, 1.6],
      [21, 2.1],
      [23, 1],
      [24, 0.35],
    ]),
  ],
  [
    rhythm([
      [0, 1.5],
      [1.5, 0.9],
      [3.5, 0.2],
      [7, 0.1],
      [9.5, 0.5],
      [13, 1.1],
      [17, 1.1],
      [20, 1.9],
      [22.5, 2.6],
      [24, 1.5],
    ]),
    rhythm([
      [0, 1.8],
      [2, 1.2],
      [4, 0.3],
      [8, 0.08],
      [11, 0.5],
      [14, 1.2],
      [18, 1.3],
      [21, 2],
      [23, 2.4],
      [24, 1.8],
    ]),
  ],
]

function cdf(cum: Float64Array, f: number): number {
  const x = f * HALF_HOURS
  const i = Math.min(HALF_HOURS - 1, Math.floor(x))
  return cum[i] + (x - i) * (cum[i + 1] - cum[i])
}

function inverseCdf(cum: Float64Array, p: number): number {
  let lo = 0
  let hi = HALF_HOURS - 1
  while (lo < hi) {
    const mid = (lo + hi + 1) >> 1
    if (cum[mid] <= p) lo = mid
    else hi = mid - 1
  }
  return (lo + (p - cum[lo]) / (cum[lo + 1] - cum[lo])) / HALF_HOURS
}

/** Relative chance that someone of this chronotype is awake and online. */
export function wakefulness(chrono: number, hour: number, weekend: 0 | 1): number {
  const cum = DIURNAL[chrono][weekend]
  const i = Math.floor((((hour % 24) + 24) % 24) * 2) % HALF_HOURS
  return (cum[i + 1] - cum[i]) * HALF_HOURS
}

/* ---------------------------------------------------------- volume per stream */

const GRID = 1048576 // volumes are summed as exact integers on a 2^-20 grid
const calOfZone = Uint8Array.from(ZONES, (z) => CALENDARS.indexOf(COUNTRIES[z.country].calendar))
const volumeTables: (Float64Array | undefined)[] = Array.from({
  length: CALENDARS.length * CLASS_COUNT,
})

const shareTables: (Float64Array | undefined)[] = []
function shareTable(k: number): Float64Array {
  let t = shareTables[k]
  if (!t) {
    t = new Float64Array(HORIZON_DAYS)
    for (let d = 0; d < HORIZON_DAYS; d++) t[d] = joinShare(k, LAUNCH_DAY + d)
    shareTables[k] = t
  }
  return t
}

/** Running total of joinShare * lift for one (calendar, class), by day index. */
function volumeTable(cal: number, k: number): Float64Array {
  const i = cal * CLASS_COUNT + k
  let t = volumeTables[i]
  if (!t) {
    const lift = liftTable(CALENDARS[cal])
    const share = shareTable(k)
    t = new Float64Array(HORIZON_DAYS + 1)
    let sum = 0
    for (let d = 0; d < HORIZON_DAYS; d++) {
      t[d] = sum
      sum += Math.round(share[d] * lift[d] * GRID)
    }
    t[HORIZON_DAYS] = sum
    volumeTables[i] = t
  }
  return t
}

/** Posts per person per unit of volume, by tier, after hitting the target. */
const tierRate: Float64Array = (() => {
  const from = dayNumber(CALIBRATION_YEAR, 1, 1) - LAUNCH_DAY
  const days = 365
  let sum = 0
  for (let g = 0; g < ZONES.length; g++) {
    for (let k = 0; k < CLASS_COUNT; k++) {
      const t = volumeTable(calOfZone[g], k)
      const v = t[from + days] - t[from]
      const tiers = CLASSES[k].tiers
      const w =
        tiers.reduce((a, x, i) => a + x * TIERS[i].rate, 0) / tiers.reduce((a, x) => a + x, 0)
      sum += ZONES[g].blocks * CLASSES[k].roles * w * v
    }
  }
  const scale = (TARGETS.postsPerSecond * 86_400 * days) / sum
  return Float64Array.from(TIERS, (t) => t.rate * scale)
})()

/** Long-run posts per day for a joined member of each tier. */
export const postsPerDay = (tier: number): number => tierRate[tier] * GRID

/** Posts made by a stream before the start of its local day index `e`. */
const postsBeforeDay = (s: number, t: Float64Array, rate: number, e: number): number =>
  Math.floor(streamSize[s] * rate * t[e] + streamPhase[s])

/** Number of posts stream `s` makes on local day index `e`. */
export function streamDayCount(s: number, e: number): number {
  const rate = tierRate[streamTier(s)]
  if (rate === 0 || e < 0 || e >= HORIZON_DAYS) return 0
  const t = volumeTable(calOfZone[streamZone(s)], streamClass(s))
  return postsBeforeDay(s, t, rate, e + 1) - postsBeforeDay(s, t, rate, e)
}

/** Tickets in play for a stream on a day: the domain of that day's permutation. */
export const streamDayDomain = (s: number, e: number): number =>
  joinedBefore(streamSize[s], streamClass(s), LAUNCH_DAY + e) * TIERS[streamTier(s)].tickets

/* -------------------------------------------------------------------- posts */

/** A post's address. Everything about the post derives from this. */
export interface PostRef {
  slot: number
  /** Local day index since launch. */
  day: number
  ticket: number
  /** UTC milliseconds. */
  time: number
  stream: number
  /** Position within its stream-day, which is also its chronological rank. */
  pos: number
}

const NS_DAY = namespace('day-shuffle')
const dayKey = (s: number, e: number): number => hash2(NS_DAY, s, e)

export const localMs = (time: number, zone: number): number => time + ZONES[zone].offset * 3_600_000
export const localDayIndex = (time: number, zone: number): number =>
  Math.floor(localMs(time, zone) / DAY_MS) - LAUNCH_DAY
/** Fractional local day number at a zone. */
export const localDay = (time: number, zone: number): number => localMs(time, zone) / DAY_MS

function timeAt(s: number, e: number, pos: number, n: number): number {
  const g = streamZone(s)
  const cum = DIURNAL[streamChrono(s)][dayType(CALENDARS[calOfZone[g]], LAUNCH_DAY + e)]
  const f = inverseCdf(cum, (pos + 0.5) / n)
  /*
   * The first millisecond at which zoneCounts() includes this post. The
   * estimate is right to within rounding error; asking the same question the
   * counter asks settles the last millisecond, so lists and totals never
   * disagree.
   */
  const counted = (time: number): boolean => {
    const x = localMs(time, g) / DAY_MS - LAUNCH_DAY
    return x >= e + 1 || Math.floor(n * cdf(cum, x - e) + 0.5) > pos
  }
  let t = Math.ceil((LAUNCH_DAY + e + f) * DAY_MS - ZONES[g].offset * 3_600_000)
  while (!counted(t)) t++
  while (counted(t - 1)) t--
  return t
}

/** The post at a position of a stream-day: global timeline -> person. */
export function postAt(s: number, e: number, pos: number): PostRef {
  const n = streamDayCount(s, e)
  const ticketGlobal = unpermute(dayKey(s, e), streamDayDomain(s, e), pos)
  const K = TIERS[streamTier(s)].tickets
  const rank = Math.floor(ticketGlobal / K)
  return {
    slot: slotAt(s, rank),
    day: e,
    ticket: ticketGlobal - rank * K,
    time: timeAt(s, e, pos, n),
    stream: s,
    pos,
  }
}

/** All of one person's posts on one local day, oldest first: person -> global timeline. */
export function postsOnDay(slot: number, seat: Seat, e: number): PostRef[] {
  const s = seat.stream
  const K = TIERS[streamTier(s)].tickets
  if (K === 0) return []
  const domain = streamDayDomain(s, e)
  if ((seat.rank + 1) * K > domain) return []
  const n = streamDayCount(s, e)
  const key = dayKey(s, e)
  const out: PostRef[] = []
  for (let i = 0; i < K; i++) {
    const pos = permute(key, domain, seat.rank * K + i)
    if (pos < n) out.push({ slot, day: e, ticket: i, time: timeAt(s, e, pos, n), stream: s, pos })
  }
  return out.length > 1 ? out.sort((a, b) => a.pos - b.pos) : out
}

/** One specific ticket, or undefined if it is not a post. */
export function postByTicket(
  slot: number,
  seat: Seat,
  e: number,
  ticket: number,
): PostRef | undefined {
  const s = seat.stream
  const K = TIERS[streamTier(s)].tickets
  if (!(ticket >= 0 && ticket < K) || !(e >= 0 && e < HORIZON_DAYS)) return undefined
  const domain = streamDayDomain(s, e)
  if ((seat.rank + 1) * K > domain) return undefined
  const n = streamDayCount(s, e)
  const pos = permute(dayKey(s, e), domain, seat.rank * K + ticket)
  return pos < n ? { slot, day: e, ticket, time: timeAt(s, e, pos, n), stream: s, pos } : undefined
}

/** Number of posts one person made on day e without building them. */
export function countOnDay(seat: Seat, e: number): number {
  const s = seat.stream
  const K = TIERS[streamTier(s)].tickets
  const domain = streamDayDomain(s, e)
  if (K === 0 || (seat.rank + 1) * K > domain) return 0
  const n = streamDayCount(s, e)
  const key = dayKey(s, e)
  let c = 0
  for (let i = 0; i < K; i++) if (permute(key, domain, seat.rank * K + i) < n) c++
  return c
}

const dayLists = new Lru<number, { next: number; days: number[] }>('posting-days', 400)

/**
 * A number that goes up by about one with each of a person's posts, for taking
 * turns. For people who post now and then it is exact: every day from joining
 * to this one is asked once, some three milliseconds, and the days they posted
 * are kept. For the others, who use about half their tickets, it is the
 * ticket's number.
 */
export function turnOf(ref: PostRef, seat: Seat): number {
  const { rate, tickets } = TIERS[streamTier(ref.stream)]
  if (rate > 0.2) return ref.day * tickets + ref.ticket
  const known = dayLists.get(ref.slot, () => ({
    next: Math.max(0, Math.floor(joinedOn(seat)) - LAUNCH_DAY - 2),
    days: [],
  }))
  for (; known.next <= ref.day; known.next++)
    if (countOnDay(seat, known.next)) known.days.push(known.next)
  return known.days.indexOf(ref.day)
}

/* --------------------------------------------------------- global accounting */

const perZone = CLASS_COUNT * CELLS

/**
 * Posts made so far by every stream of a zone, as of a UTC instant, written
 * into `out` (one entry per stream of the zone). Exact.
 */
function zoneCounts(g: number, time: number, out: Float64Array, offset: number): void {
  const local = localMs(time, g) / DAY_MS - LAUNCH_DAY
  const e = Math.floor(local)
  const f = local - e
  if (e < 0) {
    out.fill(0, offset, offset + perZone)
    return
  }
  const day = Math.min(e, HORIZON_DAYS - 1)
  const type = dayType(CALENDARS[calOfZone[g]], LAUNCH_DAY + day)
  const at = [cdf(DIURNAL[0][type], f), cdf(DIURNAL[1][type], f), cdf(DIURNAL[2][type], f)]
  let s = g * perZone
  let o = offset
  for (let k = 0; k < CLASS_COUNT; k++) {
    const t = volumeTable(calOfZone[g], k)
    const v0 = t[day]
    const v1 = t[day + 1]
    for (let z = 0; z < CELLS; z++, s++, o++) {
      const rate = tierRate[Math.floor(z / CHRONO)]
      if (rate === 0) {
        out[o] = 0
        continue
      }
      const u = streamSize[s] * rate
      const before = Math.floor(u * v0 + streamPhase[s])
      const n = Math.floor(u * v1 + streamPhase[s]) - before
      // Position p has been posted once cdf(f) >= (p + 0.5) / n.
      out[o] = before + Math.min(n, Math.floor(n * at[z % CHRONO] + 0.5))
    }
  }
}

const scratch = new Float64Array(perZone)

/** Exact number of posts since launch, for one zone or the whole world. */
export function postsUpTo(time: number, zone?: number): number {
  let sum = 0
  const from = zone ?? 0
  const to = zone === undefined ? ZONES.length : zone + 1
  for (let g = from; g < to; g++) {
    zoneCounts(g, time, scratch, 0)
    for (let i = 0; i < perZone; i++) sum += scratch[i]
  }
  return sum
}

/** Exact number of accounts opened by an instant, for one zone or the world. */
export function membersAt(time: number, zone?: number): number {
  let sum = 0
  const from = zone ?? 0
  const to = zone === undefined ? ZONES.length : zone + 1
  for (let g = from; g < to; g++) {
    const day = localDay(time, g)
    for (let k = 0; k < CLASS_COUNT; k++) {
      const share = joinShare(k, day)
      if (share === 0) continue
      const base = (g * CLASS_COUNT + k) * CELLS
      for (let z = 0; z < CELLS; z++) {
        const u = streamSize[base + z]
        const n = Math.ceil(u * share - 0.5)
        sum += n < 0 ? 0 : n > u ? u : n
      }
    }
  }
  return sum
}

/** Members broken down by birth class and tier at an instant (exact). */
export function membersBy(time: number): { byClass: number[]; byTier: number[]; byZone: number[] } {
  const byClass = Array.from({ length: CLASS_COUNT }, () => 0)
  const byTier = Array.from({ length: TIERS.length }, () => 0)
  const byZone = Array.from({ length: ZONES.length }, () => 0)
  for (let g = 0; g < ZONES.length; g++) {
    const day = localDay(time, g)
    for (let k = 0; k < CLASS_COUNT; k++) {
      const base = (g * CLASS_COUNT + k) * CELLS
      for (let z = 0; z < CELLS; z++) {
        const n = joinedBefore(streamSize[base + z], k, day)
        byClass[k] += n
        byTier[Math.floor(z / CHRONO)] += n
        byZone[g] += n
      }
    }
  }
  return { byClass, byTier, byZone }
}

/** Every post in the half-open instant range (from, to], as a counted window. */
export interface Window {
  total: number
  /** The i-th post of the window (grouped by stream, not sorted by time). */
  at(i: number): PostRef
}

export function postWindow(from: number, to: number, zones?: readonly number[]): Window {
  const gs = zones ?? ZONES.map((z) => z.idx)
  const a = new Float64Array(gs.length * perZone)
  const b = new Float64Array(gs.length * perZone)
  gs.forEach((g, i) => {
    zoneCounts(g, from, a, i * perZone)
    zoneCounts(g, to, b, i * perZone)
  })
  const cum = new Float64Array(a.length)
  let total = 0
  for (let i = 0; i < a.length; i++) cum[i] = total += b[i] - a[i]
  return {
    total,
    at(i) {
      const c = bucket(cum, i)
      const s = gs[Math.floor(c / perZone)] * perZone + (c % perZone)
      const nth = a[c] + (i - (c === 0 ? 0 : cum[c - 1]))
      return postByStreamOrdinal(s, nth)
    },
  }
}

/** The n-th post ever made in a stream (0-based, chronological). */
function postByStreamOrdinal(s: number, nth: number): PostRef {
  const rate = tierRate[streamTier(s)]
  const t = volumeTable(calOfZone[streamZone(s)], streamClass(s))
  let lo = 0
  let hi = HORIZON_DAYS - 1
  while (lo < hi) {
    const mid = (lo + hi + 1) >> 1
    if (postsBeforeDay(s, t, rate, mid) <= nth) lo = mid
    else hi = mid - 1
  }
  return postAt(s, lo, nth - postsBeforeDay(s, t, rate, lo))
}

/* ----------------------------------------------------------- serial numbers */

/** Posts made worldwide before local day index e began in each stream. */
function postsBefore(e: number): number {
  let sum = 0
  for (let s = 0; s < STREAMS; s++) {
    const rate = tierRate[streamTier(s)]
    if (rate !== 0)
      sum += postsBeforeDay(s, volumeTable(calOfZone[streamZone(s)], streamClass(s)), rate, e)
  }
  return sum
}

/**
 * Every post has a serial number: 1, 2, 3, ... with no gaps, counted by local
 * day, then stream, then time. This is what makes "total posts" a real count
 * rather than a decoration.
 */
export function serialOf(ref: PostRef): number {
  let sum = postsBefore(ref.day)
  for (let s = 0; s < ref.stream; s++) sum += streamDayCount(s, ref.day)
  return sum + ref.pos + 1
}

export function postBySerial(serial: number): PostRef | undefined {
  if (!(serial >= 1) || !Number.isInteger(serial)) return undefined
  const x = serial - 1
  let lo = 0
  let hi = HORIZON_DAYS - 1
  while (lo < hi) {
    const mid = (lo + hi + 1) >> 1
    if (postsBefore(mid) <= x) lo = mid
    else hi = mid - 1
  }
  let rest = x - postsBefore(lo)
  for (let s = 0; s < STREAMS; s++) {
    const n = streamDayCount(s, lo)
    if (rest < n) return postAt(s, lo, rest)
    rest -= n
  }
  return undefined
}

/* ------------------------------------------------------------- new accounts */

/** Accounts opened in (from, to], newest first, at most `limit`. */
export function newAccounts(
  from: number,
  to: number,
  limit: number,
): { slot: number; time: number }[] {
  const out: { slot: number; time: number }[] = []
  for (let s = 0; s < STREAMS; s++) {
    const g = streamZone(s)
    const k = streamClass(s)
    const u = streamSize[s]
    const b = joinedBefore(u, k, localDay(to, g))
    const a = joinedBefore(u, k, localDay(from, g))
    for (let j = b - 1; j >= a && j >= b - limit; j--) {
      out.push({
        slot: slotAt(s, j),
        time: joinDay(k, (j + 0.5) / u) * DAY_MS - ZONES[g].offset * 3_600_000,
      })
    }
  }
  return out.sort((x, y) => y.time - x.time).slice(0, limit)
}

/** Stable 32-bit seed for a post, independent of how it was reached. */
const NS_POST = namespace('post')
export const postSeed = (r: { slot: number; day: number; ticket: number }): number => {
  const own = NS_POST ^ hash1(NS_POST, r.slot)
  // Up to 2^32 people hash1 is one-to-one. Past that two may share it, so the slot goes in again.
  return POPULATION <= 4294967296
    ? hash2(own, r.day, r.ticket)
    : hash3(own, r.day, r.ticket, r.slot)
}

/** Expected count of members who posted at least once in a 24 h window. */
export function dailyPosters(time: number): number {
  let sum = 0
  for (let s = 0; s < STREAMS; s++) {
    const tier = streamTier(s)
    const K = TIERS[tier].tickets
    if (K === 0) continue
    const e = localDayIndex(time, streamZone(s)) - 1
    if (e < 0) continue
    const d = streamDayDomain(s, e)
    if (d === 0) continue
    sum += (d / K) * (1 - pow(1 - streamDayCount(s, e) / d, K))
  }
  return sum
}

export const TOTAL_POPULATION = POPULATION
