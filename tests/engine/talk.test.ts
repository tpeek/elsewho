import { describe, expect, it } from 'vitest'
import { postWindow, seatOf } from '../../src/engine/activity'
import { LAUNCH_DAY } from '../../src/engine/config'
import { contentOf, factsOf } from '../../src/engine/content/compose'
import { AGE, CLOCK, type Node } from '../../src/engine/content/grammar'
import { COMMENTS } from '../../src/engine/content/replies'
import {
  ABOUT,
  bankFor,
  callName,
  crowdSay,
  crowdSayings,
  FACTS,
  MAX_CHAIN,
  RELATIONS,
  postOf,
  sayings,
  SERIOUS,
  type Say,
} from '../../src/engine/content/talk'
import {
  answered,
  commentsAt,
  conversationsOf,
  crowdIndex,
  crowdThreads,
  LEVELS,
} from '../../src/engine/conversations'
import { viralPost } from '../../src/engine/engagement'
import { getMember, kinOf } from '../../src/engine/family'
import { friendsOn } from '../../src/engine/graph'
import { ZONES } from '../../src/engine/partition'
import { isOnline } from '../../src/engine/presence'
import { DAY, NOW } from './helpers'

const day = postWindow(NOW - 16 * DAY, NOW - 15 * DAY)
const refs = Array.from({ length: 3000 }, (_, i) => day.at((i * 48_271_973_111) % day.total))
const under = refs.map((ref) => ({ ref, comments: conversationsOf(ref) }))
const talks = under.flatMap(({ ref, comments }) => comments.map((c) => ({ ref, c })))

const walk = (list: Say[], path: Say[] = []): { say: Say; path: Say[] }[] =>
  list.flatMap((say) => [{ say, path }, ...walk(say.replies, [...path, say])])
const library = Object.entries(COMMENTS).flatMap(([bank, block]) =>
  walk(sayings(block)).map((x) => ({ bank, ...x })),
)
/** Every way a line can read, up to a few hundred. */
const readings = (nodes: Node[]): string[] =>
  nodes.reduce<string[]>(
    (all, n) => {
      const ends =
        typeof n === 'string' ? [n] : 'slot' in n ? [`[${n.slot}]`] : n.alt.flatMap(readings)
      return all.flatMap((a) => ends.map((b) => a + b)).slice(0, 400)
    },
    [''],
  )

/* Regression: a comment got one reply, from the author, picked without looking
   at the comment: "How long have you been into sewing?" "Haha thank you!" */
