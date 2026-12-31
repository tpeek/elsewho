import { describe, expect, it } from 'vitest'
import { postWindow, seatOf } from '../../src/engine/activity'
import { api, keyOf } from '../../src/engine/api'
import { LAUNCH_DAY, TARGETS } from '../../src/engine/config'
import { commentsAt, commentTimes, conversationsOf, countsAt } from '../../src/engine/conversations'
import {
  engagementOf,
  momentsOf,
  reactorsAt,
  viralPost,
  viralRank,
} from '../../src/engine/engagement'
import { friendsOn } from '../../src/engine/graph'
import { arrival, countsOf, growth } from '../../src/engine/live'
import { ZONES } from '../../src/engine/partition'
import { isOnline, lastSeen } from '../../src/engine/presence'
import { DAY, NOW } from './helpers'

const day = postWindow(NOW - 4 * DAY, NOW - 3 * DAY)
const sample = Array.from({ length: 60 }, (_, i) => day.at((i * 48_271_973) % day.total))

describe('reactions and comments', () => {
  it('come from people who were friends of the author on the day', () => {
    for (const ref of sample) {
      const friends = new Set(friendsOn(ref.slot, LAUNCH_DAY + ref.day).map((f) => f.slot))
      const e = engagementOf(ref)
      for (const x of [...e.reactions, ...conversationsOf(ref), ...e.shares]) {
        expect(friends.has(x.slot)).toBe(true)
        expect(x.time).toBeGreaterThan(ref.time)
      }
    }
  })
  // Regression: 95 of 100 people were shown as last seen before the reaction or
  // comment they had just made.
  it('are made by people who are here at that moment', () => {
    for (const ref of sample) {
      const e = engagementOf(ref)
      const said = conversationsOf(ref).flatMap((c) => [c, ...c.replies])
      for (const x of [...e.reactions, ...said, ...e.shares]) {
        const seat = seatOf(x.slot)
        expect(isOnline(x.slot, seat, x.time)).toBe(true)
        for (const later of [60_000, 1_200_000, DAY])
          expect(lastSeen(x.slot, seat, x.time + later, 0)).toBeGreaterThanOrEqual(x.time)
      }
    }
  })
  // Regression: crowds grew as fast at four in the morning as at eight in the
  // evening, so one in thirty-six of their reactions came from people asleep.
  it('come from strangers who are here at that moment, too', () => {
    let here = 0
    let all = 0
    for (const zone of [0, 10, 20, 30, 40, 60, 80, 100, 120])
      for (const rank of [0, 5]) {
        const ref = viralPost(zone, sample[0].day, rank)!
        const total = momentsOf(ref).crowd!.reactions
        const people = [
          ...Array.from({ length: 25 }, (_, i) =>
            reactorsAt(ref, NOW, Math.floor((total * i) / 26), 2),
          ).flat(),
          ...commentsAt(ref, NOW, 0, 20)
            .items.filter((c) => c.tie === 'crowd')
            .flatMap((c) => [c, ...c.replies]),
        ]
        for (const x of people) {
          expect(x.time).toBeGreaterThan(ref.time)
          all++
          if (isOnline(x.slot, seatOf(x.slot), x.time)) here++
        }
      }
    expect(all).toBeGreaterThan(1200)
    expect(here / all).toBeGreaterThan(0.995)
  })
  it('come more slowly while the country sleeps, and no slower over a whole day', () => {
    for (const zone of [0, 40, 100]) {
      const crowd = momentsOf(viralPost(zone, sample[0].day, 0)!).crowd!
      const { hours } = crowd
      expect(hours).toHaveLength(49)
      expect([hours[0], hours[48]]).toEqual([0, 24])
      const pace = hours.slice(1).map((h, i) => (h - hours[i]) * 2)
      const local = (hour: number) =>
        pace[Math.floor(((((hour - ZONES[zone].offset) % 24) + 24) % 24) * 2)]
      expect(local(4)).toBeLessThan(0.35)
      expect(local(20)).toBeGreaterThan(1.4)
      /* From any hour, a day adds the same. */
      const from = NOW - 3 * DAY
      const a = growth(crowd, from, from + DAY)
      for (const later of [5, 11, 17])
        expect(growth(crowd, from + later * 3_600_000, from + DAY + later * 3_600_000)).toBeCloseTo(
          a,
          9,
        )
    }
  })
  it('come at the moment they are counted', () => {
    const { crowd, posted } = momentsOf(viralPost(40, sample[0].day, 0)!)
    for (const i of [0, 1, 40, 2000, crowd!.reactions - 2]) {
      const time = arrival(crowd!, posted, i, crowd!.reactions)
      const count = (now: number) => Math.floor(crowd!.reactions * growth(crowd!, posted, now))
      expect(count(time - 2)).toBeLessThanOrEqual(i)
      expect(count(time + 2)).toBeGreaterThanOrEqual(i + 1)
    }
  })
  it('never have the same stranger in a crowd twice', () => {
    for (const zone of [0, 40, 100]) {
      const ref = viralPost(zone, sample[0].day, 0)!
      const strangers = reactorsAt(ref, NOW, 0, 1500).map((x) => x.slot)
      expect(strangers).toHaveLength(1500)
      expect(new Set(strangers).size).toBe(1500)
    }
  })
  it('are counted by listing them: the numbers on a post match what opens', () => {
    for (const ref of sample.slice(0, 40)) {
      const c = countsAt(ref, NOW)
      if (c.reactions < 200) {
        const people = reactorsAt(ref, NOW, 0, 500)
        expect(people).toHaveLength(c.reactions)
        expect(c.types).toEqual(
          [0, 1, 2, 3, 4, 5].map((t) => people.filter((p) => p.type === t).length),
        )
      }
      if (c.comments < 100) {
        const thread = commentsAt(ref, NOW, 0, 500).items
        expect(thread.length + thread.flatMap((x) => x.replies).length).toBe(c.comments)
      }
    }
  })
  it('are counted by listing them under a post with a crowd, too', () => {
    let checked = 0
    for (const zone of [0, 20, 40, 60, 100])
      for (const minutes of [5, 20, 45, 90]) {
        const ref = viralPost(zone, sample[0].day, 0)!
        const now = ref.time + minutes * 60_000
        const c = countsAt(ref, now)
        if (c.comments > 1500) continue
        const { items, threads } = commentsAt(ref, now, 0, 2000)
        expect(items).toHaveLength(threads)
        const lines = items.flatMap((x) => [x, ...x.replies])
        expect(lines).toHaveLength(c.comments)
        for (const x of lines) expect(x.time).toBeLessThanOrEqual(now)
        checked += c.comments
      }
    expect(checked).toBeGreaterThan(200)
  })
  it('only ever grow', () => {
    for (const ref of [...sample.slice(0, 20), viralPost(40, ref0().day, 0)!]) {
      const m = momentsOf(ref)
      let last = 0
      for (let h = 0; h < 200; h += 7) {
        const c = countsOf(m, commentTimes(ref), ref.time + h * 3_600_000)
        const n = c.reactions + c.comments + c.shares
        expect(n).toBeGreaterThanOrEqual(last)
        last = n
      }
      expect(countsOf(m, commentTimes(ref), ref.time).reactions).toBe(0)
    }
  })
  it('read the same however a thread is paged', () => {
    const ref = viralPost(
      ZONES.findIndex((z) => z.blocks > 300_000),
      sample[0].day,
      0,
    )!
    const whole = commentsAt(ref, NOW, 0, 40).items
    const parts = [0, 10, 20, 30].flatMap((o) => commentsAt(ref, NOW, o, 10).items)
    expect(parts).toEqual(whole)
    expect(
      commentsAt(ref, NOW + DAY, 0, 40)
        .items.slice(0, 5)
        .map((c) => c.text),
    ).toEqual(whole.slice(0, 5).map((c) => c.text))
  })
  // Regression: a thread of nine strangers said "Late but hello" twice, and
  // some of them talked to the author like old friends.
  it('strangers under a viral post do not echo each other', () => {
    const ref = viralPost(
      ZONES.findIndex((z) => z.blocks > 300_000),
      sample[0].day,
      0,
    )!
    const lines = commentsAt(ref, NOW, 0, 60)
      .items.filter((c) => c.tie === 'crowd')
      .slice(0, 24)
      .map((c) =>
        c.text
          .toLowerCase()
          .replace(/[^a-z ]/g, '')
          .trim(),
      )
    expect(lines.length).toBe(24)
    expect(new Set(lines).size).toBeGreaterThanOrEqual(23)
    expect(lines.filter((l) => /^(miss you|ring me|call me|come for dinner)/.test(l))).toEqual([])
  })
  it('average close to the configured targets', () => {
    let reactions = 0
    let comments = 0
    const n = 420
    for (let i = 0; i < n; i++) {
      const ref = day.at((i * 7_919_001_337) % day.total)
      const c = countsOf({ ...momentsOf(ref), crowd: null }, commentTimes(ref), Infinity)
      reactions += c.reactions
      comments += c.comments
    }
    expect(
      Math.abs(reactions / n - TARGETS.reactionsPerSecond / TARGETS.postsPerSecond),
    ).toBeLessThan(0.65)
    expect(
      Math.abs(comments / n - TARGETS.commentsPerSecond / TARGETS.postsPerSecond),
    ).toBeLessThan(0.11)
  }, 60_000)
})

