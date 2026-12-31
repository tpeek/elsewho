import { postsUpTo, postWindow, type PostRef } from './activity'
import { DAY_MS, LAUNCH_DAY } from './config'
import { contentOf, plainText } from './content/compose'
import { growth, viralPost, viralReach, viralSlots } from './engagement'
import { postSeed, localDay } from './activity'
import { eventsIn, intensity, type WorldEvent } from './events'
import { hash3, namespace, within } from './hash'
import { CITIES, COUNTRIES, ZONES } from './partition'
import { rhythmOf } from './presence'

export interface Topic {
  event: WorldEvent
  /** Expected posts about it in the last hour. */
  perHour: number
  phase: 'rising' | 'peaking' | 'fading'
  /** Relative level over the past week, for a sparkline. */
  curve: number[]
}

/** Average fraction of the audience that cares; checked in tests/engine/content.test.ts. */
const CARE = 0.95

const zonesOf = (e: WorldEvent): number[] =>
  e.scope === 'world'
    ? ZONES.map((z) => z.idx)
    : e.scope === 'country'
      ? COUNTRIES[e.where].zones.map((z) => z.idx)
      : e.scope === 'zone'
        ? [e.where]
        : [CITIES[e.where].zone]

function hourly(time: number): Float64Array {
  return Float64Array.from(
    ZONES,
    (z) => postsUpTo(time, z.idx) - postsUpTo(time - 3_600_000, z.idx),
  )
}

export function trending(time: number, country: number | null, limit: number): Topic[] {
  const day = time / DAY_MS
  const volume = hourly(time)
  const out: Topic[] = []
  for (const event of eventsIn(country, day)) {
    let perHour = 0
    for (const z of zonesOf(event)) {
      if (country !== null && ZONES[z].country !== country) continue
      const share = event.scope === 'city' ? CITIES[event.where].blocks / ZONES[z].blocks : 1
      perHour += volume[z] * share * intensity(event, day, z) * CARE
    }
    if (perHour < 1) continue
    const z0 = zonesOf(event)[0]
    const at = (d: number) =>
      intensity(
        event,
        d,
        country === null
          ? z0
          : ZONES[z0].country === country
            ? z0
            : COUNTRIES[country].zones[0].idx,
      )
    const later = at(day + 0.25)
    const level = at(day)
    out.push({
      event,
      perHour: Math.round(perHour),
      phase: later > level * 1.06 ? 'rising' : later < level * 0.94 ? 'fading' : 'peaking',
      curve: Array.from({ length: 24 }, (_, i) => at(day - 7 + (7 * i) / 23) / event.reach),
    })
  }
  const seen = new Set<string>()
  return out
    .sort((a, b) => b.perHour - a.perHour)
    .filter((t) => !seen.has(t.event.tag) && seen.add(t.event.tag))
    .slice(0, limit)
}

/** How a post opens. An event has only a dozen or so lines, so its page may show one again in other words. */
const opening = (ref: PostRef): string =>
  plainText(contentOf(ref).text)
    .toLowerCase()
    .replace(/[^\p{L} ]/gu, '')
    .split(' ')
    .slice(0, 4)
    .join(' ')

const NS = namespace('topic-sample')
/** Recent posts about an event, found by sampling its audience. Bounded work. */
export function postsAbout(
  event: WorldEvent,
  time: number,
  limit: number,
  budget: number,
): { refs: PostRef[]; sampled: number } {
  const zones = zonesOf(event)
  const refs: PostRef[] = []
  const seen = new Set<string>()
  let sampled = 0
  for (let hours = 1; refs.length < limit && sampled < budget; hours *= 3) {
    const w = postWindow(time - hours * 3_600_000, time - ((hours - 1) / 3) * 3_600_000, zones)
    if (!w.total) continue
    for (let i = 0; i < budget / 3 && refs.length < limit && sampled < budget; i++, sampled++) {
      const ref = w.at(within(hash3(NS, Math.floor(time / 60_000), i, hours), w.total))
      if (contentOf(ref).event?.id !== event.id || seen.has(opening(ref))) continue
      seen.add(opening(ref))
      refs.push(ref)
    }
    if (hours > 60) break
  }
  return { refs: refs.sort((a, b) => b.time - a.time), sampled }
}

/**
 * The most-reacted viral posts of the last two local days. Read directly from
 * the viral index, so this is exact for that tier rather than a search.
 */
export function topPosts(
  time: number,
  country: number | null,
  limit: number,
): { ref: PostRef; reactions: number; rising: boolean }[] {
  const zones = country === null ? ZONES : COUNTRIES[country].zones
  const found: { ref: PostRef; reactions: number; rising: boolean }[] = []
  const deep = country === null ? 3 : 14
  for (const z of zones) {
    const today = Math.floor(localDay(time, z.idx)) - LAUNCH_DAY
    for (const e of [today, today - 1]) {
      if (e < 0) continue
      for (let rank = 0; rank < Math.min(deep, viralSlots(z.idx)); rank++) {
        const ref = viralPost(z.idx, e, rank)
        if (!ref || ref.time > time) continue
        const full = viralReach(z.idx, rank, postSeed(ref), e)
        const pace = { tau: 12, hours: rhythmOf(z.country) }
        const g = growth(pace, ref.time, time)
        found.push({
          ref,
          reactions: full * g,
          rising: growth(pace, ref.time, time + 3_600_000) - g > 0.045,
        })
      }
    }
  }
  return found.sort((a, b) => b.reactions - a.reactions).slice(0, limit)
}
