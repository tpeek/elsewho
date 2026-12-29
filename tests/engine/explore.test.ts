import { describe, expect, it } from 'vitest';
import { api } from '../../src/engine/api';
import { civil } from '../../src/engine/calendar';
import { LAUNCH_DAY, POPULATION } from '../../src/engine/config';
import { getMember } from '../../src/engine/family';
import { followersOn, notableOf } from '../../src/engine/notables';
import { COUNTRIES, slotOf } from '../../src/engine/partition';
import { isOnline } from '../../src/engine/presence';
import { DAY, NOW, people } from './helpers';

describe('explore', () => {
  it('returns only people who match', () => {
    const br = COUNTRIES.findIndex((c) => c.code === 'BR');
    for (const p of api.explore({ country: br, ageMin: 60, ageMax: 70 }, NOW, 0, 12).people) {
      const v = api.person(p.id, NOW);
      expect(v.card.country).toBe('Brazil');
      expect(v.age).toBeGreaterThanOrEqual(60);
      expect(v.age).toBeLessThanOrEqual(70);
    }
    for (const p of api.explore({ occupation: 'chef' }, NOW, 0, 6).people) expect(p.line.toLowerCase()).toContain('chef');
    for (const p of api.explore({ joinedYear: 2012 }, NOW, 0, 12).people) expect(civil(getMember(slotOf(p.id)).joined).y).toBe(2012);
    for (const p of api.explore({ interest: 5 }, NOW, 0, 8).people) expect(api.person(p.id, NOW).interests.map((i) => i.id)).toContain(5);
  });
  it('continues where it left off without repeats', () => {
    const a = api.explore({ tier: 6 }, NOW, 0, 20);
    const b = api.explore({ tier: 6 }, NOW, a.cursor, 20);
    expect(new Set([...a.people, ...b.people].map((p) => p.id)).size).toBe(40);
  });
  it('finds the most connected people through an index', () => {
    const top = api.explore({ connected: true }, NOW, 0, 5).people.map((p) => api.person(p.id, NOW).friendCount);
    expect(Math.min(...top)).toBeGreaterThan(300);
  });
  it('does a bounded amount of work on impossible requests', () => {
    const r = api.explore({ occupation: 'astronaut king' }, NOW, 0, 12);
    expect(r.people).toHaveLength(0);
    expect(r.tested).toBeLessThanOrEqual(3000);
  });
  it('finds people by name', () => {
    const r = api.names('Maria Silva', NOW, 8);
    expect(r.people.length).toBeGreaterThan(0);
    for (const p of r.people) expect(p.name.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()).toMatch(/maria.*silva/);
  });
  it('rejects ids that do not exist', () => {
    for (const id of [0, -4, 2_000_000_001, 1.5, Number.NaN]) expect(() => api.person(id, NOW)).toThrow();
    expect(api.post('12-3-9999', NOW)).toBeNull();
    expect(api.post('nonsense', NOW)).toBeNull();
  });
});

describe('statistics', () => {
  it('add up across every breakdown', () => {
    const p = api.pulse(NOW);
    const b = api.breakdown(NOW);
    for (const rows of [b.countries, b.zones, b.languages]) expect(rows.reduce((a, r) => a + r.members, 0)).toBe(p.members);
    const d = api.demographics(NOW);
    expect(d.ages.reduce((a, r) => a + r.members, 0)).toBe(p.members);
    expect(d.tiers.reduce((a, r) => a + r.members, 0)).toBe(p.members);
    expect(p.members).toBeLessThanOrEqual(POPULATION);
  });
  it('estimate the online population from the rule that decides each person', () => {
    const all = people(30_000, 16).map((s) => ({ s, m: getMember(s) })).filter((x) => x.m.joined < NOW / DAY - 1);
    const share = all.filter((x) => isOnline(x.s, x.m.seat, NOW)).length / all.length;
    const p = api.pulse(NOW);
    expect(share / (p.online / p.members)).toBeGreaterThan(0.85);
    expect(share / (p.online / p.members)).toBeLessThan(1.15);
  });
  it('start from nothing at launch', () => {
    const p = api.pulse((LAUNCH_DAY - 2) * DAY);
    expect([p.posts, p.members, p.engaged.reactions]).toEqual([0, 0, 0]);
  });
  it('show public figures with their real follower numbers', () => {
    const star = api.people(NOW).stars[0];
    const s = slotOf(star.id);
    expect(star.followers).toBeGreaterThan(1_000_000);
    expect(followersOn(notableOf(s, getMember(s).seat)!, Math.floor(NOW / DAY))).toBeGreaterThan(star.followers * 0.99);
  });
});
