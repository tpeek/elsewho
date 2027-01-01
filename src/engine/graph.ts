import { joinedOn, seatOf } from './activity'
import { Lru } from './cache'
import { HORIZON_DAYS, LAUNCH_DAY } from './config'
import { log } from './exact'
import {
  birthOf,
  getBlock,
  getMember,
  kinLabel,
  kinOf,
  type Kin,
  type Member,
  type Union,
} from './family'
import {
  communityAtSeat,
  communityNeighbours,
  communitySeat,
  COMMUNITY_LAYERS,
  schoolMembers,
  schoolOf,
  universityCell,
  universityOf,
  workCandidates,
  WORK_STAGES,
} from './groups'
import { hash3, namespace, permute, unit3, unpermute } from './hash'
import { careerTiming, educationLevel, getLife, worksLocally, type Job } from './life'
import { personalityOf, SOC_MAX, sociability } from './personality'
import {
  BLOCK,
  blockOf,
  COUNTRIES,
  countryOf,
  homeCity,
  homeZone,
  POPULATION_SLOTS,
} from './partition'

/**
 * The friendship graph.
 *
 * Friendships are never stored and never generated "for" one person. Each
 * layer defines a symmetric predicate edge(u, v) over a small group both
 * people can enumerate (family, street, school year, university, workplace,
 * community, chance pairing). A friend list is the union of those layers, so
 * if A lists B then B necessarily lists A, from the same date to the same
 * date, for the same reasons.
 *
 * Those dates are day numbers in UTC, with a fraction, because friends can live
 * in different time zones. So a "day" here is an instant: time / DAY_MS.
 */
const YEAR = 365.2425

export type Tie = 'family' | 'neighbour' | 'school' | 'university' | 'work' | 'community' | 'chance'
/** They drifted apart, fell out, or a couple split up: their own, or the one that made them in-laws. */
export type End = 'apart' | 'row' | 'split'
export interface Friendship {
  slot: number
  tie: Tie
  /** When the friendship began on Elsewho. */
  since: number
  /** When it ended, or will, and how; Infinity and null if it never does. */
  until: number
  end: End | null
  /** When two who fell out made up, or will; Infinity if they never do. */
  again: number
  /** 0..1, used for how likely they are to react to each other. */
  closeness: number
}

const NS = {
  neighbour: namespace('edge-neighbour'),
  school: namespace('edge-school'),
  university: namespace('edge-university'),
  work: namespace('edge-work'),
  community: namespace('edge-community'),
  chance: namespace('edge-chance'),
  lag: namespace('edge-lag'),
  end: namespace('edge-end'),
}

/** Tuned so the mean friend count lands near 160 with a long tail. */
const BASE = { neighbour: 0.09, school: 0.42, university: 0.46, work: 0.46, community: 0.14 }
const STREET_BLOCKS = 8
const CHANCE_ROUNDS = 5

const pair = (ns: number, a: number, b: number, salt: number): number =>
  a < b ? unit3(ns, a, b, salt) : unit3(ns, b, a, salt)

/** Days between two people being able to befriend each other and doing so. */
const lag = (a: number, b: number): number => {
  const u = pair(NS.lag, a, b, 0)
  return u * u * 700
}

/* ------------------------------------------------------------------ endings */

/** The chance in a year that two friends lose touch, by how they met. */
const DRIFT: Record<Tie, number> = {
  family: 0,
  neighbour: 0.008,
  school: 0.006,
  university: 0.006,
  work: 0.012,
  community: 0.012,
  chance: 0.02,
}
/** The chance in a year that two friends of average temper fall out. */
const ROW = 0.0015
/** How often someone falls out with people: the blunt about three times as much as the agreeable. */
const temper = (slot: number): number =>
  0.25 + 1.5 * (1 - personalityOf(slot, seatOf(slot), 30).agreeableness)
