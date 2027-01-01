# Benchmarks

Measured on 28 December 2026 with world version 1.

**Machine:** Apple M1, 8 cores, 16 GB, macOS, Node 22, Chromium from Playwright.
The machine was busy with other work (load average 9 to 13 on 8 cores), so read
these as what a busy laptop does. Repeat runs of the engine figures varied by up
to a factor of two; CPU time per item is steadier than items per second.

## In the browser

Production build, desktop window. `npm run build && npm run perf`

| What                                                      | Result                                  |
| --------------------------------------------------------- | --------------------------------------- |
| Page frame visible                                        | 111 ms                                  |
| First posts visible                                       | 400 ms                                  |
| The same, page thread slowed 4×                           | 303 ms and 773 ms                       |
| Frame time while scrolling 188,000 px                     | median 16.7 ms, 95th percentile 16.7 ms |
| Open a person nobody has opened before                    | median 53 ms, 95th percentile 120 ms    |
| Page memory: on arrival, after scrolling, after 40 people | 4.3, 7.4 and 9.6 MB                     |

Load times are medians of five visits from a local server, so they leave out the
network. An earlier run the same evening gave 968 ms to the first posts. The
slowed run throttles the page's thread but not the worker's. Page memory leaves
out the worker, which Chromium does not report here.

## Download size

| File          | Compressed |
| ------------- | ---------- |
| Page          | 126 kB     |
| Styles        | 7 kB       |
| Engine worker | 210 kB     |
| Comments      | 50 kB      |
| Font (Latin)  | 46 kB      |

The comments load after the first posts. The benchmark worker and the engine's fallback
copy, about the same size as the engine, load only when needed.

The engine was 137 kB until 30 December 2026, when the library of posts grew. From a
local server the first post took as long as before: 841 ms with either, medians of
12 alternating visits. On a real connection the extra 50 kB has to arrive first.
Conversations added another 24 kB the same day: 326 ms to the first post before and
327 ms after, measured the same way. Working out the conversations makes a post's
reactions and comments 2 to 3% slower to build.
Invented names, and the list of public figures to leave out, added 4 kB more, and age
limits with lines for teenagers another 3 kB. Reading every line in the library now takes
24 ms instead of 22, once.

Comments became a download of their own on 31 December 2026, which takes 34 kB out of
the way of the first post. Medians of alternating visits, before and after:

| Connection   | First post before | After    | Comments there |
| ------------ | ----------------- | -------- | -------------- |
| 1.6 Mbit/s   | 2,834 ms          | 2,650 ms | 3,092 ms       |
| Local server | 269 ms            | 269 ms   | not measured   |

Jobs that fit their workplace, with posts to match, then added 14 kB to the engine, and
people returning to a thread 3 kB to the comments. The time to the first post was not
measured again. Opening a profile, a post or a page of the feed takes as long as before.
Counting the comments of a viral post went from 2.1 ms to 2.3 ms, because the author's
answers are built for it.
More comments for viral posts then added 12 kB to the comments and nothing to the engine.
Counting took 0.5 to 0.7 ms more CPU than before (medians of 220 posts, alternating in one
process, on a busy machine), because strangers who come back are counted one by one.
Opening the first five threads took no longer.
Another 217 lines for posts added 11 kB to the engine. Reading the library, once, takes
about 1 ms longer than the 15.6 ms before. Writing a post takes as long as before (0.12 ms
of CPU, medians alternating in one process). The time to the first post was not measured
again.

When a list grows, everybody's lines are shuffled again once. With a tenth more lines,
5.9% of the first posts afterwards were built on a line from the same person's last 20;
in the other months it was between 3.6% and 7.0%.

## The engine on one core

`npm run bench`, outside the browser. The Statistics page runs the same benchmark
on your own device.

| Making                             | Per second | CPU time each |
| ---------------------------------- | ---------- | ------------- |
| Post events (who and when)         | 278,000    | 0.0025 ms     |
| Whole posts (text, picture, voice) | 742        | 1.5 ms        |
| Profiles                           | 1,718      | 0.44 ms       |
| Complete friend lists              | 243        | 4.9 ms        |
| Reactions and comments of a post   | 247        | 4.3 ms        |
| Portraits                          | 3,610      | 0.35 ms       |
| Pictures                           | 5,187      | 0.20 ms       |

| Asking                                      | Median  | 95th percentile |
| ------------------------------------------- | ------- | --------------- |
| Count every post since 2009                 | 0.19 ms | 0.46 ms         |
| List one second of the world                | 0.40 ms | 0.44 ms         |
| Open a profile, nothing cached              | 6.6 ms  | 18 ms           |
| Open a post with its counts, nothing cached | 4.7 ms  | 8.7 ms          |
| Build a page of the feed                    | 77 ms   | 85 ms           |

