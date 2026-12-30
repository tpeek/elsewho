import { pow } from './exact'
import { INTERESTS } from './data/interests'
import { COMPANY_WORDS, INDUSTRIES, type Industry } from './data/work'
import { bucket, cumulative, hash2, hash3, namespace, permute, Rng, unit2, unpermute } from './hash'
import { surname } from './names'
import {
  BLOCK,
  blockOf,
  BLOCKS,
  CITIES,
  COUNTRIES,
  countryOf,
  homeCity,
  type City,
} from './partition'

/**
 * Affiliation groups: school years, universities, workplaces, communities.
 *
 * Each layer shuffles a population range with a keyed permutation and cuts
 * the result into small cells. person -> cell is a permutation, cell ->
 * members is its inverse, so both directions are O(1) and need no tables.
 */

/* ------------------------------------------------------------------ schools */

const NS_SCHOOL = namespace('school')
export const SCHOOL_CELL = 128

export interface School {
  key: string
  name: string
  city: City
  role: number
  cell: number
}

const schoolsIn = (city: City): number => Math.max(1, Math.ceil(city.blocks / SCHOOL_CELL / 3))

export function schoolOf(slot: number): School {
  const city = homeCity(slot)
  const role = slot % BLOCK
  const x = permute(hash3(NS_SCHOOL, city.idx, role, 0), city.blocks, blockOf(slot) - city.start)
  const cell = Math.floor(x / SCHOOL_CELL)
  const n = cell % schoolsIn(city)
  return { key: `${city.idx}-${n}`, name: schoolName(city, n), city, role, cell }
}

function schoolName(city: City, n: number): string {
  const r = new Rng(hash3(NS_SCHOOL, city.idx, n, 1))
  const cultures = COUNTRIES[city.country].cultures
  const s = surname(cultures[0].name, r)
  const w = [
    'Riverside',
    'Hillcrest',
    'Lakeview',
    'Northgate',
    'Westbrook',
    'St. Clare’s',
    'Parkside',
    'Eastfield',
    'Oak Lane',
    'Harbour Road',
  ][r.int(10)]
  return r.pick([
    `${s} High School`,
    `${w} High School`,
    `${city.name} School No. ${1 + r.int(80)}`,
    `${s} Secondary School`,
    `${w} Secondary School`,
    `${city.name} ${r.pick(['Central', 'North', 'South', 'East', 'West'])} School`,
  ])
}

export function schoolMembers(s: School): number[] {
  const out: number[] = []
  const key = hash3(NS_SCHOOL, s.city.idx, s.role, 0)
  const to = Math.min(s.city.blocks, (s.cell + 1) * SCHOOL_CELL)
  for (let x = s.cell * SCHOOL_CELL; x < to; x++)
    out.push((s.city.start + unpermute(key, s.city.blocks, x)) * BLOCK + s.role)
  return out
}

/* ------------------------------------------------------------- universities */

const NS_UNI = namespace('university')
export const UNI_CELL = 200

export interface University {
  key: string
  name: string
  country: number
  role: number
  cell: number
}

export function universityOf(slot: number): University {
  const c = countryOf(slot)
  const role = slot % BLOCK
  const x = permute(hash3(NS_UNI, c.idx, role, 0), c.blocks, blockOf(slot) - c.start)
  const cell = Math.floor(x / UNI_CELL)
  const count = Math.max(3, Math.min(140, c.cities.length * 3))
  const n = hash3(NS_UNI, c.idx, cell, role) % count
  const city = c.cities[n % c.cities.length]
  const kind = Math.floor(n / c.cities.length)
  const name =
    kind === 0
      ? `University of ${city.name}`
      : kind === 1
        ? `${city.name} Institute of Technology`
        : `${city.name} College of Arts`
  return { key: `${c.idx}-${n}`, name, country: c.idx, role, cell }
}

export function universityCell(u: University): number[] {
  const c = COUNTRIES[u.country]
  const key = hash3(NS_UNI, c.idx, u.role, 0)
  const out: number[] = []
  const to = Math.min(c.blocks, (u.cell + 1) * UNI_CELL)
  for (let x = u.cell * UNI_CELL; x < to; x++)
    out.push((c.start + unpermute(key, c.blocks, x)) * BLOCK + u.role)
  return out
}

/* --------------------------------------------------------------- workplaces */

const NS_WORK = namespace('workplace')
export const WORK_CELL = 90
export const WORK_STAGES = 4
const industryCum = cumulative(INDUSTRIES.map((i) => i.weight))

export interface Workplace {
  city: City
  stage: number
  cell: number
  industry: Industry
  name: string
}

