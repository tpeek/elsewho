import { dayNumber } from '../calendar'
import { hash2, namespace, permute, type Rng } from '../hash'

/**
 * A tiny template language.
 *
 *   {a|b|c}      one of several alternatives, nestable, options may be empty
 *   [slot]       a lexicon entry or a fact from the context. The same slot
 *                always gives the same value within one post; add a digit
 *                ([food2]) for a different draw
 *   <a,!b>       leading conditions: a must hold, b must not; 35+ is an age
 *   <2027-03>    the month from which the line is used. Posts from before then
 *                never see it, so the library can grow under old posts
 *
 * Templates are plain text in library.ts, one per line, so growing the world
 * is a matter of adding lines.
 */
/** A list as it is written in the library, one line to an entry. */
export interface Block {
  text: string
}
export type Node = string | { alt: Node[][] } | { slot: string }
export interface Template {
  need: string[]
  not: string[]
  nodes: Node[]
  source: string
}

/**
 * Words that only make sense at some hours. A line containing one gets the
 * condition whether or not its author remembered to write it.
 */
export const CLOCK: Record<string, [RegExp, (hour: number) => boolean]> = {
  '~morning': [/\b[Tt]his morning\b/, (h) => h >= 6 && h < 22],
  '~bed': [
    /[Cc]an’t sleep|[Ss]till awake|[Gg]ood ?night(?!, )|Going to bed|[Oo]ff to bed/,
    (h) => h >= 21 || h < 5,
  ],
  '~tonight': [/\b[Tt]onight\b/, (h) => h >= 12 || h < 2],
  '~dusk': [/did a thing tonight|[Ss]unset over/, (h) => h >= 16 || h < 1],
  '~dawn': [/[Ss]unrise over/, (h) => h >= 4 && h < 12],
  '~dinner': [/dinner’s ready/, (h) => h >= 16 && h < 23],
  '~lunch': [/\b[Ll]unch\b/, (h) => h >= 11 && h < 20],
}
/** An age limit, such as 18+. */
export const AGE = /^\d+\+$/
/** Words that belong to a grown-up life. A line containing one is 18+ without having to say so. */
export const GROWN =
  /\b(work(ing)?(?! on)|(?<!post )office|(?<!“)boss|colleagues?|in a meeting|mortgage|rent|payday|bills?|bank|wine|beer|pub|drinking|diet|drove(?! me)|driving|pulled over|parking|parallel parked|satnav|my car|flatmates?|in-laws|landlord|adult(s|hood)?)\b/i
/* ---------------------------------------------------------------- editions */

const MONTH = /\b(\d{4})-(\d\d)\b/
/** The start of any line: how deep a reply it is, who says it, and its conditions. */
const HEAD = /^(>*) ?(?:(?:a|cx|c|x): )?(?:<([^>]*)>)?/

/** The day from which a line is used; 0 if it was always there. */
function startOf(conditions = ''): number {
  const m = MONTH.exec(conditions)
  if (!m) return 0
  const month = Number(m[2])
  if (month < 1 || month > 12) throw new Error(`There is no month ${m[0]}.`)
  return dayNumber(Number(m[1]), month, 1)
}

/** The days on which a list changed, and the list from each of them on. */
interface Editions {
  from: number[]
  lists: Block[]
}
const editions = new WeakMap<Block, Editions>()

export function editionsOf(block: Block): Editions {
  let e = editions.get(block)
  if (e) return e
  const lines = block.text
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean)
    .map((text) => {
      const [, marks, conditions] = HEAD.exec(text)!
      return { text, depth: marks.length, from: startOf(conditions) }
    })
  const from = [...new Set([0, ...lines.map((l) => l.from)])].sort((a, b) => a - b)
  const on = (day: number): Block => {
    // What is said below a comment goes with it.
    let without = Infinity
    const text = lines.filter((l) => {
      if (l.depth > without) return false
      without = l.from > day ? l.depth : Infinity
      return l.from <= day
    })
    return { text: text.map((l) => l.text).join('\n') }
  }
  e = { from, lists: from.map((day, i) => (i === from.length - 1 ? block : on(day))) }
  editions.set(block, e)
  return e
}

/**
 * A list as it stood on a day. Which line someone gets depends on every other
 * line in the list, so posts must only ever see the list of their own day.
 */
export function edition(block: Block, day: number): Block {
  const { from, lists } = editionsOf(block)
  let i = from.length - 1
  while (i > 0 && from[i] > day) i--
  return lists[i]
}

/* ----------------------------------------------------------------- parsing */

