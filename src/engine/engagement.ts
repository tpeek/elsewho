import { pow } from './exact'
import {
  joinedOn,
  postSeed,
  seatOf,
  streamDayCount,
  streamTier,
  streamZone,
  CELLS,
  CLASS_COUNT,
  postAt,
  type PostRef,
  type Seat,
} from './activity'
import { Lru } from './cache'
import { DAY_MS, LAUNCH_DAY } from './config'
import { contentOf, type Mood } from './content/compose'
import { friendsOn, holds, type Friendship, type Tie } from './graph'
import { hash2, hash3, namespace, permute, unit1, unit2, unit3, unpermute } from './hash'
import {
  countsOf,
  growth,
  arrival,
  MIX,
  REACTIONS,
  type Counts,
  type Crowd,
  type Moments,
} from './live'
import { followersOn, notableOf } from './notables'
import { BLOCK, COUNTRIES, ZONES } from './partition'
import { nextVisit, rhythmOf, VISIT, visiting } from './presence'

/**
 * Engagement.
 *
 * For ordinary posts nothing is a number until someone does it: each friend
 * of the author independently does or does not react, comment or share, at a
 * specific moment, so counts are the length of a list you can open. Public
 * figures and the handful of posts that go viral each day also have a crowd,
 * whose size follows a growth curve and whose members can be indexed.
 *
 * There are no words here. What a comment says and what it leads to need the
 * library of comments, which loads after the first posts: see conversations.ts.
 */
const NS_REACT = namespace('react')
const NS_COMMENT = namespace('comment')
const NS_SHARE = namespace('share')
const NS_HABIT = namespace('reaction-habit')
const NS_VIRAL = namespace('viral')
const NS_CROWD = namespace('crowd')
const HOUR = 3_600_000

/** Calibrated by scripts/calibrate.ts so the mean post earns 2.5 reactions and 0.25 comments. */
export const RATES = { react: 0.0326, comment: 0.0017, share: 0.00097 }

/** People who post constantly get less attention per post. */
const FATIGUE = [0, 3.4, 2.3, 1.45, 0.85, 0.42, 0.24]
const TALKATIVE: Partial<Record<string, number>> = {
  question: 3.2,
  birthday: 3,
  news: 2.6,
  food: 1.2,
  reflection: 1.5,
  meme: 0.7,
  photo: 0.7,
  article: 0.8,
  holiday: 1.3,
  event: 1.2,
}
function reactionFor(mood: Mood, u: number): number {
  const mix = MIX[mood]
  let x = u
  for (let i = 0; i < mix.length; i++) if ((x -= mix[i]) < 0) return i
  return 0
}

/* -------------------------------------------------------------------- viral */

const NZ = CLASS_COUNT * CELLS
/** Posts per stream within one zone-day, as running totals. */
const zoneDays = new Lru<string, Float64Array>('zone days', 600)
function zoneDay(zone: number, e: number): Float64Array {
  return zoneDays.get(`${zone}.${e}`, () => {
    const cum = new Float64Array(NZ + 1)
    for (let i = 0; i < NZ; i++) cum[i + 1] = cum[i] + streamDayCount(zone * NZ + i, e)
    return cum
  })
}

/** How many posts go viral in a zone per day. */
export const viralSlots = (zone: number): number => 30 + Math.floor(ZONES[zone].blocks / 18_000)

/** 0 = the day's biggest post in its zone; -1 = an ordinary post. O(1) both ways. */
export function viralRank(ref: PostRef): number {
  const zone = streamZone(ref.stream)
  const cum = zoneDay(zone, ref.day)
  const n = cum[NZ]
  if (n < 2000) return -1
  const v = permute(hash3(NS_VIRAL, zone, ref.day, 0), n, cum[ref.stream - zone * NZ] + ref.pos)
  return v < viralSlots(zone) ? v : -1
}

/** The post that holds a viral rank on a zone-day. */
export function viralPost(zone: number, e: number, rank: number): PostRef | null {
  const cum = zoneDay(zone, e)
  const n = cum[NZ]
  if (n < 2000) return null
  const x = unpermute(hash3(NS_VIRAL, zone, e, 0), n, rank)
  let lo = 0
  let hi = NZ - 1
  while (lo < hi) {
    const mid = (lo + hi) >> 1
    if (x < cum[mid + 1]) hi = mid
    else lo = mid + 1
  }
  return postAt(zone * NZ + lo, e, x - cum[lo])
}