const TEMPER_MAX = 1.75
/** How many days it takes for something with this chance a year to happen. */
const wait = (u: number, chance: number): number => (-log(1 - u) / chance) * YEAR
/** Days of friendship before these two would fall out, or Infinity if that is beyond `limit`. */
function rowAfter(a: number, b: number, limit: number): number {
  const u = pair(NS.end, a, b, 1)
  if (wait(u, ROW * TEMPER_MAX * TEMPER_MAX) > limit) return Infinity
  // In brackets: multiplied in another order, the last digit could differ between the two.
  const days = 30 + wait(u, ROW * (temper(a) * temper(b)))
  return days > limit ? Infinity : days
}
/** How long it takes two people who fell out to make up, or Infinity: the agreeable manage it more often. */
function madeUpAfter(a: number, b: number): number {
  const u = pair(NS.end, a, b, 5)
  // Tempers run from 0.25 to 1.75, so between 53% and 17% of them do.
  return pair(NS.end, a, b, 4) < 0.59 - 0.12 * (temper(a) + temper(b))
    ? 20 + u * u * 4 * YEAR
    : Infinity
}

/**
 * How a friendship ends. Relatives by blood never fall out, because each goes
 * on mentioning the other. A couple who split may stay friends, and so may the
 * in-laws they leave behind.
 */
function endOf(
  a: number,
  b: number,
  tie: Tie,
  since: number,
  bond: Union | undefined,
): Pick<Friendship, 'until' | 'end' | 'again'> {
  const never = { until: Infinity, end: null, again: Infinity }
  if (bond && bond.ended < Infinity) {
    const couple = bond.b >= 0 && sameTwo(bond, a, b)
    const stay = !couple ? 0.45 : bond.children.length + bond.offspring.length ? 0.5 : 0.3
    if (pair(NS.end, a, b, 0) >= stay) {
      const u = pair(NS.end, a, b, 2)
      const until = bond.ended + behind(a, b) + u * u * (couple ? 60 : 400)
      return { until, end: 'split', again: Infinity }
    }
  }
  if (tie === 'family') return never
  // Whatever lies beyond the last day of the world is not worth working out.
  const left = LAUNCH_DAY + HORIZON_DAYS - since
  const apart = 90 + wait(pair(NS.end, a, b, 3), DRIFT[tie])
  const row = rowAfter(a, b, Math.min(apart, left))
  if (Math.min(apart, row) > left) return never
  if (apart <= row) return { until: since + apart, end: 'apart', again: Infinity }
  return { until: since + row, end: 'row', again: since + row + madeUpAfter(a, b) }
}
const sameTwo = (u: Union, a: number, b: number): boolean => {
  const [x, y] = [a % BLOCK, b % BLOCK]
  return blockOf(a) === blockOf(b) && ((u.a === x && u.b === y) || (u.a === y && u.b === x))
}

/** How much later in UTC a local date can begin, in days, for either of two people. */
const behind = (a: number, b: number): number =>
  Math.max(0, -homeZone(a).offset, -homeZone(b).offset) / 24

interface Basics {
  joined: number
  birth: number
}
/** Cheaper to recompute than to cache: two permutations and some arithmetic. */
function basicsOf(slot: number): Basics {
  const joined = joinedOn(seatOf(slot))
  return { joined, birth: birthOf(slot, joined) }
}

const lists = new Lru<number, Friendship[]>('friend lists', 1200)

/** Every friendship this person will ever have, sorted by the date it began. */
export const allFriends = (slot: number): Friendship[] => lists.get(slot, () => buildFriends(slot))

/** Every friendship so far, ended or not. */
export function friendsBy(slot: number, day: number): Friendship[] {
  const all = allFriends(slot)
  let lo = 0
  let hi = all.length
  while (lo < hi) {
    const mid = (lo + hi) >> 1
    if (all[mid].since <= day) lo = mid + 1
    else hi = mid
  }
  return lo === all.length ? all : all.slice(0, lo)
}
/** Whether a friendship that has begun holds on a day: it has not ended, or they have made up. */
export const holds = (f: Friendship, day: number): boolean => day < f.until || day >= f.again
export const friendsOn = (slot: number, day: number): Friendship[] =>
  friendsBy(slot, day).filter((f) => holds(f, day))

