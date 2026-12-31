import { describe, expect, it } from 'vitest'
import { postWindow, seatOf } from '../../src/engine/activity'
import { LAUNCH_DAY } from '../../src/engine/config'
import { contentOf, factsOf, plainText } from '../../src/engine/content/compose'
import { AGE, CLOCK, type Node } from '../../src/engine/content/grammar'
import { COMMENTS } from '../../src/engine/content/replies'
import {
  ABOUT,
  bankFor,
  callName,
  crowdSay,
  crowdSayings,
  FACTS,
  LEVELS,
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
  type CommentView,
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
  it('follow from the line they answer, and nobody answers one twice or answers themselves', () => {
    for (const { ref, c } of talks) {
      const lists = [COMMENTS[bankFor(contentOf(ref))], COMMENTS.any, COMMENTS.ours]
      expect(lists.flatMap(sayings)).toContain(c.say)
      const lines = [c, ...c.replies]
      expect(c.to).toBeNull()
      const answers = new Set<string>()
      c.replies.forEach((x, i) => {
        const to = lines.indexOf(x.to!)
        expect(to).toBeGreaterThanOrEqual(0)
        expect(to).toBeLessThanOrEqual(i)
        expect(lines[to].say.replies).toContain(x.say)
        expect(x.slot).not.toBe(lines[to].slot)
        for (const key of [`${to} ${x.slot}`, `${to} ${x.say.source}`]) {
          expect(answers.has(key)).toBe(false)
          answers.add(key)
        }
      })
    }
  })
  // Regression: every conversation was one line of answers, and nobody came back to it.
  it('are something people come back to', () => {
    const long = talks.filter((t) => t.c.replies.length > 1)
    const back = long.filter(({ c }) =>
      c.replies.some((x, i) => x.to !== [c, ...c.replies][i] && c.replies.length > 1),
    )
    expect(back.length / long.length).toBeGreaterThan(0.2)
    expect(back.length / long.length).toBeLessThan(0.6)
    /* Somebody who had already spoken, returning to an earlier line. */
    const returned = back.filter(({ c }) =>
      c.replies.some(
        (x, i) =>
          x.to !== [c, ...c.replies][i] &&
          [c, ...c.replies.slice(0, i)].some((y) => y.slot === x.slot),
      ),
    )
    expect(returned.length).toBeGreaterThan(4)
    const pause = returned.flatMap(({ c }) => c.replies.map((x) => x.time - x.to!.time))
    expect(Math.max(...pause)).toBeGreaterThan(10 * 3_600_000)
  })
  it('are between the author, the commenter and friends of the author, each when they are here', () => {
    for (const { ref, c } of talks) {
      const friends = new Set(friendsOn(ref.slot, LAUNCH_DAY + ref.day).map((f) => f.slot))
      let last = c.time
      for (const x of c.replies) {
        const who = x.say.who === 'cx' ? 'c' : x.say.who
        if (who === 'a') expect([x.slot, x.tie]).toEqual([ref.slot, null])
        if (who === 'c') expect([x.slot, x.tie]).toEqual([c.slot, c.tie])
        if (who === 'x') {
          expect(friends.has(x.slot)).toBe(true)
          expect([ref.slot, c.slot]).not.toContain(x.slot)
        }
        expect(x.time).toBeGreaterThanOrEqual(last)
        expect(x.time).toBeGreaterThan(x.to!.time)
        expect(isOnline(x.slot, seatOf(x.slot), x.time)).toBe(true)
        last = x.time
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
    /* Few lines need anything, so look until some have turned up. */
    for (let i = 0; checked < 12 && i < 12_000; i++)
      for (const x of conversationsOf(day.at((i * 48_271_973_111) % day.total)).flatMap((c) => [
        c,
        ...c.replies,
      ]))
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
  /** The author's part in a stranger's thread, and people who had spoken in it before. */
  const again = (x: CommentView) => {
    const all = [x, ...x.replies]
    return x.replies.filter(
      (y, i) => y.tie === null || all.slice(0, i + 1).some((z) => z.slot === y.slot),
    )
  }
  it('are between different people, one after the other', () => {
    const { items } = commentsAt(big, NOW, 0, 200)
    const strangers = items.filter((x) => x.tie === 'crowd')
    const lines = strangers.flatMap((x) => [x, ...x.replies.filter((y) => !again(x).includes(y))])
    expect(new Set(lines.map((x) => x.slot)).size).toBe(lines.length)
    const answeredOnes = strangers.filter((x) => x.replies.length > again(x).length)
    expect(answeredOnes.length / strangers.length).toBeGreaterThan(0.3)
    expect(strangers.some((x) => x.replies.length - again(x).length === MAX_CHAIN)).toBe(true)
    for (const x of strangers) {
      const all = [x, ...x.replies]
      x.replies.forEach((y, i) => {
        expect(y.time).toBeGreaterThanOrEqual(all[i].time)
        expect(y.to).toBeGreaterThanOrEqual(0)
        expect(y.to).toBeLessThanOrEqual(i)
        expect(y.time).toBeGreaterThan(all[y.to].time)
        expect(y.slot).not.toBe(all[y.to].slot)
      })
    }
  })
  // Regression: a stranger who had been asked something never said another word.
  it('have strangers come back to whoever answered them, when they are here', () => {
    let threads = 0
    let back = 0
    for (const z of ZONES.filter((x) => x.blocks > 60_000).slice(0, 25)) {
      const ref = viralPost(z.idx, refs[0].day, 4)!
      const items = commentsAt(ref, NOW, 0, 60).items.filter((x) => x.tie === 'crowd')
      items.slice(0, 15).forEach((x) => {
        const all = [x, ...x.replies]
        if (all.filter((y) => y.tie === 'crowd').length < 2) return
        threads++
        const returns = again(x).filter((y) => y.tie === 'crowd' && all[y.to].tie === 'crowd')
        if (returns.length) back++
        for (const y of returns) {
          // They were answered, and answer that.
          expect(all[x.replies[y.to - 1].to].slot).toBe(y.slot)
          expect(isOnline(y.slot, seatOf(y.slot), y.time)).toBe(true)
        }
      })
    }
    expect(back / threads).toBeGreaterThan(0.2)
    expect(back / threads).toBeLessThan(0.7)
  })
  /** What the author says in a stranger's thread, and what the stranger says back. */
  const hosted = (x: CommentView) => {
    const all = [x, ...x.replies]
    return x.replies.filter((y) => y.tie === null || all[y.to].tie === null)
  }
  // Regression: authors never answered a stranger, however many wrote to them.
  it('include the author, who answers some of the first, and hears back', () => {
    let threads = 0
    let authors = 0
    let back = 0
    const zones = ZONES.filter((z) => z.blocks > 60_000).slice(0, 30)
    for (const z of zones) {
      const ref = viralPost(z.idx, refs[0].day, 3)!
      const items = commentsAt(ref, NOW, 0, 60).items.filter((x) => x.tie === 'crowd')
      const talk = items.filter((x) => hosted(x).length)
      threads += talk.length
      if (talk.length) authors++
      expect(talk.length).toBeLessThanOrEqual(10)
      for (const x of talk)
        for (const y of hosted(x)) {
          expect([x.slot, ref.slot]).toContain(y.slot)
          expect(isOnline(y.slot, seatOf(y.slot), y.time)).toBe(true)
          if (y.slot === x.slot) back++
        }
    }
    expect(authors / zones.length).toBeGreaterThan(0.7)
    expect(threads / zones.length).toBeGreaterThan(2)
    expect(back).toBeGreaterThan(10)
  })
  it('only ever get longer, with every line in its place', () => {
    for (const z of ZONES.filter((x) => x.blocks > 60_000).slice(0, 6)) {
      const ref = viralPost(z.idx, refs[0].day, 5)!
      const at = (hours: number) => commentsAt(ref, ref.time + hours * 3_600_000, 0, 60).items
      let before = at(0.5)
      for (const hours of [2, 6, 13, 30, 80]) {
        const now = at(hours)
        /* Friends come first, so a thread is found by who started it. */
        for (const x of before) {
          const later = now.find((y) => y.slot === x.slot && y.time === x.time)
          if (!later) continue // Pushed off the page by more friends.
          expect(later.replies.slice(0, x.replies.length)).toEqual(x.replies)
          expect(later.text).toBe(x.text)
        }
        before = now
      }
    }
  })
  it('never have a stranger talk as a friend would', () => {
    const known = library.filter((x) => x.say.need.includes('known')).map((x) => x.say.source)
    expect(known.length).toBeGreaterThan(20)
    for (const { bank, say, path } of library) {
      const root = path[0]
      if (!root || say.who === 'x' || !path.concat(say).some((x) => x.who === 'a')) continue
      if (root.need.some((c) => RELATIONS.includes(c)) || say.need.includes('known')) continue
      if (path.some((x) => x.who === 'x' || x.need.some((c) => RELATIONS.includes(c)))) continue
      if (say.need.some((c) => RELATIONS.includes(c))) continue
      for (const text of readings(say.nodes))
        expect(text, `${bank}: ${say.source}`).not.toMatch(
          /\b(ring me|call me|come over|at yours|my place|see you (on|at)|last time you|you rang)\b/i,
        )
    }
  })
  // Regression: lines that could lead somewhere were kept for long threads, so most threads
  // drew on 30 lines, and by the fifth post a third of the comments had been seen before.
  it('seldom say what was said under the last few posts', () => {
    const zones = ZONES.filter((z) => z.blocks > 60_000)
    let again = 0
    let n = 0
    for (let reader = 0; reader < 25; reader++) {
      const met = new Set<string>()
      for (let i = 0; i < 5; i++) {
        const ref = viralPost(zones[(reader * 5 + i) % zones.length].idx, refs[0].day, reader % 9)!
        const { items } = commentsAt(ref, NOW, 0, 40)
        const seen = items
          .filter((x) => x.tie === 'crowd')
          .slice(0, 10)
          .map((x) =>
            plainText(x.text)
              .toLowerCase()
              .replace(/[^\p{L}\p{N} ]/gu, '')
              .trim(),
          )
        if (i === 4) again += seen.filter((x) => met.has(x)).length
        if (i === 4) n += seen.length
        for (const x of seen) met.add(x)
      }
    }
    expect(n).toBeGreaterThan(200)
    expect(again / n).toBeLessThan(0.2)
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
      for (const list of lists) expect(list.length, bank).toBeGreaterThanOrEqual(1)
      expect(new Set(lists.flat()).size, bank).toBe(lists.flat().length)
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
          expect(['a', 'c', 'x', 's', 'city'], say.source).toContain(name)
        if (text.includes('[x]'))
          expect(
            path.some((p) => p.who === 'x'),
            say.source,
          ).toBe(true)
        if (bank.startsWith('crowd')) expect(text).not.toMatch(/\[[acx]\]/)
      }
  })
  /* Regression: “We’ll want photos when it’s done” under a photo of a finished loaf. */
  it('asks for photos only where there are none, and for more only where there is one', () => {
    for (const { say, path } of library) {
      if (path.length) continue
      for (const text of readings(say.nodes)) {
        if (/\bmore photos\b/i.test(text)) expect(say.need, say.source).toContain('image')
        else if (/\bphotos please\b|\bwant photos\b/i.test(text))
          expect(say.not, say.source).toContain('image')
      }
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
