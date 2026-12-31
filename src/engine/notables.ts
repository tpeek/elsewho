import { pow } from './exact'
import {
  joinedOn,
  sizeOfStream,
  slotAt,
  streamChrono,
  streamClass,
  streamIndex,
  streamTier,
  streamZone,
  type Seat,
} from './activity'
import { Lru } from './cache'
import { NAMESAKES } from './data/namesakes'
import { hash1, hash2, namespace, permute, unit2, unpermute } from './hash'
import { BLOCK, COUNTRIES, countryOf, POPULATION_SLOTS, ZONES } from './partition'

/**
 * Public figures. A fixed set of seats in the busier posting streams belongs
 * to people with audiences far beyond their friends. Membership is decided by
 * seat arithmetic in both directions, so "is this person famous?" and "list
 * the famous people of Ghana" are both direct lookups. A few seats are left out
 * because the name of the person there belongs to somebody widely known.
 */
const NS = namespace('notables')
const YEAR = 365.2425
const CLASSES = [2, 3, 4, 5]
const TIERS = [4, 5]

const perStream = (zone: number): number =>
  Math.max(1, Math.min(16, Math.floor(Math.sqrt(ZONES[zone].blocks / 12_000))))
const rankAt = (stream: number, i: number, q: number): number =>
  Math.floor(((sizeOfStream(stream) * (i + 0.5)) / q) * 0.3)

export const FAME = [
  'Singer',
  'Actor',
  'Footballer',
  'Comedian',
  'Chef',
  'Novelist',
  'Film director',
  'Podcast host',
  'Fashion designer',
  'TV presenter',
  'Painter',
  'Swimmer',
  'Songwriter',
  'Explorer',
  'Street musician',
  'Radio host',
]

export interface Notable {
  slot: number
  country: number
  /** 0 = most followed in the country. */
  rank: number
  kind: string
  /** Eventual number of followers. */
  reach: number
  worldwide: boolean
  fameFrom: number
  fameSpan: number
}

const byCountry = new Lru<number, Notable[]>('public figures', 124)

/** The seats of a country that make a person famous, in no particular order. */
export function famousSeats(country: number): { slot: number; joined: number }[] {
  const seats: { slot: number; joined: number }[] = []
  for (const z of COUNTRIES[country].zones) {
    const q = perStream(z.idx)
    for (const k of CLASSES)
      for (const t of TIERS)
        for (let ch = 0; ch < 3; ch++) {
          const s = streamIndex(z.idx, k, t, ch)
          for (let i = 0; i < q; i++) {
            const rank = rankAt(s, i, q)
            seats.push({ slot: slotAt(s, rank), joined: joinedOn({ stream: s, rank }) })
          }
        }
  }
  return seats
}

export const notablesOf = (country: number): Notable[] =>
  byCountry.get(country, () => {
    const c = COUNTRIES[country]
    const seats = famousSeats(country).filter((x) => !NAMESAKES.has(x.slot))
    seats.sort((a, b) => hash1(NS, a.slot) - hash1(NS, b.slot))
    const people = c.blocks * BLOCK
    return seats.map(({ slot, joined }, rank) => {
      const worldwide = rank < 2 && c.blocks > 250_000
      const reach = worldwide
        ? (0.055 * POPULATION_SLOTS) / pow(1.5 + (hash1(NS, slot) % 60), 0.75)
        : (0.3 * people) / pow(rank + 1.6, 0.95)
      return {
        slot,
        country,
        rank,
        worldwide,
        reach: Math.floor(reach),
        kind: FAME[hash2(NS, slot, 1) % FAME.length],
        fameFrom: joined + 200 + unit2(NS, slot, 2) * 9 * YEAR,
        fameSpan: (1 + 5 * unit2(NS, slot, 3)) * YEAR,
      }
    })
  })

let world: Notable[] | null = null
export const worldNotables = (): Notable[] =>
  (world ??= COUNTRIES.flatMap((c) =>
    c.blocks > 250_000 ? notablesOf(c.idx).slice(0, 2) : [],
  ).sort((a, b) => b.reach - a.reach))

export function notableOf(slot: number, seat: Seat): Notable | null {
  const t = streamTier(seat.stream)
  const k = streamClass(seat.stream)
  if (!TIERS.includes(t) || !CLASSES.includes(k)) return null
  void streamChrono
  const q = perStream(streamZone(seat.stream))
  for (let i = 0; i < q; i++)
    if (rankAt(seat.stream, i, q) === seat.rank)
      return notablesOf(countryOf(slot).idx).find((n) => n.slot === slot) ?? null
  return null
}

/** Followers on a day: an S-curve from a small local following to full reach. */
export function followersOn(n: Notable, day: number): number {
  const x = (day - n.fameFrom) / n.fameSpan
  if (x <= 0) return 0
  const s = x / (x + 1)
  return Math.floor(n.reach * s * s)
}

const keyOf = (n: Notable): number => hash2(NS, n.slot, 9)
const domainOf = (n: Notable): { start: number; size: number } =>
  n.worldwide
    ? { start: 0, size: POPULATION_SLOTS }
    : { start: COUNTRIES[n.country].start * BLOCK, size: COUNTRIES[n.country].blocks * BLOCK }

/** The i-th follower, in the order they arrived. */
export function followerAt(n: Notable, i: number): number {
  const d = domainOf(n)
  return d.start + unpermute(keyOf(n), d.size, i)
}

export function follows(slot: number, n: Notable, day: number): boolean {
  if (slot === n.slot) return false
  const d = domainOf(n)
  if (slot < d.start || slot >= d.start + d.size) return false
  return permute(keyOf(n), d.size, slot - d.start) < followersOn(n, day)
}

/** Public figures someone follows: national ones plus the worldwide stars. */
export function followingOf(slot: number, day: number): Notable[] {
  const own = notablesOf(countryOf(slot).idx)
  return [...own, ...worldNotables().filter((n) => n.country !== countryOf(slot).idx)].filter((n) =>
    follows(slot, n, day),
  )
}
