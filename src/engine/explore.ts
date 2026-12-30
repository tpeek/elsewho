import {
  CELLS,
  classOfRole,
  CLASSES,
  CLASS_COUNT,
  joinShare,
  localDay,
  membersAt,
  seatOf,
  sizeOfStream,
  slotAt,
  streamClass,
  streamIndex,
  streamTier,
  TIERS,
} from './activity'
import { anniversary, civil, dayNumber, yearsBetween } from './calendar'
import { INTERESTS } from './data/interests'
import { getBlock, getMember, lastNameOn } from './family'
import {
  community,
  communityCount,
  communityMember,
  COMMUNITY_LAYERS,
  type Community,
} from './groups'
import {
  bucket,
  cumulative,
  hash2,
  hash3,
  namespace,
  permute,
  Rng,
  unpermute,
  within,
} from './hash'
import { cityOn, getLife, hobbiesOn, occupationOn, relationOn } from './life'
import { culture, CULTURE_KEYS } from './names'
import { BLOCK, BLOCKS, CITIES, COUNTRIES, ZONES } from './partition'
import { personalityOf, sociabilityKey, type Trait } from './personality'

/**
 * Finding people without scanning people. Each search picks the most
 * selective index available, walks it in a shuffled order and checks the
 * remaining filters on each candidate. The result says which index was used
 * and how many candidates were looked at.
 */
export interface Filters {
  country?: number
  city?: number
  ageMin?: number
  ageMax?: number
  /** Matches against the job title. */
  occupation?: string
  interest?: number
  trait?: { id: Trait; high: boolean }
  joinedYear?: number
  tier?: number
  connected?: boolean
  status?: string
}

export interface ExploreResult {
  slots: number[]
  tested: number
  cursor: number
  /** Name of the index that produced candidates. */
  index: string
  /** True when the index alone answers the query, with no rejected candidates possible. */
  exact: boolean
  /** Known size of the matching population, or null. */
  population: number | null
  estimated: boolean
}

const NS = namespace('explore')
const YEAR = 365.2425

export function explore(
  f: Filters,
  time: number,
  cursor: number,
  limit: number,
  budget = 3000,
): ExploreResult {
  const country = f.city !== undefined ? CITIES[f.city].country : f.country
  const zones =
    f.city !== undefined
      ? [ZONES[CITIES[f.city].zone]]
      : country !== undefined
        ? COUNTRIES[country].zones
        : ZONES
  const today = localDay(time, zones[0].idx)
  const seed = hash2(
    NS,
    Math.round(
      (f.city ?? -1) * 7 + (country ?? -1) * 31 + (f.interest ?? -1) * 101 + (f.tier ?? -1) * 13,
    ),
    f.joinedYear ?? 0,
  )
  const source = candidates(f, country, zones, today, seed)
  const slots: number[] = []
  const seen = new Set<number>()
  let tested = 0
  let i = cursor
  while (slots.length < limit && tested < budget && i < source.size) {
    const slot = source.at(i++)
    tested++
    if (slot < 0 || seen.has(slot)) continue
    seen.add(slot)
    if (matches(f, slot, time, country)) slots.push(slot)
  }
  const rate = tested ? slots.length / tested : 0
  const plain = Object.values(f).filter((v) => v !== undefined).length
  let population: number | null = null
  let estimated = true
  if (plain === 0) [population, estimated] = [membersAt(time), false]
  else if (plain === 1 && f.country !== undefined)
    [population, estimated] = [zones.reduce((a, z) => a + membersAt(time, z.idx), 0), false]
  else if (source.exact(f) && !f.connected) [population, estimated] = [source.size, false]
  else if (!f.connected && slots.length >= 5) population = Math.round(rate * source.size)
  return {
    slots,
    tested,
    cursor: i,
    index: source.name,
    exact: source.exact(f),
    population,
    estimated,
  }
}

interface Source {
  name: string
  size: number
  at(i: number): number
  exact(f: Filters): boolean
}

const only = (f: Filters, ...keys: (keyof Filters)[]): boolean =>
  (Object.keys(f) as (keyof Filters)[]).every((k) => f[k] === undefined || keys.includes(k))

