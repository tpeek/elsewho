import { POPULATION } from './config'
import { GEO } from './data/geo'
import { namespace, permute, unpermute } from './hash'

/**
 * Hierarchical population partition.
 *
 * Internally people live in a dense "slot" space that mirrors geography:
 *
 *   country > time zone > city > block of 64 > role (0 = oldest .. 63 = youngest)
 *
 * Every level is a contiguous range, so "someone in Lisbon" is arithmetic, not
 * a search. Public IDs are a keyed permutation of slots, which makes IDs look
 * random while staying invertible in constant time.
 */
export const BLOCK = 64
export const BLOCKS = POPULATION / BLOCK // 31,250,000 for two billion
export const POPULATION_SLOTS = POPULATION

const MIN_ZONE_BLOCKS = 12_000
const MIN_CITY_BLOCKS = 640

export interface City {
  idx: number
  name: string
  admin: string
  lat: number
  lon: number
  zone: number
  country: number
  start: number
  blocks: number
}
export interface Zone {
  idx: number
  country: number
  /** Hours east of UTC. Elsewho never adopted daylight saving time. */
  offset: number
  start: number
  blocks: number
  cities: City[]
}
export interface Country {
  idx: number
  code: string
  name: string
  language: string
  cultures: { name: string; weight: number }[]
  calendar: string
  tertiary: number
  start: number
  blocks: number
  zones: Zone[]
  cities: City[]
}

/** Split `total` in proportion to weights, each part at least `min`. */
function allocate(total: number, weights: number[], min: number): number[] {
  const sum = weights.reduce((a, b) => a + b, 0)
  const out = weights.map((w) => Math.max(min, Math.floor((total * w) / sum)))
  // Give or take the rounding difference from the largest part.
  const big = weights.indexOf(Math.max(...weights))
  out[big] += total - out.reduce((a, b) => a + b, 0)
  return out
}

export const COUNTRIES: Country[] = []
export const ZONES: Zone[] = []
export const CITIES: City[] = []

{
  const heads = GEO.map(([head]) => head.split('|'))
  const shares = allocate(
    BLOCKS,
    heads.map((h) => Number(h[3])),
    MIN_ZONE_BLOCKS,
  )
  let cursor = 0
  GEO.forEach(([, ...zones], ci) => {
    const h = heads[ci]
    const country: Country = {
      idx: ci,
      code: h[0],
      name: h[1],
      language: h[2],
      cultures: h[4].split(',').map((c) => {
        const [name, weight] = c.split(':')
        return { name, weight: Number(weight) }
      }),
      calendar: h[5],
      tertiary: Number(h[6]),
      start: cursor,
      blocks: shares[ci],
      zones: [],
      cities: [],
    }
    COUNTRIES.push(country)
    const parsed = zones.map(([offset, list]) => ({
      offset,
      rows: list.split('/').map((r) => r.split(';')),
    }))
    const zoneW = parsed.map((z) => z.rows.reduce((a, r) => a + Number(r[4]), 0))
    const zoneBlocks = allocate(country.blocks, zoneW, MIN_ZONE_BLOCKS)
    parsed.forEach((z, zi) => {
      const zone: Zone = {
        idx: ZONES.length,
        country: ci,
        offset: z.offset,
        start: cursor,
        blocks: zoneBlocks[zi],
        cities: [],
      }
      ZONES.push(zone)
      country.zones.push(zone)
      const cityBlocks = allocate(
        zone.blocks,
        z.rows.map((r) => Number(r[4])),
        MIN_CITY_BLOCKS,
      )
      z.rows.forEach((r, i) => {
        const city: City = {
          idx: CITIES.length,
          name: r[0],
          admin: r[1],
          lat: Number(r[2]),
          lon: Number(r[3]),
          zone: zone.idx,
          country: ci,
          start: cursor,
          blocks: cityBlocks[i],
        }
        cursor += cityBlocks[i]
        CITIES.push(city)
        zone.cities.push(city)
        country.cities.push(city)
      })
    })
  })
}

function rangeFinder(items: { start: number }[]): (block: number) => number {
  const starts = Float64Array.from(items, (i) => i.start)
  return (block) => {
    let lo = 0
    let hi = starts.length - 1
    while (lo < hi) {
      const mid = (lo + hi + 1) >> 1
      if (starts[mid] <= block) lo = mid
      else hi = mid - 1
    }
    return lo
  }
}

export const zoneOfBlock = rangeFinder(ZONES)
export const cityOfBlock = rangeFinder(CITIES)

const ID_KEY = namespace('public-id')

/** Slot (0-based, internal) to public ID (1-based). */
export const idOf = (slot: number): number => permute(ID_KEY, POPULATION, slot) + 1
/** Public ID to slot. */
export const slotOf = (id: number): number => unpermute(ID_KEY, POPULATION, id - 1)

export const isValidId = (id: number): boolean =>
  Number.isInteger(id) && id >= 1 && id <= POPULATION

export const blockOf = (slot: number): number => Math.floor(slot / BLOCK)
export const homeCity = (slot: number): City => CITIES[cityOfBlock(blockOf(slot))]
export const homeZone = (slot: number): Zone => ZONES[zoneOfBlock(blockOf(slot))]
export const countryOf = (slot: number): Country => COUNTRIES[homeZone(slot).country]
export const countryByCode = (code: string): Country | undefined =>
  COUNTRIES.find((c) => c.code === code)

export const LANGUAGES: string[] = [...new Set(COUNTRIES.map((c) => c.language))].sort()
