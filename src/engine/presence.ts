import {
  CELLS,
  CHRONOTYPES,
  CLASS_COUNT,
  joinShare,
  localDay,
  localDayIndex,
  localMs,
  postsOnDay,
  postsPerDay,
  postsUpTo,
  sizeOfStream,
  streamChrono,
  streamTier,
  streamZone,
  TIERS,
  wakefulness,
  type Seat,
} from './activity'
import { dayType } from './calendar'
import { DAY_MS } from './config'
import { hash2, namespace } from './hash'
import { COUNTRIES, ZONES } from './partition'

/**
 * Who is online. One rule answers both questions: is this person here right
 * now, and how many people are. Someone is here if their habits say so, or if
 * they posted in the last five minutes; the world total is the sum of the same
 * probabilities and the exact count of those posts. Reactions, comments and
 * shares need no rule of their own: people make them during these visits.
 */
const NS = namespace('presence')
/** People come in visits of ten minutes. */
export const VISIT = 600_000
const LINGER = 300_000
/** Average share of the day online, by posting tier. */
const HABIT = [0.012, 0.02, 0.028, 0.04, 0.06, 0.09, 0.14]

function chance(tier: number, chrono: number, zone: number, time: number): number {
  const day = Math.floor(localDay(time, zone))
  const hour = (localMs(time, zone) % DAY_MS) / 3_600_000
  return Math.min(
    0.95,
    HABIT[tier] * wakefulness(chrono, hour, dayType(COUNTRIES[ZONES[zone].country].calendar, day)),
  )
}

const HALF_HOURS = 48
const rhythms = new Map<number, number[]>()
/**
 * How a day passes for the people of a country: of its 24 hours, how many have
 * gone at each half hour from midnight UTC, if an hour is long when many people
 * are here and short when few are. Weekends are taken as other days.
 */
export function rhythmOf(country: number): readonly number[] {
  let hours = rhythms.get(country)
  if (hours) return hours
  const here = Array.from({ length: HALF_HOURS }, () => 0)
  for (const z of COUNTRIES[country].zones)
    for (let c = 0; c < CELLS; c++) {
      let members = 0
      for (let k = 0; k < CLASS_COUNT; k++)
        members += sizeOfStream((z.idx * CLASS_COUNT + k) * CELLS + c)
      for (let i = 0; i < HALF_HOURS; i++) {
        const hour = (localMs((i + 0.5) * (DAY_MS / HALF_HOURS), z.idx) / 3_600_000 + 48) % 24
        here[i] += members * HABIT[streamTier(c)] * wakefulness(streamChrono(c), hour, 0)
      }
    }
  const all = here.reduce((a, b) => a + b, 0)
  hours = [0]
  let sum = 0
  for (const x of here) hours.push(((sum += x) / all) * 24)
  hours[HALF_HOURS] = 24
  rhythms.set(country, hours)
  return hours
}

/** Time of the latest post in (from, to], or null. */
function lastPost(slot: number, seat: Seat, from: number, to: number): number | null {
  const zone = streamZone(seat.stream)
  const first = Math.max(0, localDayIndex(from, zone))
  for (let e = localDayIndex(to, zone); e >= first; e--) {
    const list = postsOnDay(slot, seat, e)
    for (let i = list.length - 1; i >= 0; i--)
      if (list[i].time <= to) return list[i].time > from ? list[i].time : null
  }
  return null
}

export const isOnline = (slot: number, seat: Seat, time: number): boolean =>
  visiting(slot, seat, time) || lastPost(slot, seat, time - LINGER, time) !== null

/** Whether someone's habits put them here, in visits of ten minutes. */
export function visiting(slot: number, seat: Seat, time: number): boolean {
  const s = seat.stream
  const b = Math.floor(time / VISIT)
  return (
    hash2(NS, slot, b) / 4294967296 <
    chance(streamTier(s), streamChrono(s), streamZone(s), b * VISIT)
  )
}

/** When someone was last here, looking back at most two weeks. Never earlier than their latest post. */
export function lastSeen(slot: number, seat: Seat, time: number, joined: number): number | null {
  let seen: number | null = null
  let t = time
  for (let k = 0; k < 2016 && seen === null && t >= joined; k++, t -= VISIT) {
    if (visiting(slot, seat, t)) seen = k === 0 ? time : (Math.floor(t / VISIT) + 1) * VISIT
  }
  return lastPost(slot, seat, seen ?? Math.max(joined, t), time) ?? seen
}

/**
 * The first moment from `time` on that someone is here: `time` itself, or a
 * point `u` of the way through their next visit. Even silent members come more
 * than twenty times in the two weeks searched.
 */
export function nextVisit(slot: number, seat: Seat, time: number, u: number): number {
  if (visiting(slot, seat, time)) return time
  let b = Math.floor(time / VISIT) + 1
  for (let k = 1; k < 2016 && !visiting(slot, seat, b * VISIT); k++) b++
  return (b + u) * VISIT
}

/** Expected number of people online, per zone. */
export function onlineByZone(time: number): Float64Array {
  const t = Math.floor(time / VISIT) * VISIT
  return Float64Array.from(ZONES, (z) => {
    let sum = 0
    let weight = 0
    let here = 0
    const p = new Float64Array(CELLS)
    for (let c = 0; c < CELLS; c++) p[c] = chance(streamTier(c), streamChrono(c), z.idx, t)
    for (let k = 0; k < CLASS_COUNT; k++) {
      const share = joinShare(k, localDay(t, z.idx))
      if (share)
        for (let c = 0; c < CELLS; c++) {
          const members = sizeOfStream((z.idx * CLASS_COUNT + k) * CELLS + c) * share
          const posts = members * postsPerDay(streamTier(c))
          sum += members * p[c]
          weight += posts
          here += posts * p[c]
        }
    }
    // Recent posters whose habits alone would not have put them here.
    return (
      sum +
      (postsUpTo(time, z.idx) - postsUpTo(time - LINGER, z.idx)) *
        (1 - (weight ? here / weight : 0))
    )
  })
}

export { CHRONOTYPES, TIERS }