function candidates(
  f: Filters,
  country: number | undefined,
  zones: readonly { idx: number; start: number; blocks: number }[],
  today: number,
  seed: number,
): Source {
  /* Most connected first: sociability is stored as a rank. */
  if (f.connected) {
    const cum = cumulative(zones.map((z) => z.blocks))
    const total = cum[cum.length - 1]
    const next = zones.map(() => 0)
    const order: number[] = []
    return {
      name: 'sociability rank',
      size: Math.min(4000, total * BLOCK),
      at(i) {
        while (order.length <= i) {
          // Deal ranks out to zones in proportion to their size.
          const k = order.length
          let zi = 0
          let worst = Infinity
          zones.forEach((z, j) => {
            const due = (next[j] + 0.5) / z.blocks
            if (due < worst) [worst, zi] = [due, j]
          })
          const z = zones[zi]
          const n = z.blocks * BLOCK
          order[k] = z.start * BLOCK + unpermute(sociabilityKey(z.idx), n, n - 1 - next[zi]++)
        }
        return order[i]
      },
      exact: (x) => only(x, 'connected', 'country'),
    }
  }

  /* Posting tier and joining year are ranges of the activity index. */
  if (f.tier !== undefined || f.joinedYear !== undefined) {
    const parts: { s: number; from: number; n: number }[] = []
    for (const z of zones) {
      for (let k = 0; k < CLASS_COUNT; k++) {
        if (!classMayMatch(k, f, today)) continue
        for (let c = 0; c < CELLS; c++) {
          const s = streamIndex(z.idx, k, 0, 0) + c
          if (f.tier !== undefined && streamTier(s) !== f.tier) continue
          const u = sizeOfStream(s)
          let from = 0
          let to = Math.floor(u * joinShare(streamClass(s), today))
          if (f.joinedYear !== undefined) {
            from = Math.ceil(u * joinShare(k, dayNumber(f.joinedYear, 1, 1)))
            to = Math.min(to, Math.floor(u * joinShare(k, dayNumber(f.joinedYear + 1, 1, 1))))
          }
          if (to > from) parts.push({ s, from, n: to - from })
        }
      }
    }
    const cum = cumulative(parts.map((p) => p.n))
    const size = cum.length ? cum[cum.length - 1] : 0
    return {
      name:
        f.tier !== undefined && f.joinedYear !== undefined
          ? 'posting tier × joining order'
          : f.tier !== undefined
            ? 'posting tier'
            : 'joining order',
      size,
      at(i) {
        const x = permute(seed, size, i)
        const j = bucket(cum, x)
        return slotAt(parts[j].s, parts[j].from + x - (j ? cum[j - 1] : 0))
      },
      exact: (y) => only(y, 'tier', 'joinedYear', 'country'),
    }
  }

  /* Interests are found through the communities devoted to them. */
  if (f.interest !== undefined) {
    const groups: Community[] = []
    for (let l = 0; l < COMMUNITY_LAYERS; l++) {
      const countries =
        l >= 2 ? [0] : country !== undefined ? [country] : COUNTRIES.slice(0, 60).map((c) => c.idx)
      if (l >= 2 && country !== undefined) continue
      for (const c of countries)
        for (let i = 0; i < communityCount(l); i++) {
          const g = community(l, c, i)
          if (g.topic === f.interest) groups.push(g)
        }
    }
    if (groups.length) {
      const cum = cumulative(groups.map((g) => g.members))
      const size = cum[cum.length - 1]
      return {
        name: `communities about ${INTERESTS[f.interest].label.toLowerCase()}`,
        size,
        at(i) {
          const x = permute(seed, size, i)
          const j = bucket(cum, x)
          return communityMember(groups[j], x - (j ? cum[j - 1] : 0))
        },
        exact: () => false,
      }
    }
  }

  /* Everything else: geography × age, both contiguous in slot space. */
  const roles: number[] = []
  for (let r = 0; r < BLOCK; r++) if (classMayMatch(classOfRole(r), f, today)) roles.push(r)
  const start =
    f.city !== undefined
      ? CITIES[f.city].start
      : country !== undefined
        ? COUNTRIES[country].start
        : 0
  const blocks =
    f.city !== undefined
      ? CITIES[f.city].blocks
      : country !== undefined
        ? COUNTRIES[country].blocks
        : BLOCKS
  const size = blocks * roles.length
  return {
    name:
      f.city !== undefined
        ? 'city range'
        : country !== undefined
          ? 'country range'
          : 'whole population',
    size,
    at(i) {
      const x = permute(seed, size, i)
      return (start + Math.floor(x / roles.length)) * BLOCK + roles[x % roles.length]
    },
    exact: (y) => only(y, 'country'),
  }
}

function classMayMatch(k: number, f: Filters, today: number): boolean {
  const y = civil(today).y
  const c = CLASSES[k]
  return y - c.from + 1 >= (f.ageMin ?? 0) && y - c.to <= (f.ageMax ?? 200)
}

