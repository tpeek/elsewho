import { log } from './exact';
import { GENERATOR_VERSION, WORLD_SEED } from './config';

/* ------------------------------------------------------------------ hashing */

function step(h: number, k: number): number {
  k = Math.imul(k, 0xcc9e2d51);
  k = (k << 15) | (k >>> 17);
  h ^= Math.imul(k, 0x1b873593);
  h = (h << 13) | (h >>> 19);
  return (Math.imul(h, 5) + 0xe6546b64) | 0;
}

function fin(h: number): number {
  h ^= h >>> 16;
  h = Math.imul(h, 0x85ebca6b);
  h ^= h >>> 13;
  h = Math.imul(h, 0xc2b2ae35);
  h ^= h >>> 16;
  return h >>> 0;
}

const WORD = 4294967296;

/**
 * Absorb one integer. Numbers that fit in 32 bits cost one step. Larger ones
 * add their high word in a second step, after a full mix in between: folding
 * the two words together instead would give people 2^32 apart the same face,
 * name and life, because they would match under every namespace at once.
 */
const take = (h: number, a: number): number =>
  a < WORD && a >= -2147483648 ? step(h, a | 0) : step(fin(step(h, a | 0)), Math.floor(a / WORD));

/** Murmur3-style hashes of one to four integers (up to 2^53) under a namespace key. */
export const hash1 = (ns: number, a: number): number => fin(take(ns, a));
export const hash2 = (ns: number, a: number, b: number): number => fin(take(take(ns, a), b));
export const hash3 = (ns: number, a: number, b: number, c: number): number => fin(take(take(take(ns, a), b), c));
export const hash4 = (ns: number, a: number, b: number, c: number, d: number): number =>
  fin(take(take(take(take(ns, a), b), c), d));

/** The namespace of one address within another namespace. */
export const under = (ns: number, a: number): number => (a < WORD ? ns ^ a : hash1(ns, a) | 0);

/**
 * Turn a hash into a choice from [0, n). A plain remainder could never reach
 * past 2^32. Give a second, independent hash where every outcome must be possible.
 */
export const within = (h: number, n: number, more = h ^ 0x5bd1e995): number => (n <= WORD ? h % n : ((fin(more) >>> 11) * WORD + h) % n);

const INV32 = 1 / WORD;
export const unit1 = (ns: number, a: number): number => hash1(ns, a) * INV32;
export const unit2 = (ns: number, a: number, b: number): number => hash2(ns, a, b) * INV32;
export const unit3 = (ns: number, a: number, b: number, c: number): number => hash3(ns, a, b, c) * INV32;
export const unit4 = (ns: number, a: number, b: number, c: number, d: number): number =>
  hash4(ns, a, b, c, d) * INV32;

/**
 * A namespace key. Every attribute draws from its own namespace, so adding a
 * new attribute never disturbs the values of existing ones.
 */
export function namespace(name: string): number {
  let h = 0x811c9dc5 ^ WORLD_SEED;
  for (let i = 0; i < name.length; i++) h = Math.imul(h ^ name.charCodeAt(i), 0x01000193);
  return fin(step(h, GENERATOR_VERSION)) | 0;
}

/* ---------------------------------------------------------------- sequences */

/** Small sequential generator for places that need many draws from one seed. */
export class Rng {
  private s: number;
  constructor(seed: number) {
    this.s = seed | 0;
  }
  u32(): number {
    this.s = (this.s + 0x9e3779b9) | 0;
    let z = this.s;
    z = Math.imul(z ^ (z >>> 16), 0x21f0aaad);
    z = Math.imul(z ^ (z >>> 15), 0x735a2d97);
    return (z ^ (z >>> 15)) >>> 0;
  }
  f(): number {
    return this.u32() * INV32;
  }
  int(n: number): number {
    return n <= WORD ? Math.floor(this.f() * n) : within(this.u32(), n);
  }
  range(a: number, b: number): number {
    return a + this.f() * (b - a);
  }
  chance(p: number): boolean {
    return this.f() < p;
  }
  pick<T>(xs: readonly T[]): T {
    return xs[Math.floor(this.f() * xs.length)];
  }
}

/* ------------------------------------------------------------- permutations */

const ROUNDS = 3;

function round(key: number, i: number, x: number): number {
  let h = Math.imul(x ^ key, 0x9e3779b1) ^ Math.imul(i + 1, 0x7f4a7c15);
  h ^= h >>> 15;
  h = Math.imul(h, 0x85ebca6b);
  h ^= h >>> 13;
  h = Math.imul(h, 0xc2b2ae35);
  return (h ^ (h >>> 16)) >>> 1; // 31 bits: stays in fast integer range
}

