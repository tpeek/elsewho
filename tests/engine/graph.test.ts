import { describe, expect, it } from 'vitest'
import { api } from '../../src/engine/api'
import { getBlock, getMember } from '../../src/engine/family'
import { conversationsOf } from '../../src/engine/conversations'
import { LAUNCH_DAY } from '../../src/engine/config'
import { contentOf } from '../../src/engine/content/compose'
import { engagementOf } from '../../src/engine/engagement'
import {
  allFriends,
  atOdds,
  friendsBy,
  friendsOn,
  mutualFriends,
  suggestions,
} from '../../src/engine/graph'
import { postsOnDay, seatOf } from '../../src/engine/activity'
import { personalityOf } from '../../src/engine/personality'
import {
  followersOn,
  followerAt,
  follows,
  worldNotables,
  notableOf,
} from '../../src/engine/notables'
import { kinOf } from '../../src/engine/family'
import { relationOn } from '../../src/engine/life'
import { homeZone, idOf } from '../../src/engine/partition'
import { DAY, NOW, people } from './helpers'

const TODAY = Math.floor(NOW / 86_400_000)

describe('friendships', () => {
  it('are reciprocal, with the same date and reason on both sides', () => {
    for (const s of people(16)) {
      const list = allFriends(s)
      for (let i = 0; i < list.length; i += 9) {
        const f = list[i]
        const back = allFriends(f.slot).find((x) => x.slot === s)
        expect(back, `${s} lists ${f.slot}`).toBeDefined()
        expect(back!.since).toBe(f.since)
        expect(back!.tie).toBe(f.tie)
        expect(back!.until).toBe(f.until)
        expect(back!.end).toBe(f.end)
        expect(back!.again).toBe(f.again)
      }
    }
  }, 60_000)
  it('never include oneself or anyone twice, and never predate either account', () => {
    for (const s of people(60, 3)) {
      const list = allFriends(s)
      expect(new Set(list.map((f) => f.slot)).size).toBe(list.length)
      for (const f of list) {
        expect(f.slot).not.toBe(s)
        expect(f.since).toBeGreaterThanOrEqual(
          Math.floor(Math.max(getMember(s).joined, getMember(f.slot).joined)),
        )
      }
    }
  })
  it('have a realistic spread of sizes', () => {
    const sizes = people(260, 4)
      .filter((s) => getMember(s).joined < TODAY)
      .map((s) => friendsOn(s, TODAY).length)
      .sort((a, b) => a - b)
    const mean = sizes.reduce((a, b) => a + b, 0) / sizes.length
    const median = sizes[sizes.length >> 1]
    expect(mean).toBeGreaterThan(110)
    expect(mean).toBeLessThan(190)
    expect(median).toBeLessThan(mean)
    expect(sizes[Math.floor(sizes.length * 0.97)]).toBeGreaterThan(2 * median)
  })
  it('are clustered: friends of friends are often friends', () => {
    let closed = 0
    let open = 0
    for (const s of people(8, 5)) {
      const f = friendsOn(s, TODAY)
      for (let i = 0; i + 7 < f.length; i += 7) {
        if (allFriends(f[i].slot).some((x) => x.slot === f[i + 1].slot)) closed++
        open++
      }
    }
    expect(closed / open).toBeGreaterThan(0.05)
  })
  it('give exact mutual friends', () => {
    for (const s of people(6, 6)) {
      const f = friendsOn(s, TODAY)
      if (!f.length) continue
      const other = f[f.length >> 1].slot
      const brute = friendsOn(other, TODAY)
        .map((x) => x.slot)
        .filter((x) => f.some((y) => y.slot === x))
        .sort()
      expect(mutualFriends(s, other, TODAY).sort()).toEqual(brute)
      expect(mutualFriends(other, s, TODAY).sort()).toEqual(brute)
      expect(
        api
          .mutual(idOf(s), idOf(other), NOW)
          .people.map((p) => p.id)
          .sort(),
      ).toEqual(brute.map(idOf).sort())
    }
  })
  it('last until a date, and whoever has gone since left on one', () => {
    let gone = 0
    for (const s of people(20, 7)) {
      const now = new Map(friendsBy(s, TODAY).map((f) => [f.slot, f]))
      const still = new Set(friendsOn(s, TODAY).map((f) => f.slot))
      for (const then of friendsOn(s, TODAY - 2000)) {
        const f = now.get(then.slot)!
        expect(f.until > TODAY || f.again <= TODAY).toBe(still.has(f.slot))
        if (still.has(f.slot)) continue
        gone++
        expect(f.until).toBeGreaterThan(TODAY - 2000)
        expect(f.end).not.toBeNull()
      }
    }
    expect(gone).toBeGreaterThan(20)
  })
})

