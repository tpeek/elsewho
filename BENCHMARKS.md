# Benchmarks

Measured on 28 December 2026 with world version 1.

**Machine:** Apple M1, 8 cores, 16 GB, macOS, Node 22, Chromium from Playwright.
The machine was busy with other work (load average 9 to 13 on 8 cores), so read
these as what a busy laptop does. Repeat runs of the engine figures varied by up
to a factor of two; CPU time per item is steadier than items per second.

## In the browser

Production build, desktop window. `npm run build && npm run perf`

| What | Result |
| --- | --- |
| Page frame visible | 111 ms |
| First posts visible | 400 ms |
| The same, page thread slowed 4× | 303 ms and 773 ms |
| Frame time while scrolling 188,000 px | median 16.7 ms, 95th percentile 16.7 ms |
| Open a person nobody has opened before | median 53 ms, 95th percentile 120 ms |
| Page memory: on arrival, after scrolling, after 40 people | 4.3, 7.4 and 9.6 MB |

Load times are medians of five visits from a local server, so they leave out the
network. An earlier run the same evening gave 968 ms to the first posts. The
slowed run throttles the page's thread but not the worker's. Page memory leaves
out the worker, which Chromium does not report here.

## Download size

| File | Compressed |
| --- | --- |
| Page | 123 kB |
| Styles | 7 kB |
| Engine worker | 135 kB |
| Font (Latin) | 46 kB |

The benchmark worker (135 kB) and the engine's fallback copy (134 kB) load only
when needed.

## The engine on one core

`npm run bench`, outside the browser. The Statistics page runs the same benchmark
on your own device.

| Making | Per second | CPU time each |
| --- | --- | --- |
| Post events (who and when) | 278,000 | 0.0025 ms |
| Whole posts (text, picture, voice) | 742 | 1.5 ms |
| Profiles | 1,718 | 0.44 ms |
| Complete friend lists | 243 | 4.9 ms |
| Reactions and comments of a post | 247 | 4.3 ms |
| Portraits | 3,610 | 0.35 ms |
| Pictures | 5,187 | 0.20 ms |

| Asking | Median | 95th percentile |
| --- | --- | --- |
| Count every post since 2009 | 0.19 ms | 0.46 ms |
| List one second of the world | 0.40 ms | 0.44 ms |
| Open a profile, nothing cached | 6.6 ms | 18 ms |
| Open a post with its counts, nothing cached | 4.7 ms | 8.7 ms |
| Build a page of the feed | 77 ms | 85 ms |

### What this means

The world publishes about 40,000 posts a second. One core can work out who
posted and when several times faster than that, but it can write out only about a
thousand full posts a second. The site never needs to: it writes the few you are
looking at. The Statistics page keeps the three figures apart: simulated, built,
and on screen.

## Larger worlds

On 29 December 2026 the engine stopped assuming that people fit in 32 bits. To see
what that cost, one process alternated between the engine before the change, the
same world after it, and a world of 8 billion. Medians, on a busy machine:

| | Before | After | At 8 billion |
| --- | --- | --- | --- |
| Shuffle one person | 417 ns | 426 ns | 934 ns |
| Count every post since 2009 | 0.33 ms | 0.32 ms | 0.33 ms |
| Open a person | 16.2 ms | 13.6 ms | 16.5 ms |
| Friend list | 9.1 ms | 8.1 ms | 9.6 ms |
| Open a post | 4.6 ms | 4.1 ms | 4.8 ms |
| Page of the feed | 95 ms | 87 ms | 103 ms |

Differences of around 10% are noise here. The download grew by about 0.5 kB.

## Against the targets

`npm run calibrate`, 2,500 random posts from 2026.

| Per post | Target | Measured |
| --- | --- | --- |
| Reactions | 2.5 | 2.44 ± 0.07 |
| Comments | 0.25 | 0.26 |

Posts average 40,000 a second over 2026, by exact count (a test checks it). The
rate at any moment follows the clock: 54,600 a second at 15:00 UTC on 28
December, 37,400 at 06:50 the next morning.

Friends per member, from 1,471 people: mean 161, median 133, one in ten below 48
and one in ten above 318.

## The same world everywhere

A fingerprint of 127 samples (people, friend lists, posts, faces, pictures, trends
and totals) is identical in V8 and JavaScriptCore. Firefox has not been tried.
