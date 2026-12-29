import { pow } from './exact';
import { NAMES } from './data/names';
import { Rng, unit2, namespace } from './hash';

export type Gender = 0 | 1 | 2; // man, woman, non-binary

interface Culture {
  key: string;
  takesName: number;
  rule: string;
  double: boolean;
  compound: boolean;
  given: [string[], string[]];
  last: string[];
  pre: string[];
  suf: string[];
}

const cache = new Map<string, Culture>();
export function culture(key: string): Culture {
  let c = cache.get(key);
  if (!c) {
    const [opts, m, f, s, pre = '', suf = ''] = NAMES[key].split('|');
    const o = opts.split(',');
    c = {
      key,
      takesName: Number(o.find((x) => x.startsWith('t='))?.slice(2) ?? 0),
      rule: o.find((x) => x.startsWith('g='))?.slice(2) ?? '',
      double: o.includes('d'),
      compound: o.includes('c'),
      given: [m.split(','), f.split(',')],
      last: s.split(','),
      pre: pre ? pre.split(',') : [],
      suf: suf ? suf.split(',') : [],
    };
    cache.set(key, c);
  }
  return c;
}

export const CULTURE_KEYS = Object.keys(NAMES);

/** Index of a given name suited to a birth year: lists run old to recent. */
export function givenIndex(list: readonly string[], birthYear: number, r: Rng): number {
  const centre = Math.min(1, Math.max(0, (birthYear - 1942) / (2013 - 1942)));
  const wobble = (r.f() + r.f() + r.f() - 1.5) * 0.36;
  const x = Math.min(0.9999, Math.max(0, centre + wobble));
  return Math.floor(x * list.length);
}

export function givenList(key: string, gender: Gender, r: Rng): string[] {
  const g = culture(key).given;
  return g[gender === 2 ? r.int(2) : gender];
}

export function surname(key: string, r: Rng): string {
  const c = culture(key);
  if (c.compound && c.pre.length && r.chance(0.34)) {
    const a = r.pick(c.pre);
    const b = r.pick(c.suf);
    if (a.toLowerCase() !== b.toLowerCase() && !a.toLowerCase().endsWith(b)) return a + b;
  }
  // Skewed: names early in the list are the common ones.
  return c.last[Math.floor(pow(r.f(), 1.45) * c.last.length)];
}

/** Surnames are stored in their base form and inflected for display. */
export function inflect(last: string, key: string, gender: Gender): string {
  const rule = culture(key).rule;
  if (rule === 'ice') return last + (gender === 1 ? 'dóttir' : 'son');
  if (gender !== 1 || !rule) return last;
  if (rule === 'ov') {
    if (/(ov|ev|in)$/.test(last)) return `${last}a`;
    return last;
  }
  if (rule === 'pl') return last.replace(/(sk|ck|dzk)i$/, '$1a');
  if (rule === 'gr') {
    if (last.endsWith('ou')) return last;
    return last.replace(/os$/, 'ou').replace(/([ia])s$/, '$1');
  }
  if (rule === 'cz') {
    if (last.endsWith('ý')) return `${last.slice(0, -1)}á`;
    if (last.endsWith('a')) return `${last.slice(0, -1)}ová`;
    return `${last.replace(/e([kc])$/, '$1')}ová`;
  }
  return last;
}

const NS_TAKE = namespace('takes-surname');
export const takesSpouseName = (key: string, a: number, b: number): boolean => unit2(NS_TAKE, a, b) < culture(key).takesName;
