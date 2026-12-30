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
import { AUTHOR_REPLIES, COMMENTS } from './content/replies'
import { applyVoice, contentOf, voiceOf, type Mood, type PostContent } from './content/compose'
import { choose, expand, fits, templates, type Resolver, type Template } from './content/grammar'
import { EMOJI } from './content/library'
import { kinOf, getMember, type KinKind } from './family'
import { friendsOn, type Tie } from './graph'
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
import { BLOCK, COUNTRIES, homeZone, ZONES } from './partition'
import { personalityOf } from './personality'
import { nextVisit, visiting } from './presence'

/**
 * Engagement.
 *
 * For ordinary posts nothing is a number until someone does it: each friend
 * of the author independently does or does not react, comment or share, at a
 * specific moment, so counts are the length of a list you can open. Public
 * figures and the handful of posts that go viral each day also have a crowd,
 * whose size follows a growth curve and whose members can be indexed.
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
export const RATES = { react: 0.0307, comment: 0.0023, share: 0.0009 }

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
export interface CommentAct extends Act {
  /** Reply by the author, if one was made. */
  reply: number | null
  tie: Tie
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
  const comments: CommentAct[] = []
  const shares: Act[] = []
  for (const f of friendsOn(ref.slot, day)) {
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
      const reply =
        unit3(NS_REPLY, seed, f.slot, 0) < 0.3 * warm
          ? respond(
              ref.slot,
              time,
              unit3(NS_REPLY, seed, f.slot, 1),
              unit3(NS_REPLY, seed, f.slot, 3),
            )
          : null
      comments.push({ slot: f.slot, time, reply, tie: f.tie })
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
    comments: comments.sort(byTime),
    shares: shares.sort(byTime),
    crowd: crowdOf(ref, content.quality),
  }
}