export const viralReach = (zone: number, rank: number, seed: number, day: number): number => {
  const people = ZONES[zone].blocks * BLOCK * Math.min(1, day / 2600)
  return Math.floor((0.0105 * people * (0.55 + 0.9 * unit1(NS_VIRAL, seed))) / pow(rank + 1, 0.85))
}

/* -------------------------------------------------------------------- crowd */

export function crowdOf(ref: PostRef, quality: number): Crowd | null {
  const seed = postSeed(ref)
  const talk = 0.02 + 0.05 * unit1(NS_CROWD, seed)
  const spread = 0.02 + 0.1 * unit2(NS_CROWD, seed, 1)
  const tau = 5 + 16 * unit2(NS_CROWD, seed, 2)
  const v = viralRank(ref)
  const star = notableOf(ref.slot, seatOf(ref.slot))
  const fans = star ? followersOn(star, LAUNCH_DAY + ref.day) : 0
  const zone = streamZone(ref.stream)
  const viral = v >= 0 ? viralReach(zone, v, seed, ref.day) : 0
  const own = Math.floor(
    fans * 0.0035 * (0.15 + 2.2 * quality * quality) * (0.4 + 1.2 * unit2(NS_CROWD, seed, 3)),
  )
  const reactions = Math.max(viral, own)
  if (reactions < 1) return null
  return {
    kind: viral >= own ? 'viral' : 'followers',
    reactions,
    comments: Math.floor(reactions * talk),
    shares: Math.floor(reactions * spread),
    tau: viral >= own ? tau : tau * 0.5,
    hours: rhythmOf(ZONES[zone].country),
  }
}

/* --------------------------------------------------------------- engagement */

export interface Act {
  slot: number
  time: number
}
export interface Commenter extends Act {
  tie: Tie
}
export interface Engagement {
  reactions: (Act & { type: number })[]
  /** The friends who comment. What they say, and what follows, is in conversations.ts. */
  commenters: Commenter[]
  shares: Act[]
  crowd: Crowd | null
}

const engagements = new Lru<string, Engagement>('engagement', 1500)
export const engagementOf = (ref: PostRef): Engagement =>
  engagements.get(`${ref.slot}.${ref.day}.${ref.ticket}`, () => build(ref))

/**
 * When someone responds: for most, the first time they are here after it
 * happened; the others get round to it hours or days later. Always during one
 * of their visits, so nobody reacts while shown as away.
 */
function respond(slot: number, after: number, u: number, v: number): number {
  const later = (u - PROMPT) / (1 - PROMPT)
  const wait =
    u < PROMPT
      ? 0.01 + 0.15 * (u / PROMPT)
      : Math.min(9 * 24, 0.16 + 1.6 * pow(later / (1 - later + 0.004), 1.15))
  return nextVisit(slot, seatOf(slot), after + wait * HOUR, v)
}
const PROMPT = 0.75

/** The friends who might respond to a post: not an ex, when it is about the split. */
export function respondersOf(ref: PostRef): Friendship[] {
  const { milestone } = contentOf(ref)
  const friends = friendsOn(ref.slot, ref.time / DAY_MS)
  return milestone?.kind === 'separated'
    ? friends.filter((f) => !milestone.who.includes(f.slot))
    : friends
}

function build(ref: PostRef): Engagement {
  const content = contentOf(ref)
  const seed = postSeed(ref)
  const seat = seatOf(ref.slot)
  const fatigue = FATIGUE[streamTier(seat.stream)]
  const appeal = (0.35 + 1.9 * pow(content.quality, 1.5)) * fatigue
  const talk = TALKATIVE[content.category] ?? 1
  const reactions: Engagement['reactions'] = []
  const commenters: Commenter[] = []
  const shares: Act[] = []
  for (const f of respondersOf(ref)) {
    // Someone who means to answer, and falls out with the author first, does not.
    const add = <T extends Act>(list: T[], act: T) => {
      if (holds(f, act.time / DAY_MS)) list.push(act)
    }
    const habit = 0.25 + 1.5 * unit1(NS_HABIT, f.slot)
    const near = f.closeness >= 1 ? 9 : f.closeness > 0.55 ? 3.2 : 0.35 + 1.3 * f.closeness
    const p = appeal * habit * near
    const h = hash2(NS_REACT, seed, f.slot)
    if (h / 4294967296 < RATES.react * p) {
      add(reactions, {
        slot: f.slot,
        time: respond(
          f.slot,
          ref.time,
          unit3(NS_REACT, seed, f.slot, 1),
          unit3(NS_REACT, seed, f.slot, 3),
        ),
        type: reactionFor(content.mood, unit3(NS_REACT, seed, f.slot, 2)),
      })
    }
    if (unit2(NS_COMMENT, seed, f.slot) < Math.min(0.85, RATES.comment * p * talk)) {
      const time = respond(
        f.slot,
        ref.time,
        unit3(NS_COMMENT, seed, f.slot, 1),
        unit3(NS_COMMENT, seed, f.slot, 3),
      )
      add(commenters, { slot: f.slot, time, tie: f.tie })
    }
    if (
      unit2(NS_SHARE, seed, f.slot) <
      RATES.share * p * (content.category === 'article' || content.category === 'meme' ? 4 : 1)
    ) {
      add(shares, {
        slot: f.slot,
        time: respond(
          f.slot,
          ref.time,
          unit3(NS_SHARE, seed, f.slot, 1),
          unit3(NS_SHARE, seed, f.slot, 3),
        ),
      })
    }
  }
  const byTime = (a: Act, b: Act) => a.time - b.time
  return {
    reactions: reactions.sort(byTime),
    commenters: commenters.sort(byTime),
    shares: shares.sort(byTime),
    crowd: crowdOf(ref, content.quality),
  }
}

