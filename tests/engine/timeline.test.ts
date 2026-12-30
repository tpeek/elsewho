import * as fc from 'fast-check'
import { describe, expect, it } from 'vitest'
import {
  countOnDay,
  localDayIndex,
  membersAt,
  newAccounts,
  postBySerial,
  postsOnDay,
  postsUpTo,
  postWindow,
  seatOf,
  serialOf,
  slotAt,
  streamZone,
  TIERS,
  streamTier,
  sizeOfStream,
  STREAMS,
} from '../../src/engine/activity'
import { api, keyOf, refOf } from '../../src/engine/api'
import { HORIZON_DAYS, LAUNCH_DAY, POPULATION, TARGETS } from '../../src/engine/config'
import { getMember } from '../../src/engine/family'
import { ZONES } from '../../src/engine/partition'
import { DAY, NOW, people } from './helpers'

describe('the shared timeline', () => {
  it('lists a second of the world whose every post is on its author’s own timeline', () => {
    const from = NOW - 3_217_000
    const w = postWindow(from, from + 1000)
    expect(w.total).toBeGreaterThan(20_000)
    expect(postsUpTo(from + 1000) - postsUpTo(from)).toBe(w.total)
    for (let i = 0; i < w.total; i += 23) {
      const ref = w.at(i)
      expect(ref.time > from && ref.time <= from + 1000).toBe(true)
      const own = postsOnDay(ref.slot, seatOf(ref.slot), ref.day)
      expect(
        own.some((p) => p.ticket === ref.ticket && p.time === ref.time && p.pos === ref.pos),
      ).toBe(true)
    }
  })
  it('contains every post found from the author’s side', () => {
    let seen = 0
    for (const s of people(400, 8)) {
      const seat = seatOf(s)
      const e = localDayIndex(NOW, streamZone(seat.stream)) - 3
      const own = postsOnDay(s, seat, e)
      expect(countOnDay(seat, e)).toBe(own.length)
      for (const p of own) {
        const w = postWindow(p.time - 1, p.time, [streamZone(seat.stream)])
        const found = Array.from({ length: w.total }, (_, i) => w.at(i)).some(
          (x) => x.slot === s && x.ticket === p.ticket,
        )
        expect(found).toBe(true)
        seen++
      }
    }
    expect(seen).toBeGreaterThan(150)
  })
  it('averages the target rate over the calibration year', () => {
    const [a, b] = [Date.UTC(2026, 0, 1), Date.UTC(2027, 0, 1)]
    expect((postsUpTo(b) - postsUpTo(a)) / ((b - a) / 1000) / TARGETS.postsPerSecond).toBeCloseTo(
      1,
      2,
    )
  })
  it('moves with the hour, the weekend and the year', () => {
    const hours = Array.from(
      { length: 24 },
      (_, h) => postsUpTo(Date.UTC(2026, 4, 6, h + 1)) - postsUpTo(Date.UTC(2026, 4, 6, h)),
    )
    expect(Math.max(...hours) / Math.min(...hours)).toBeGreaterThan(1.3)
    const day = (y: number, m: number, d: number) =>
      postsUpTo(Date.UTC(y, m, d + 1)) - postsUpTo(Date.UTC(y, m, d))
    expect(day(2012, 4, 6)).toBeLessThan(day(2016, 4, 6))
    expect(day(2016, 4, 6)).toBeLessThan(day(2026, 4, 6))
  })
  it('numbers every post, without gaps, reversibly', () => {
    for (const n of [1, 2, 12_345_678_901, 4_000_000_000_003, 14_000_000_000_000]) {
      const ref = postBySerial(n)!
      expect(serialOf(ref)).toBe(n)
      expect(refOf(keyOf(ref))).toMatchObject({ time: ref.time, pos: ref.pos })
      expect(serialOf(postBySerial(n + 1)!)).toBe(n + 1)
    }
  })
  it('counts posts the same way by zone and worldwide', () => {
    expect(ZONES.reduce((a, z) => a + postsUpTo(NOW, z.idx), 0)).toBe(postsUpTo(NOW))
  })
  it('never decreases', () => {
    fc.assert(
      fc.property(
        fc.integer({ min: LAUNCH_DAY, max: LAUNCH_DAY + HORIZON_DAYS - 2 }),
        fc.integer({ min: 0, max: DAY }),
        (d, ms) => postsUpTo(d * DAY + ms) <= postsUpTo(d * DAY + ms + 1000),
      ),
      { numRuns: 120 },
    )
  })
})

