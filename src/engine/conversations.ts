import { postSeed, seatOf, type PostRef } from './activity'
import { Lru } from './cache'
import { DAY_MS } from './config'
import { contentOf } from './content/compose'
import {
  crowdAnswer,
  crowdSay,
  crowdSayings,
  CYCLE,
  firstSay,
  LEVELS,
  MAX_CHAIN,
  nextSay,
  oldEnough,
  postOf,
  words,
  type Cast,
  type Post,
  type Say,
} from './content/talk'
import {
  respondersOf,
  crowdMember,
  engagementOf,
  momentsOf,
  type Act,
  type Commenter,
} from './engagement'
import { atOdds, holds, type Friendship, type Tie } from './graph'
import { hash3, namespace, permute, Rng, unit1, unit3 } from './hash'
import { arrival, countsOf, growth, type Counts, type Crowd } from './live'
import { nextVisit } from './presence'

/**
 * Conversations.
 *
 * A comment can start a conversation: the author, the commenter and friends of
 * the author take turns, each when they are next here, saying what follows from
 * a line that is already there (content/talk.ts). Usually that is the last one;
 * but later on somebody may come back, or turn up, and answer an earlier line.
 * Every turn counts as a comment. Under a post that travels, strangers talk to
 * each other as well, and the author answers a few of them.
 *
 * This file and the words it uses are the part of the engine that loads after
 * the first posts, so nothing those need may import it; see later.ts.
 */
const NS_COMMENT = namespace('comment')
const NS_REPLY = namespace('reply')
const NS_CROWD = namespace('crowd')
const NS_HOST = namespace('host')
const HOUR = 3_600_000

/** Something said under a post. */
interface Line extends Act {
  /** How the speaker knows the author; null for the author. */
  tie: Tie | 'crowd' | null
  say: Say
  /** The line it answers, which is always earlier; null for a comment on the post. */
  to: Line | null
}
/** A line by the author, a friend, or a stranger the author talks to. */
export interface Turn extends Line {
  cast: Cast
  to: Turn | null
}
export interface CommentAct extends Turn {
  tie: Tie
  /** What was said after it, in order of time. */
  replies: Turn[]
}
const byTime = (a: Act, b: Act): number => a.time - b.time

const conversations = new Lru<string, CommentAct[]>('conversations', 1500)
/** What the author's friends say under a post, sooner or later. */
export const conversationsOf = (ref: PostRef): CommentAct[] =>
  conversations.get(`${ref.slot}.${ref.day}.${ref.ticket}`, () =>
    converse(
      postOf(ref, contentOf(ref)),
      engagementOf(ref).commenters,
      respondersOf(ref),
      warmth(ref.slot),
    ),
  )
/** How readily someone answers, and is answered: 0.5 to 1.5. */
const warmth = (slot: number): number => 0.5 + unit1(NS_REPLY, slot)

/** Chance that a comment by someone the author knows is answered, and that an answer is. */
const ANSWER = 0.33
const GO_ON = 0.56
/** Chance that somebody comes back to a conversation later, up to twice. */
const RETURN = 0.7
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
    const first: CommentAct = { ...c, say, cast, to: null, replies: [] }
    out.push(first)
    const said: Turn[] = [first]
    const from = (start: Turn, chance: number) => {
      let last = start
      while (r.f() < (last === start ? chance : GO_ON)) {
        const next = turnAfter(post, last, said, friends, SOON, r)
        if (!next) break
        said.push(next)
        last = next
      }
    }
    from(first, ANSWER * warm)
    for (let k = 0; k < 2 && said.length > 1 && r.f() < RETURN * warm; k++) {
      /* To a line there is something left to say to, the last one only if there is no other. */
      const lines = said.slice(0, -1)
      const start = r.int(lines.length)
      let next: Turn | null = null
      for (let i = 0; i < said.length && !next; i++) {
        const line = i < lines.length ? lines[(start + i) % lines.length] : said[said.length - 1]
        next = turnAfter(post, line, said, friends, LATER, r)
      }
      if (!next) break
      said.push(next)
      from(next, GO_ON)
    }
    first.replies = said.slice(1).sort(byTime)
  }
  return out
}

/** How many hours someone leaves it before they look again, at least and at most. */
type Wait = [least: number, most: number]
const SOON: Wait = [0.01, 0.16]
const LATER: Wait = [0.5, 14]

type Role = 'a' | 'c' | 'x'
const roleOf = (t: Turn): Role =>
  t.tie === null ? 'a' : t.slot === t.cast.commenter.slot ? 'c' : 'x'