/** The timeline of a post in the form the page animates. */
export function momentsOf(ref: PostRef): Moments {
  const e = engagementOf(ref)
  return {
    posted: ref.time,
    mood: contentOf(ref).mood,
    reactions: e.reactions.map((x) => x.time),
    types: e.reactions.map((x) => x.type),
    shares: e.shares.map((x) => x.time),
    crowd: e.crowd,
  }
}

/** How much a post has set off by an instant, not counting what commenters went on to say. */
export const stirredAt = (ref: PostRef, now: number): Counts =>
  countsOf(
    momentsOf(ref),
    engagementOf(ref).commenters.map((x) => x.time),
    now,
  )

/* ---------------------------------------------------------- crowd as people */

function audience(ref: PostRef): { start: number; size: number } {
  const c = COUNTRIES[ZONES[streamZone(ref.stream)].country]
  return { start: c.start * BLOCK, size: c.blocks * BLOCK }
}

/**
 * The i-th person of a crowd of `size`: a member of the same country who had
 * joined by then and is here at that moment, or was within the last `patience`
 * minutes, and then did it at the end of that visit. Everyone in the crowd has
 * their own candidates, so nobody is in it twice. Now and then all of them are
 * away; then it is the first who had joined.
 */
export function crowdMember(
  ref: PostRef,
  i: number,
  size: number,
  time: number,
  purpose: number,
  patience = 0,
): Act {
  const a = audience(ref)
  const key = hash3(NS_CROWD, postSeed(ref), purpose, 0)
  const count = Math.max(8, Math.min(512, Math.floor(a.size / size)))
  const candidates: { slot: number; seat: Seat }[] = []
  let slot = 0
  for (let k = 0; k < count; k++) {
    slot = a.start + permute(key, a.size, (i * count + k) % a.size)
    const seat = seatOf(slot)
    if (slot === ref.slot || joinedOn(seat) >= LAUNCH_DAY + ref.day) continue
    if (visiting(slot, seat, time)) return { slot, time }
    candidates.push({ slot, seat })
  }
  for (let ago = VISIT; ago <= patience * 60_000; ago += VISIT) {
    const end = Math.floor(time / VISIT) * VISIT + VISIT - ago - 1
    if (end <= ref.time) break
    const c = candidates.find((x) => visiting(x.slot, x.seat, end))
    if (c) return { slot: c.slot, time: end }
  }
  return { slot: candidates[0]?.slot ?? slot, time }
}

export interface Person {
  slot: number
  time: number
  type: number
}

/** People who reacted, most recent first. */
export function reactorsAt(ref: PostRef, now: number, offset: number, limit: number): Person[] {
  const e = engagementOf(ref)
  const mood = contentOf(ref).mood
  const friends = e.reactions.filter((x) => x.time <= now).reverse()
  const out: Person[] = friends.slice(offset, offset + limit)
  if (e.crowd && out.length < limit) {
    const n = Math.floor(e.crowd.reactions * growth(e.crowd, ref.time, now))
    for (let i = n - 1 - Math.max(0, offset - friends.length); i >= 0 && out.length < limit; i--) {
      const time = arrival(e.crowd, ref.time, i, e.crowd.reactions)
      out.push({
        ...crowdMember(ref, i, e.crowd.reactions, time, 1, 30),
        type: reactionFor(mood, unit3(NS_CROWD, postSeed(ref), i, 4)),
      })
    }
  }
  return out
}

export { growth, REACTIONS, type Counts, type Crowd, type Moments }