export function workplace(city: City, stage: number, cell: number): Workplace {
  const r = new Rng(hash3(NS_WORK ^ city.idx, stage, cell, 1))
  const industry = INDUSTRIES[bucket(industryCum, r.f() * industryCum[industryCum.length - 1])]
  const culture = COUNTRIES[city.country].cultures[0].name
  const name = r
    .pick(industry.names)
    .replace('{S2}', surname(culture, r))
    .replace('{S}', surname(culture, r))
    .replace('{C}', city.name)
    .replace('{W}', r.pick(COMPANY_WORDS))
    .replace('{F}', r.pick(['Anne', 'Luca', 'Marie', 'Clara', 'Vera', 'Rita', 'Thomas', 'Nina']))
  return { city, stage, cell, industry, name }
}

export function workCellOf(slot: number, stage: number): Workplace {
  const city = homeCity(slot)
  const n = city.blocks * BLOCK
  const x = permute(hash2(NS_WORK, city.idx, stage), n, slot - city.start * BLOCK)
  return workplace(city, stage, Math.floor(x / WORK_CELL))
}

/** A workplace in another city for someone who moved there. */
export const adoptedWorkplace = (slot: number, stage: number, city: City): Workplace =>
  workplace(
    city,
    stage,
    hash3(NS_WORK, slot, stage, 2) % Math.ceil((city.blocks * BLOCK) / WORK_CELL),
  )

export function workCandidates(city: City, stage: number, cell: number): number[] {
  const n = city.blocks * BLOCK
  const key = hash2(NS_WORK, city.idx, stage)
  const out: number[] = []
  const to = Math.min(n, (cell + 1) * WORK_CELL)
  for (let x = cell * WORK_CELL; x < to; x++) out.push(city.start * BLOCK + unpermute(key, n, x))
  return out
}

/* -------------------------------------------------------------- communities */

const NS_COMM = namespace('community')
export const COMMUNITY_CELL = 160
/** Layers 0-1 are national, 2-3 worldwide. */
export const COMMUNITY_LAYERS = 4
const PER_COUNTRY = 160
const PER_WORLD = 260
const JOIN_SHARE = [0.62, 0.45, 0.55, 0.35]

export interface Community {
  key: string
  layer: number
  country: number
  index: number
  name: string
  topic: number
  /** Range of shuffled seats held by the community. */
  from: number
  members: number
}

const isWorld = (layer: number): boolean => layer >= 2
const zipf = (n: number): number[] => {
  const cum = cumulative(Array.from({ length: n }, (_, i) => 1 / pow(i + 3, 1.02)))
  return cum.map((x) => x / cum[n - 1])
}
const countryCum = zipf(PER_COUNTRY)
const worldCum = zipf(PER_WORLD)

function domain(
  layer: number,
  country: number,
): { start: number; size: number; seats: number; cells: number; key: number; cum: number[] } {
  const start = isWorld(layer) ? 0 : COUNTRIES[country].start * BLOCK
  const size = (isWorld(layer) ? BLOCKS : COUNTRIES[country].blocks) * BLOCK
  const cells = Math.floor((size * JOIN_SHARE[layer]) / COMMUNITY_CELL)
  return {
    start,
    size,
    seats: cells * COMMUNITY_CELL,
    cells,
    key: hash2(NS_COMM, layer, isWorld(layer) ? -1 : country),
    cum: isWorld(layer) ? worldCum : countryCum,
  }
}

/** Pastimes that belong to some countries far more than to others. */
const REGIONAL: Record<string, string[]> = {
  cricket: 'GB IE IN PK BD LK NP AF AU NZ ZA ZW KE UG JM TT AE'.split(' '),
  surfing:
    'US AU NZ BR PT ES FR ZA ID CR PE MX CL EC MA SN PH LK JP GB IE PA DO SV NI GH FJ PG'.split(
      ' ',
    ),
}
const LOCAL = new Map(
  Object.entries(REGIONAL).map(([id, codes]) => [
    INTERESTS.findIndex((t) => t.id === id),
    new Set(codes),
  ]),
)
/** A topic at random; regional ones are nearly always redrawn elsewhere. */
function pickTopic(r: Rng, country: number): number {
  const topic = r.int(INTERESTS.length)
  const places = LOCAL.get(topic)
  if (!places || (country >= 0 && places.has(COUNTRIES[country].code)) || r.chance(0.04))
    return topic
  let other = topic
  while (LOCAL.has(other)) other = r.int(INTERESTS.length)
  return other
}

