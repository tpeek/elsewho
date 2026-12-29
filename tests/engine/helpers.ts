import { hash2, within } from '../../src/engine/hash';
import { POPULATION } from '../../src/engine/config';

export const NOW = Date.UTC(2026, 11, 28, 15);
export const DAY = 86_400_000;
/** The i-th of a fixed set of arbitrary people. */
export const someone = (i: number, salt = 1): number => within(hash2(0x51ed270b, i, salt), POPULATION);
export const people = (n: number, salt = 1): number[] => Array.from({ length: n }, (_, i) => someone(i, salt));