/** Who answers a line, when, and what they say; null if nobody has anything to add. */
function turnAfter(
  post: Post,
  line: Turn,
  said: readonly Turn[],
  friends: readonly Friendship[],
  [least, most]: Wait,
  r: Rng,
): Turn | null {
  const open = new Set<Role>(line.say.replies.map((s) => (s.who === 'cx' ? 'c' : s.who)))
  const answers = said.filter((t) => t.to === line)
  const was = roleOf(line)
  // Nobody answers themselves; one friend can answer another.
  if (was !== 'x') open.delete(was)
  while (open.size) {
    const roles = [...open]
    const role =
      roles.length > 1 && r.f() < 0.25 && open.has('x') ? 'x' : roles[r.int(roles.length)]
    open.delete(role)
    const cast = { ...line.cast }
    let slot = post.ref.slot
    let tie: Turn['tie'] = null
    if (role === 'c') ({ slot, tie } = cast.commenter)
    if (role === 'x') {
      if (!cast.other || was === 'x') {
        const there = new Set([slot, ...said.map((t) => t.slot)])
        const f = joiner(cast.commenter.tie, friends, there, r)
        if (!f) continue
        cast.other = { slot: f.slot, tie: f.tie }
      }
      ;({ slot, tie } = cast.other)
    }
    // Nor does anybody answer the same line twice.
    if (answers.some((t) => t.slot === slot)) continue
    const wait = (least + (most - least) * r.f()) * HOUR
    const time = nextVisit(slot, seatOf(slot), line.time + wait, r.f())
    if (time > line.time + PATIENCE || !onTerms(cast, friends, time / DAY_MS)) continue
    const say = nextSay(
      post,
      line.say,
      role,
      slot,
      cast,
      time,
      new Set(answers.map((t) => t.say)),
      r,
    )
    if (say) return { slot, time, tie, say, cast, to: line }
  }
  return null
}

/** Whether the friends in a conversation still are the author's, and not at odds with each other. */
function onTerms({ commenter, other }: Cast, friends: readonly Friendship[], day: number): boolean {
  if (commenter.tie === 'crowd') return true
  const close = (x: Cast['commenter']) =>
    holds(
      friends.find((f) => f.slot === x.slot)!,
      day,
    )
  return close(commenter) && (!other || (close(other) && !atOdds(commenter.slot, other.slot, day)))
}

/** Another friend of the author who has something to add: usually one who knows the commenter from the same place. */
function joiner(
  tie: Turn['tie'],
  friends: readonly Friendship[],
  taken: ReadonlySet<number>,
  r: Rng,
): Friendship | null {
  const others = friends.filter((f) => !taken.has(f.slot))
  const same = others.filter((f) => f.tie === tie)
  const pool = same.length && r.f() < 0.85 ? same : others
  return pool.length ? pool[r.int(pool.length)] : null
}

/**
 * When the author, friends and the strangers the author talks to speak, in
 * order: with the crowd, all it takes to count the comments.
 */
export const commentTimes = (ref: PostRef): number[] =>
  [...conversationsOf(ref).flatMap((c) => [c, ...c.replies]), ...[...hostedOf(ref).values()].flat()]
    .map((x) => x.time)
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

type CrowdLine = Line & { i: number }
const threads = new Lru<string, CrowdLine[]>('threads', 600)
/** The n-th stranger to comment on a post, and those who answer in turn, sooner or later. */
const strangers = (post: Post, crowd: Crowd, n: number): CrowdLine[] =>
  threads.get(`${post.ref.slot}.${post.ref.day}.${post.ref.ticket}.${n}`, () =>
    crowdThread(post, crowd, n),
  )
function crowdThread(post: Post, crowd: Crowd, n: number): CrowdLine[] {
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
  const lines: CrowdLine[] = []
  for (let level = 0; level < at.length; level++) {
    const i = crowdIndex(level, at[level])
    if (i >= crowd.comments) break
    const time = arrival(crowd, post.ref.time, i, crowd.comments)
    const { slot } = crowdMember(post.ref, i, crowd.comments, time, 2)
    const suits = (s: Say) => oldEnough(s, slot, time)
    if (level) {
      const r = new Rng(hash3(NS_COMMENT, seed, i, 51))
      say = crowdAnswer(say, post.content, at.length - 1 - level, r, suits, 'x')!
    } else if (!suits(say))
      say = crowdSay({ topic: topic.filter(suits), general: general.filter(suits) }, key, at[depth])
    lines.push({ slot, time, tie: 'crowd', say, to: lines[level - 1] ?? null, i })
  }
  return lines
}

/* ------------------------------------------- strangers who come back, and the author */

/** The author reads the first of the strangers' comments, and answers a few. */
const READS = 40
const ANSWERS = 9
/** Among the first threads, whoever was answered may come back to it on a later visit. */
const REVISITED = 20
const COME_BACK = 0.6
/** Two strangers going on from an answer: the one it was to, then the other, in turn. */
function goOn(post: Post, lines: Line[], level: number, r: Rng): Turn[] {
  const out: Turn[] = []
  const cast: Cast = { commenter: { slot: lines[0].slot, tie: 'crowd' }, other: null }
  const said = new Set(lines.map((x) => x.say))
  let [slot, other] = [lines[level - 1].slot, lines[level].slot]
  let last = lines[level]
  do {
    const wait = (SOON[0] + (SOON[1] - SOON[0]) * r.f()) * HOUR
    const time = nextVisit(slot, seatOf(slot), last.time + wait, r.f())
    if (time > last.time + PATIENCE) break
    const suits = (s: Say) => !said.has(s) && oldEnough(s, slot, time)
    const role = slot === cast.commenter.slot ? 'c' : 'x'
    const say = crowdAnswer(last.say, post.content, 0, r, suits, role)
    if (!say) break
    said.add(say)
    last = { slot, time, tie: 'crowd', say, cast, to: last } as Turn
    out.push(last as Turn)
    ;[slot, other] = [other, slot]
  } while (r.f() < GO_ON)
  return out
}
const hosted = new Lru<string, Map<number, Turn[]>>('hosted', 300)
/**
 * What the author says to strangers, and what strangers come back to say, by the
 * number of the thread. There are few enough of them to work out for the count.
 */
