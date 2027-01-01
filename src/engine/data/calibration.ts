/**
 * Mean engagement per post by year, measured with `npm run calibrate`
 * (800 posts a year, 3,000 for 2026, and 14,000 or more a year for comments;
 * standard error about 5%), then rescaled when friendships began to end, by how
 * much 5,000 of the same posts a year changed. Comments include replies. Reactions rise
 * over the years because people have more friends who have joined. `crowd` is
 * what viral posts and public figures add, from scripts/crowd.ts.
 *
 * The dashboard multiplies exact post counts by these, and says so.
 */
export const PER_POST: { year: number; reactions: number; comments: number; shares: number }[] = [
  { year: 2009, reactions: 0.06, comments: 0.006, shares: 0.001 },
  { year: 2010, reactions: 0.17, comments: 0.02, shares: 0.005 },
  { year: 2011, reactions: 0.39, comments: 0.047, shares: 0.013 },
  { year: 2012, reactions: 0.67, comments: 0.068, shares: 0.023 },
  { year: 2013, reactions: 0.94, comments: 0.087, shares: 0.036 },
  { year: 2014, reactions: 1.21, comments: 0.124, shares: 0.048 },
  { year: 2016, reactions: 1.57, comments: 0.153, shares: 0.059 },
  { year: 2018, reactions: 2.04, comments: 0.189, shares: 0.069 },
  { year: 2020, reactions: 2.14, comments: 0.217, shares: 0.078 },
  { year: 2022, reactions: 2.34, comments: 0.249, shares: 0.089 },
  { year: 2026, reactions: 2.5, comments: 0.247, shares: 0.1 },
]
export const CROWD_PER_POST = { reactions: 0.055, comments: 0.0025, shares: 0.004 }
export const CALIBRATION_ERROR = 0.05
