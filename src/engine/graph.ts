import { joinedOn, seatOf } from './activity'
import { Lru } from './cache'
import { birthOf, getBlock, getMember, kinLabel, kinOf } from './family'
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
import { SOC_MAX, sociability } from './personality'
import { BLOCK, blockOf, COUNTRIES, countryOf, homeCity, POPULATION_SLOTS } from './partition'

/**
 * The friendship graph.
 *
 * Friendships are never stored and never generated "for" one person. Each
 * layer defines a symmetric predicate edge(u, v) over a small group both
 * people can enumerate (family, street, school year, university, workplace,
 * community, chance pairing). A friend list is the union of those layers, so
 * if A lists B then B necessarily lists A, on the same date, for the same
 * reason.
 */
const YEAR = 365.2425

export type Tie = 'family' | 'neighbour' | 'school' | 'university' | 'work' | 'community' | 'chance'
export interface Friendship {
  slot: number
  tie: Tie
  /** Day number the friendship began on Elsewho. */
  since: number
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

/** Every friendship this person will ever have, sorted by date. */
export const allFriends = (slot: number): Friendship[] => lists.get(slot, () => buildFriends(slot))

export function friendsOn(slot: number, day: number): Friendship[] {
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

export const friendCount = (slot: number, day: number): number => friendsOn(slot, day).length

function buildFriends(slot: number): Friendship[] {
  const me = basicsOf(slot)
  const soc = sociability(slot)
  const found = new Map<number, Friendship>()
  const add = (other: number, tie: Tie, from: number, closeness: number) => {
    const o = basicsOf(other)
    const since =
      Math.max(me.joined, o.joined, from) +
      (tie === 'family' ? pair(NS.lag, slot, other, 0) * 30 : lag(slot, other))
    const prev = found.get(other)
    if (!prev) found.set(other, { slot: other, tie, since, closeness })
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
    const u = k.kind === 'spouse' ? k.member.union : null
    // In-laws connect through a marriage, so not before it began.
    add(
      k.member.slot,
      'family',
      u ? u.start : k.kind === 'inlaw' ? inlawSince(slot, k.member.slot) : 0,
      near ? 1 : k.kind === 'inlaw' ? 0.45 : 0.6,
    )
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

  return [...found.values()].sort((a, b) => a.since - b.since || a.slot - b.slot)
}

const sociable = (j: Job): boolean =>
  j.local && j.place.industry.id !== 'home' && j.place.industry.id !== 'household'

const adultFrom = (a: Basics, b: Basics, age: number): number =>
  Math.abs(a.birth - b.birth) < 4 * YEAR ? 0 : Math.max(a.birth, b.birth) + age * YEAR

/** Date of the union that makes two people in-laws (the later one, if two). */
function inlawSince(a: number, b: number): number {
  const block = getBlock(blockOf(a))
  const x = a % BLOCK
  const y = b % BLOCK
  for (const m of block.members) {
    const u = m.union
    if (!u || u.b < 0 || u.a !== m.role) continue
    const near = (p: number, q: number) => {
      const { parents, parentUnion } = block.members[p]
      return (
        p === q ||
        (parents !== null && parents.indexOf(q) >= 0) ||
        (parentUnion !== null && parentUnion.children.indexOf(q) >= 0)
      )
    }
    if ((near(u.a, x) && near(u.b, y)) || (near(u.a, y) && near(u.b, x))) return u.start
  }
  return 0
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

export const areFriends = (a: number, b: number, day: number): Friendship | undefined =>
  friendsOn(a, day).find((f) => f.slot === b)

/** A short human reason for a friendship, from a's point of view. */
export function tieLabel(a: number, f: Friendship): string {
  switch (f.tie) {
    case 'family': {
      const k = kinOf(a).find((x) => x.member.slot === f.slot)
      return k ? kinLabel(k.kind, k.member.gender) : 'family'
    }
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
  const known = new Set(mine.map((f) => f.slot))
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
