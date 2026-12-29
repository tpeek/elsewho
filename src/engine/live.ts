import { exp, log, pow } from './exact';
import type { Mood } from './content/compose';

/**
 * The part of engagement the page itself needs: turning the recorded moments
 * of a post into counts at an instant. Kept free of world data so the main
 * thread can animate counters without loading the engine.
 */
const HOUR = 3_600_000;

export const REACTIONS = ['like', 'love', 'laugh', 'wow', 'sad', 'angry'] as const;
export type Reaction = (typeof REACTIONS)[number];

export const MIX: Record<Mood, number[]> = {
  happy: [0.62, 0.3, 0.02, 0.05, 0.0, 0.01],
  love: [0.54, 0.38, 0.05, 0.02, 0.01, 0],
  funny: [0.4, 0.06, 0.5, 0.02, 0.01, 0.01],
  sad: [0.28, 0.24, 0, 0.02, 0.46, 0],
  angry: [0.5, 0.03, 0.27, 0.06, 0.05, 0.09],
  awe: [0.58, 0.28, 0.01, 0.13, 0, 0],
  neutral: [0.72, 0.12, 0.09, 0.05, 0.01, 0.01],
};

export interface Crowd {
  kind: 'viral' | 'followers';
  /** Final reactions, comments and shares from people beyond the friends. */
  reactions: number;
  comments: number;
  shares: number;
  /** Hours for the curve to reach 63%. */
  tau: number;
}

/** Share of the final crowd that has arrived `age` ms after posting. */
export function growth(age: number, tau: number): number {
  if (age <= 0) return 0;
  const x = age / HOUR / tau;
  return 1 - exp(-pow(x, 1.35));
}
export const inverseGrowth = (p: number, tau: number): number => tau * HOUR * pow(-log(1 - p), 1 / 1.35);

/** Every moment something happened to a post, in time order. */
export interface Moments {
  posted: number;
  mood: Mood;
  reactions: number[];
  types: number[];
  comments: number[];
  shares: number[];
  crowd: Crowd | null;
}

export interface Counts {
  reactions: number;
  comments: number;
  shares: number;
  /** Per reaction type, in REACTIONS order. */
  types: number[];
}

/** Counts as of an instant. Monotone in time and never more than exist. */
export function countsOf(m: Moments, now: number): Counts {
  const types = [0, 0, 0, 0, 0, 0];
  for (let i = 0; i < m.reactions.length && m.reactions[i] <= now; i++) types[m.types[i]]++;
  let comments = 0;
  while (comments < m.comments.length && m.comments[comments] <= now) comments++;
  let shares = 0;
  while (shares < m.shares.length && m.shares[shares] <= now) shares++;
  if (m.crowd) {
    const g = growth(now - m.posted, m.crowd.tau);
    const n = Math.floor(m.crowd.reactions * g);
    const mix = MIX[m.mood];
    let given = 0;
    for (let i = 1; i < 6; i++) {
      const k = Math.floor(n * mix[i]);
      types[i] += k;
      given += k;
    }
    types[0] += n - given;
    comments += Math.floor(m.crowd.comments * g);
    shares += Math.floor(m.crowd.shares * g);
  }
  return { reactions: types.reduce((a, b) => a + b, 0), comments, shares, types };
}