function matches(f: Filters, slot: number, time: number, country: number | undefined): boolean {
  const m = getMember(slot)
  const l = getLife(slot)
  const z = Math.floor(
    localDay(time, ZONES[CITIES[getBlock(Math.floor(slot / BLOCK)).city.idx].zone].idx),
  )
  if (m.joined > z) return false
  const city = cityOn(l, z)
  if (f.city !== undefined && city.idx !== f.city) return false
  if (country !== undefined && city.country !== country) return false
  const age = yearsBetween(m.birth, z)
  if (age < (f.ageMin ?? 0) || age > (f.ageMax ?? 200)) return false
  if (f.joinedYear !== undefined && civil(m.joined).y !== f.joinedYear) return false
  if (f.tier !== undefined && streamTier(m.seat.stream) !== f.tier) return false
  if (f.occupation && !occupationOn(l, z).title.toLowerCase().includes(f.occupation.toLowerCase()))
    return false
  if (f.interest !== undefined && !hobbiesOn(l, z).some((h) => h.topic === f.interest)) return false
  if (f.status && relationOn(m, z).status !== f.status) return false
  if (f.trait) {
    const v = personalityOf(slot, m.seat, age)[f.trait.id]
    if (f.trait.high ? v < 0.68 : v > 0.32) return false
  }
  return true
}

/* -------------------------------------------------------------- name search */

const fold = (s: string): string =>
  s
    .normalize('NFD')
    .replace(/[\u0300-\u036f’']/g, '')
    .replace(/ł/g, 'l')
    .replace(/ø/g, 'o')
    .replace(/đ/g, 'd')
    .replace(/ı/g, 'i')
    .toLowerCase()

export interface NameResult {
  slots: number[]
  scanned: number
  hits: number
  /** How many people the sample stands for. */
  pool: number
  countries: number
}
const BLOCKS_PER_ROUND = 40

/**
 * Look for people by name in a random sample of family blocks, restricted to
 * countries whose naming cultures contain the words searched for.
 */
export function findByName(query: string, time: number, limit: number, round = 0): NameResult {
  const words = fold(query).split(/\s+/).filter(Boolean)
  if (!words.length) return { slots: [], scanned: 0, hits: 0, pool: 0, countries: 0 }
  const known = CULTURE_KEYS.filter((k) => {
    const c = culture(k)
    return words.every(
      (w) =>
        [...c.given[0], ...c.given[1], ...c.last].some((n) => fold(n).startsWith(w)) ||
        (c.compound && w.length > 5),
    )
  })
  const where = COUNTRIES.filter((c) =>
    c.cultures.some((x) => x.weight >= 3 && known.includes(x.name)),
  )
  const pool = where.length ? where : COUNTRIES
  const cum = cumulative(pool.map((c) => c.blocks))
  const total = cum[cum.length - 1]
  const r = new Rng(
    hash2(
      NS,
      query.length,
      words
        .join()
        .split('')
        .reduce((a, ch) => (a * 31 + ch.charCodeAt(0)) | 0, 7) +
        round * 7919,
    ),
  )
  const found: { slot: number; whole: number }[] = []
  let scanned = 0
  let hits = 0
  const today = Math.floor(localDay(time, 0))
  for (let i = 0; i < BLOCKS_PER_ROUND; i++) {
    const x = r.int(total)
    const j = bucket(cum, x)
    for (const m of getBlock(pool[j].start + x - (j ? cum[j - 1] : 0)).members) {
      scanned++
      if (m.joined > today) continue
      const parts = fold(`${m.first} ${lastNameOn(m, today)}`).split(' ')
      const whole = words.filter((w) => parts.includes(w)).length
      if (whole < words.length - 1 || !words.every((w) => parts.some((p) => p.startsWith(w))))
        continue
      hits++
      found.push({ slot: m.slot, whole })
    }
  }
  // Exact names first, then names that merely begin the same way.
  const slots = found
    .sort((a, b) => b.whole - a.whole)
    .slice(0, limit)
    .map((x) => x.slot)
  return { slots, scanned, hits, pool: total * BLOCK, countries: pool.length }
}

/** Members whose birthday is today, from a daily sample of blocks. */
export function birthdaysToday(time: number, limit: number): number[] {
  const out: number[] = []
  const base = Math.floor(time / 86_400_000)
  for (let i = 0; out.length < limit && i < 220; i++) {
    const block = getBlock(within(hash3(NS, base, i, 5), BLOCKS))
    const today = Math.floor(localDay(time, block.city.zone))
    const y = civil(today).y
    for (const m of block.members) {
      if (m.joined < today && anniversary(m.birth, y) === today && out.length < limit)
        out.push(m.slot)
    }
  }
  return out
}

/** A uniformly random member who has joined. `n` selects which one. */
export function randomMember(n: number, time: number): number {
  for (let k = 0; ; k++) {
    const slot = within(hash2(NS, n, k), BLOCKS * BLOCK, hash2(NS, n, -1 - k))
    if (k > 40 || seatJoined(slot, time)) return slot
  }
}
const seatJoined = (slot: number, time: number): boolean => {
  const s = seatOf(slot)
  const k = streamClass(s.stream)
  return (s.rank + 0.5) / sizeOfStream(s.stream) < joinShare(k, localDay(time, 0) - 1)
}

export { TIERS, YEAR }