describe('two friends', () => {
  const pairs = people(60, 12).flatMap((s) => allFriends(s).map((f) => ({ s, f })))
  const apart = pairs.filter(({ s, f }) => homeZone(s).offset !== homeZone(f.slot).offset)
  const lists = (a: number, b: number, time: number) => api.mutual(idOf(a), idOf(b), time).friends

  /* Regression: each side went by its own local day, and so was up to a day ahead. */
  it('are friends from the same moment, in whatever time zones', () => {
    for (let i = 0; i < apart.length; i += Math.ceil(apart.length / 60)) {
      const { s, f } = apart[i]
      for (const hours of [-9, -1, 1, 4, 9, 20]) {
        const time = f.since * DAY + hours * 3_600_000
        expect(lists(s, f.slot, time), `${s} and ${f.slot}, ${hours} h`).toBe(hours > 0)
        expect(lists(f.slot, s, time), `${f.slot} and ${s}, ${hours} h`).toBe(hours > 0)
      }
    }
  }, 60_000)
  /* Regression: someone in Japan could list a Californian who had yet to join. */
  it('have both joined by then', () => {
    for (const { s, f } of pairs)
      for (const x of [s, f.slot])
        expect(f.since, `${s} and ${f.slot}`).toBeGreaterThanOrEqual(
          getMember(x).joined - homeZone(x).offset / 24,
        )
  })
  /* Regression: “wife” for someone he had left, or had only begun to see. */
  it('are called husband and wife only while married', () => {
    const seen = new Map<string, Set<string>>()
    for (const s of people(900, 13)) {
      const k = kinOf(s).find((x) => x.kind === 'spouse')
      if (!k || getMember(s).joined > TODAY || k.member.joined > TODAY) continue
      const x = api.mutual(idOf(s), k.member.id, NOW)
      if (!x.label) continue
      const { status, union } = relationOn(getMember(s), TODAY)
      const now = union ? status : 'Not yet'
      seen.set(now, (seen.get(now) ?? new Set()).add(x.label))
    }
    expect([...seen.get('Married')!].sort()).toEqual(['husband', 'partner', 'wife'])
    for (const [status, labels] of seen)
      if (status !== 'Married') {
        expect([...labels], status).not.toContain('husband')
        expect([...labels], status).not.toContain('wife')
      }
  }, 30_000)
})

