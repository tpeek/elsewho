# Roadmap

## Done

**Phase 1, proof of concept.** Two billion addressable people, profiles,
two-way friendships, individual and world timelines that agree, a feed, a
profile page and a performance test.

**Phase 2, a connected society.** Families, schools, universities, workplaces and
communities; mutual friends; contextual comments; life events that relatives
mention; faces and pictures; search and filters.

**Phase 3, a living network.** Live feed, moving counters, trends that rise and
fade, viral posts, public figures, presence, weather, holidays, the world map and
the time machine.

**Phase 4, realism and scale.** Ageing personalities, cultural names and
calendars, calibrated engagement, exact totals, statistics with a benchmark, and
the same results in different browser engines.

## Next

1. **Publish.** The build and workflow are ready. Going public fixes the world:
   after that, changes to people or posts need a new version.
2. **More writing.** The library has more than doubled, and is still the main limit on
   believability. See the backlog.
3. **Conversations with a history.** Threads are conversations now, but each one stands
   alone. Friends could pick up last week's subject, and an argument could last.

## Later

- **Events you can attend.** Weddings, matches and festivals with a guest list
  and everyone's photos on one page.
- **Interface in other languages.** The world is multilingual; its posts are all
  shown in English.

## Phase 5, optional: AI

Not started, and not needed. If it is ever added it must stay outside the engine,
be off by default, never decide a fact, and leave the site complete without it.

## Decisions

Elsewho follows the owner's [web-starter](https://github.com/tpeek/web-starter) template,
with these differences:

- **Oxlint instead of ESLint.** It was already here, reads TypeScript and is much faster.
- **A larger script budget.** The template allows 200 KiB of scripts. Here the world is
  code, so the page has 400 KiB and the engine 512 KiB, unpacked, within the template's
  1 MiB in all. The engine had 480 KiB until conversations were added. About 13 KiB of
  the new budget is left, so the next large addition to the library needs another answer,
  such as loading part of it later.
- **`no-descending-specificity` is off in Stylelint.** The stylesheet is ordered by
  component, and the rule would reorder it by selector.
- **No code scanning or protected `main` yet.** Both need a public repository or a paid
  plan. See [SECURITY.md](SECURITY.md).
