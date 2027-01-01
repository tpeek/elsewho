# Working on Elsewho

Read ARCHITECTURE.md first. The order of priorities is: consistency, scale,
believability, explorability, speed, looks, variety.

## Rules that keep the world whole

1. **The engine is pure.** Nothing in `src/engine` reads the clock, the DOM,
   storage, the network or `Math.random`. Time is always an argument.
2. **No inexact maths in the engine.** Use `exact.ts` for `exp`, `log`, `sin`,
   `cos` and `pow`. A test rejects the built-in versions and `**`.
3. **Relations are read in both directions from one function.** Never generate a
   fact about two people from one person's point of view. If you add a group, use
   `permute`, and write a test that goes there and back.
4. **People and posts can exceed 32 bits.** Never use `|`, `^`, `>>` or
   `Math.imul` on a slot, block, ID or post number, or `hash % n` on a range of
   them; use `within`. `tests/engine/larger.ts` checks worlds of 8 and 400 billion.
5. **Every number on screen must be true of something you can open**, or be
   labelled an estimate.
6. **Nothing may loop over the population.** Bound the work and report the bound.
7. **Nothing from the future.** Anything dated after the visitor's clock must not
   show, including in counts.
8. **Everything is invented.** No real people, brands or news. A real city with an
   ordinary word after it is often real, so nothing but clubs and festivals is named
   after one. After changing a list of names, run `npm run real-names`.

## Changing what the world contains

Any change to generated output, even one new line in `library.ts`, changes posts
people may have linked to: which line a post gets depends on all the others in its
list. `tests/engine/exact.test.ts` will fail. There are two ways on:

- **Add lines from a later month.** Start each one with the month it begins in, such as
  `<2027-03>` or `<2027-03,rain>`, and choose a month that starts after the next release.
  Posts from before then, and the comments under them, never see it. Run
  `npm run golden`, which records the change, or refuses and says which older posts it
  would alter. This works for posts, comments, replies, headlines, afterthoughts and
  memes. New words for a line can go in a list of their own in `LEX`.
- **Replace the world**, for anything else: a new list, a hobby, a food, a changed name.
  Raise `GENERATOR_VERSION` in `config.ts`, then run `npm run golden -- replace`. Every
  link to a person or post will lead to another, so ask the owner first, and collect such
  changes to release them together.

The site is public, so there is no third way: a world people have links to isn't replaced
without a new version.

Comments and their words load after the first posts. The rest of the engine must not
import `later.ts`, `conversations.ts`, `content/talk.ts` or `content/replies.ts`; a test
checks.

## Writing posts

One line per template: hobbies and jobs in `content/moments.ts`, the rest in
`content/library.ts`. The syntax is in `content/grammar.ts`.

- It should sound like one person on one day: specific, a bit odd, unfinished.
  Not a slogan, not a lesson, no tidy lists of three.
- Say what the line needs: `<rain,evening>`. Tests catch a line that mentions a
  partner, child or pet its author may not have. Wording tied to an hour, such as
  "tonight" or "can't sleep", is restricted automatically.
- Members can be 13. Write `<18+>` or `<35+>` when a line needs a car, a home or a
  memory that somebody younger can't have. Plain giveaways such as "rent" and "wine"
  are 18+ without it. `<teen>`, `<pupil>` and, on school days, `<pupil,term>` are the
  other way round.
- A line about work can name the kind of workplace or the job: `<at-fire/police>` uses the
  ids in `data/work.ts`, and `<as-nurse/doctor>` matches part of the job's title.
- A project line can name the project: `<on-garden/shed>`, with the ids in `life.ts`.
- `[food]` can be "an omelette". After "the", "good" or "little", or before "recipe",
  write `[dish]`, which has no article.
- Every ending must suit every beginning in the same line. If it doesn't, make two
  lines.
- Comments are in `content/replies.ts`, with the replies to each below it, marked
  with `>`. A reply must suit every version of the line it answers. The top of the
  file explains who can speak; `content/talk.ts` lists the conditions. The commenter may be
  a stranger to the author: write `<known>` when only a friend would say it. Give a comment
  that strangers can use an `x` line to answer it, or it can't start a thread.
- After adding lines, read a few hundred real posts, not only the templates, and
  run `npm run repetition`.

## Before you finish

```bash
npm run check
```

It takes a few minutes and is what a pull request runs. Report anything that failed
or was skipped.

Look at the page as well, in light and dark and at phone width. When you find an
inconsistency, first write the test that shows it. Then update BACKLOG.md, and
BENCHMARKS.md if speed changed. Measure; don't estimate.

## Where things are

| Path                                            | Contents                                                            |
| ----------------------------------------------- | ------------------------------------------------------------------- |
| `src/engine/api.ts`                             | Everything the interface can ask                                    |
| `src/engine/activity.ts`                        | The timeline: who posts when, and all counting                      |
| `src/engine/graph.ts`, `groups.ts`, `family.ts` | Who knows whom                                                      |
| `src/engine/life.ts`                            | Biographies                                                         |
| `src/engine/engagement.ts`, `live.ts`           | Who reacts, comments and shares, and when                           |
| `src/engine/conversations.ts`, `later.ts`       | What comments say; loaded after the first posts                     |
| `src/engine/content/`                           | Grammar, library, voice, comments and replies                       |
| `src/engine/visuals/`                           | Faces and pictures                                                  |
| `src/app/pages/`                                | One file per area of the site                                       |
| `scripts/`                                      | Calibration, benchmarks, repetition, real names, golden fingerprint |

## Shared standards

These come from the owner's [web-starter](https://github.com/tpeek/web-starter)
template. Where Elsewho differs, ROADMAP.md says why.

- Keep keyboard focus visible, motion reducible, contrast legible and touch targets
  large enough. Add new pages to `tests/pages.ts`, and new states to
  `tests/accessibility`. Findings that only a person can make go in the log in
  ACCESSIBILITY-PLAN.md.
- For design changes, compare screenshots with the unchanged base on the same machine.
- Pin dependencies to exact versions and workflow actions to verified commit hashes.
- Keep credentials and private data out of pages, fixtures, traces and logs.
- Update README.md when a command changes, and record open decisions in ROADMAP.md.

Do not add paid services, external infrastructure or run-time network requests
without asking the owner.