/**
 * A keyed bijection on [0, domain): a generalised Feistel network over
 * Z_a x Z_b with a*b just above the domain, plus cycle walking. Costs O(1) in
 * both directions. This one primitive is what lets every index in the engine be
 * read forwards and backwards without storage.
 *
 * Domains up to NARROW use 32-bit integers. Larger ones run the same network
 * in ordinary numbers, exact to 2^53. The two give different shuffles, so
 * moving NARROW would change the world.
 */
const NARROW = 2_100_000_000; // a*b must stay below 2^31

function permuteWide(key: number, domain: number, x: number): number {
  const a = Math.ceil(Math.sqrt(domain));
  const b = Math.ceil(domain / a);
  let v = x;
  do {
    let r = Math.floor(v / a);
    let l = v - r * a;
    for (let i = 0; i < ROUNDS; i++) {
      l = (l + round(key, 2 * i, r)) % a;
      r = (r + round(key, 2 * i + 1, l)) % b;
    }
    v = l + r * a;
  } while (v >= domain);
  return v;
}

function unpermuteWide(key: number, domain: number, y: number): number {
  const a = Math.ceil(Math.sqrt(domain));
  const b = Math.ceil(domain / a);
  let v = y;
  do {
    let r = Math.floor(v / a);
    let l = v - r * a;
    for (let i = ROUNDS - 1; i >= 0; i--) {
      r = (r - (round(key, 2 * i + 1, l) % b) + b) % b;
      l = (l - (round(key, 2 * i, r) % a) + a) % a;
    }
    v = l + r * a;
  } while (v >= domain);
  return v;
}

export function permute(key: number, domain: number, x: number): number {
  if (domain > NARROW) return permuteWide(key, domain, x);
  const a = Math.ceil(Math.sqrt(domain)) | 0;
  const b = Math.ceil(domain / a) | 0;
  let v = x | 0;
  do {
    let r = (v / a) | 0;
    let l = (v - Math.imul(r, a)) | 0;
    for (let i = 0; i < ROUNDS; i++) {
      l = (l + (round(key, 2 * i, r) % a)) | 0;
      if (l >= a) l = (l - a) | 0;
      r = (r + (round(key, 2 * i + 1, l) % b)) | 0;
      if (r >= b) r = (r - b) | 0;
    }
    v = (l + Math.imul(r, a)) | 0;
  } while (v >= domain);
  return v;
}

export function unpermute(key: number, domain: number, y: number): number {
  if (domain > NARROW) return unpermuteWide(key, domain, y);
  const a = Math.ceil(Math.sqrt(domain)) | 0;
  const b = Math.ceil(domain / a) | 0;
  let v = y | 0;
  do {
    let r = (v / a) | 0;
    let l = (v - Math.imul(r, a)) | 0;
    for (let i = ROUNDS - 1; i >= 0; i--) {
      r = (r - (round(key, 2 * i + 1, l) % b)) | 0;
      if (r < 0) r = (r + b) | 0;
      l = (l - (round(key, 2 * i, r) % a)) | 0;
      if (l < 0) l = (l + a) | 0;
    }
    v = (l + Math.imul(r, a)) | 0;
  } while (v >= domain);
  return v;
}

/* ------------------------------------------------------------ distributions */

/** Inverse standard normal CDF (Acklam), accurate to ~1e-9. */
export function normalQuantile(p: number): number {
  if (p <= 0) return -8;
  if (p >= 1) return 8;
  const c = [-7.784894002430293e-3, -0.3223964580411365, -2.400758277161838, -2.549732539343734, 4.374664141464968, 2.938163982698783];
  const d = [7.784695709041462e-3, 0.3224671290700398, 2.445134137142996, 3.754408661907416];
  if (p < 0.02425 || p > 0.97575) {
    const q = Math.sqrt(-2 * log(p < 0.5 ? p : 1 - p));
    const x = (((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) / ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1);
    return p < 0.5 ? x : -x;
  }
  const a = [-39.69683028665376, 220.9460984245205, -275.9285104469687, 138.357751867269, -30.66479806614716, 2.506628277459239];
  const b = [-54.47609879822406, 161.5858368580409, -155.6989798598866, 66.80131188771972, -13.28068155288572];
  const q = p - 0.5;
  const r = q * q;
  return ((((((a[0] * r + a[1]) * r + a[2]) * r + a[3]) * r + a[4]) * r + a[5]) * q) / (((((b[0] * r + b[1]) * r + b[2]) * r + b[3]) * r + b[4]) * r + 1);
}

/** Index of the bucket containing u for a cumulative weight array. */
export function bucket(cum: ArrayLike<number>, x: number): number {
  let lo = 0;
  let hi = cum.length - 1;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (x < cum[mid]) hi = mid;
    else lo = mid + 1;
  }
  return lo;
}

export function cumulative(weights: readonly number[]): number[] {
  let s = 0;
  return weights.map((w) => (s += w));
}
