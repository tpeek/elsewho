import { CELLS, CHRONOTYPES, CLASS_COUNT, joinShare, localDay, localMs, sizeOfStream, streamChrono, streamTier, streamZone, TIERS, wakefulness, type Seat } from './activity';
import { dayType } from './calendar';
import { DAY_MS } from './config';
import { hash2, namespace } from './hash';
import { COUNTRIES, ZONES } from './partition';

/**
 * Who is online. One rule answers both questions: is this person here right
 * now, and how many people are. The world total is the sum of the same
 * probabilities that decide each individual.
 */
const NS = namespace('presence');
const BUCKET = 600_000;
/** Average share of the day online, by posting tier. */
const HABIT = [0.012, 0.02, 0.028, 0.04, 0.06, 0.09, 0.14];

function chance(tier: number, chrono: number, zone: number, time: number): number {
  const day = Math.floor(localDay(time, zone));
  const hour = (localMs(time, zone) % DAY_MS) / 3_600_000;
  return Math.min(0.95, HABIT[tier] * wakefulness(chrono, hour, dayType(COUNTRIES[ZONES[zone].country].calendar, day)));
}

export function isOnline(slot: number, seat: Seat, time: number): boolean {
  const s = seat.stream;
  const b = Math.floor(time / BUCKET);
  return hash2(NS, slot, b) / 4294967296 < chance(streamTier(s), streamChrono(s), streamZone(s), b * BUCKET);
}

/** Start of the last ten-minute spell online, looking back at most two weeks. */
export function lastSeen(slot: number, seat: Seat, time: number, joined: number): number | null {
  for (let k = 0; k < 2016; k++) {
    const t = time - k * BUCKET;
    if (t < joined) return null;
    if (isOnline(slot, seat, t)) return k === 0 ? time : (Math.floor(t / BUCKET) + 1) * BUCKET;
  }
  return null;
}

/** Expected number of people online, per zone. */
export function onlineByZone(time: number): Float64Array {
  const t = Math.floor(time / BUCKET) * BUCKET;
  return Float64Array.from(ZONES, (z) => {
    let sum = 0;
    const p = new Float64Array(CELLS);
    for (let c = 0; c < CELLS; c++) p[c] = chance(streamTier(c), streamChrono(c), z.idx, t);
    for (let k = 0; k < CLASS_COUNT; k++) {
      const share = joinShare(k, localDay(t, z.idx));
      if (share) for (let c = 0; c < CELLS; c++) sum += sizeOfStream((z.idx * CLASS_COUNT + k) * CELLS + c) * share * p[c];
    }
    return sum;
  });
}

export { CHRONOTYPES, TIERS };
