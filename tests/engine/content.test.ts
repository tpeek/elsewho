import { describe, expect, it } from 'vitest'
import { postWindow } from '../../src/engine/activity'
import { api } from '../../src/engine/api'
import { contentOf, plainText } from '../../src/engine/content/compose'
import { AGE, expand, templates, type Node } from '../../src/engine/content/grammar'
import * as library from '../../src/engine/content/library'
import { LEX } from '../../src/engine/content/library'
import { HOBBY_MOMENTS, WORK_MOMENTS } from '../../src/engine/content/moments'
import { COMMENTS } from '../../src/engine/content/replies'
import { INTERESTS } from '../../src/engine/data/interests'
import { INDUSTRIES } from '../../src/engine/data/work'
import { eventById, eventsIn } from '../../src/engine/events'
import { Rng } from '../../src/engine/hash'
import { childrenOn, PROJECTS } from '../../src/engine/life'
import { yearsBetween } from '../../src/engine/calendar'
import { LAUNCH_DAY } from '../../src/engine/config'
import { sceneSvg, SCENE_NAMES } from '../../src/engine/visuals/scenes'
import { avatarSvg } from '../../src/engine/visuals/avatar'
import { portraitOn } from '../../src/engine/visuals/portrait'
import { getMember } from '../../src/engine/family'
import { ZONES } from '../../src/engine/partition'
import { DAY, NOW, people } from './helpers'

const slots = (nodes: Node[]): string[] =>
  nodes.flatMap((n) => (typeof n === 'string' ? [] : 'slot' in n ? [n.slot] : n.alt.flatMap(slots)))
const banks = Object.entries({
  ...library,
  HOBBY_MOMENTS,
  WORK_MOMENTS,
  COMMENTS,
}).flatMap(([name, bank]) =>
  Object.entries(bank as Record<string, unknown>).flatMap(([k, v]) =>
    v && typeof (v as { text?: unknown }).text === 'string'
      ? templates(v as { text: string }).map((t) => ({ where: `${name}.${k}`, t }))
      : [],
  ),
)