describe('the end of a friendship', () => {
  const some = people(150, 21)
    .filter((s) => getMember(s).joined < TODAY)
    .map((s) => ({ s, ever: friendsBy(s, TODAY) }))
  const all = some.flatMap(({ s, ever }) => ever.map((f) => ({ s, f })))
  const over = all.filter(({ f }) => f.until <= TODAY)

  it('comes to a few, and more often by drifting apart than by falling out', () => {
    const share = over.length / all.length
    expect(share).toBeGreaterThan(0.04)
    expect(share).toBeLessThan(0.12)
    const ends = (end: string) => over.filter(({ f }) => f.end === end).length
    expect(ends('row')).toBeGreaterThan(some.length / 2)
    expect(ends('apart')).toBeGreaterThan(3 * ends('row'))
    expect(ends('split')).toBeGreaterThan(0)
  })
  it('comes sooner for the blunt than for the agreeable', () => {
    const rows = (from: number, to: number) => {
      const who = some.filter(({ s }) => {
        const { agreeableness: a } = personalityOf(s, seatOf(s), 30)
        return a >= from && a < to
      })
      const sum = (n: (x: (typeof who)[number]) => number) => who.reduce((t, x) => t + n(x), 0)
      return sum((x) => x.ever.filter((f) => f.end === 'row').length) / sum((x) => x.ever.length)
    }
    expect(rows(0, 0.5)).toBeGreaterThan(1.2 * rows(0.5, 1))
  })
  /* Two sisters can marry two brothers, who are then in-laws twice over. */
  it('is agreed on by in-laws, even through two couples', () => {
    let twice = 0
    for (let i = 0; i < 400; i++) {
      const { members } = getBlock(i * 70_001)
      for (const m of members)
        for (const k of kinOf(m.slot)) {
          const other = k.member
          if (k.kind !== 'inlaw' || other.slot < m.slot || !m.union || !other.union) continue
          const half = (x: typeof m) =>
            members[x.union!.a === x.role ? x.union!.b : x.union!.a] as typeof m | undefined
          const near = (x: typeof m, y: typeof m) =>
            !!half(x) &&
            (half(x)!.parents?.includes(y.role) || half(x)!.parentUnion?.children.includes(y.role))
          if (!near(m, other) || !near(other, m)) continue
          twice++
          const [there, back] = [
            allFriends(m.slot).find((f) => f.slot === other.slot),
            allFriends(other.slot).find((f) => f.slot === m.slot),
          ]
          expect({ ...back, slot: 0 }).toEqual({ ...there, slot: 0 })
        }
    }
    expect(twice).toBeGreaterThan(10)
  }, 60_000)
  it('never comes between relatives by blood', () => {
    for (const { s, ever } of some) {
      const blood = new Set(
        kinOf(s)
          .filter((k) => k.kind !== 'spouse' && k.kind !== 'inlaw')
          .map((k) => k.member.slot),
      )
      for (const f of ever) if (blood.has(f.slot)) expect(f.until).toBe(Infinity)
    }
  })
  it('comes to some couples after they split, never to those who have not', () => {
    const after = { friends: 0, strangers: 0 }
    for (const s of people(900, 13)) {
      const { union, joined } = getMember(s)
      const mate = kinOf(s).find((k) => k.kind === 'spouse')?.member
      if (!union || !mate || Math.max(joined, mate.joined) > TODAY || union.start > TODAY - 60)
        continue
      const f = friendsBy(s, TODAY).find((x) => x.slot === mate.slot)
      const now = f !== undefined && f.until > TODAY
      if (union.ended > TODAY) expect(now).toBe(true)
      else if (union.ended < TODAY - 60) after[now ? 'friends' : 'strangers']++
      if (f && f.until <= TODAY) expect(f.until).toBeGreaterThanOrEqual(union.ended)
    }
    expect(after.friends).toBeGreaterThan(10)
    expect(after.strangers).toBeGreaterThan(after.friends)
  }, 30_000)
  it('is the same on both pages, and nothing tells of it beforehand', () => {
    for (let i = 0; i < over.length; i += Math.ceil(over.length / 40)) {
      const { s, f } = over[i]
      const [a, b] = [idOf(s), idOf(f.slot)]
      const view = (x: number, y: number, time: number) => {
        const { friends, since, until, end, again } = api.mutual(x, y, time)
        return { friends, since, until, end, again }
      }
      const before = (f.until - 0.01) * DAY
      const after = (f.until + 0.01) * DAY
      const was = { friends: true, since: f.since, until: null, end: null, again: null }
      const is = { friends: false, since: f.since, until: f.until, end: f.end, again: null }
      expect([view(a, b, before), view(b, a, before)]).toEqual([was, was])
      expect([view(a, b, after), view(b, a, after)]).toEqual([is, is])
      const [then, now] = [before, after].map((t) => ({
        past: api.friends(a, t, 0, 500, 'past').items.map((x) => x.card.id),
        list: api.friends(a, t, 0, 2000, null),
      }))
      expect(then.past).not.toContain(b)
      expect(now.past[0]).toBe(b)
      expect(then.list.items.map((x) => x.card.id)).toContain(b)
      expect(now.list.items.map((x) => x.card.id)).not.toContain(b)
      expect(now.list.total).toBe(now.list.items.length)
      expect(now.list.past).toBe(now.past.length)
      const news = api.since(a, before, after)
      expect([news.lost, news.friends]).toEqual([then.list.total - now.list.total, 0])
    }
  }, 60_000)
  it('is the end of reactions, comments and shares, even on posts from before', () => {
    let posts = 0
    let met = 0
    for (const { s, f } of over) {
      const last = Math.floor(f.until) - LAUNCH_DAY
      for (let day = Math.max(0, last - 2); day <= last + 1; day++)
        for (const ref of postsOnDay(s, seatOf(s), day)) {
          posts++
          const e = engagementOf(ref)
          const talk = conversationsOf(ref).flatMap((c) => [c, ...c.replies])
          for (const act of [...e.reactions, ...e.commenters, ...e.shares, ...talk]) {
            if (act.slot !== f.slot) continue
            met++
            if (act.time < f.again * DAY) expect(act.time).toBeLessThan(f.until * DAY)
          }
        }
    }
    expect(posts).toBeGreaterThan(1000)
    expect(met).toBeGreaterThan(5)
  }, 60_000)
  /* Regression: “I’m on my way. I’ve got soup,” wrote the husband she had just left. */
  it('is not news that an ex comforts anyone about, even one who stays a friend', () => {
    let posts = 0
    for (const s of people(5000, 31)) {
      const { union, joined } = getMember(s)
      if (!union || union.b < 0 || union.ended > TODAY - 30 || joined > union.ended) continue
      const mate = kinOf(s).find((k) => k.kind === 'spouse')!.member.slot
      const split = Math.floor(union.ended) - LAUNCH_DAY
      for (let day = Math.max(0, split); day < split + 12; day++)
        for (const ref of postsOnDay(s, seatOf(s), day)) {
          if (contentOf(ref).milestone?.kind !== 'separated') continue
          posts++
          const e = engagementOf(ref)
          const talk = conversationsOf(ref).flatMap((c) => [c, ...c.replies])
          for (const act of [...e.reactions, ...e.commenters, ...e.shares, ...talk])
            expect(act.slot, `${s} on day ${day}`).not.toBe(mate)
        }
    }
    expect(posts).toBeGreaterThan(50)
  }, 60_000)
  it('leaves those who fell out not speaking, whoever else is there', () => {
    const day = TODAY - 400
    let odd = 0
    for (const { s, f } of all) {
      const { union } = getMember(s)
      const couple = f.end === 'split' && getMember(f.slot).union === union
      const should = f.until <= day && f.again > day && (f.end === 'row' || couple)
      expect(atOdds(s, f.slot, day), `${s} and ${f.slot}`).toBe(should)
      if (!should) continue
      expect(atOdds(f.slot, s, day)).toBe(true)
      odd++
    }
    expect(odd).toBeGreaterThan(40)
  }, 60_000)
  it('takes them off the list of people to meet', () => {
    let known = 0
    for (const { s, ever } of some.slice(0, 8)) {
      const past = new Set(ever.filter((f) => f.until <= TODAY).map((f) => f.slot))
      known += past.size
      for (const x of suggestions(s, TODAY, 40)) expect(past.has(x.slot)).toBe(false)
    }
    expect(known).toBeGreaterThan(20)
  }, 30_000)
})