describe('history', () => {
  it('has no posts before an account was opened, and none after now', () => {
    for (const s of people(120, 9)) {
      const m = getMember(s)
      const seat = seatOf(s)
      for (
        let e = Math.max(0, Math.floor(m.joined) - LAUNCH_DAY - 40);
        e < Math.floor(m.joined) - LAUNCH_DAY;
        e++
      )
        expect(countOnDay(seat, e)).toBe(0)
      const t = api.timeline(m.id, NOW, NOW, 5, false)
      expect(t.posts.every((p) => p.time <= NOW)).toBe(true)
    }
  })
  it('hides people and posts that do not exist yet', () => {
    const early = Date.UTC(2010, 5, 1)
    const late = people(400, 10)
      .map(getMember)
      .filter((m) => m.joined > early / DAY + 900)
      .slice(0, 12)
    for (const m of late) {
      const v = api.person(m.id, early)
      expect(v.card.joined).toBe(false)
      expect(v.postCount + v.friendCount + v.events.length).toBe(0)
      expect(api.timeline(m.id, early, early, 5, false).posts).toHaveLength(0)
    }
    const ref = postWindow(NOW - 1000, NOW).at(5)
    expect(api.post(keyOf(ref), NOW)).not.toBeNull()
    expect(api.post(keyOf(ref), ref.time - 1)).toBeNull()
  })
  it('shows the same post in the past as it does today', () => {
    const ref = postWindow(Date.UTC(2014, 6, 1), Date.UTC(2014, 6, 1, 1)).at(77)
    const a = api.post(keyOf(ref), ref.time + 5000)!.post
    const b = api.post(keyOf(ref), NOW)!.post
    expect([b.text, b.image, b.time]).toEqual([a.text, a.image, a.time])
  })
  it('counts a member’s posts exactly', () => {
    for (const s of people(12, 11)) {
      const id = getMember(s).id
      const v = api.person(id, NOW)
      expect(api.years(id, NOW).reduce((a, y) => a + y.posts, 0)).toBe(v.postCount)
    }
  })
  it('pages through a timeline without repeating or skipping', () => {
    const s = people(200, 12).find(
      (x) => streamTier(seatOf(x).stream) === 4 && getMember(x).joined < NOW / DAY - 900,
    )!
    const id = getMember(s).id
    const whole = api.timeline(id, NOW, NOW, 60, false).posts.map((p) => p.key)
    const parts: string[] = []
    let before: number | null = NOW
    while (parts.length < 60 && before !== null) {
      const t = api.timeline(id, NOW, before, 7, false)
      parts.push(...t.posts.map((p) => p.key))
      before = t.cursor
    }
    expect(parts.slice(0, 60)).toEqual(whole)
  })
})

describe('accounts', () => {
  it('are seated uniquely and counted exactly', () => {
    let total = 0
    for (let s = 0; s < STREAMS; s++) total += sizeOfStream(s)
    expect(total).toBe(POPULATION)
    for (const s of people(3000, 13)) {
      const seat = seatOf(s)
      expect(slotAt(seat.stream, seat.rank)).toBe(s)
    }
  })
  it('open over time, and the newest list agrees with the count', () => {
    expect(membersAt(Date.UTC(2009, 0, 1))).toBe(0)
    expect(membersAt(Date.UTC(2044, 0, 1))).toBe(POPULATION)
    const fresh = newAccounts(NOW - 60_000, NOW, 100_000)
    expect(fresh).toHaveLength(membersAt(NOW) - membersAt(NOW - 60_000))
  })
  it('post as often as their tier says', () => {
    expect(TIERS[0].tickets).toBe(0)
    expect(
      people(300, 14)
        .filter((s) => streamTier(seatOf(s).stream) === 0)
        .every((s) => api.person(getMember(s).id, NOW).postCount === 0),
    ).toBe(true)
  })
})
