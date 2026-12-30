import { describe, expect, it } from 'vitest'
import { api } from '../../src/engine/api'
import { getMember } from '../../src/engine/family'
import { allFriends, friendsOn, mutualFriends } from '../../src/engine/graph'
import {
  followersOn,
  followerAt,
  follows,
  worldNotables,
  notableOf,
} from '../../src/engine/notables'
import { idOf } from '../../src/engine/partition'
import { NOW, people } from './helpers'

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
  it('only grow as time passes', () => {
    for (const s of people(20, 7)) {
      const then = friendsOn(s, TODAY - 2000).map((f) => f.slot)
      const now = new Set(friendsOn(s, TODAY).map((f) => f.slot))
      expect(then.every((x) => now.has(x))).toBe(true)
    }
  })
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
