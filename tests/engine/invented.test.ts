import { describe, expect, it } from 'vitest'
import { COMPANY_WORDS, INDUSTRIES, PLACES } from '../../src/engine/data/work'
import { eventsIn, festivalOf } from '../../src/engine/events'
import { schoolOf, universityOf, workplace } from '../../src/engine/groups'
import { getMember, nameOn } from '../../src/engine/family'
import { notablesOf } from '../../src/engine/notables'
import { CITIES, COUNTRIES } from '../../src/engine/partition'
import { NOW, people } from './helpers'
import NAMESAKES from './namesakes.json'

/**
 * Cities are real; what is in them is not. A real city with an ordinary word
 * after it is often a real place, so institutions are not named after cities.
 * Names are checked against Wikidata by `npm run real-names`, which is not part
 * of the tests because it needs the network.
 */
const DAY = Math.floor(NOW / 86_400_000)
const cities = new Set(CITIES.map((c) => c.name))
const mentionsCity = (name: string): string | undefined => {
  const words = name.split(/[ ,]+/)
  for (let i = 0; i < words.length; i++)
    for (let n = 1; n <= 4; n++) {
      const s = words.slice(i, i + n).join(' ')
      if (cities.has(s)) return s
    }
}
/** Real things that this world used to contain. */
const REAL =
  /(Leeds|Manchester|Newcastle) (United|City)|University of |Meridian|Pinewood (Group|Studio)|Last (Kingdom|Station)|Glass House|Orbi |Vanta |Storm (Dorian|Hugo|Felix|Odette)|Book Fair|Academy|Motors|Stanford Press/

describe('names of things', () => {
  it('has no institution named after a real city', () => {
    const names = new Set<string>()
    for (const slot of people(4000)) {
      names.add(universityOf(slot).name)
      names.add(schoolOf(slot).name)
    }
    expect(names.size).toBeGreaterThan(300)
    expect([...names].filter(mentionsCity)).toEqual([])
    // Families may be called Medina, so workplaces are checked by what they are made of.
    for (const p of INDUSTRIES.flatMap((i) => i.places)) expect(p.names.join()).not.toContain('{C}')
    expect([...PLACES, ...COMPANY_WORDS].filter(mentionsCity)).toEqual([])
    const works = CITIES.flatMap((c) =>
      [...Array(60).keys()].map((n) => workplace(c, n % 4, n).name),
    )
    expect(works.filter((n) => REAL.test(n) || /[{}]/.test(n))).toEqual([])
  })

  it('gives every university in a country its own name', () => {
    const seen = new Map<string, string>()
    for (const slot of people(20_000)) {
      const u = universityOf(slot)
      const key = `${u.country} ${u.name}`
      expect(seen.get(key) ?? u.key).toBe(u.key)
      seen.set(key, u.key)
    }
  })

  it('has no real clubs, cups, storms, gadgets or titles in the news', () => {
    const names = new Set<string>()
    for (let d = DAY - 364 * 4; d < DAY; d += 7)
      for (const e of eventsIn(null, d))
        if (e.kind !== 'celebrity') names.add(`${e.name}. ${e.blurb}`)
    for (const c of CITIES) names.add(festivalOf(c, 2026).name)
    expect(names.size).toBeGreaterThan(3000)
    expect([...names].filter((n) => REAL.test(n))).toEqual([])
    const clubs = [...names].filter((n) => / v /.test(n))
    expect(clubs.length).toBeGreaterThan(100)
    expect(
      clubs.filter((n) =>
        /\b(United|City|Rovers|Athletic|Wanderers|Rangers|Dynamo)( v|\.)/.test(n),
      ),
    ).toEqual([])
  })
})

describe('public figures', () => {
  it('share no name with somebody who is widely known', () => {
    const known = new Set(NAMESAKES)
    const found: string[] = []
    for (const c of COUNTRIES)
      for (const n of notablesOf(c.idx)) {
        const m = getMember(n.slot)
        for (const day of [m.joined, DAY - 3000, DAY, DAY + 3000])
          if (known.has(nameOn(m, Math.max(day, m.joined)))) found.push(nameOn(m, day))
      }
    expect(found).toEqual([])
  })
})
