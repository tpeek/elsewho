import {
  CLASSES,
  dailyPosters,
  membersAt,
  membersBy,
  postsPerDay,
  postsUpTo,
  TIERS,
} from './activity'
import { civil, dayNumber, MONTHS } from './calendar'
import { Lru } from './cache'
import { DAY_MS, LAUNCH_DAY, POPULATION, TARGETS } from './config'
import { CROWD_PER_POST, PER_POST } from './data/calibration'
import { COUNTRIES, ZONES } from './partition'
import { onlineByZone } from './presence'

/**
 * World statistics. Posts and members are exact counts of things that can be
 * opened; engagement totals are exact post counts times a measured average.
 */
const LAUNCH = LAUNCH_DAY * DAY_MS - 14 * 3_600_000

const zoneTotals = new Lru<number, Float64Array>('zone totals', 400)
/** Exact posts since launch in each zone. */
export const zonePosts = (time: number): Float64Array =>
  zoneTotals.get(time, () => Float64Array.from(ZONES, (z) => postsUpTo(time, z.idx)))
const total = (time: number): number => zonePosts(time).reduce((a, b) => a + b, 0)

function perPost(year: number): { reactions: number; comments: number; shares: number } {
  const T = PER_POST
  let i = 1
  while (i < T.length - 1 && T[i].year < year) i++
  const f = Math.min(1, Math.max(0, (year - T[i - 1].year) / (T[i].year - T[i - 1].year)))
  const mix = (k: 'reactions' | 'comments' | 'shares') =>
    T[i - 1][k] + f * (T[i][k] - T[i - 1][k]) + CROWD_PER_POST[k]
  return { reactions: mix('reactions'), comments: mix('comments'), shares: mix('shares') }
}

const yearStart = (y: number): number => dayNumber(y, 1, 1) * DAY_MS

export interface Engaged {
  reactions: number
  comments: number
  shares: number
}
/** Estimated engagement since launch: posts of each year times that year's mean. */
function engagedUpTo(time: number): Engaged {
  const sum = { reactions: 0, comments: 0, shares: 0 }
  let before = 0
  for (let y = 2009; yearStart(y) < time; y++) {
    const now = total(Math.min(time, yearStart(y + 1)))
    const m = perPost(y)
    sum.reactions += (now - before) * m.reactions
    sum.comments += (now - before) * m.comments
    sum.shares += (now - before) * m.shares
    before = now
  }
  return sum
}

/** Quantiles of the delay between a post and a response, in hours. */
const LAGS = [0.06, 0.18, 0.36, 0.62, 1, 1.6, 2.6, 4.6, 10, 34]

export interface Pulse {
  time: number
  posts: number
  /** Posts per second over the last minute. */
  postRate: number
  members: number
  /** New accounts per second. */
  joinRate: number
  online: number
  engaged: Engaged
  engagedRate: Engaged
}

export function pulse(time: number): Pulse {
  const posts = postsUpTo(time)
  const postRate = (posts - postsUpTo(time - 60_000)) / 60
  const y = 2009 + (time - yearStart(2009)) / (365.2425 * DAY_MS)
  const m = perPost(y)
  let lagged = 0
  for (const h of LAGS) {
    const t = Math.floor((time - h * 3_600_000) / 600_000) * 600_000
    lagged += (total(t) - total(t - 600_000)) / 600 / LAGS.length
  }
  const members = membersAt(time)
  return {
    time,
    posts,
    postRate,
    members,
    joinRate: (members - membersAt(time - 3_600_000)) / 3600,
    online: onlineByZone(time).reduce((a, b) => a + b, 0),
    engaged: engagedUpTo(time),
    engagedRate: {
      reactions: lagged * m.reactions,
      comments: lagged * m.comments,
      shares: lagged * m.shares,
    },
  }
}

export interface Row {
  key: string
  label: string
  members: number
  online: number
  /** Exact posts per second over the last ten minutes. */
  rate: number
  /** Exact posts in the last 24 hours. */
  day: number
}

