import { DAY_MS, LAUNCH_DAY } from '../config'
import { postSeed, type PostRef } from '../activity'
import { INTERESTS } from '../data/interests'
import { getMember, kinOf, type KinKind, type Member } from '../family'
import type { Tie } from '../graph'
import { hash2, hash3, namespace, permute, type Rng, unit2 } from '../hash'
import { cityOn, getLife, hobbiesOn, low, relationOn } from '../life'
import { COUNTRIES, homeZone } from '../partition'
import { personalityOf } from '../personality'
import { applyVoice, factsOf, voiceOf, type PostContent } from './compose'
import {
  AGE,
  type Block,
  choose,
  edition,
  expand,
  parseTemplate,
  type Resolver,
  type Template,
} from './grammar'
import { EMOJI } from './library'
import { COMMENTS } from './replies'

/**
 * What people say to each other under a post. The words are in replies.ts, as
 * trees: a comment, what may be answered to it, what may be answered to that.
 * This file decides which lines suit the people involved. Who speaks, and when,
 * is decided in conversations.ts.
 */

/* ------------------------------------------------------------------- trees */

/** Who says a reply: the author, the commenter, someone else, or either of the last two. */
export type Role = 'a' | 'c' | 'x' | 'cx'
export interface Say extends Template {
  who: Role
  replies: Say[]
}

const trees = new WeakMap<Block, Say[]>()
export function sayings(block: Block): Say[] {
  let roots = trees.get(block)
  if (roots) return roots
  roots = []
  const above: Say[] = []
  for (const raw of block.text.split('\n')) {
    const line = raw.trim()
    if (!line) continue
    const [, marks, role, text] = /^(>*) ?(?:(a|cx|c|x): )?(.*)$/.exec(line)!
    const depth = marks.length
    if (depth > 0 !== (role !== undefined) || depth > above.length)
      throw new Error(`This reply answers nothing, or nobody says it: ${line}`)
    const say: Say = { ...parseTemplate(text), who: (role as Role) ?? 'c', replies: [] }
    ;(depth ? above[depth - 1].replies : roots).push(say)
    above.length = depth
    above.push(say)
  }
  trees.set(block, roots)
  return roots
}

/* -------------------------------------------------------------- conditions */

/** Between the speaker and the author; on the author's own lines, the commenter and the author. */
export const RELATIONS = [
  'known',
  'kin',
  'parentof',
  'childof',
  'spouseof',
  'siblingof',
  'coworker',
  'school',
  'near',
  'both',
  'them',
]
/** About the post. Also news-… for a milestone and ev-… for an event, by kind. */
export const ABOUT = [
  'subject',
  'image',
  'cooked',
  'aboutkids',
  'seeking',
  'watching',
  'newplace',
  'parenting',
  'away',
]
/** About the speaker, answered by the same rules as in their own posts. */
export const FACTS = [
  'hot',
  'rain',
  'sunny',
  'storm',
  'night',
  'weekday',
  'fri',
  'boss',
  'kids',
  'schoolkids',
  'parentAlive',
  'pet',
  'cat',
  'trip',
  'into',
]

function about(content: PostContent, c: string): boolean {
  switch (c) {
    case 'subject':
      return content.subject !== ''
    case 'image':
      return content.image !== null
    case 'cooked':
      return (
        /\b(cook|made|recipe|oven|baked|burnt|dinner|pans?|pot)\b/i.test(content.text) &&
        !/\b(café|waiter|place|shop|ordered|closed)\b/i.test(content.text)
      )
    case 'aboutkids':
      return /^<[^>]*(?<!!)\b(small|school)?(kids|teens)\b/.test(content.line)
    case 'seeking':
      return /anyone know a good place|recommend a/i.test(content.text)
    case 'watching':
      return content.event?.kind === 'show' || content.event?.kind === 'film'
    case 'newplace':
      return content.milestone?.kind === 'moved' || content.milestone?.kind === 'home'
    case 'parenting':
      return content.subject === 'parenting'
    case 'away':
      return content.trip !== null
  }
  if (c.startsWith('news-')) return content.milestone?.kind === c.slice(5)
  return c.startsWith('ev-') && content.event?.kind === c.slice(3)
}

/* ------------------------------------------------------------------ people */

export interface Post {
  ref: PostRef
  content: PostContent
  author: Member
  day: number
}
export const postOf = (ref: PostRef, content: PostContent): Post => ({
  ref,
  content,
  author: getMember(ref.slot),
  day: LAUNCH_DAY + ref.day,
})