export function parseTemplate(line: string): Template {
  let src = line.trim()
  const need: string[] = []
  const not: string[] = []
  if (src.startsWith('<')) {
    const end = src.indexOf('>')
    for (const c of src.slice(1, end).split(','))
      if (!MONTH.test(c)) (c.startsWith('!') ? not : need).push(c.replace('!', '').trim())
    src = src.slice(end + 1).trim()
  }
  if (src.includes('[s]')) need.push('subject')
  for (const [name, [re]] of Object.entries(CLOCK)) if (re.test(src)) need.push(name)
  if (GROWN.test(src) && !need.some((c) => AGE.test(c))) need.push('18+')
  let i = 0
  const seq = (stop: string): Node[] => {
    const nodes: Node[] = []
    let text = ''
    const flush = () => {
      if (text) nodes.push(text)
      text = ''
    }
    while (i < src.length && !stop.includes(src[i])) {
      const ch = src[i]
      if (ch === '{') {
        flush()
        i++
        const alt: Node[][] = []
        for (;;) {
          alt.push(seq('|}'))
          if (src[i++] !== '|') break
        }
        nodes.push({ alt })
      } else if (ch === '[') {
        flush()
        const end = src.indexOf(']', i)
        nodes.push({ slot: src.slice(i + 1, end) })
        i = end + 1
      } else {
        text += ch
        i++
      }
    }
    flush()
    return nodes
  }
  return { need, not, nodes: seq(''), source: line }
}

const cache = new WeakMap<Block, Template[]>()
/** Parse a block of templates (one per line) once. Replies, which start with >, are left out: see talk.ts. */
export function templates(block: Block): Template[] {
  let t = cache.get(block)
  if (!t) {
    t = block.text
      .split('\n')
      .map((l) => l.trim())
      .filter((l) => l && !l.startsWith('#') && !l.startsWith('>'))
      .map(parseTemplate)
    cache.set(block, t)
  }
  return t
}

export interface Resolver {
  has(condition: string): boolean
  slot(name: string): string
}

export function expand(nodes: readonly Node[], r: Rng, ctx: Resolver): string {
  let out = ''
  for (const n of nodes) {
    if (typeof n === 'string') out += n
    else if ('alt' in n) out += expand(n.alt[r.int(n.alt.length)], r, ctx)
    else out += ctx.slot(n.slot)
  }
  return out
}

export const fits = (t: Template, ctx: Resolver): boolean =>
  t.need.every((c) => ctx.has(c)) && !t.not.some((c) => ctx.has(c))

/** Conditions that come and go with the hour, the weather or a trip. The others describe a person for months or years. */
const PASSING = new Set([
  'morning',
  'midday',
  'afternoon',
  'evening',
  'night',
  'mon',
  'fri',
  'weekend',
  'rain',
  'storm',
  'snow',
  'fog',
  'windy',
  'sunny',
  'hot',
  'cold',
  'trip',
  'newjob',
])
const passes = (c: string): boolean =>
  PASSING.has(c) || c === 'weekday' || c === 'term' || c.startsWith('~')
/** Passing conditions make a line likely while they last, and so does being at school. */
const pull = (c: string): number => {
  if (AGE.test(c)) return 0
  if (PASSING.has(c) || c === 'teen' || c === 'pupil') return 1.2
  return c === 'subject' || c === 'known' || passes(c) ? 0.1 : 0.3
}
const weight = (t: Template): number => t.need.reduce((w, c) => w + pull(c), 1)

function draw<T extends Template>(
  list: readonly T[],
  r: Rng,
  ctx: Resolver,
  allowed: (i: number) => boolean,
): T | null {
  let total = 0
  let pick: T | null = null
  list.forEach((t, i) => {
    if (!allowed(i) || !fits(t, ctx)) return
    const w = weight(t)
    total += w
    if (r.f() * total < w) pick = t // weighted reservoir sampling
  })
  return pick
}

/** Whose post it is and where it falls in the order of everything they could have posted. */
export interface Turn {
  who: number
  at: number
}

const NS_TURN = namespace('line-turn')
/** How many hands a list is dealt into: about two lines in each, counting one that waits for rain or a Friday as a third. */
export const handsOf = (list: readonly Template[]): number =>
  Math.max(
    1,
    Math.floor(list.reduce((n, t) => n + (t.need.some((c) => PASSING.has(c)) ? 1 / 3 : 1), 0) / 2),
  )

/**
 * Pick a template whose conditions hold; those about this moment are favoured.
 *
 * Given a turn, the lines that suit this person's life are shuffled in an order
 * of their own and dealt into hands, and each turn plays the next hand. A line
 * cannot come back until every other hand has had its turn, and nothing has to
 * be remembered. If nothing in the hand fits the moment, any line that does will.
 */
export function choose<T extends Template>(
  list: readonly T[],
  r: Rng,
  ctx: Resolver,
  turn?: Turn,
): T | null {
  if (!turn) return draw(list, r, ctx, () => true)
  const mine = list.filter(
    (t) =>
      t.need.every((c) => passes(c) || ctx.has(c)) && !t.not.some((c) => !passes(c) && ctx.has(c)),
  )
  const hands = handsOf(mine)
  const key = hash2(NS_TURN, turn.who, mine.length)
  return (
    (hands > 1
      ? draw(mine, r, ctx, (i) => permute(key, mine.length, i) % hands === turn.at % hands)
      : null) ?? draw(mine, r, ctx, () => true)
  )
}
