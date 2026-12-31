import { describe, expect, it } from 'vitest'
import {
  localDayIndex,
  postsOnDay,
  postWindow,
  seatOf,
  streamTier,
  TIERS,
} from '../../src/engine/activity'
import { contentOf } from '../../src/engine/content/compose'
import { choose, handsOf, templates } from '../../src/engine/content/grammar'
import { POSTS } from '../../src/engine/content/library'
import { homeFeed, lineOf } from '../../src/engine/feed'
import { Rng } from '../../src/engine/hash'
import { DAY, NOW, people } from './helpers'

describe('repetition', () => {
  /* Regression: in an hour of reading, 41% of posts reused a line already seen, and later 21%. */
  it('is rare enough in an hour of reading', () => {
    const w = postWindow(NOW - DAY, NOW)
    const shares = [0, 1, 2].map((s) => {
      const lines = Array.from({ length: 400 }, (_, i) =>
        contentOf(w.at(((i + 400 * s) * 6_700_417_001) % w.total)),
      )
        .filter((c) => !['photo', 'meme', 'article'].includes(c.category))
        .map((c) => c.line)
      return 1 - new Set(lines).size / lines.length
    })
    expect(shares.reduce((a, b) => a + b, 0) / shares.length).toBeLessThan(0.19)
  })
  it('never happens within one page of the feed', () => {
    for (let i = 0; i < 6; i++) {
      const lines = homeFeed(NOW - i * 3e9, NOW - i * 3e9, 10, null).refs.map(lineOf)
      expect(new Set(lines).size).toBe(lines.length)
    }
  })
  it('waits until every other hand has been played', () => {
    const list = templates(POSTS.everyday).filter((t) => !t.need.length)
    const hands = handsOf(list)
    expect(hands).toBeGreaterThan(8)
    const ctx = { has: () => false, slot: (x: string) => x }
    for (const who of people(20, 77)) {
      const last = new Map<string, number>()
      for (let at = 5000; at < 5400; at++) {
        const line = choose(list, new Rng(at * 31 + who), ctx, { who, at })!.source
        expect(at - (last.get(line) ?? -Infinity)).toBeGreaterThanOrEqual(hands)
        last.set(line, at)
      }
    }
  })
  it.each([
    ['most days or more', (rate: number) => rate >= 0.4, 60],
    ['a few times a month or a year', (rate: number) => rate > 0 && rate < 0.4, 3000],
  ])('is rare within the recent posts of one person who posts %s', (_, wanted, back) => {
    let posts = 0
    let again = 0
    for (const slot of people(400, 78)) {
      const seat = seatOf(slot)
      if (!wanted(TIERS[streamTier(seat.stream)].rate)) continue
      const lines: string[] = []
      for (let e = localDayIndex(NOW, 0) - 1, k = 0; lines.length < 24 && k < back; e--, k++)
        for (const ref of postsOnDay(slot, seat, e)) {
          const c = contentOf(ref)
          if (!['photo', 'meme', 'article'].includes(c.category)) lines.push(c.line)
        }
      lines.forEach((l, i) => {
        posts++
        if (lines.slice(Math.max(0, i - 10), i).includes(l)) again++
      })
    }
    expect(posts).toBeGreaterThan(1500)
    expect(again / posts).toBeLessThan(0.02)
  })
})
