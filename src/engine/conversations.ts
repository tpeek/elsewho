import { postSeed, seatOf, type PostRef } from './activity'
import { Lru } from './cache'
import { LAUNCH_DAY } from './config'
import { contentOf } from './content/compose'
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
import { crowdMember, engagementOf, momentsOf, type Act, type Commenter } from './engagement'
import { friendsOn, type Friendship, type Tie } from './graph'
import { hash3, namespace, Rng, unit1, unit3 } from './hash'
import { countsOf, growth, inverseGrowth, type Counts, type Crowd } from './live'
import { nextVisit } from './presence'

/**
 * Conversations.
 *
 * A comment can start a conversation: the author, the commenter and a friend of
 * the author take turns, each when they are next here, saying what follows from
 * the line before (content/talk.ts). Every turn counts as a comment. Under a
 * post that travels, strangers talk to each other as well.
 *
 * This file and the words it uses are the part of the engine that loads after
 * the first posts, so nothing those need may import it; see later.ts.
 */
const NS_COMMENT = namespace('comment')
const NS_REPLY = namespace('reply')
const NS_CROWD = namespace('crowd')
const HOUR = 3_600_000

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

const conversations = new Lru<string, CommentAct[]>('conversations', 1500)
/** What the author's friends say under a post, sooner or later. */
export const conversationsOf = (ref: PostRef): CommentAct[] =>
  conversations.get(`${ref.slot}.${ref.day}.${ref.ticket}`, () =>
    converse(
      postOf(ref, contentOf(ref)),
      engagementOf(ref).commenters,
      friendsOn(ref.slot, LAUNCH_DAY + ref.day),
      0.5 + unit1(NS_REPLY, ref.slot),
    ),
  )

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
  commenters: readonly Commenter[],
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

/** When each of them speaks, in order: with the crowd, all it takes to count the comments. */
export const commentTimes = (ref: PostRef): number[] =>
  conversationsOf(ref)
    .flatMap((c) => [c.time, ...c.replies.map((x) => x.time)])
    .sort((a, b) => a - b)

export const countsAt = (ref: PostRef, now: number): Counts =>
  countsOf(momentsOf(ref), commentTimes(ref), now)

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
  const { topic, general } = crowdSayings(post)[depth]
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
  const { crowd } = engagementOf(ref)
  const post = postOf(ref, contentOf(ref))
  const seed = postSeed(ref)
  const friends = conversationsOf(ref).filter((c) => c.time <= now)
  const write = ({ slot, time, tie, say, cast }: Turn, k: number): ReplyView => {
    const r = new Rng(hash3(NS_COMMENT, seed, cast.commenter.slot, 50 + k))
    return { slot, time, tie, text: words(post, say, slot, cast, time, r) }
  }
  const items: CommentView[] = friends.slice(offset, offset + limit).map((c) => ({
    ...write(c, 0),
    replies: c.replies.filter((x) => x.time <= now).map((x, k) => write(x, k + 1)),
  }))
  const count = crowd ? Math.floor(crowd.comments * growth(now - ref.time, crowd.tau)) : 0
  const strangers = crowdThreads(count)
  for (let n = Math.max(0, offset - friends.length); n < strangers && items.length < limit; n++)
    items.push(strangerThread(post, crowd!, count, n))
  return { items, threads: friends.length + strangers }
}
