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
} from './activity'
import { Lru } from './cache'
import { LAUNCH_DAY } from './config'
import { contentOf, type Mood } from './content/compose'
import {
  crowdAnswer,
  crowdSay,
  crowdSayings,
  firstSay,
  MAX_CHAIN,
  nextSay,
  oldEnough,
  postOf,
  words,
  type Cast,
  type Post,
  type Say,
} from './content/talk'
import { friendsOn, type Friendship, type Tie } from './graph'
import { hash2, hash3, namespace, permute, Rng, unit1, unit2, unit3, unpermute } from './hash'
import {
  countsOf,
  growth,
  inverseGrowth,
  MIX,
  REACTIONS,
  type Counts,
  type Crowd,
  type Moments,
} from './live'
import { followersOn, notableOf } from './notables'
import { BLOCK, COUNTRIES, ZONES } from './partition'
import { nextVisit, visiting } from './presence'

/**
 * Engagement.
 *
 * For ordinary posts nothing is a number until someone does it: each friend
 * of the author independently does or does not react, comment or share, at a
 * specific moment, so counts are the length of a list you can open. Public
 * figures and the handful of posts that go viral each day also have a crowd,
 * whose size follows a growth curve and whose members can be indexed.
 *
 * A comment can start a conversation: the author, the commenter and a friend of
 * the author take turns, each when they are next here, saying what follows from
 * the line before (content/talk.ts). Every turn counts as a comment.
 */
const NS_REACT = namespace('react')
const NS_COMMENT = namespace('comment')
const NS_SHARE = namespace('share')
const NS_HABIT = namespace('reaction-habit')
const NS_VIRAL = namespace('viral')
const NS_REPLY = namespace('reply')
const NS_CROWD = namespace('crowd')
const HOUR = 3_600_000

/** Calibrated by scripts/calibrate.ts so the mean post earns 2.5 reactions and 0.25 comments. */
export const RATES = { react: 0.0307, comment: 0.00156, share: 0.0009 }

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
  }
}

/* --------------------------------------------------------------- engagement */

