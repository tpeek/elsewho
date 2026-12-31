import { exp, log, pow } from './exact'
import type { Mood } from './content/compose'

/**
 * The part of engagement the page itself needs: turning the recorded moments
 * of a post into counts at an instant. Kept free of world data so the main
 * thread can animate counters without loading the engine.
 */
const DAY = 86_400_000
const HALF_HOUR = 1_800_000

export const REACTIONS = ['like', 'love', 'laugh', 'wow', 'sad', 'angry'] as const
export type Reaction = (typeof REACTIONS)[number]

export const MIX: Record<Mood, number[]> = {
  happy: [0.62, 0.3, 0.02, 0.05, 0.0, 0.01],
  love: [0.54, 0.38, 0.05, 0.02, 0.01, 0],
  funny: [0.4, 0.06, 0.5, 0.02, 0.01, 0.01],
  sad: [0.28, 0.24, 0, 0.02, 0.46, 0],
  angry: [0.5, 0.03, 0.27, 0.06, 0.05, 0.09],
  awe: [0.58, 0.28, 0.01, 0.13, 0, 0],
  neutral: [0.72, 0.12, 0.09, 0.05, 0.01, 0.01],
}

export interface Crowd {
  kind: 'viral' | 'followers'
  /** Final reactions, comments and shares from people beyond the friends. */
  reactions: number
  comments: number
  shares: number
  /** Hours for the curve to reach 63%, as the crowd lives them. */
  tau: number
  /**
   * Those hours: how many have passed at each half hour from midnight UTC, from
   * 0 to 24. While most of a country is asleep they hardly pass at all.
   */
  hours: readonly number[]
}
type Pace = Pick<Crowd, 'tau' | 'hours'>

/** Hours lived since 1970, 24 a day. */
function lived(hours: readonly number[], time: number): number {
  const day = Math.floor(time / DAY)
  const x = (time - day * DAY) / HALF_HOUR
  const i = Math.floor(x)
  return day * 24 + hours[i] + (x - i) * (hours[i + 1] - hours[i])
}
/** The moment by which that many hours have been lived. */
function momentOf(hours: readonly number[], total: number): number {
  const day = Math.floor(total / 24)
  const rest = total - day * 24
  let i = 0
  while (i < 47 && hours[i + 1] <= rest) i++
  return day * DAY + (i + (rest - hours[i]) / (hours[i + 1] - hours[i])) * HALF_HOUR
}

/** Share of the final crowd that has arrived by an instant. */
export function growth({ tau, hours }: Pace, posted: number, now: number): number {
  if (now <= posted) return 0
  return 1 - exp(-pow((lived(hours, now) - lived(hours, posted)) / tau, 1.35))
}
/** When number `i` of a crowd of `size` arrives: the first moment at which it counts i + 1. */
export function arrival({ tau, hours }: Pace, posted: number, i: number, size: number): number {
  const share = Math.min((i + 1) / size, 1 - 1e-12)
  return Math.floor(momentOf(hours, lived(hours, posted) + tau * pow(-log(1 - share), 1 / 1.35)))
}

/** Every moment something happened to a post, in time order. Comments are told separately. */
export interface Moments {
  posted: number
  mood: Mood
  reactions: number[]
  types: number[]
  shares: number[]
  crowd: Crowd | null
}

export interface Counts {
  reactions: number
  comments: number
  shares: number
  /** Per reaction type, in REACTIONS order. */
  types: number[]
}

/** Counts as of an instant. Monotone in time and never more than exist. */
export function countsOf(m: Moments, said: readonly number[], now: number): Counts {
  const types = [0, 0, 0, 0, 0, 0]
  for (let i = 0; i < m.reactions.length && m.reactions[i] <= now; i++) types[m.types[i]]++
  let comments = 0
  while (comments < said.length && said[comments] <= now) comments++
  let shares = 0
  while (shares < m.shares.length && m.shares[shares] <= now) shares++
  if (m.crowd) {
    const g = growth(m.crowd, m.posted, now)
    const n = Math.floor(m.crowd.reactions * g)
    const mix = MIX[m.mood]
    let given = 0
    for (let i = 1; i < 6; i++) {
      const k = Math.floor(n * mix[i])
      types[i] += k
      given += k
    }
    types[0] += n - given
    comments += Math.floor(m.crowd.comments * g)
    shares += Math.floor(m.crowd.shares * g)
  }
  return { reactions: types.reduce((a, b) => a + b, 0), comments, shares, types }
}
