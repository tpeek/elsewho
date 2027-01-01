# Architecture

## The idea

Nothing is stored. Every fact is a pure function of the world seed, the
generator version, an address and a namespace:

```
fact = f(WORLD_SEED, GENERATOR_VERSION, address, namespace)
```

That alone is easy, and gives you two billion unrelated profiles. The hard part
is agreement: if Ana lists Bruno, Bruno must list Ana; if a post is on Ana's
timeline at 14:03:07, it must be among the posts the world made at 14:03:07.
Generating each side separately and hoping they match does not work, and
neither does storing the result, which would take petabytes.

So the engine follows one rule: **every relation is a function that can be read
in both directions.** Mostly that function is a keyed permutation, which
shuffles a range of numbers with no collisions and can be undone. Shuffle
people into workplaces and you can ask "where does Ana work?" and, by undoing
it, "who works there?". Both answers come from the same function, so they
cannot disagree.

## People

People live in a dense _slot_ space that mirrors geography:

```
country > time zone > city > block of 64 > role 0 (oldest) to 63 (youngest)
```

There are 31,250,000 blocks of 64, which is exactly two billion. Each level is a
contiguous range, so "someone in Lisbon" is arithmetic. Public IDs are a keyed
permutation of slots, which makes them look random while staying unique by
construction.

A block is a neighbourhood. Partners, parents, children and siblings are matched
inside it, oldest first, so any member can rebuild the whole family tree from
the block number alone (`family.ts`). Relatives who never signed up exist by
name only.

A biography (`life.ts`) is a list of dated facts. A profile on any day is those
facts filtered by date, which is why the time machine needs no special code.

## Friendships

A friendship is never generated for one person. Each layer (family, street,
school year, university, workplace, community, chance) puts people in small
groups by permutation, and a symmetric test `edge(u, v)` decides each pair. A
friend list is the union of the layers. Mutual friends are the intersection of
two lists, and are exact.

A friendship can end, and that too is worked out for the pair: each way of meeting has
its own chance per year of drifting apart, and two people's tempers decide how soon
they might fall out, and whether they ever make up. A couple who split may stay
friends or not, and so may the in-laws. Relatives by blood never fall out, because
their posts go on mentioning each other. While it is over there are no reactions,
comments or conversations between the two, even on older posts, and nothing tells
beforehand of an ending, or of peace, to come. Friendships begin and end at an
instant, not on a local day, because friends can live in different time zones.

Sociability is a _rank_ within a time zone instead of a free random number. That
gives a long-tailed spread of friend counts and makes "the most connected people
in Brazil" a lookup.

A workplace is of a kind (`data/work.ts`): a hospital, a clinic, a dentist. The kind
decides its name and which jobs people have there.

## Posts

This is the centre of the design (`activity.ts`). Every person belongs to one
_stream_: a combination of time zone, birth cohort, posting habit and daily
rhythm. There are 27,216. For each stream and local day the engine knows how
many posts there are, `n`, from the calendar, season, weekday and membership.

Each member holds a few tickets a day. The day's permutation sends each ticket
to a position:

```
position = permute(key(stream, day), ticket)
it is a post  if position < n
its time      = inverse of the daily activity curve at (position + ½) / n
```

Forwards, this answers "what did Ana post on Tuesday?". Backwards, it answers
"who wrote the 4,000th post of this stream on Tuesday?". A second of the whole
world is a small range of positions in each stream, so all of its posts can be
listed, and each is on its author's timeline.

Counting is addition, so the total since 2009 is exact and takes about a third of
a millisecond. Every post has a serial number with no gaps.

## Reactions and comments

On an ordinary post a reaction is something a particular friend did at a
particular moment. Counts are the length of a list you can open. Public figures
and the few posts that go viral each day also draw a crowd. Its size follows a
growth curve that slows while the author's country sleeps, and its members are indexed the same way as everyone else, so "the
20,000th person to react" is a real member.

Nobody responds while they are away. `presence.ts` decides when each person is
here, and `engagement.ts` places their reaction, comment or share in one of those
visits, usually the first after the post. Asking the other way round, what someone
has just commented on, would mean building every recent post of all their friends.

A comment can start a conversation. The library (`content/replies.ts`) keeps each
comment together with what may be answered to it, and what may be answered to
that, so every line follows from the one it answers. The author, the commenter and
friends of the author take turns, each on their next visit; it ends when a day and a
half passes without one. Up to twice, somebody comes back later and answers an earlier
line, so each reply records which line it is to, and the page says so when that isn't
the line above. Replies are kept in order of time, so a thread only grows at the end.
What people say
about themselves is checked against the same facts as their posts, at that moment.
Replies are comments and are counted as such.

Strangers under a viral post answer each other too. There can be tens of thousands
of them, so nothing is built in advance: of every 81 comments, 55 are on the post
and 26 are answers, in fixed places, and answer _j_ belongs to number 2*j* or 2*j* + 1
of the level above. Which comment is where, who answers it, and how many threads
there are can each be worked out directly. The author answers up to ten of the first
forty threads, and those strangers may answer back. In the first twenty threads a
stranger who was answered may also return on their next visit, and the two carry on.
That is few enough to build, so these replies are counted one by one, on top of the
crowd.