function ref0() {
  return sample[0]
}

describe('viral posts', () => {
  it('are ranked the same from the post and from the ranking', () => {
    for (const z of [0, 20, 60, 100])
      for (const rank of [0, 3, 17]) {
        const ref = viralPost(z, ref0().day, rank)!
        expect(viralRank(ref)).toBe(rank)
      }
  })
  it('appear in the world top list with the count their page shows', () => {
    const top = api.top(NOW, null, 5)
    for (const t of top) {
      const page = api.post(t.post.key, NOW)!.post
      expect(countsOf(page.moments, [], NOW).reactions).toBe(
        countsOf(t.post.moments, [], NOW).reactions,
      )
      expect(countsOf(page.moments, [], NOW).reactions).toBeGreaterThan(50_000)
    }
  })
})

describe('text', () => {
  it('never leaves a template hole or a dangling person', () => {
    for (let i = 0; i < 500; i++) {
      const v = api.post(keyOf(day.at((i * 1_234_567_891) % day.total)), NOW)!.post
      const bare = v.text.replace(/⟦\d+\|[^⟧|]+⟧/g, 'X')
      expect(bare).not.toMatch(/[[\]{}<>⟦⟧|]|undefined|NaN/)
      expect(bare.trim().length).toBeGreaterThan(1)
    }
  }, 60_000)
})