export function community(layer: number, country: number, index: number): Community {
  const d = domain(layer, country)
  const c = isWorld(layer) ? -1 : country
  const from = index === 0 ? 0 : Math.floor(d.cells * d.cum[index - 1])
  const to = Math.floor(d.cells * d.cum[index])
  const r = new Rng(hash3(NS_COMM, layer, c + 1, index))
  const topic = pickTopic(r, c)
  const t = INTERESTS[topic]
  const places = c < 0 ? ['the World', 'Everywhere', 'Planet Elsewho'] : [COUNTRIES[c].name]
  const city = c < 0 ? null : r.pick(COUNTRIES[c].cities)
  const patterns = [
    `${t.people} of ${r.pick(places)}`,
    `${city ? city.name : 'International'} ${t.people}`,
    `${t.label} for Beginners${city ? ` (${COUNTRIES[c].name})` : ''}`,
    `The ${r.pick(['Slightly Obsessed', 'Late Night', 'Sunday', 'Reluctant', 'Very Serious', 'Friendly', 'Early Morning', 'Impatient'])} ${t.people}`,
    `${t.people} ${r.pick(['After Dark', 'Without Borders', 'United', 'on a Budget', 'and Friends'])}`,
    `${t.people} Anonymous${city ? `, ${city.name}` : ''}`,
  ]
  return {
    key: `${layer}.${isWorld(layer) ? 0 : country}.${index}`,
    layer,
    country: c,
    index,
    name: r.pick(patterns),
    topic,
    from: from * COMMUNITY_CELL,
    members: (to - from) * COMMUNITY_CELL,
  }
}

export function communityByKey(key: string): Community | undefined {
  const [l, c, i] = key.split('.').map(Number)
  if (!(l >= 0 && l < COMMUNITY_LAYERS)) return undefined
  const country = isWorld(l) ? 0 : c
  if (!COUNTRIES[country] || !(i >= 0 && i < (isWorld(l) ? PER_WORLD : PER_COUNTRY)))
    return undefined
  return community(l, country, i)
}

export const communityCount = (layer: number): number => (isWorld(layer) ? PER_WORLD : PER_COUNTRY)

/** The seat of a person in a layer, or -1 when they belong to no community there. */
export function communitySeat(slot: number, layer: number): number {
  const country = countryOf(slot).idx
  const d = domain(layer, country)
  const x = permute(d.key, d.size, slot - d.start)
  return x < d.seats ? x : -1
}

export function communityAtSeat(layer: number, country: number, seat: number): Community {
  const d = domain(layer, country)
  const cell = Math.floor(seat / COMMUNITY_CELL)
  let lo = 0
  let hi = d.cum.length - 1
  while (lo < hi) {
    const mid = (lo + hi) >> 1
    if (cell < Math.floor(d.cells * d.cum[mid])) hi = mid
    else lo = mid + 1
  }
  return community(layer, country, lo)
}

/** The i-th member of a community. Membership lists are exact. */
export function communityMember(c: Community, i: number): number {
  const d = domain(c.layer, Math.max(0, c.country))
  return d.start + unpermute(d.key, d.size, c.from + i)
}

export function communityNeighbours(layer: number, country: number, seat: number): number[] {
  const d = domain(layer, country)
  const from = Math.floor(seat / COMMUNITY_CELL) * COMMUNITY_CELL
  const out: number[] = []
  for (let x = from; x < from + COMMUNITY_CELL; x++) out.push(d.start + unpermute(d.key, d.size, x))
  return out
}

export function communitiesOf(slot: number): Community[] {
  const country = countryOf(slot).idx
  const out: Community[] = []
  for (let l = 0; l < COMMUNITY_LAYERS; l++) {
    const s = communitySeat(slot, l)
    if (s >= 0) out.push(communityAtSeat(l, country, s))
  }
  return out
}

const NS_INT = namespace('interests')
export interface Hobby {
  topic: number
  /** Age in years at which it started, and at which it faded (or Infinity). */
  from: number
  until: number
}

/** Interests: community topics first, then personal ones. */
export function hobbiesOf(slot: number, communities: Community[]): Hobby[] {
  const r = new Rng(hash2(NS_INT, slot, 0))
  const out: Hobby[] = communities.map((c) => ({
    topic: c.topic,
    from: 8 + 14 * r.f(),
    until: Infinity,
  }))
  const country = countryOf(slot).idx
  const extra = 2 + Math.floor(unit2(NS_INT, slot, 1) * 4)
  for (let i = 0; i < extra; i++) {
    const topic = pickTopic(r, country)
    const from = 8 + 40 * pow(r.f(), 1.8)
    out.push({ topic, from, until: r.chance(0.35) ? from + 2 + 14 * r.f() : Infinity })
  }
  const seen = new Set<number>()
  return out.filter((h) => !seen.has(h.topic) && seen.add(h.topic))
}

export { CITIES }
