/**
 * Mean engagement per post by year, measured with `npm run calibrate`
 * (800 posts a year, 3,000 for 2026, and 14,000 or more a year for comments;
 * standard error about 5%). Comments include replies. Reactions rise
 * over the years because people have more friends who have joined. `crowd` is
 * what viral posts and public figures add, from scripts/crowd.ts.
 *
 * The dashboard multiplies exact post counts by these, and says so.
 */
export const PER_POST: { year: number; reactions: number; comments: number; shares: number }[] = [
  { year: 2009, reactions: 0.06, comments: 0.005, shares: 0.001 },
  { year: 2010, reactions: 0.16, comments: 0.018, shares: 0.005 },
  { year: 2011, reactions: 0.37, comments: 0.043, shares: 0.012 },
  { year: 2012, reactions: 0.64, comments: 0.063, shares: 0.022 },
  { year: 2013, reactions: 0.9, comments: 0.081, shares: 0.034 },
  { year: 2014, reactions: 1.16, comments: 0.115, shares: 0.045 },
  { year: 2016, reactions: 1.51, comments: 0.144, shares: 0.056 },
  { year: 2018, reactions: 1.97, comments: 0.178, shares: 0.066 },
  { year: 2020, reactions: 2.09, comments: 0.207, shares: 0.075 },
  { year: 2022, reactions: 2.3, comments: 0.238, shares: 0.086 },
  { year: 2026, reactions: 2.54, comments: 0.245, shares: 0.1 },
]
export const CROWD_PER_POST = { reactions: 0.055, comments: 0.0025, shares: 0.004 }
export const CALIBRATION_ERROR = 0.05