export interface Person {
  slot: number
  /** How they know the author, or that they don't. */
  tie: Tie | 'crowd'
}
/** The people in one conversation so far. */
export interface Cast {
  commenter: Person
  other: Person | null
}

const kinds = (slot: number, of: number): KinKind | null =>
  kinOf(of).find((k) => k.member.slot === slot)?.kind ?? null

/** What people call their parents and grandparents, by language: [him, her]. */
const PARENT: Record<string, [string, string]> = {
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
const GRANDPARENT: Record<string, [string, string]> = {
  Spanish: ['abuelo', 'abuela'],
  Portuguese: ['vovô', 'vovó'],
  French: ['papi', 'mamie'],
  German: ['Opa', 'Oma'],
  Italian: ['nonno', 'nonna'],
  Polish: ['dziadku', 'babciu'],
  Turkish: ['dede', 'nine'],
  Arabic: ['jiddo', 'teta'],
  Hindi: ['dada', 'dadi'],
  Indonesian: ['kakek', 'nenek'],
  Filipino: ['Lolo', 'Lola'],
  Vietnamese: ['ông', 'bà'],
  Greek: ['παππού', 'γιαγιά'],
  Swahili: ['babu', 'bibi'],
}
/** What one person calls another: nobody calls their mother by her first name. */
export function callName(speaker: number, other: number, family: boolean): string {
  const m = getMember(other)
  const kind = family ? kinds(other, speaker) : null
  const words = kind === 'parent' ? PARENT : kind === 'grandparent' ? GRANDPARENT : null
  if (!words || m.gender === 2) return m.first
  return (words[COUNTRIES[homeZone(speaker).country].language] ??
    (words === PARENT ? ['dad', 'mum'] : ['grandad', 'gran']))[m.gender]
}

/** Where somebody lives, by name. */
const cityOf = (slot: number, time: number): string =>
  cityOn(getLife(slot), Math.floor(time / DAY_MS)).name

/** Someone in the author's life, or the author, about to say something at a moment. */
class Speaker implements Resolver {
  private facts: Resolver | null = null
  private kind: KinKind | null | undefined
  /** Whose relation to the author counts. */
  private readonly link: Person
  constructor(
    readonly post: Post,
    readonly who: number,
    readonly cast: Cast,
    readonly time: number,
  ) {
    this.link = who === cast.other?.slot ? cast.other : cast.commenter
  }

  has(c: string): boolean {
    const { link, post } = this
    const { commenter, other } = this.cast
    switch (c) {
      case 'known':
        return link.tie !== 'crowd'
      case 'kin':
        return link.tie === 'family'
      case 'coworker':
        return link.tie === 'work'
      case 'school':
        return link.tie === 'school'
      case 'near':
        return link.tie !== 'crowd' && cityOn(getLife(link.slot), post.day) === post.content.city
      case 'both':
        return !!other && other.tie === commenter.tie && /^(family|school)$/.test(other.tie)
      case 'them':
        return link.slot === post.content.relative
      case 'parentof':
        return this.kin === 'parent' || this.kin === 'grandparent'
      case 'childof':
        return this.kin === 'child'
      case 'spouseof':
        return this.kin === 'spouse' && isTogether(post.author, post.day)
      case 'siblingof':
        return this.kin === 'sibling'
      case 'into':
        return hobbiesOn(getLife(this.who), post.day).some(
          (h) => low(INTERESTS[h.topic].label) === post.content.subject,
        )
    }
    if (about(post.content, c)) return true
    if (!FACTS.includes(c) && !c.startsWith('~') && !AGE.test(c)) return false
    return (this.facts ??= factsOf(this.who, this.time)).has(c)
  }

  private get kin(): KinKind | null {
    if (this.kind === undefined)
      this.kind = this.link.tie === 'family' ? kinds(this.link.slot, this.post.ref.slot) : null
    return this.kind
  }

  slot(name: string): string {
    const { commenter, other } = this.cast
    const author = this.post.ref.slot
    const relative = (p: Person) =>
      p.tie === 'family' && (this.who === author || this.link.tie === 'family')
    if (name === 's') return this.post.content.subject
    if (name === 'city') return cityOf(this.who, this.time)
    if (name === 'a') return callName(this.who, author, this.link.tie === 'family')
    if (name === 'c') return callName(this.who, commenter.slot, relative(commenter))
    if (name === 'x' && other) return callName(this.who, other.slot, relative(other))
    return name
  }
}

const isTogether = (m: Member, day: number): boolean => {
  const { union, status } = relationOn(m, day)
  return union !== null && status !== 'Separated' && status !== 'Single'
}

/* --------------------------------------------------------- choosing a line */

/** Which list of comments suits a post. */
export function bankFor(c: PostContent): string {
  if (c.relative !== null) {
    if (c.category === 'birthday') return 'birthdaykin'
    return c.milestone?.kind === 'child' ? 'babykin' : 'goodkin'
  }
  switch (c.milestone?.kind) {
    case undefined:
      break
    case 'loss':
    case 'petloss':
    case 'separated':
      return 'sad'
    case 'child':
    case 'grandchild':
      return 'baby'
    case 'pet':
      return 'pets'
    case 'hobby':
      return 'hobby'
    case 'joined':
      return 'joined'
    default:
      return 'good'
  }
  if (c.event?.kind === 'cup' || c.event?.kind === 'storm') return c.event.kind
  return COMMENTS[c.category] ? c.category : 'any'
}
/** News that belongs to two people. */
const SHARED = ['relationship', 'engaged', 'married', 'child', 'home', 'moved']
/** Lists where a line that suits anything would be out of place, so they need enough of their own. */
export const SERIOUS = [
  'sad',
  'baby',
  'babykin',
  'good',
  'goodkin',
  'birthday',
  'birthdaykin',
  'joined',
  'ours',
]

/** What someone the author knows comments. Lines already under this post are left alone while there are others. */
export function firstSay(
  post: Post,
  who: Person,
  time: number,
  used: ReadonlySet<Say>,
  r: Rng,
): Say | null {
  const ctx = new Speaker(post, who.slot, { commenter: who, other: null }, time)
  const { milestone, relative } = post.content
  const ours =
    milestone && relative === null && SHARED.includes(milestone.kind) && ctx.has('spouseof')
  const bank = ours ? 'ours' : bankFor(post.content)
  const any = !SERIOUS.includes(bank) && r.f() < (who.tie === 'family' ? 0.3 : 0.12)
  /* A thread belongs to its post: what is written later never changes it, however late people come. */
  const lines = (b: string) => sayings(edition(COMMENTS[b], post.day))
  const banks = any ? ['any', bank] : SERIOUS.includes(bank) ? [bank] : [bank, 'any']
  for (const b of banks) {
    const say = choose(
      lines(b).filter((s) => !used.has(s)),
      r,
      ctx,
    )
    if (say) return say
  }
  return choose(lines(bank), r, ctx)
}

/** What someone in the conversation answers, if anything suits them at that moment and nobody has said it. */
export function nextSay(
  post: Post,
  said: Say,
  role: 'a' | 'c' | 'x',
  who: number,
  cast: Cast,
  time: number,
  answered: ReadonlySet<Say>,
  r: Rng,
): Say | null {
  const ctx = new Speaker(post, who, cast, time)
  return choose(
    said.replies.filter(
      (s) => (s.who === role || (s.who === 'cx' && role === 'c')) && !answered.has(s),
    ),
    r,
    ctx,
  )
}

/* --------------------------------------------------------------- strangers */

const NS_ROUND = namespace('crowd-round')
const NS_DEAL = namespace('crowd-deal')

/** Every condition is about the post, so anyone at all could say it, or anyone of that age. */
const impersonal = (s: Say, content: PostContent): boolean =>
  s.need.every((c) => AGE.test(c) || about(content, c)) &&
  s.not.every((c) => (isAbout(c) ? !about(content, c) : RELATIONS.includes(c) && c !== 'near')) &&
  !s.source.includes('[a]')
const isAbout = (c: string): boolean =>
  ABOUT.includes(c) || c.startsWith('news-') || c.startsWith('ev-')

/** What another stranger may answer, or whoever made the comment when they come back. */
const strangersTo = (s: Say, content: PostContent, role: 'c' | 'x' = 'x'): Say[] =>
  s.replies.filter((x) => (x.who === role || x.who === 'cx') && impersonal(x, content))
/** How many answers in a row a line can always get, whoever comes: those with an age limit don't count. */
const chain = (s: Say, content: PostContent): number =>
  strangersTo(s, content)
    .filter((x) => !x.need.some((c) => AGE.test(c)))
    .reduce((d, x) => Math.max(d, 1 + chain(x, content)), 0)

/** Of every 81 comments by strangers, how many are on the post, answer those, answer the answers… */
export const LEVELS = [55, 18, 6, 2]
export const CYCLE = 81
/** The most answers in a row that strangers give each other. */
export const MAX_CHAIN = LEVELS.length - 1
/** How fast threads of each length use lines up: every second one gets an answer, sooner or later, and so on. */
const THREADS = [8, 4, 2, 1]
/** What strangers can comment on a post: about its topic, and about any post everybody has seen. */
export interface CrowdLines {
  topic: Say[]
  general: Say[]
}
const crowds = new WeakMap<PostContent, CrowdLines[]>()
/**
 * The comments that get 0, 1, 2 and 3 answers in a row under this post. One that
 * could get three may get none under another post, so every line has its turn.
 */
export function crowdSayings({ ref, content, day }: Post): CrowdLines[] {
  let lists = crowds.get(content)
  if (!lists) {
    const bank = bankFor(content)
    const seed = postSeed(ref)
    const deal = (b: string, part: number, least: number): Say[][] => {
      const all = sayings(edition(COMMENTS[b], day)).filter((s) => impersonal(s, content))
      const key = hash3(NS_DEAL, seed, part, 0)
      const left = new Set(all.map((_, i) => all[permute(key, all.length, i)]))
      const out: Say[][] = []
      for (let k = MAX_CHAIN; k > 0; k--) {
        const share = all.length * (THREADS[k] / THREADS.reduce((x, y) => x + y))
        out[k] = [...left]
          .filter((s) => chain(s, content) >= k)
          .slice(0, Math.max(least, Math.floor(share + unit2(NS_DEAL, key, k))))
        out[k].forEach((s) => left.delete(s))
      }
      out[0] = [...left]
      return out
    }
    const topic = deal(bank, 0, 0)
    const general = deal(bank === 'sad' ? 'crowdsad' : 'crowd', 1, 1)
    lists = topic.map((t, k) => ({ topic: t, general: general[k] }))
    crowds.set(content, lists)
  }
  return lists
}
/**
 * The comment for a turn. Lines are dealt in rounds, shuffled by `key`, so all
 * of them are used before one returns; those about the topic take every other
 * turn until they run out.
 */
export function crowdSay({ topic, general }: CrowdLines, key: number, turn: number): Say {
  const all = topic.length + general.length
  const at = turn % all
  const round = hash2(NS_ROUND, key, Math.floor(turn / all))
  const both = Math.min(topic.length, general.length)
  const from = at < 2 * both ? [topic, general][at % 2] : topic.length > both ? topic : general
  return from[permute(round, from.length, at < 2 * both ? Math.floor(at / 2) : at - both)]
}
/** One of the answers to a stranger that can itself still get `more` answers, if there is one. */
export function crowdAnswer(
  said: Say,
  content: PostContent,
  more: number,
  r: Rng,
  suits: (s: Say) => boolean,
  role: 'c' | 'x',
): Say | null {
  const lines = strangersTo(said, content, role).filter(
    (x) => chain(x, content) >= more && suits(x),
  )
  return lines.length ? r.pick(lines) : null
}
/** Whether a stranger is old enough for a line. Most lines suit everybody, and cost nothing. */
export const oldEnough = (s: Say, slot: number, time: number): boolean =>
  s.need.every((c) => !AGE.test(c) || factsOf(slot, time).has(c))

/* ------------------------------------------------------------ in own words */

/** A line as this person would type it. Strangers have no cast. */
export function words(
  post: Post,
  say: Say,
  who: number,
  cast: Cast | null,
  time: number,
  r: Rng,
): string {
  const { content } = post
  const ctx: Resolver = cast
    ? new Speaker(post, who, cast, time)
    : {
        has: () => false,
        slot: (name) =>
          name === 's' ? content.subject : name === 'city' ? cityOf(who, time) : name,
      }
  let text = expand(say.nodes, r, ctx).replace(/\s+/g, ' ').trim()
  text = text.charAt(0).toUpperCase() + text.slice(1)
  const m = getMember(who)
  const p = personalityOf(who, m.seat, (post.day - m.birth) / 365.25)
  text = applyVoice(text, voiceOf(who, m.birth, p), p, r)
  if (r.chance(p.emoji * (say.who === 'c' ? 0.55 : 0.25))) text += ` ${r.pick(emojiFor(content))}`
  return text
}
function emojiFor(content: PostContent): string[] {
  const bank = bankFor(content)
  if (bank === 'sad') return EMOJI.sad
  if (['good', 'goodkin', 'baby', 'babykin', 'joined'].includes(bank)) return EMOJI.news
  return EMOJI[content.category] ?? EMOJI.everyday
}