export function breakdown(time: number): {
  countries: Row[]
  zones: Row[]
  languages: Row[]
  perZone: { rate: number; day: number; members: number; online: number }[]
} {
  const now = zonePosts(time)
  const near = zonePosts(time - 600_000)
  const day = zonePosts(time - DAY_MS)
  const online = onlineByZone(time)
  const perZone = ZONES.map((z) => ({
    rate: (now[z.idx] - near[z.idx]) / 600,
    day: now[z.idx] - day[z.idx],
    members: membersAt(time, z.idx),
    online: online[z.idx],
  }))
  const group = (keyOf: (z: number) => [string, string]): Row[] => {
    const rows = new Map<string, Row>()
    ZONES.forEach((z) => {
      const [key, label] = keyOf(z.idx)
      const r = rows.get(key) ?? { key, label, members: 0, online: 0, rate: 0, day: 0 }
      const p = perZone[z.idx]
      r.members += p.members
      r.online += p.online
      r.rate += p.rate
      r.day += p.day
      rows.set(key, r)
    })
    return [...rows.values()].sort((a, b) => b.rate - a.rate)
  }
  const utc = (o: number) =>
    `UTC${o < 0 ? '−' : '+'}${String(Math.floor(Math.abs(o))).padStart(2, '0')}:${String(Math.round((Math.abs(o) % 1) * 60)).padStart(2, '0')}`
  return {
    countries: group((z) => [COUNTRIES[ZONES[z].country].code, COUNTRIES[ZONES[z].country].name]),
    zones: group((z) => [String(ZONES[z].offset), utc(ZONES[z].offset)]).sort(
      (a, b) => Number(a.key) - Number(b.key),
    ),
    languages: group((z) => [
      COUNTRIES[ZONES[z].country].language,
      COUNTRIES[ZONES[z].country].language,
    ]),
    perZone,
  }
}

export interface Point {
  t: number
  v: number
}

/** Posts per second through time, each point an exact count over its step. */
export function activitySeries(
  time: number,
  span: 'day' | 'week' | 'years',
  country: number | null,
): Point[] {
  const sum = (t: number) =>
    country === null
      ? total(t)
      : COUNTRIES[country].zones.reduce((a, z) => a + zonePosts(t)[z.idx], 0)
  const edges: number[] = []
  if (span === 'years') {
    const { y, m } = civil(time / DAY_MS)
    for (let i = 2009 * 12 + 2; i <= y * 12 + m - 1; i++)
      edges.push(dayNumber(Math.floor(i / 12), (i % 12) + 1, 1) * DAY_MS)
    edges.push(time)
  } else {
    const step = span === 'day' ? 1_800_000 : 3 * 3_600_000
    const n = span === 'day' ? 48 : 56
    const end = Math.floor(time / step) * step
    for (let i = n; i >= 0; i--) edges.push(end - i * step)
  }
  const out: Point[] = []
  for (let i = 1; i < edges.length; i++)
    if (edges[i] - edges[i - 1] > 60_000)
      out.push({
        t: edges[i - 1],
        v: (sum(edges[i]) - sum(edges[i - 1])) / ((edges[i] - edges[i - 1]) / 1000),
      })
  return out
}

/** Members at the start of each year, exact. */
export function growthSeries(time: number): Point[] {
  const out: Point[] = []
  for (let y = 2009; ; y++)
    for (const m of [1, 7]) {
      const t = dayNumber(y, m, 1) * DAY_MS
      if (t > time) return [...out, { t: time, v: membersAt(time) }]
      if (t >= LAUNCH) out.push({ t, v: membersAt(t) })
    }
}

export function demographics(time: number): {
  ages: { label: string; members: number }[]
  tiers: { label: string; about: string; members: number; posts: number }[]
  dailyPosters: number
} {
  const by = membersBy(time)
  const y = civil(time / DAY_MS).y
  const weight = TIERS.map((_, i) => by.byTier[i] * postsPerDay(i))
  const sum = weight.reduce((a, b) => a + b, 0)
  return {
    ages: CLASSES.map((c, k) => ({
      label: `${Math.max(13, y - c.to + 1)}–${y - c.from}`,
      members: by.byClass[k],
    }))
      .filter((a) => a.members > 0)
      .reverse(),
    tiers: TIERS.map((t, i) => ({
      label: t.name,
      about: t.about,
      members: by.byTier[i],
      posts: sum ? weight[i] / sum : 0,
    })),
    dailyPosters: dailyPosters(time),
  }
}

/** What a conventional database would need, with the assumptions spelled out. */
export function storageAvoided(p: Pulse): {
  rows: { label: string; count: number; bytes: number }[]
  total: number
} {
  const rows = [
    { label: 'Posts', count: p.posts, bytes: 180 },
    { label: 'Reactions', count: p.engaged.reactions, bytes: 24 },
    { label: 'Comments', count: p.engaged.comments, bytes: 120 },
    { label: 'Friendships', count: (p.members * 160) / 2, bytes: 24 },
    { label: 'Profiles', count: POPULATION, bytes: 2_000 },
  ]
  return { rows, total: rows.reduce((a, r) => a + r.count * r.bytes, 0) }
}

export { MONTHS, TARGETS }