/* Regression: a crash when a template mentioned a spouse the author did not have. */
describe('templates', () => {
  const guarded: Record<string, string[]> = {
    spouse: ['partner', 'married'],
    spousehim: ['partner', 'married'],
    spousehis: ['partner', 'married'],
    spouserel: ['partner', 'married'],
    kid: ['kids', 'smallkids', 'schoolkids', 'teens'],
    kidage: ['kids', 'smallkids', 'schoolkids', 'teens'],
    sibling: ['sibling'],
    grandkid: ['grandkids'],
    jobyears: ['longjob'],
    yearsin: ['movedin'],
    tripday: ['trip'],
  }
  it('only mention people and things the author is known to have', () => {
    expect(banks.length).toBeGreaterThan(400)
    for (const { where, t } of banks)
      for (const s of slots(t.nodes)) {
        const need = guarded[s.replace(/\d+$/, '').toLowerCase()]
        if (need && s !== 'Spouse2' && s !== 'spouse2')
          expect(
            need.some((n) => t.need.includes(n)),
            `${where}: ${t.source}`,
          ).toBe(true)
      }
  })
  /* Regression: hobby lines said "my wife has questions" and "I am forty-three" for anyone at all. */
  it('claim nothing about the author that has not been checked', () => {
    const family = ['kids', 'smallkids', 'schoolkids', 'teens']
    const claims: [RegExp, string[]][] = [
      [/\b(my|our) (husband|wife|marriage)\b|\bthis marriage\b/i, ['married']],
      [/\bmy (boyfriend|girlfriend|partner)\b/i, ['partner', 'married']],
      [
        /\b(my|our) (son|daughter|kids?|children|toddler|teenager)\b|\bthe (kids|toddler)\b/i,
        family,
      ],
      [/\b(my|the) grand(children|kids|son|daughter)\b/i, ['grandkids']],
      [
        /\b(my|our) (dog|cat)\b|\bthe (dog|cat)(’s)? (and I|is|ate|under)\b/i,
        ['dog', 'cat', 'pet'],
      ],
      [
        /\bat work\b|\b(my|the) (boss|manager)\b|\bcolleague\b|\bat the office\b/i,
        ['boss', 'job', 'newjob', 'longjob', 'promoted'],
      ],
      [/\bmy (brother|sister|niece|nephew)s?\b/i, ['sibling', 'old']],
      [/\bI(’m| am) (thirteen|\w+teen|(twenty|thirty|forty|fifty|sixty|seventy)(-\w+)?)\b/i, []],
    ]
    const plain = (t: (typeof banks)[number]['t'], seed: number) =>
      expand(t.nodes, new Rng(seed), { has: () => true, slot: (x) => `[${x}]` })
    const wrong = new Set<string>()
    for (const { where, t } of banks) {
      // Comments, relatives' news and milestones are written from facts of their own.
      if (!/^(POSTS|HOBBY_|WORK_|EVENT|HOLIDAY)/.test(where)) continue
      for (let i = 0; i < 40; i++)
        for (const [re, needs] of claims) {
          const hit = re.exec(plain(t, i * 7919 + 1))
          if (
            hit &&
            !needs.some((n) => t.need.includes(n)) &&
            !(where.startsWith('WORK_') && needs.includes('boss'))
          )
            wrong.add(`${where} “${hit[0]}”: ${t.source}`)
        }
    }
    expect([...wrong]).toEqual([])
  })
  /* Regression: pilots wrote about the whole bus, and librarians about a cat in a tree. */
  it('give every job at every kind of place enough of its own', () => {
    const known = new Set(INDUSTRIES.flatMap((i) => i.places).map((p) => `at-${p.id}`))
    const few: string[] = []
    for (const i of INDUSTRIES) {
      const list = templates(WORK_MOMENTS[i.id])
      const titles = i.places.flatMap((p) => p.roles).map((r) => r.split(/[>|]/)[0].toLowerCase())
      for (const c of list.flatMap((t) => [...t.need, ...t.not]))
        for (const x of /^a[ts]-/.test(c) ? c.slice(3).split('/') : [])
          expect(
            c[1] === 't'
              ? known.has(`at-${x}`)
              : titles.some((t) => t.replace(/ /g, '-').includes(x)),
            `${i.id}: ${c}`,
          ).toBe(true)
      for (const p of i.places)
        for (const title of i.id === 'household' ? [] : p.roles.map((r) => r.split(/[>|]/)[0])) {
          const suits = (c: string): boolean =>
            c.startsWith('~') ||
            AGE.test(c) ||
            (/^a[ts]-/.test(c) &&
              c
                .slice(3)
                .split('/')
                .some((x) =>
                  c[1] === 't' ? p.id === x : title.toLowerCase().replace(/ /g, '-').includes(x),
                ))
          const mine = list.filter((t) => t.need.every(suits) && !t.not.some(suits))
          if (mine.length < 8) few.push(`${title} at ${p.id}: ${mine.length}`)
        }
    }
    expect(few).toEqual([])
  })
  it('give every hobby and industry enough that anyone could have written', () => {
    const everyone = (block: { text: string } | undefined, name: string) => {
      const list = block ? templates(block) : []
      expect(list.length, name).toBeGreaterThanOrEqual(7)
      expect(
        list.filter((t) => t.need.every((n) => n.startsWith('~') || AGE.test(n)) && !t.not.length)
          .length,
        name,
      ).toBeGreaterThanOrEqual(name === 'parenting' ? 0 : 3)
    }
    for (const i of INTERESTS) everyone(HOBBY_MOMENTS[i.id], i.id)
    expect([Object.keys(HOBBY_MOMENTS).length, Object.keys(WORK_MOMENTS).length]).toEqual([
      INTERESTS.length,
      INDUSTRIES.length,
    ])
  })
  /* Regression: “There’s a armchair outside our building” and “what a electrical engineer does”. */
  it('say “an” where it is needed', () => {
    const wrong = new Set<string>()
    for (const { where, t } of banks)
      for (let i = 0; i < 30; i++) {
        const text = expand(t.nodes, new Rng(i * 7919 + 1), {
          has: () => true,
          slot: (x) => (x === 'job' || x === 'thing' ? 'apple' : `[${x}]`),
        })
        const hit = /\ba (?!one\b|eu|uni|us)[aeiou]\w*/.exec(text)
        if (hit) wrong.add(`${where} “${hit[0]}”: ${t.source}`)
      }
    expect([...wrong]).toEqual([])
    for (const x of LEX.thing) expect(x).not.toMatch(/[^s]s$/)
  })
  /* Regression: “Rang mum for the an omelette recipe” and “My aunt makes the best an omelette.” */
  it('name a dish without its article where the line has one', () => {
    const wrong = new Set<string>()
    for (const { where, t } of banks)
      for (let i = 0; i < 30; i++) {
        const text = expand(t.nodes, new Rng(i * 7919 + 1), {
          has: () => true,
          slot: (x) => (/^(food|s)\d*$/i.test(x) ? 'an omelette' : `[${x}]`),
        })
        const hit =
          /\b(the|this|that|my|our|good|best|favourite|little|tiny|proper|this is) an omelette|an omelette (place|recipe|weather)/i.exec(
            text,
          )
        if (hit && /food/.test(where)) wrong.add(`${where} “${hit[0]}”: ${t.source}`)
        else if (hit && !/\[s\]/.test(t.source)) wrong.add(`${where} “${hit[0]}”: ${t.source}`)
      }
    expect([...wrong]).toEqual([])
  })
  it('know every project they name, and have something for each', () => {
    const named = banks
      .filter(({ where }) => where === 'POSTS.project')
      .flatMap(({ t }) => t.need.filter((c) => c.startsWith('on-')))
      .flatMap((c) => c.slice(3).split('/'))
    expect(new Set(named)).toEqual(new Set(PROJECTS.map((x) => x.id)))
    for (const { where, t } of banks)
      if (where !== 'POSTS.project')
        expect([...t.need, ...t.not].filter((c) => c.startsWith('on-'))).toEqual([])
  })
  it('have balanced brackets', () => {
    for (const { where, t } of banks) {
      const c = (x: string) => t.source.split(x).length
      expect([c('{'), c('[')], `${where}: ${t.source}`).toEqual([c('}'), c(']')])
    }
  })
})

