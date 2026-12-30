import { readFileSync } from 'node:fs'
import * as fc from 'fast-check'
import { describe, expect, it } from 'vitest'
import { api } from '../../src/engine/api'
import { clearCaches } from '../../src/engine/cache'
import { inWords, PEOPLE } from '../../src/app/format'
import { POPULATION } from '../../src/engine/config'
import { getBlock, getMember, kinOf } from '../../src/engine/family'
import { hash2, permute, unpermute, within } from '../../src/engine/hash'
import {
  BLOCK,
  BLOCKS,
  CITIES,
  COUNTRIES,
  homeZone,
  idOf,
  slotOf,
  ZONES,
} from '../../src/engine/partition'
import { NOW, people } from './helpers'

const slot = fc.integer({ min: 0, max: POPULATION - 1 })

describe('choosing from a range', () => {
  /* Regression: long topic searches cover over 2^32 posts, and the rest could never be drawn. */
  it('reaches every part of ranges larger than 32 bits, and leaves smaller ones as they were', () => {
    const n = 8_800_000_000
    const parts = Array.from({ length: 10 }, () => 0)
    for (let i = 0; i < 20_000; i++) {
      const h = hash2(1, i, 2)
      parts[Math.floor((within(h, n) / n) * 10)]++
      expect(within(h, 1_000_003)).toBe(h % 1_000_003)
    }
    for (const p of parts) expect(Math.abs(p - 2000)).toBeLessThan(200)
  })
})

describe('the front door', () => {
  it('states the right number of people before any code has loaded', () => {
    const html = readFileSync(new URL('../../index.html', import.meta.url), 'utf8')
    expect(html.match(/(\S+ \S+) people who don’t exist/g)).toEqual(
      Array(2).fill(`${PEOPLE} people who don’t exist`),
    )
    expect(html.match(/content="(.+) strangers, none of them real"/)?.[1].toLowerCase()).toBe(
      PEOPLE,
    )
    expect([2e9, 8e9, 2.5e9, 4e11, 1e12].map(inWords)).toEqual([
      'two billion',
      'eight billion',
      '2.5 billion',
      '400 billion',
      'one trillion',
    ])
  })
})

describe('addresses', () => {
  it('has exactly two billion slots split between countries, zones and cities with no gaps', () => {
    expect(BLOCKS * BLOCK).toBe(2_000_000_000)
    for (const list of [COUNTRIES, ZONES, CITIES]) {
      let at = 0
      for (const x of [...list].sort((a, b) => a.start - b.start)) {
        expect(x.start).toBe(at)
        at += x.blocks
      }
      expect(at).toBe(BLOCKS)
    }
  })
  it('maps every slot to one public id and back', () => {
    fc.assert(
      fc.property(slot, (s) => {
        const id = idOf(s)
        return id >= 1 && id <= POPULATION && slotOf(id) === s
      }),
      { numRuns: 20_000 },
    )
  })
  it('permutes any domain without collisions', () => {
    fc.assert(
      fc.property(fc.integer({ min: 1, max: 3000 }), fc.integer(), (n, key) => {
        const seen = new Set<number>()
        for (let i = 0; i < n; i++) {
          const y = permute(key, n, i)
          if (y < 0 || y >= n || unpermute(key, n, y) !== i) return false
          seen.add(y)
        }
        return seen.size === n
      }),
      { numRuns: 60 },
    )
  })
})

describe('profiles', () => {
  it('are identical however and whenever they are generated', () => {
    const ids = people(40).map(idOf)
    const first = ids.map((id) => JSON.stringify(api.person(id, NOW)))
    clearCaches()
    const again = [...ids]
      .reverse()
      .map((id) => JSON.stringify(api.person(id, NOW)))
      .reverse()
    expect(again).toEqual(first)
  })
  it('never change identity over time', () => {
    for (const s of people(200)) {
      const id = idOf(s)
      const m = getMember(s)
      expect(api.cards([id], Date.UTC(2030, 0, 1))[0].first).toBe(m.first)
      expect(m.id).toBe(id)
    }
  })
  it('hold only people old enough to have joined', () => {
    fc.assert(
      fc.property(slot, (s) => {
        const m = getMember(s)
        return m.joined - m.birth >= 13 * 365.2
      }),
      { numRuns: 4000 },
    )
  })
  it('are rarely alike: 3,000 people have thousands of distinct profiles', () => {
    const names = people(3000).map((s) => {
      const m = getMember(s)
      return `${m.first} ${m.middle} ${m.last} ${m.birth}`
    })
    expect(new Set(names).size).toBe(3000)
  })
  it('are plausible: ages, genders and countries match the world', () => {
    const sample = people(6000).map(getMember)
    const women = sample.filter((m) => m.gender === 1).length / sample.length
    expect(women).toBeGreaterThan(0.46)
    expect(women).toBeLessThan(0.52)
    const india =
      people(20_000).filter((s) => COUNTRIES[homeZone(s).country].code === 'IN').length / 20_000
    const truth = COUNTRIES.find((c) => c.code === 'IN')!.blocks / BLOCKS
    expect(Math.abs(india - truth)).toBeLessThan(0.012)
  })
})

describe('families', () => {
  it('agree from both sides', () => {
    const mirror: Record<string, string> = {
      spouse: 'spouse',
      parent: 'child',
      child: 'parent',
      sibling: 'sibling',
      grandparent: 'grandchild',
      grandchild: 'grandparent',
      auntuncle: 'niecenephew',
      niecenephew: 'auntuncle',
      cousin: 'cousin',
      inlaw: 'inlaw',
      ex: 'ex',
    }
    let checked = 0
    for (const s of people(500, 2))
      for (const k of kinOf(s)) {
        const back = kinOf(k.member.slot).filter((x) => x.member.slot === s)
        expect(back.map((x) => x.kind)).toContain(mirror[k.kind])
        checked++
      }
    expect(checked).toBeGreaterThan(400)
  })
  it('have parents of a believable age and no one descended from themselves', () => {
    for (let i = 0; i < 400; i++) {
      const b = getBlock((i * 78_125 + 17) % BLOCKS)
      for (const m of b.members) {
        if (!m.parents) continue
        for (const p of m.parents.filter((r) => r >= 0)) {
          const gap = (m.birth - b.members[p].birth) / 365.25
          expect(gap).toBeGreaterThan(15.9)
          expect(gap).toBeLessThan(56)
        }
      }
    }
  })
})