/**
 * Whether two people are not on speaking terms: they fell out, or split up and
 * did not stay friends. Rarely needs a friend list to tell.
 */
export function atOdds(a: number, b: number, day: number): boolean {
  const { union } = getMember(a)
  const couple = union !== null && union.b >= 0 && sameTwo(union, a, b)
  if (couple ? day < union.ended : rowAfter(a, b, day - LAUNCH_DAY) === Infinity) return false
  const f = allFriends(a).find((x) => x.slot === b)
  if (!f) return couple
  return !holds(f, day) && (couple || f.end === 'row')
}

function buildFriends(slot: number): Friendship[] {
  const me = basicsOf(slot)
  const soc = sociability(slot)
  const found = new Map<number, Friendship>()
  const bonds = new Map<number, Union>()
  const add = (other: number, tie: Tie, from: number, closeness: number) => {
    const o = basicsOf(other)
    const since =
      Math.max(me.joined, o.joined, from) +
      behind(slot, other) +
      (tie === 'family' ? pair(NS.lag, slot, other, 0) * 30 : lag(slot, other))
    const prev = found.get(other)
    if (!prev)
      found.set(other, {
        slot: other,
        tie,
        since,
        until: Infinity,
        end: null,
        again: Infinity,
        closeness,
      })
    else {
      // Several layers can connect the same pair: keep the earliest reason.
      if (since < prev.since) {
        prev.since = since
        prev.tie = prev.tie === 'family' ? 'family' : tie
      }
      prev.closeness = Math.max(prev.closeness, closeness)
    }
  }

  /* Family: everyone the kinship table names. */
  for (const k of kinOf(slot)) {
    const near =
      k.kind === 'spouse' || k.kind === 'parent' || k.kind === 'child' || k.kind === 'sibling'
    // In-laws connect through a couple, so not before it was one.
    const u = bondOf(slot, k)
    if (u) bonds.set(k.member.slot, u)
    add(k.member.slot, 'family', u ? u.start : 0, near ? 1 : k.kind === 'inlaw' ? 0.45 : 0.6)
  }

  /* Street: eight neighbouring blocks, 512 people, weighted by age gap. */
  const city = homeCity(slot)
  const block = blockOf(slot)
  const street = city.start + Math.floor((block - city.start) / STREET_BLOCKS) * STREET_BLOCKS
  const end = Math.min(street + STREET_BLOCKS, city.start + city.blocks)
  const role = slot - block * BLOCK
  for (let b = street; b < end; b++) {
    for (let r = 0; r < BLOCK; r++) {
      const v = b * BLOCK + r
      if (v === slot) continue
      const gap = Math.abs(r - role)
      const p = BASE.neighbour * (gap < 6 ? 2 : gap < 14 ? 1 : 0.4) * soc
      const u = pair(NS.neighbour, slot, v, 0)
      if (u < p * SOC_MAX && u < p * sociability(v))
        add(v, 'neighbour', adultFrom(me, basicsOf(v), 12), 0.35)
    }
  }

  /* School year: the same class in the same city. */
  for (const v of schoolMembers(schoolOf(slot))) {
    if (v === slot) continue
    const u = pair(NS.school, slot, v, 0)
    if (u >= BASE.school * soc * SOC_MAX || u >= Math.min(0.92, BASE.school * soc * sociability(v)))
      continue
    const o = basicsOf(v)
    if (Math.abs(o.birth - me.birth) < 1.6 * YEAR)
      add(v, 'school', Math.max(o.birth, me.birth) + 14 * YEAR, 0.5)
  }

  /* University: the same intake, only those who studied. */
  if (educationLevel(slot, me.birth) >= 2) {
    for (const v of universityCell(universityOf(slot))) {
      if (v === slot) continue
      const u = pair(NS.university, slot, v, 0)
      if (
        u >= BASE.university * soc * SOC_MAX ||
        u >= Math.min(0.9, BASE.university * soc * sociability(v))
      )
        continue
      const o = basicsOf(v)
      if (educationLevel(v, o.birth) >= 2)
        add(v, 'university', Math.max(o.birth, me.birth) + 19.2 * YEAR, 0.5)
    }
  }

  /* Work: overlapping spells at the same local employer. */
  const jobs = getLife(slot).jobs
  for (let s = 0; s < Math.min(WORK_STAGES, jobs.length); s++) {
    if (!sociable(jobs[s])) continue
    const j = jobs[s]
    for (const v of workCandidates(city, s, j.place.cell)) {
      if (v === slot) continue
      const u = pair(NS.work, slot, v, s)
      if (u >= BASE.work * soc * SOC_MAX || u >= Math.min(0.9, BASE.work * soc * sociability(v)))
        continue
      const theirs = careerTiming(v, basicsOf(v).birth)
      if (s >= theirs.starts.length) continue
      const from = Math.max(j.start, theirs.starts[s])
      const until = Math.min(
        j.end,
        s + 1 < theirs.starts.length ? theirs.starts[s + 1] : theirs.retires,
      )
      if (until - from < 60 || !worksLocally(v, theirs.starts[s])) continue
      add(v, 'work', from, 0.4)
    }
  }

  /* Communities: the people in the same corner of the same group. */
  const country = countryOf(slot).idx
  for (let l = 0; l < COMMUNITY_LAYERS; l++) {
    const seat = communitySeat(slot, l)
    if (seat < 0) continue
    for (const v of communityNeighbours(l, country, seat)) {
      if (v === slot) continue
      const u = pair(NS.community, slot, v, l)
      if (u >= BASE.community * soc * SOC_MAX || u >= BASE.community * soc * sociability(v))
        continue
      const o = basicsOf(v)
      // Minors are not matched with adults through interest groups.
      if (Math.abs(o.birth - me.birth) > 4 * YEAR) add(v, 'community', adultFrom(me, o, 18), 0.4)
      else add(v, 'community', 0, 0.45)
    }
  }

  /* Chance: random national and worldwide pairings, one partner per round. */
  for (let i = 0; i < CHANCE_ROUNDS; i++) {
    const v = chancePartner(slot, i)
    if (v === slot || v < 0) continue
    if (pair(NS.chance, slot, v, 100 + i) < 0.5)
      add(v, 'chance', adultFrom(me, basicsOf(v), 18), 0.3)
  }

  const out: Friendship[] = []
  for (const f of found.values()) {
    Object.assign(f, endOf(slot, f.slot, f.tie, f.since, bonds.get(f.slot)))
    // Someone who joins after the split does not befriend an ex they have no wish to see.
    if (f.until > f.since) out.push(f)
  }
  return out.sort((a, b) => a.since - b.since || a.slot - b.slot)
}

