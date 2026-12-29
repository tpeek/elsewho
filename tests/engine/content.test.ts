import { describe, expect, it } from 'vitest';
import { postWindow } from '../../src/engine/activity';
import { api } from '../../src/engine/api';
import { contentOf, plainText } from '../../src/engine/content/compose';
import { templates, type Node } from '../../src/engine/content/grammar';
import * as library from '../../src/engine/content/library';
import { COMMENTS, AUTHOR_REPLIES } from '../../src/engine/content/replies';
import { eventById, eventsIn } from '../../src/engine/events';
import { sceneSvg, SCENE_NAMES } from '../../src/engine/visuals/scenes';
import { avatarSvg } from '../../src/engine/visuals/avatar';
import { portraitOn } from '../../src/engine/visuals/portrait';
import { getMember } from '../../src/engine/family';
import { ZONES } from '../../src/engine/partition';
import { DAY, NOW, people } from './helpers';

const slots = (nodes: Node[]): string[] => nodes.flatMap((n) => (typeof n === 'string' ? [] : 'slot' in n ? [n.slot] : n.alt.flatMap(slots)));
const banks = Object.entries({ ...library, COMMENTS, AUTHOR_REPLIES }).flatMap(([name, bank]) =>
  Object.entries(bank as Record<string, unknown>).flatMap(([k, v]) => (v && typeof (v as { text?: unknown }).text === 'string' ? templates(v as { text: string }).map((t) => ({ where: `${name}.${k}`, t })) : [])));

/* Regression: a crash when a template mentioned a spouse the author did not have. */
describe('templates', () => {
  const guarded: Record<string, string[]> = {
    spouse: ['partner', 'married'], spousehim: ['partner', 'married'], spousehis: ['partner', 'married'], spouserel: ['partner', 'married'],
    kid: ['kids', 'smallkids', 'schoolkids', 'teens'], kidage: ['kids', 'smallkids', 'schoolkids', 'teens'], sibling: ['sibling'], grandkid: ['grandkids'], jobyears: ['longjob'], yearsin: ['movedin'], tripday: ['trip'],
  };
  it('only mention people and things the author is known to have', () => {
    expect(banks.length).toBeGreaterThan(400);
    for (const { where, t } of banks) for (const s of slots(t.nodes)) {
      const need = guarded[s.replace(/\d+$/, '').toLowerCase()];
      if (need && s !== 'Spouse2' && s !== 'spouse2') expect(need.some((n) => t.need.includes(n)), `${where}: ${t.source}`).toBe(true);
    }
  });
  it('have balanced brackets', () => {
    for (const { where, t } of banks) {
      const c = (x: string) => t.source.split(x).length;
      expect([c('{'), c('[')], `${where}: ${t.source}`).toEqual([c('}'), c(']')]);
    }
  });
});

describe('posts', () => {
  const w = postWindow(NOW - DAY, NOW);
  const posts = Array.from({ length: 900 }, (_, i) => contentOf(w.at((i * 2_147_483_029) % w.total)));
  it('are varied', () => {
    const texts = posts.filter((p) => p.category !== 'photo' && p.category !== 'meme').map((p) => plainText(p.text));
    expect(new Set(texts).size / texts.length).toBeGreaterThan(0.95);
    expect(new Set(posts.map((p) => p.category)).size).toBeGreaterThan(18);
  });
  /* Regression: "Can't sleep" at noon, "Rate my lunch" at five in the morning, "a 8 km run". */
  it('fit the hour they were written at', () => {
    for (let i = 0; i < 2500; i++) {
      const ref = w.at((i * 7_919_001_337) % w.total);
      const c = contentOf(ref);
      const hour = (((ref.time / 3_600_000 + ZONES[c.city.zone].offset) % 24) + 24) % 24;
      const text = plainText(c.text);
      if (/^(I )?[Cc]an’t sleep/.test(text)) expect(hour >= 21 || hour < 5, `${hour.toFixed(1)}h: ${text}`).toBe(true);
      if (/rate my lunch/i.test(text)) expect(hour >= 11 && hour < 20, `${hour.toFixed(1)}h: ${text}`).toBe(true);
      expect(text).not.toMatch(/\ba (8|8\d|11|18)\b/i);
    }
  });
  it('talk about events about as often as the trend figures claim', () => {
    const measured = posts.filter((p) => p.event).length / posts.length;
    const topics = api.trending(NOW, null, 2000).reduce((a, t) => a + t.perHour, 0);
    const hour = postWindow(NOW - 3_600_000, NOW).total;
    expect(topics / hour / measured).toBeGreaterThan(0.5);
    expect(topics / hour / measured).toBeLessThan(1.6);
  });
});

describe('events', () => {
  it('can be opened by their id', () => {
    for (const e of eventsIn(2, NOW / DAY).slice(0, 60)) expect(eventById(e.id)).toEqual(e);
  });
});

describe('pictures', () => {
  it('are valid, small and repeatable', () => {
    for (const scene of SCENE_NAMES) for (const hour of [9, 18.5, 23]) {
      const spec = { scene, seed: 9 + Math.floor(hour), hour, sky: 'rain', text: ['a & b', '<c>'] as [string, string], coat: 3, place: 4, dish: 'pizza' };
      const svg = sceneSvg(spec);
      expect(svg).toBe(sceneSvg(spec));
      expect(svg).not.toMatch(/NaN|undefined|Infinity/);
      expect(svg.length).toBeLessThan(70_000);
    }
  });
  it('draw every member', () => {
    for (const s of people(500, 15)) {
      const svg = avatarSvg(portraitOn(getMember(s), 20_800));
      expect(svg).not.toMatch(/NaN|undefined|Infinity/);
      expect(svg.length).toBeLessThan(14_000);
    }
  });
});