describe('conversations under a post', () => {
  it('go back and forth, and other people join in', () => {
    const answeredOnes = talks.filter((t) => t.c.replies.length)
    expect(answeredOnes.length / talks.length).toBeGreaterThan(0.25)
    expect(answeredOnes.length / talks.length).toBeLessThan(0.6)
    expect(talks.some((t) => t.c.replies.length >= 3)).toBe(true)
    const speakers = answeredOnes.map((t) => new Set([t.c, ...t.c.replies].map((x) => x.slot)).size)
    expect(speakers.some((n) => n >= 3)).toBe(true)
    expect(
      talks.some(({ c }) => c.replies.slice(1).some((x) => x.slot === c.slot)),
      'a commenter answers back',
    ).toBe(true)
  })
  it('follow from line to line', () => {
    for (const { ref, c } of talks) {
      const lists = [COMMENTS[bankFor(contentOf(ref))], COMMENTS.any, COMMENTS.ours]
      expect(lists.flatMap(sayings)).toContain(c.say)
      let last = c.say
      for (const x of c.replies) {
        expect(last.replies).toContain(x.say)
        last = x.say
      }
    }
  })
  it('are between the author, the commenter and friends of the author, each when they are here', () => {
    for (const { ref, c } of talks) {
      const friends = new Set(friendsOn(ref.slot, LAUNCH_DAY + ref.day).map((f) => f.slot))
      let last = { slot: c.slot, time: c.time }
      for (const x of c.replies) {
        const who = x.say.who === 'cx' ? 'c' : x.say.who
        if (who === 'a') expect([x.slot, x.tie]).toEqual([ref.slot, null])
        if (who === 'c') expect([x.slot, x.tie]).toEqual([c.slot, c.tie])
        if (who === 'x') {
          expect(friends.has(x.slot)).toBe(true)
          expect([ref.slot, c.slot]).not.toContain(x.slot)
        }
        expect(x.slot).not.toBe(last.slot)
        expect(x.time).toBeGreaterThan(last.time)
        expect(isOnline(x.slot, seatOf(x.slot), x.time)).toBe(true)
        last = x
      }
    }
  })
  it('do not say the same thing twice under one post', () => {
    for (const { comments } of under) {
      const said = new Set(comments.map((c) => c.say))
      expect(said.size).toBeGreaterThanOrEqual(Math.min(8, comments.length))
    }
    for (const [bank, block] of Object.entries(COMMENTS)) {
      if (bank === 'ours') continue // Only ever said by one person.
      const anyone = sayings(block).filter(
        (x) => !x.need.some((c) => RELATIONS.includes(c) && c !== 'known'),
      )
      expect(anyone.length, bank).toBeGreaterThanOrEqual(SERIOUS.includes(bank) ? 8 : 4)
    }
  })
  it('claim nothing the speaker does not have', () => {
    let checked = 0
    for (const { c } of talks)
      for (const x of [c, ...c.replies])
        for (const need of x.say.need)
          if (FACTS.includes(need) && need !== 'into') {
            expect(factsOf(x.slot, x.time).has(need), `${need}: ${x.say.source}`).toBe(true)
            checked++
          }
    expect(checked).toBeGreaterThan(5)
  })
  it('show what had been said by then, and never change it', () => {
    for (const { ref } of talks.filter((t) => t.c.replies.length > 1).slice(0, 25)) {
      const end = commentsAt(ref, NOW, 0, 50).items
      const times = end.flatMap((x) => [x, ...x.replies]).map((x) => x.time)
      for (const now of [Math.min(...times), (Math.min(...times) + Math.max(...times)) / 2]) {
        const then = commentsAt(ref, now, 0, 50).items
        expect(then).toEqual(
          end
            .filter((x) => x.time <= now)
            .map((x) => ({ ...x, replies: x.replies.filter((y) => y.time <= now) })),
        )
      }
    }
  })
  it('are not with someone in the same house as if they lived far apart', () => {
    let checked = 0
    for (const { ref, c } of talks) {
      const spouse = kinOf(ref.slot).find((k) => k.kind === 'spouse')?.member.slot
      if (c.slot !== spouse) continue
      checked++
      expect(c.say.source).not.toMatch(/Miss you|catch up|Ring me|Come over|at yours|your step/)
    }
    expect(checked).toBeGreaterThan(5)
  })
  it('call a parent dad or mum, not by first name', () => {
    let checked = 0
    for (const ref of refs) {
      const m = getMember(ref.slot)
      if (m.gender === 2) continue
      for (const k of kinOf(ref.slot)) {
        const name = callName(k.member.slot, ref.slot, true)
        if (k.kind === 'child' || k.kind === 'grandchild') {
          checked++
          expect(name).not.toBe(m.first)
        } else expect(name).toBe(m.first)
        expect(callName(k.member.slot, ref.slot, false)).toBe(m.first)
      }
    }
    expect(checked).toBeGreaterThan(20)
  })
})