describe('making up', () => {
  const all = people(400, 41)
    .filter((s) => getMember(s).joined < TODAY)
    .flatMap((s) => friendsBy(s, TODAY).map((f) => ({ s, f })))
  const rows = all.filter(({ f }) => f.end === 'row' && f.until <= TODAY)
  const back = rows.filter(({ f }) => f.again <= TODAY)
  const meek = (s: number) => personalityOf(s, seatOf(s), 30).agreeableness

  it('happens to some of those who fell out, weeks to years later, and to nobody else', () => {
    const old = rows.filter(({ f }) => f.until < TODAY - 5 * 365)
    const share = old.filter(({ f }) => f.again <= TODAY).length / old.length
    expect(share).toBeGreaterThan(0.25)
    expect(share).toBeLessThan(0.5)
    for (const { f } of all) {
      if (f.end !== 'row') expect(f.again).toBe(Infinity)
      else expect(f.again).toBeGreaterThan(f.until + 14)
    }
    const waits = back.map(({ f }) => f.again - f.until).sort((a, b) => a - b)
    expect(waits[0]).toBeLessThan(90)
    expect(waits.at(-1)).toBeGreaterThan(700)
  })
  it('comes easier to the agreeable', () => {
    const made = (from: number, to: number) => {
      const pairs = rows.filter(({ s, f }) => {
        const a = (meek(s) + meek(f.slot)) / 2
        return a >= from && a < to
      })
      return pairs.filter(({ f }) => f.again < Infinity).length / pairs.length
    }
    expect(made(0.5, 1)).toBeGreaterThan(made(0, 0.4))
  })
  it('is the same on both pages, and nothing tells of it beforehand', () => {
    expect(back.length).toBeGreaterThan(100)
    for (let i = 0; i < back.length; i += Math.ceil(back.length / 40)) {
      const { s, f } = back[i]
      const [a, b] = [idOf(s), idOf(f.slot)]
      const [before, after] = [(f.again - 0.01) * DAY, (f.again + 0.01) * DAY]
      for (const [x, y] of [
        [a, b],
        [b, a],
      ]) {
        const fact = { since: f.since, until: f.until, end: 'row' }
        expect(api.mutual(x, y, before)).toMatchObject({ ...fact, friends: false, again: null })
        expect(api.mutual(x, y, after)).toMatchObject({ ...fact, friends: true, again: f.again })
        const ids = (time: number, tie: string | null) =>
          api.friends(x, time, 0, 2000, tie).items.map((p) => p.card.id)
        expect(ids(before, 'past')).toContain(y)
        expect(ids(before, null)).not.toContain(y)
        expect(ids(before, 'back')).not.toContain(y)
        expect(ids(after, 'past')).not.toContain(y)
        expect(ids(after, null)).toContain(y)
        expect(ids(after, 'back')).toContain(y)
        const list = api.friends(x, after, 0, 2000, 'back')
        expect(list.back).toBe(list.items.length)
        expect(api.since(x, before, after)).toMatchObject({ friends: 0, lost: 0, back: 1 })
      }
    }
  }, 60_000)
  it('puts them back on speaking terms, and under each other’s posts', () => {
    let met = 0
    for (const { s, f } of back) {
      expect(atOdds(s, f.slot, f.again - 1)).toBe(true)
      expect(atOdds(s, f.slot, f.again)).toBe(false)
      for (let day = Math.ceil(f.again) + 1; day < Math.min(TODAY, f.again + 300); day += 2)
        for (const ref of postsOnDay(s, seatOf(s), day - LAUNCH_DAY))
          for (const act of engagementOf(ref).reactions) if (act.slot === f.slot) met++
      if (met > 5) break
    }
    expect(met).toBeGreaterThan(5)
  }, 60_000)
})

describe('public figures', () => {
  it('are found from both directions and their followers follow them', () => {
    for (const n of worldNotables().slice(0, 8)) {
      expect(notableOf(n.slot, getMember(n.slot).seat)?.slot).toBe(n.slot)
      const total = followersOn(n, TODAY)
      for (const i of [0, total >> 1, total - 1])
        if (total)
          expect(follows(followerAt(n, i), n, TODAY) || followerAt(n, i) === n.slot).toBe(true)
    }
  })
})
