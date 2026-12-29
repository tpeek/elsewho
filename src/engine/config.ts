/**
 * World configuration.
 *
 * Everything in Elsewho is a pure function of (WORLD_SEED, GENERATOR_VERSION,
 * an integer address, a namespace). Change either of the first two and you get
 * a different civilisation, so treat them like a database migration.
 */
export const WORLD_SEED = 0x0e15e440;
export const GENERATOR_VERSION = 1;

/**
 * How many people exist. Any multiple of 64 up to MAX_POPULATION works; people
 * keep their habits, and the targets below grow in proportion. Like the seed,
 * a different number is a different world: every ID leads to someone else.
 */
export const POPULATION = 2_000_000_000;
/** Beyond this, the posts made by 2045 could not all be counted exactly in a double (2^53). */
export const MAX_POPULATION = 400_000_000_000;
if (POPULATION % 64 !== 0 || POPULATION < 64 || POPULATION > MAX_POPULATION) throw new Error(`POPULATION must be a multiple of 64, at most ${MAX_POPULATION}.`);
const SCALE = POPULATION / 2_000_000_000;

/** Long-run simulation targets. Configurable; not claims about real networks. */
export const TARGETS = {
  postsPerSecond: 40_000 * SCALE,
  commentsPerSecond: 10_000 * SCALE,
  reactionsPerSecond: 100_000 * SCALE,
} as const;

/** The calendar year over which the posting target is normalised. */
export const CALIBRATION_YEAR = 2026;

/** First local day of the network: 2009-03-01, as days since 1970-01-01. */
export const LAUNCH_DAY = 14_304;

/** Timeline tables cover LAUNCH_DAY .. LAUNCH_DAY + HORIZON_DAYS (to 2045). */
export const HORIZON_DAYS = 13_100;

export const DAY_MS = 86_400_000;