export interface Act {
  slot: number
  time: number
}
/** One line of a conversation, with what it takes to write it out. */
export interface Turn extends Act {
  /** How the speaker knows the author; null for the author. */
  tie: Tie | null
  say: Say
  cast: Cast
}
export interface CommentAct extends Turn {
  tie: Tie
  /** What was said after it, in order: each line answers the one before. */
  replies: Turn[]
}
export interface Engagement {
  reactions: (Act & { type: number })[]
  comments: CommentAct[]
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

function build(ref: PostRef): Engagement {
  const content = contentOf(ref)
  const seed = postSeed(ref)
  const seat = seatOf(ref.slot)
  const day = LAUNCH_DAY + ref.day
  const fatigue = FATIGUE[streamTier(seat.stream)]
  const appeal = (0.35 + 1.9 * pow(content.quality, 1.5)) * fatigue
  const talk = TALKATIVE[content.category] ?? 1
  const warm = 0.5 + unit1(NS_REPLY, ref.slot)
  const reactions: Engagement['reactions'] = []
  const commenters: (Act & { tie: Tie })[] = []
  const shares: Act[] = []
  const friends = friendsOn(ref.slot, day)
  for (const f of friends) {
    const habit = 0.25 + 1.5 * unit1(NS_HABIT, f.slot)
    const near = f.closeness >= 1 ? 9 : f.closeness > 0.55 ? 3.2 : 0.35 + 1.3 * f.closeness
    const p = appeal * habit * near
    const h = hash2(NS_REACT, seed, f.slot)
    if (h / 4294967296 < RATES.react * p) {
      reactions.push({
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
      commenters.push({ slot: f.slot, time, tie: f.tie })
    }
    if (
      unit2(NS_SHARE, seed, f.slot) <
      RATES.share * p * (content.category === 'article' || content.category === 'meme' ? 4 : 1)
    ) {
      shares.push({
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
    comments: converse(postOf(ref, content), commenters.sort(byTime), friends, warm),
    shares: shares.sort(byTime),
    crowd: crowdOf(ref, content.quality),
  }
}

/** Chance that a comment by someone the author knows is answered, and that an answer is. */
const ANSWER = 0.42
const GO_ON = 0.72
/** A conversation nobody has added to for this long is over. */
const PATIENCE = 36 * HOUR

/**
 * What each commenter says, and the conversation that follows. Comments are
 * written in the order they were made, so nobody repeats what is already there.
 */
function converse(
  post: Post,
  commenters: (Act & { tie: Tie })[],
  friends: readonly Friendship[],
  warm: number,
): CommentAct[] {
  const used = new Set<Say>()
  const seed = postSeed(post.ref)
  const out: CommentAct[] = []
  for (const c of commenters) {
    const r = new Rng(hash3(NS_REPLY, seed, c.slot, 0))
    const say = firstSay(post, c, c.time, used, r)
    if (!say) continue
    used.add(say)
    const cast: Cast = { commenter: { slot: c.slot, tie: c.tie }, other: null }
    const first: CommentAct = { ...c, say, cast, replies: [] }
    out.push(first)
    let last: Turn = first
    let role: Role = 'c'
    const taken = new Set([post.ref.slot, c.slot])
    while (r.f() < (last === first ? ANSWER * warm : GO_ON)) {
      const next = turnAfter(post, last, role, friends, taken, r)
      if (!next) break
      ;[last, role] = next
      taken.add(last.slot)
      first.replies.push(last)
    }
  }
  return out
}

type Role = 'a' | 'c' | 'x'
/** Who speaks next, when, and what they say; null if nobody has anything to add. */
function turnAfter(
  post: Post,
  last: Turn,
  was: Role,
  friends: readonly Friendship[],
  taken: ReadonlySet<number>,
  r: Rng,
): [Turn, Role] | null {
  const open = new Set<Role>(last.say.replies.map((s) => (s.who === 'cx' ? 'c' : s.who)))
  // Nobody answers themselves; one friend can answer another.
  if (was !== 'x') open.delete(was)
  while (open.size) {
    const roles = [...open]
    const role =
      roles.length > 1 && r.f() < 0.25 && open.has('x') ? 'x' : roles[r.int(roles.length)]
    open.delete(role)
    const cast = { ...last.cast }
    let slot = post.ref.slot
    let tie: Tie | null = null
    if (role === 'c') ({ slot, tie } = cast.commenter)
    if (role === 'x') {
      if (!cast.other || was === 'x') {
        const f = joiner(cast.commenter.tie, friends, taken, r)
        if (!f) continue
        cast.other = { slot: f.slot, tie: f.tie }
      }
      ;({ slot, tie } = cast.other)
    }
    const time = nextVisit(slot, seatOf(slot), last.time + (0.01 + 0.15 * r.f()) * HOUR, r.f())
    if (time > last.time + PATIENCE) continue
    const say = nextSay(post, last.say, role, slot, cast, time, r)
    if (say) return [{ slot, time, tie, say, cast }, role]
  }
  return null
}

/** Another friend of the author who has something to add: usually one who knows the commenter from the same place. */
function joiner(
  tie: Tie,
  friends: readonly Friendship[],
  taken: ReadonlySet<number>,
  r: Rng,
): Friendship | null {
  const others = friends.filter((f) => !taken.has(f.slot))
  const same = others.filter((f) => f.tie === tie)
  const pool = same.length && r.f() < 0.85 ? same : others
  return pool.length ? pool[r.int(pool.length)] : null
}

/** The timeline of a post in the form the page animates. */
export function momentsOf(ref: PostRef): Moments {
  const e = engagementOf(ref)
  const comments = e.comments
    .flatMap((c) => [c.time, ...c.replies.map((x) => x.time)])
    .sort((a, b) => a - b)
  return {
    posted: ref.time,
    mood: contentOf(ref).mood,
    reactions: e.reactions.map((x) => x.time),
    types: e.reactions.map((x) => x.type),
    comments,
    shares: e.shares.map((x) => x.time),
    crowd: e.crowd,
  }
}

export const countsAt = (ref: PostRef, now: number): Counts => countsOf(momentsOf(ref), now)

/* ---------------------------------------------------------- crowd as people */

function audience(ref: PostRef): { start: number; size: number } {
  const c = COUNTRIES[ZONES[streamZone(ref.stream)].country]
  return { start: c.start * BLOCK, size: c.blocks * BLOCK }
}

/**
 * The i-th person of a crowd of `size`: a member of the same country who had
 * joined by then and is here at that moment. Everyone in the crowd has their
 * own candidates, so nobody is in it twice. In the small hours all of them may
 * be asleep; then it is the first who had joined.
 */
export function crowdMember(
  ref: PostRef,
  i: number,
  size: number,
  time: number,
  purpose: number,
): number {
  const a = audience(ref)
  const key = hash3(NS_CROWD, postSeed(ref), purpose, 0)
  const candidates = Math.max(8, Math.min(512, Math.floor(a.size / size)))
  let asleep = -1
  let slot = 0
  for (let k = 0; k < candidates; k++) {
    slot = a.start + permute(key, a.size, (i * candidates + k) % a.size)
    const seat = seatOf(slot)
    if (slot === ref.slot || joinedOn(seat) >= LAUNCH_DAY + ref.day) continue
    if (visiting(slot, seat, time)) return slot
    if (asleep < 0) asleep = slot
  }
  return asleep < 0 ? slot : asleep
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
    const n = Math.floor(e.crowd.reactions * growth(now - ref.time, e.crowd.tau))
    for (let i = n - 1 - Math.max(0, offset - friends.length); i >= 0 && out.length < limit; i--) {
      const time = ref.time + inverseGrowth((i + 0.5) / e.crowd.reactions, e.crowd.tau)
      out.push({
        slot: crowdMember(ref, i, e.crowd.reactions, time, 1),
        time,
        type: reactionFor(mood, unit3(NS_CROWD, postSeed(ref), i, 4)),
      })
    }
  }
  return out
}

/* ------------------------------------------------- conversations of strangers */

/**
 * Comments by strangers come in an order: number i of the crowd is either a
 * comment on the post (level 0) or an answer to someone else in it (levels 1 to
 * 3). Out of every CYCLE of them, LEVELS[k] are at level k, spread evenly. The
 * j-th answer at a level is to number 2j or 2j + 1 of the level above, so any
 * thread can be worked out without listing the others.
 */
export const LEVELS = [55, 18, 6, 2]
const CYCLE = 81
/** For each level, the places in a cycle that belong to it. */
const PLACED: number[][] = LEVELS.map(() => [])
for (let i = 0; i < CYCLE; i++) {
  let level = 0
  let most = 0
  LEVELS.forEach((quota, k) => {
    const behind = quota * (i + 1) - CYCLE * PLACED[k].length
    const answers = k === 0 || PLACED[k - 1].length >= 2 * PLACED[k].length + 2
    if (behind > most && answers) [most, level] = [behind, k]
  })
  PLACED[level].push(i)
}

/** Where the n-th comment of a level stands among all strangers' comments. */
export const crowdIndex = (level: number, n: number): number =>
  Math.floor(n / LEVELS[level]) * CYCLE + PLACED[level][n % LEVELS[level]]
/** How many of the first `n` comments by strangers are on the post itself. */
export const crowdThreads = (n: number): number =>
  Math.floor(n / CYCLE) * LEVELS[0] + PLACED[0].filter((p) => p < n % CYCLE).length
/** Which of the two comments it could be the j-th answer at a level is to. */
export const answered = (seed: number, level: number, j: number): number =>
  2 * j + (unit3(NS_CROWD, seed, j, 10 + level) < 0.5 ? 0 : 1)
/** The answer the n-th comment of a level gets, sooner or later, or -1. */
const answerTo = (seed: number, level: number, n: number): number => {
  const j = Math.floor(n / 2)
  return level < MAX_CHAIN && answered(seed, level + 1, j) === n ? j : -1
}

/** The n-th stranger to comment on a post, with the answers so far. */
function strangerThread(post: Post, crowd: Crowd, count: number, n: number): CommentView {
  const seed = postSeed(post.ref)
  const at = [n]
  while (at.length <= MAX_CHAIN) {
    const j = answerTo(seed, at.length - 1, at[at.length - 1])
    if (j < 0) break
    at.push(j)
  }
  const depth = at.length - 1
  const { topic, general } = crowdSayings(post.content)[depth]
  const key = hash3(NS_CROWD, seed, depth, 20)
  let say = crowdSay({ topic, general }, key, at[depth])
  const lines: ReplyView[] = []
  for (let level = 0; level < at.length; level++) {
    const i = crowdIndex(level, at[level])
    if (i >= count) break
    const time = post.ref.time + inverseGrowth((i + 0.5) / crowd.comments, crowd.tau)
    const slot = crowdMember(post.ref, i, crowd.comments, time, 2)
    const r = new Rng(hash3(NS_COMMENT, seed, i, 50))
    const suits = (s: Say) => oldEnough(s, slot, time)
    if (level) say = crowdAnswer(say, post.content, at.length - 1 - level, r, suits)
    else if (!suits(say))
      say = crowdSay({ topic: topic.filter(suits), general: general.filter(suits) }, key, at[depth])
    lines.push({ slot, time, tie: 'crowd', text: words(post, say, slot, null, time, r) })
  }
  return { ...lines[0], replies: lines.slice(1) }
}

export interface ReplyView {
  slot: number
  time: number
  text: string
  /** How they know the author; null for the author. */
  tie: Tie | 'crowd' | null
}
export interface CommentView extends ReplyView {
  /** The conversation it started, in order: each line answers the one before. */
  replies: ReplyView[]
}

/** Comments with their conversations as they stood at an instant: friends' first, then strangers'. */
export function commentsAt(
  ref: PostRef,
  now: number,
  offset: number,
  limit: number,
): { items: CommentView[]; threads: number } {
  const e = engagementOf(ref)
  const post = postOf(ref, contentOf(ref))
  const seed = postSeed(ref)
  const friends = e.comments.filter((c) => c.time <= now)
  const write = ({ slot, time, tie, say, cast }: Turn, k: number): ReplyView => {
    const r = new Rng(hash3(NS_COMMENT, seed, cast.commenter.slot, 50 + k))
    return { slot, time, tie, text: words(post, say, slot, cast, time, r) }
  }
  const items: CommentView[] = friends.slice(offset, offset + limit).map((c) => ({
    ...write(c, 0),
    replies: c.replies.filter((x) => x.time <= now).map((x, k) => write(x, k + 1)),
  }))
  const count = e.crowd ? Math.floor(e.crowd.comments * growth(now - ref.time, e.crowd.tau)) : 0
  const strangers = crowdThreads(count)
  for (let n = Math.max(0, offset - friends.length); n < strangers && items.length < limit; n++)
    items.push(strangerThread(post, e.crowd!, count, n))
  return { items, threads: friends.length + strangers }
}

export { growth, REACTIONS, type Counts, type Crowd, type Moments }