const sociable = (j: Job): boolean =>
  j.local && j.place.industry.id !== 'home' && j.place.industry.id !== 'household'

const adultFrom = (a: Basics, b: Basics, age: number): number =>
  Math.abs(a.birth - b.birth) < 4 * YEAR ? 0 : Math.max(a.birth, b.birth) + age * YEAR

/** The couple that makes two people partners or in-laws, if that is what they are. */
function bondOf(slot: number, k: Kin): Union | null {
  if (k.kind === 'spouse') return k.member.union
  if (k.kind !== 'inlaw') return null
  const { members } = getBlock(blockOf(slot))
  /* One of them is in the couple, and the other a parent, brother or sister of the other half. */
  const through = (one: Member, other: Member): Union | null => {
    const u = one.union
    if (!u || u.b < 0) return null
    const { parents, parentUnion } = members[u.a === one.role ? u.b : u.a]
    return parents?.includes(other.role) || parentUnion?.children.includes(other.role) ? u : null
  }
  const me = members[slot % BLOCK]
  const [mine, theirs] = [through(me, k.member), through(k.member, me)]
  if (!mine || !theirs) return mine ?? theirs
  /* Two sisters who married two brothers: whichever couple lasts longer, seen from either side. */
  const later = mine.ended - theirs.ended || theirs.id - mine.id
  return later > 0 ? mine : theirs
}