describe('conversations among strangers', () => {
  const big = viralPost(
    ZONES.findIndex((z) => z.blocks > 300_000),
    refs[0].day,
    0,
  )!
  it('are laid out so that each comment has one place and answers come later', () => {
    const places: number[] = []
    LEVELS.forEach((_, level) => {
      for (let n = 0; crowdIndex(level, n) < 5000; n++) {
        places.push(crowdIndex(level, n))
        if (level === 0) expect(crowdThreads(crowdIndex(0, n))).toBe(n)
        else {
          // Whichever of the two it answers is already there.
          expect(crowdIndex(level - 1, 2 * n + 1)).toBeLessThan(crowdIndex(level, n))
          expect([2 * n, 2 * n + 1]).toContain(answered(7, level, n))
        }
      }
    })
    expect(places.sort((a, b) => a - b)).toEqual(Array.from({ length: 5000 }, (_, i) => i))
  })
  it('are between different people, one after the other', () => {
    const { items } = commentsAt(big, NOW, 0, 200)
    const strangers = items.filter((x) => x.tie === 'crowd')
    const lines = strangers.flatMap((x) => [x, ...x.replies])
    expect(new Set(lines.map((x) => x.slot)).size).toBe(lines.length)
    expect(strangers.filter((x) => x.replies.length).length / strangers.length).toBeGreaterThan(0.3)
    expect(strangers.some((x) => x.replies.length === MAX_CHAIN)).toBe(true)
    for (const x of strangers) {
      let last = x.time
      for (const y of x.replies) {
        expect(y.time).toBeGreaterThan(last)
        last = y.time
      }
    }
  })
  it('have enough to say under any post', () => {
    const seen = new Set<string>()
    for (const ref of refs) {
      const content = contentOf(ref)
      const bank = bankFor(content)
      if (seen.has(bank)) continue
      seen.add(bank)
      const crowd = crowdSayings(postOf(ref, content))
      const lists = crowd.map((x) => [...x.topic, ...x.general])
      expect(lists.flat().length, bank).toBeGreaterThanOrEqual(45 - (bank === 'sad' ? 25 : 0))
      for (const list of lists) expect(list.length, bank).toBeGreaterThanOrEqual(3)
      for (const s of lists.flat()) expect(s.need.some((c) => FACTS.includes(c))).toBe(false)
      crowd.forEach((x, k) => {
        const round = lists[k].map((_, turn) => crowdSay(x, 7, turn))
        expect(new Set(round).size).toBe(lists[k].length)
      })
    }
    expect(seen.size).toBeGreaterThan(18)
  })
})

describe('the library of comments', () => {
  it('has conversations, and says who speaks', () => {
    const roots = library.filter((x) => !x.path.length)
    expect(roots.length).toBeGreaterThan(330)
    expect(roots.filter((x) => x.say.replies.length).length / roots.length).toBeGreaterThan(0.7)
    for (const { say, path } of library) {
      const before = path[path.length - 1]
      // Nobody answers themselves; one stranger or friend can answer another.
      if (before && say.who !== 'x') expect(say.who, say.source).not.toBe(before.who)
    }
  })
  it('only uses conditions that exist', () => {
    const known = new Set([...RELATIONS, ...ABOUT, ...FACTS, ...Object.keys(CLOCK)])
    const used = library.flatMap((x) => [...x.say.need, ...x.say.not])
    for (const c of [...RELATIONS, ...ABOUT, ...FACTS]) expect(used, c).toContain(c)
    for (const { bank, say } of library)
      for (const c of [...say.need, ...say.not])
        expect(
          known.has(c) || AGE.test(c) || /^(news|ev)-[a-z]+$/.test(c),
          `${bank}: ${c} in ${say.source}`,
        ).toBe(true)
  })
  it('names people only where there are any', () => {
    for (const { bank, say, path } of library)
      for (const text of readings(say.nodes)) {
        for (const [, name] of text.matchAll(/\[(\w+)\]/g))
          expect(['a', 'c', 'x', 's'], say.source).toContain(name)
        if (text.includes('[x]'))
          expect(
            path.some((p) => p.who === 'x'),
            say.source,
          ).toBe(true)
        if (bank.startsWith('crowd')) expect(text).not.toMatch(/\[[acx]\]/)
      }
  })
  it('claims nothing about the speaker that has not been checked', () => {
    const claims: [RegExp, string[]][] = [
      [/\b(my|our) (husband|wife|marriage|boyfriend|girlfriend|partner)\b/i, ['partner']],
      [/\b(my|our) (son|daughter|kids?|children|toddler|teenager)\b/i, ['kids', 'schoolkids']],
      [/\b(my|our) (dog|cat)\b|\bthe (dog|cat) here\b/i, ['pet', 'cat', 'dog']],
      [/\bat (work|my desk)\b|\bmy (boss|manager)\b/i, ['boss', 'coworker']],
      [/\bmy (brother|sister|niece|nephew)s?\b/i, []],
      [/\bmy (mum|dad|mother|father)\b/i, ['parentAlive']],
      [/^it(’s| is) (raining|snowing)|^raining\b/i, ['rain']],
    ]
    const wrong = new Set<string>()
    for (const { bank, say, path } of library)
      for (const text of readings(say.nodes))
        for (const [re, needs] of claims) {
          // What the same speaker said earlier still holds.
          const held = [say, ...path.filter((p) => p.who === say.who && say.who !== 'x')]
          if (re.test(text) && !held.some((p) => needs.some((n) => p.need.includes(n))))
            wrong.add(`${bank}: ${text}`)
        }
    expect([...wrong]).toEqual([])
  })
})
