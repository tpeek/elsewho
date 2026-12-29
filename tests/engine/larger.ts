import { describe, expect, it } from 'vitest';
import { joinedOn, membersAt, postByTicket, postBySerial, postsUpTo, postWindow, seatOf, serialOf, slotAt } from '../../src/engine/activity';
import { api, keyOf } from '../../src/engine/api';
import { POPULATION } from '../../src/engine/config';
import { friendsOn } from '../../src/engine/graph';
import { communitySeat, communityAtSeat, communityMember } from '../../src/engine/groups';
import { getMember } from '../../src/engine/family';
import { explore, randomMember } from '../../src/engine/explore';
import { BLOCK, BLOCKS, CITIES, COUNTRIES, idOf, slotOf } from '../../src/engine/partition';
import { NOW } from './helpers';

/** People spread evenly from the first slot to the last. */
const spread = (n: number): number[] => Array.from({ length: n }, (_, i) => Math.floor((i / (n - 1)) * (POPULATION - 1)));
const DAY = Math.floor(NOW / 86_400_000);

/** The promises of the world, checked at a population that needs more than 32 bits. */
export function largerWorld(population: number): void {
  describe(`a world of ${population.toLocaleString('en')}`, () => {
    it('is the size it was asked to be, with no gaps', () => {
      expect(POPULATION).toBe(population);
      expect(COUNTRIES.reduce((a, c) => a + c.blocks, 0)).toBe(BLOCKS);
      expect(CITIES.reduce((a, c) => a + c.blocks, 0) * BLOCK).toBe(population);
      expect(membersAt(Date.UTC(2044, 0, 1))).toBe(population);
    });
    it('gives everyone one ID and one seat, both ways', () => {
      for (const s of spread(4000)) {
        const id = idOf(s);
        expect(id >= 1 && id <= population && slotOf(id) === s).toBe(true);
        const seat = seatOf(s);
        expect(slotAt(seat.stream, seat.rank)).toBe(s);
      }
    });
    it('has no doubles: people 2^32 apart are different people', () => {
      const same = { name: 0, birth: 0, joined: 0, all: 0 };
      const pairs = spread(300).filter((s) => s + 2 ** 32 < population);
      expect(pairs.length).toBeGreaterThan(100);
      for (const s of pairs) {
        const [a, b] = [getMember(s), getMember(s + 2 ** 32)];
        const hits = [a.first === b.first, a.birth === b.birth, a.joined === b.joined];
        if (hits[0]) same.name++;
        if (hits[1]) same.birth++;
        if (hits[2]) same.joined++;
        if (hits.every(Boolean)) same.all++;
      }
      expect(same.all).toBe(0);
      expect(same.name).toBeLessThan(pairs.length * 0.1);
      expect(same.birth).toBeLessThan(pairs.length * 0.05);
    });
    it('returns every friendship', () => {
      let checked = 0;
      for (const s of spread(14)) {
        const mine = friendsOn(s, DAY);
        for (const f of [...mine.slice(0, 4), ...mine.slice(-3)]) {
          const back = friendsOn(f.slot, DAY).find((x) => x.slot === s);
          expect(back && [back.since, back.tie]).toEqual([f.since, f.tie]);
          checked++;
        }
      }
      expect(checked).toBeGreaterThan(50);
    });
    it('puts the same posts on the world’s timeline and on people’s', () => {
      const w = postWindow(NOW - 1000, NOW);
      expect(w.total).toBe(postsUpTo(NOW) - postsUpTo(NOW - 1000));
      for (let i = 0; i < 60; i++) {
        const ref = w.at(Math.floor((i / 60) * w.total));
        expect(postByTicket(ref.slot, seatOf(ref.slot), ref.day, ref.ticket)).toEqual(ref);
        expect(joinedOn(seatOf(ref.slot))).toBeLessThan(ref.time / 86_400_000 + 1);
      }
    });
    it('numbers posts exactly, up to the last one in 2044', () => {
      expect(postsUpTo(Date.UTC(2044, 11, 30))).toBeLessThan(Number.MAX_SAFE_INTEGER);
      for (const t of [Date.UTC(2010, 5, 1), NOW, Date.UTC(2044, 11, 1)]) {
        const ref = postWindow(t - 1000, t).at(3);
        const n = serialOf(ref);
        expect(postBySerial(n)).toEqual(ref);
        expect(keyOf(postBySerial(n + 1)!)).not.toBe(keyOf(ref));
      }
    });
    it('fills communities with members who belong to them', () => {
      let found = 0;
      for (const s of spread(120)) {
        const seat = communitySeat(s, 2);
        if (seat < 0) continue;
        const c = communityAtSeat(2, 0, seat);
        expect(communityMember(c, seat - c.from)).toBe(s);
        found++;
      }
      expect(found).toBeGreaterThan(30);
    });
    it('can reach people everywhere at random and by filter', () => {
      const drawn = Array.from({ length: 400 }, (_, i) => randomMember(i * 7919, NOW) / population);
      for (let part = 0; part < 8; part++) expect(drawn.filter((x) => Math.floor(x * 8) === part).length).toBeGreaterThan(20);
      expect(explore({ ageMin: 30, ageMax: 40 }, NOW, 0, 12).slots.length).toBe(12);
    });
    it('keeps people’s habits: posts grow with the population', () => {
      const perPerson = api.pulse(NOW).postRate / api.pulse(NOW).members;
      expect(perPerson * 1e6).toBeGreaterThan(26);
      expect(perPerson * 1e6).toBeLessThan(30);
    });
  });
}