### What this means

The world publishes about 40,000 posts a second. One core can work out who
posted and when several times faster than that, but it can write out only about a
thousand full posts a second. The site never needs to: it writes the few you are
looking at. The Statistics page keeps the three figures apart: simulated, built,
and on screen.

## How soon posts repeat

`npm run repetition`, 31 December 2026. "Line" counts two posts made from one line of
the library, even if the words differ. "Words" counts posts that read the same.
Captions and memes are left out.

| Share of posts that repeat an earlier one     | Line at first | Line before | Line now | Words at first | Words now |
| --------------------------------------------- | ------------- | ----------- | -------- | -------------- | --------- |
| 400 posts from the world, about an hour       | 40.7%         | 20.4%       | 16.0%    | 3.5%           | 1.6%      |
| 400 posts of the home feed                    | 38.8%         | 20.9%       | 15.0%    | 4.0%           | 2.0%      |
| One person who posts most days, last 40 posts | 12.6%         | 4.9%        | 3.9%     | 3.4%           | 0.8%      |
| The same person, within 10 posts              | 7.6%          | 2.2%        | 1.7%     | 1.9%           | 0.4%      |
| One person who posts now and then, last 40    | not measured  | 3.4%        | 2.7%     | 3.2%           | 0.6%      |
| The same person, within 10 posts              | not measured  | 1.2%        | 1.0%     | 1.6%           | 0.2%      |

"Before" is before 217 lines were added for the topics that repeated most.

Strangers' comments under viral posts, reading the first ten threads of each. The share
that somebody has met under an earlier one, 60 readers, 31 December 2026 (UTC):

|          | 2nd post | 5th post | 8th post | Before: 2nd | 5th   | 8th   |
| -------- | -------- | -------- | -------- | ----------- | ----- | ----- |
| Comments | 4.0%     | 11.2%    | 20.7%    | 8.7%        | 31.7% | 39.8% |
| Answers  | 1.3%     | 6.4%     | 10.3%    | 4.3%        | 15.0% | 23.5% |

Choosing among more lines costs about 0.1 ms of CPU per post (0.55 before, 0.68
after, medians of three alternating runs on a quieter machine than the table above).
Someone who posts rarely costs about 2 ms more the first time they are seen, because
their posts are counted.

## Larger worlds

On 29 December 2026 the engine stopped assuming that people fit in 32 bits. To see
what that cost, one process alternated between the engine before the change, the
same world after it, and a world of 8 billion. Medians, on a busy machine:

|                             | Before  | After   | At 8 billion |
| --------------------------- | ------- | ------- | ------------ |
| Shuffle one person          | 417 ns  | 426 ns  | 934 ns       |
| Count every post since 2009 | 0.33 ms | 0.32 ms | 0.33 ms      |
| Open a person               | 16.2 ms | 13.6 ms | 16.5 ms      |
| Friend list                 | 9.1 ms  | 8.1 ms  | 9.6 ms       |
| Open a post                 | 4.6 ms  | 4.1 ms  | 4.8 ms       |
| Page of the feed            | 95 ms   | 87 ms   | 103 ms       |

Differences of around 10% are noise here. The download grew by about 0.5 kB.

## Against the targets

`npm run calibrate`, 5,000 random posts from 2026.

| Per post  | Target | Measured    |
| --------- | ------ | ----------- |
| Reactions | 2.5    | 2.54 ± 0.05 |
| Comments  | 0.25   | 0.25        |

Posts average 40,000 a second over 2026, by exact count (a test checks it). The
rate at any moment follows the clock: 54,600 a second at 15:00 UTC on 28
December, 37,400 at 06:50 the next morning.

Friends per member, from 1,469 people: mean 152, median 127, one in ten below 46
and one in ten above 296. They have lost 13 each on average, 8% of all they ever had.
Twelve drifted apart; 1.8 fell out, of whom three in ten have made up; a few ended with a
couple's split. Nearly one in five has fewer friends than a year earlier.

Ending friendships added 1 kB to the engine. A friend list takes 2.25 ms of CPU instead
of 2.17 (medians alternating in one process, four runs); reactions and conversations take
as long as before.

## The same world everywhere

A fingerprint of 127 samples (people, friend lists, posts, faces, pictures, trends
and totals) is identical in V8 and JavaScriptCore. The browser tests
pass in Firefox too, but the fingerprint has not been compared there.