/** The timeline of a post in the form the page animates. */
export function momentsOf(ref: PostRef): Moments {
  const e = engagementOf(ref)
  const comments = e.comments
    .flatMap((c) => (c.reply === null ? [c.time] : [c.time, c.reply]))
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

export interface CommentView {
  slot: number
  time: number
  text: string
  tie: Tie | 'crowd'
  reply: { time: number; text: string } | null
}

export function commentsAt(
  ref: PostRef,
  now: number,
  offset: number,
  limit: number,
): { items: CommentView[]; threads: number } {
  const e = engagementOf(ref)
  const content = contentOf(ref)
  const friends = e.comments.filter((c) => c.time <= now)
  const crowd = e.crowd ? Math.floor(e.crowd.comments * growth(now - ref.time, e.crowd.tau)) : 0
  const items: CommentView[] = []
  const used = new Set<string>()
  const write = (slot: number, tie: Tie): string => {
    let text = ''
    for (let k = 0; k < 4; k++) {
      text = commentText(ref, content, slot, tie, k)
      if (!used.has(text)) break
    }
    used.add(text)
    return text
  }
  // Earlier comments are written first so a longer thread never rewrites them.
  for (let i = 0; i < Math.min(friends.length, offset + limit); i++) {
    const c = friends[i]
    const text = write(c.slot, c.tie)
    if (i >= offset)
      items.push({
        slot: c.slot,
        time: c.time,
        text,
        tie: c.tie,
        reply:
          c.reply !== null && c.reply <= now
            ? { time: c.reply, text: replyText(ref, content, c.slot) }
            : null,
      })
  }
  for (let i = Math.max(0, offset - friends.length); i < crowd && items.length < limit; i++) {
    const time = ref.time + inverseGrowth((i + 0.5) / e.crowd!.comments, e.crowd!.tau)
    const slot = crowdMember(ref, i, e.crowd!.comments, time, 2)
    // Strangers go round the whole phrasebook before repeating a line, and
    // must read the same however the thread is paged.
    items.push({
      slot,
      time,
      text: commentText(ref, content, slot, 'crowd', i),
      tie: 'crowd',
      reply: null,
    })
  }
  return { items, threads: friends.length + crowd }
}

/* ------------------------------------------------------------- what is said */

function bankFor(c: PostContent): string {
  if (c.milestone) {
    if (['loss', 'petloss', 'separated'].includes(c.milestone.kind)) return 'sad'
    if (c.milestone.kind === 'child' || c.milestone.kind === 'grandchild') return 'baby'
    if (c.milestone.kind === 'pet') return 'pets'
    if (c.milestone.kind === 'hobby') return 'hobby'
    return 'good'
  }
  if (c.event?.kind === 'cup') return 'cup'
  if (c.event?.kind === 'storm') return 'storm'
  return COMMENTS[c.category] ? c.category : 'any'
}

class ReplyContext implements Resolver {
  constructor(
    readonly tie: Tie | 'crowd',
    readonly kin: KinKind | null,
    readonly author: string,
    readonly parentWord: string,
    readonly subject: string,
    readonly r: Rng,
  ) {}
  has(c: string): boolean {
    if (c.startsWith('~')) return true
    switch (c) {
      case 'subject':
        return this.subject !== ''
      case 'known':
        return this.tie !== 'crowd'
      case 'kin':
        return this.kin !== null
      case 'parentof':
        return this.kin === 'parent' || this.kin === 'grandparent'
      case 'childof':
        return this.kin === 'child'
      case 'spouseof':
        return this.kin === 'spouse'
      case 'siblingof':
        return this.kin === 'sibling'
      case 'coworker':
        return this.tie === 'work'
      case 'school':
        return this.tie === 'school'
      default:
        return false
    }
  }
  slot(name: string): string {
    if (name === 'a') return this.author
    if (name === 's') return this.subject
    if (name === 'parentword') return this.parentWord
    if (name === 'friend') return this.r.pick(['your neighbour', 'your sister', 'my mum'])
    return name
  }
}

const PARENT_WORD: Record<string, [string, string]> = {
  Spanish: ['papá', 'mamá'],
  Portuguese: ['pai', 'mãe'],
  French: ['papa', 'maman'],
  German: ['Papa', 'Mama'],
  Italian: ['papà', 'mamma'],
  Polish: ['tato', 'mamo'],
  Turkish: ['baba', 'anne'],
  Arabic: ['baba', 'mama'],
  Hindi: ['papa', 'mummy'],
  Indonesian: ['ayah', 'ibu'],
  Filipino: ['Pa', 'Ma'],
  Vietnamese: ['bố', 'mẹ'],
  Greek: ['μπαμπά', 'μαμά'],
  Swahili: ['baba', 'mama'],
}

function commentText(
  ref: PostRef,
  content: PostContent,
  slot: number,
  tie: Tie | 'crowd',
  attempt: number,
): string {
  const r = new Rng(hash3(NS_COMMENT, postSeed(ref), slot, 50 + attempt))
  const author = getMember(ref.slot)
  const kin =
    tie === 'family' ? (kinOf(ref.slot).find((k) => k.member.slot === slot)?.kind ?? null) : null
  const words = PARENT_WORD[COUNTRIES[homeZone(slot).country].language] ?? ['dad', 'mum']
  const ctx = new ReplyContext(
    tie,
    kin,
    author.first,
    words[author.gender === 1 ? 1 : 0],
    content.subject,
    r,
  )
  let bank = bankFor(content)
  let t: Template
  if (tie === 'crowd') {
    const all = [...templates(COMMENTS.crowd), ...templates(COMMENTS[bank])].filter(
      (x) => fits(x, ctx) && !x.source.includes('[a]'),
    )
    const round = Math.floor(attempt / all.length)
    t = all[permute(hash3(NS_CROWD, postSeed(ref), round, 6), all.length, attempt % all.length)]
  } else {
    if (r.f() < (kin ? 0.3 : 0.12) && bank !== 'sad') bank = 'any'
    t = choose(templates(COMMENTS[bank]), r, ctx) ?? choose(templates(COMMENTS.any), r, ctx)!
  }
  let text = expand(t.nodes, r, ctx)
    .replace(/\s+/g, ' ')
    .replace(/ ([,.!?])/g, '$1')
    .trim()
  const m = getMember(slot)
  const p = personalityOf(slot, m.seat, (LAUNCH_DAY + ref.day - m.birth) / 365.25)
  text = applyVoice(text, voiceOf(slot, m.birth, p), p, r)
  if (r.chance(p.emoji * 0.55))
    text += ` ${r.pick(bank === 'sad' ? EMOJI.sad : bank === 'good' || bank === 'baby' ? EMOJI.news : (EMOJI[content.category] ?? EMOJI.everyday))}`
  return text
}

function replyText(ref: PostRef, content: PostContent, to: number): string {
  const r = new Rng(hash3(NS_REPLY, postSeed(ref), to, 9))
  const bank = bankFor(content)
  const key = bank === 'baby' || bank === 'birthday' ? 'good' : AUTHOR_REPLIES[bank] ? bank : 'any'
  const ctx = new ReplyContext('crowd', null, '', '', '', r)
  const t = choose(templates(AUTHOR_REPLIES[key]), r, ctx)!
  const m = getMember(ref.slot)
  const p = personalityOf(ref.slot, m.seat, (LAUNCH_DAY + ref.day - m.birth) / 365.25)
  return applyVoice(
    expand(t.nodes, r, ctx).replace(/\s+/g, ' ').trim(),
    voiceOf(ref.slot, m.birth, p),
    p,
    r,
  )
}

export { growth, REACTIONS, type Counts, type Crowd, type Moments }