/** An involution: shuffle everyone, then pair up neighbours. */
function chancePartner(slot: number, i: number): number {
  const c = countryOf(slot)
  const world = i >= CHANCE_ROUNDS - 1
  const start = world ? 0 : c.start * BLOCK
  const size = world ? POPULATION_SLOTS : c.blocks * BLOCK
  const key = hash3(NS.chance, world ? -1 : c.idx, i, 0)
  const seat = permute(key, size, slot - start)
  const x = seat % 2 ? seat - 1 : seat + 1
  return x < size ? start + unpermute(key, size, x) : -1
}

/* ------------------------------------------------------------------ queries */

/** Exact mutual friends on a day. */
export function mutualFriends(a: number, b: number, day: number): number[] {
  const set = new Set(friendsOn(a, day).map((f) => f.slot))
  return friendsOn(b, day)
    .filter((f) => set.has(f.slot))
    .map((f) => f.slot)
}

/** What a relative of `a` is to them on a local day, or null before they are one. */
export function kinWord(a: number, relative: number, day: number): string | null {
  const k = kinOf(a).find((x) => x.member.slot === relative)
  if (!k) return null
  const word = kinLabel(k.kind, k.member.gender)
  const u = bondOf(a, k)
  if (!u) return word
  if (day < u.start) return null
  if (k.kind === 'inlaw') return day < u.ended ? word : `former ${word}`
  if (day >= u.ended) return u.married < u.ended ? `ex-${word}` : 'ex'
  return day >= u.married ? word : 'partner'
}

/** A short human reason for a friendship, from a's point of view on a local day. */
export function tieLabel(a: number, f: Friendship, day: number): string {
  switch (f.tie) {
    case 'family':
      return kinWord(a, f.slot, day) ?? `from ${homeCity(a).name}`
    case 'neighbour':
      return `from ${homeCity(a).name}`
    case 'school':
      return schoolOf(a).name
    case 'university':
      return universityOf(a).name
    case 'work': {
      const theirs = getLife(f.slot).jobs
      const j = getLife(a).jobs.find(
        (x, s) => theirs[s]?.place.name === x.place.name && theirs[s].place.cell === x.place.cell,
      )
      return j ? j.place.name : 'work'
    }
    case 'community': {
      const c = countryOf(a).idx
      const cb = countryOf(f.slot).idx
      for (let l = 0; l < COMMUNITY_LAYERS; l++) {
        const x = communitySeat(a, l)
        const y = communitySeat(f.slot, l)
        if (x < 0 || y < 0 || (l < 2 && c !== cb)) continue
        const g = communityAtSeat(l, c, x)
        if (g.key === communityAtSeat(l, cb, y).key) return g.name
      }
      return 'a shared community'
    }
    default:
      return 'met by chance'
  }
}

/** Friends of friends, most connections first. Bounded work. */
export function suggestions(
  slot: number,
  day: number,
  limit: number,
): { slot: number; mutual: number }[] {
  const mine = friendsOn(slot, day)
  // Nor anyone they used to be friends with.
  const known = new Set(friendsBy(slot, day).map((f) => f.slot))
  known.add(slot)
  const tally = new Map<number, number>()
  const step = Math.max(1, Math.floor(mine.length / 24))
  for (let i = 0; i < mine.length; i += step) {
    for (const f of friendsOn(mine[i].slot, day))
      if (!known.has(f.slot)) tally.set(f.slot, (tally.get(f.slot) ?? 0) + 1)
  }
  return [...tally.entries()]
    .sort((a, b) => b[1] - a[1] || a[0] - b[0])
    .slice(0, limit)
    .map(([s]) => ({ slot: s, mutual: mutualFriends(slot, s, day).length }))
}

export { COUNTRIES, getMember }