const hostedOf = (ref: PostRef): Map<number, Turn[]> =>
  hosted.get(`${ref.slot}.${ref.day}.${ref.ticket}`, () => {
    const out = new Map<number, Turn[]>()
    const { crowd } = engagementOf(ref)
    const first = Math.min(READS, crowd ? crowdThreads(crowd.comments) : 0)
    if (!crowd || !first) return out
    const post = postOf(ref, contentOf(ref))
    const seed = postSeed(ref)
    const answers = Math.min(
      Math.ceil(first / 4),
      Math.round((warmth(ref.slot) - 0.5) * ANSWERS + unit3(NS_HOST, seed, 0, 1)),
    )
    for (let k = 0; k < answers; k++) {
      const n = permute(hash3(NS_HOST, seed, 0, 2), first, k)
      const { slot, time, say } = strangers(post, crowd, n)[0]
      const cast: Cast = { commenter: { slot, tie: 'crowd' }, other: null }
      const comment: Turn = { slot, time, tie: 'crowd', say, cast, to: null }
      const r = new Rng(hash3(NS_HOST, seed, n, 3))
      const said = [comment]
      do {
        const next = turnAfter(post, said[said.length - 1], said, [], SOON, r)
        if (!next) break
        said.push(next)
      } while (r.f() < GO_ON)
      if (said.length > 1) out.set(n, said.slice(1))
    }
    for (let n = 0; n < Math.min(REVISITED, first); n++) {
      const r = new Rng(hash3(NS_HOST, seed, n, 4))
      if (answerTo(seed, 0, n) < 0 || r.f() >= COME_BACK) continue
      const lines = strangers(post, crowd, n)
      const answers = lines.length - 1
      const start = r.int(Math.max(1, answers))
      for (let k = 0; k < answers; k++) {
        const turns = goOn(post, lines, 1 + ((start + k) % answers), r)
        if (!turns.length) continue
        out.set(n, [...(out.get(n) ?? []), ...turns])
        break
      }
    }
    return out
  })

/* ------------------------------------------------------------ as they stood */

export interface ReplyView {
  slot: number
  time: number
  text: string
  /** How they know the author; null for the author. */
  tie: Tie | 'crowd' | null
  /** Which line it answers: 0 is the comment, 1 the first reply. */
  to: number
}
export interface CommentView extends Omit<ReplyView, 'to'> {
  /** The conversation it started, in order of time. */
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
  /** The k-th line of a conversation, in the words of whoever says it. */
  const write = (x: Line, cast: Cast | null, a: number, b: number): Omit<ReplyView, 'to'> => {
    const { slot, time, tie, say } = x
    return {
      slot,
      time,
      tie,
      text: words(post, say, slot, cast, time, new Rng(hash3(NS_COMMENT, seed, a, b))),
    }
  }
  const friends = conversationsOf(ref).filter((c) => c.time <= now)
  const items: CommentView[] = friends.slice(offset, offset + limit).map((c) => {
    const lines: Turn[] = [c, ...c.replies]
    const [first, ...replies] = lines
      .filter((x) => x.time <= now)
      .map((x, k) => ({ ...write(x, x.cast, c.slot, 50 + k), to: lines.indexOf(x.to!) }))
    return { slot: first.slot, time: first.time, tie: first.tie, text: first.text, replies }
  })
  const count = crowd ? Math.floor(crowd.comments * growth(crowd, ref.time, now)) : 0
  const threads = crowdThreads(count)
  for (let n = Math.max(0, offset - friends.length); n < threads && items.length < limit; n++) {
    const crowdLines = strangers(post, crowd!, n)
    const talk = hostedOf(ref).get(n) ?? []
    const lines: Line[] = [
      crowdLines[0],
      ...[
        ...crowdLines.slice(1).filter((x) => x.i < count),
        ...talk.filter((x) => x.time <= now),
      ].sort(byTime),
    ]
    const [first, ...replies] = lines.map((x) => {
      const k = talk.indexOf(x as Turn)
      const view =
        k < 0
          ? write(x, null, (x as (typeof crowdLines)[0]).i, 50)
          : write(x, talk[k].cast, n, 60 + k)
      const to = x.to ? lines.findIndex((y) => y.slot === x.to!.slot && y.time === x.to!.time) : 0
      return { ...view, to }
    })
    items.push({ slot: first.slot, time: first.time, tie: first.tie, text: first.text, replies })
  }
  return { items, threads: friends.length + threads }
}