describe('posts', () => {
  const w = postWindow(NOW - DAY, NOW)
  const posts = Array.from({ length: 900 }, (_, i) =>
    contentOf(w.at((i * 2_147_483_029) % w.total)),
  )
  it('are varied', () => {
    const texts = posts
      .filter((p) => p.category !== 'photo' && p.category !== 'meme')
      .map((p) => plainText(p.text))
    expect(new Set(texts).size / texts.length).toBeGreaterThan(0.95)
    expect(new Set(posts.map((p) => p.category)).size).toBeGreaterThan(18)
  })
  /* Regression: "Can't sleep" at noon, "Rate my lunch" at five in the morning, "a 8 km run". */
  it('fit the hour they were written at', () => {
    for (let i = 0; i < 2500; i++) {
      const ref = w.at((i * 7_919_001_337) % w.total)
      const c = contentOf(ref)
      const hour = (((ref.time / 3_600_000 + ZONES[c.city.zone].offset) % 24) + 24) % 24
      const text = plainText(c.text)
      if (/^(I )?[Cc]an’t sleep/.test(text))
        expect(hour >= 21 || hour < 5, `${hour.toFixed(1)}h: ${text}`).toBe(true)
      if (/rate my lunch/i.test(text))
        expect(hour >= 11 && hour < 20, `${hour.toFixed(1)}h: ${text}`).toBe(true)
      expect(text).not.toMatch(/\ba (8|8\d|11|18)\b/i)
    }
  })
  /* Regression: "taller than me now" could name the five-year-old. */
  it('name a child of the right age', () => {
    const ages: Record<string, [number, number]> = {
      smallkids: [3, 7],
      schoolkids: [6, 12],
      teens: [13, 18],
      kids: [3, 18],
    }
    let checked = 0
    for (let i = 0; i < 4000; i++) {
      const ref = w.at((i * 104_729_001_337) % w.total)
      const c = contentOf(ref)
      const stage = Object.keys(ages).find(
        (a) => new RegExp(`^<[^>]*\\b${a}\\b`).test(c.line) && !c.line.includes(`!${a}`),
      )
      if (!stage || !/\[[Kk]id\]/.test(c.line)) continue
      const day = LAUNCH_DAY + ref.day
      const text = plainText(c.text).toLowerCase()
      const named = childrenOn(getMember(ref.slot), day)
        .filter((k) => text.includes(k.first.toLowerCase()))
        .map((k) => yearsBetween(k.birth, day))
      if (!named.length) continue // The alternative without the name, or a typo in it.
      checked++
      expect(
        named.some((a) => a >= ages[stage][0] && a <= ages[stage][1]),
        `${stage}, aged ${named}: ${c.text}`,
      ).toBe(true)
    }
    expect(checked).toBeGreaterThan(20)
  })
  it('talk about events about as often as the trend figures claim', () => {
    const measured = posts.filter((p) => p.event).length / posts.length
    const topics = api.trending(NOW, null, 2000).reduce((a, t) => a + t.perHour, 0)
    const hour = postWindow(NOW - 3_600_000, NOW).total
    expect(topics / hour / measured).toBeGreaterThan(0.5)
    expect(topics / hour / measured).toBeLessThan(1.6)
  })
})

describe('events', () => {
  it('can be opened by their id', () => {
    for (const e of eventsIn(2, NOW / DAY).slice(0, 60)) expect(eventById(e.id)).toEqual(e)
  })
})

describe('pictures', () => {
  it('are valid, small and repeatable', () => {
    for (const scene of SCENE_NAMES)
      for (const hour of [9, 18.5, 23]) {
        const spec = {
          scene,
          seed: 9 + Math.floor(hour),
          hour,
          sky: 'rain',
          text: ['a & b', '<c>'] as [string, string],
          coat: 3,
          place: 4,
          dish: 'pizza',
        }
        const svg = sceneSvg(spec)
        expect(svg).toBe(sceneSvg(spec))
        expect(svg).not.toMatch(/NaN|undefined|Infinity/)
        expect(svg.length).toBeLessThan(70_000)
      }
  })
  it('draw every member', () => {
    for (const s of people(500, 15)) {
      const svg = avatarSvg(portraitOn(getMember(s), 20_800))
      expect(svg).not.toMatch(/NaN|undefined|Infinity/)
      expect(svg.length).toBeLessThan(14_000)
    }
  })
})