Half of those threads get an answer sooner or later, a quarter get two and an eighth
get three. Each post deals the whole library out in those shares, so a comment that
could lead to three answers has none under another post, and no line waits for the rare
long thread.

The page receives a post's _moments_ rather than its counts, and works out the
numbers for the current time itself. Counters move without asking the engine.

## Text and pictures

Posts are written by a grammar over a hand-written library (`content/`). Lines
declare what they need, such as `<rain>` or `<parent>`, and are only offered to
people and moments that fit. So that nobody repeats themselves, each person's
lines are shuffled in an order of their own and dealt into hands, and each post
plays the next hand: a line waits its turn, and nothing has to be remembered.
Personality then changes the voice: length, punctuation, capitals, emoji, typing
errors, laughter by country. Faces and scenes are SVG drawn from the same facts:
relatives look alike, people age, and a photo of a rainy street comes from a day
it rained there.

## Changing the number of people

The population is one line in `config.ts`: any multiple of 64 up to 400 billion.
Posting targets grow with it, so people keep their habits, and the interface
takes its wording from the same number. The first text in `index.html` is the one
exception, and a test fails if it is out of date.

People and posts are ordinary JavaScript numbers, which are exact up to 2^53.
Bitwise operators would cut them to 32 bits, so slots, blocks and post numbers
must never meet `|`, `^`, `>>` or `Math.imul`. Three functions in `hash.ts` take
care of this:

- `hash1` to `hash4` absorb the high part of a large number separately, so people
  2^32 apart are not each other's doubles.
- `permute` switches from 32-bit integers to ordinary numbers for ranges above
  2.1 billion.
- `within` picks from ranges of any size.

Everything in today's world is below those thresholds and takes the same path as
before. The ceiling of 400 billion is where the posts made by 2045 would no
longer fit in 2^53.

The country shares are the practical limit. Above about 3.5 billion, some
countries would have more members than real inhabitants, so `data/geo.ts` would
need rebalancing.

## Layers

```
src/engine     the world. No DOM, no React, no clock, no Math.random
src/worker     runs the engine off the page's thread; a second worker for benchmarks
src/app        the interface: router, clock, queries, virtual list, pages
```

The page knows the types in `engine/views.ts` and a few constants, and calls `api.ts` through a
typed message channel. If workers are unavailable the same engine loads on the
page's thread.

The engine comes in two downloads. `api.ts` and everything it needs is enough to show
posts. `later.ts` adds what people say under them, about a sixth of the whole, and is
fetched when the first post asks how many comments it has. Until then a post shows no
number of comments, which is not the same as none. Two consequences:

- How many comments there are depends on what is said, because an answer needs something
  to answer. So the home feed ranks posts by reactions and by how many friends comment,
  not by how long they went on.
- The words of posts can't wait in the same way, because the first screen needs them.

## Decisions and what they cost

| Decision                                  | Why                                                                       | Cost                                                                                       |
| ----------------------------------------- | ------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| Fixed population, fixed slots             | IDs are unique with no bookkeeping                                        | A different population is a different world: every ID leads to someone else                |
| Permutations, not random draws            | Both directions agree by construction                                     | Ranges must be planned in advance                                                          |
| Shared timeline by stream                 | The world and its people cannot disagree                                  | People in a stream share a posting rate; their variety comes from which stream they are in |
| Families inside a block of 64             | Any member rebuilds the family alone                                      | Relatives start out in the same city                                                       |
| Friendships only within shared groups     | Lists cost milliseconds                                                   | A few hundred candidate groups per person, not all of humanity                             |
| Our own `exp`, `log`, `sin`, `pow`        | Browsers round these differently, and one digit could change a friendship | Slightly slower; `Math.exp` and `**` are banned in the engine                              |
| Hand-written text library, no AI          | Works offline, instant, repeatable, free                                  | Variety has a limit; you will eventually meet a familiar joke                              |
| No daylight saving, posts only up to 2045 | Keeps day arithmetic exact                                                | Small departures from reality, listed in WORLD.md                                          |
| Averages for world reaction totals        | Counting them would mean building trillions of posts                      | These figures are labelled estimates                                                       |

## Performance rules

- No operation grows with the population. Searches pick the narrowest index and
  stop after a fixed number of candidates, then say so.
- Every cache is bounded and reports its size on the Statistics page.
- Lists keep only what is on screen in the document.
- The feed samples the world: it shows a few posts from each slice of time and
  says roughly what share that is.

## Versions

`GENERATOR_VERSION` is part of every hash, so changing it replaces everyone.
`tests/engine/golden.json` holds a fingerprint of the current world, and a test
fails if any change alters it by accident. The same fingerprint has been compared
between V8 (Chrome) and JavaScriptCore (Safari) and is identical.

The library can grow without a new version. A line can carry the month it begins in, and
`edition` in `grammar.ts` gives each post the list as it stood on its own local day, so
the shuffle that deals lines to people is the same for every older post. Everything under
a post uses the edition of the post's day too, however late people join in. The
fingerprint has a digest of every list for each month in which it grew, because the
sample of posts could miss a small change. `npm run golden` compares them with the date
and refuses to alter a month that has begun.
