import { exp } from './exact';
import { streamChrono, streamClass, streamTier, type Seat } from './activity';
import { hash1, namespace, normalQuantile, permute, Rng } from './hash';
import { BLOCK, homeZone } from './partition';

/**
 * Sociability is a *rank* within the time zone rather than a free random
 * number. That makes "the most connected people in Brazil" an index lookup.
 */
const NS_SOC = namespace('sociability');
export function sociabilityQuantile(slot: number): number {
  const z = homeZone(slot);
  const n = z.blocks * BLOCK;
  return (permute(hash1(NS_SOC, z.idx), n, slot - z.start * BLOCK) + 0.5) / n;
}
export const sociabilityKey = (zone: number): number => hash1(NS_SOC, zone);

/** Multiplier on friendship odds: log-normal, with a tail of loners. */
export const SOC_MAX = 7;
export function sociability(slot: number): number {
  const q = sociabilityQuantile(slot);
  if (q < 0.025) return 0.03;
  return Math.min(SOC_MAX, exp(0.8 * normalQuantile(q)) * 0.8);
}

export interface Personality {
  extraversion: number;
  optimism: number;
  formality: number;
  humor: number;
  expressiveness: number;
  curiosity: number;
  agreeableness: number;
  verbosity: number;
  emoji: number;
  nostalgia: number;
  patience: number;
}
export type Trait = keyof Personality;
export const TRAITS: { id: Trait; low: string; high: string }[] = [
  { id: 'extraversion', low: 'Introverted', high: 'Outgoing' },
  { id: 'optimism', low: 'Pessimistic', high: 'Optimistic' },
  { id: 'formality', low: 'Casual', high: 'Formal' },
  { id: 'humor', low: 'Earnest', high: 'Joker' },
  { id: 'expressiveness', low: 'Reserved', high: 'Heart on sleeve' },
  { id: 'curiosity', low: 'Creature of habit', high: 'Curious' },
  { id: 'agreeableness', low: 'Blunt', high: 'Agreeable' },
  { id: 'verbosity', low: 'Few words', high: 'Storyteller' },
  { id: 'emoji', low: 'No emoji', high: 'All the emoji' },
  { id: 'nostalgia', low: 'Forward-looking', high: 'Nostalgic' },
  { id: 'patience', low: 'Impatient', high: 'Patient' },
];

const NS_PERS = namespace('personality');
const clamp = (x: number) => Math.min(0.99, Math.max(0.01, x));

/**
 * Traits in 0..1 at a given age. Posting tier and sociability feed into
 * extraversion, and people mellow slightly as they get older.
 */
export function personalityOf(slot: number, seat: Seat, age: number): Personality {
  const r = new Rng(hash1(NS_PERS, slot));
  const n = () => 0.5 + 0.2 * normalQuantile(0.01 + 0.98 * r.f());
  const tier = streamTier(seat.stream);
  const k = streamClass(seat.stream);
  const drift = Math.min(40, Math.max(0, age - 18)) / 40;
  const q = sociabilityQuantile(slot);
  return {
    extraversion: clamp(0.4 * n() + 0.35 * q + 0.25 * (tier / 6) + 0.06),
    optimism: clamp(n()),
    formality: clamp(n() * 0.75 + 0.06 * (8 - k) - 0.02 + 0.05 * drift),
    humor: clamp(n()),
    expressiveness: clamp(n() + 0.05 * (tier - 3) - 0.05 * drift),
    curiosity: clamp(n()),
    agreeableness: clamp(n() + 0.12 * drift),
    verbosity: clamp(n() + 0.04 * drift - 0.02 * tier + 0.05),
    emoji: clamp(n() - 0.08 * Math.abs(k - 4.5) * 0.5 + 0.04),
    nostalgia: clamp(n() * 0.8 + 0.3 * drift),
    patience: clamp(n() + 0.1 * drift - 0.05 * (streamChrono(seat.stream) - 1)),
  };
}

export function strongestTraits(p: Personality, count: number): string[] {
  return TRAITS.map((t) => ({ t, d: p[t.id] - 0.5 }))
    .sort((a, b) => Math.abs(b.d) - Math.abs(a.d))
    .slice(0, count)
    .map(({ t, d }) => (d > 0 ? t.high : t.low));
}
