# Elsewho

A social network with two billion people in it, none of whom exist.

**Visit it: [tpeek.github.io/elsewho](https://tpeek.github.io/elsewho/)**

Pick any number from 1 to 2,000,000,000 and there is a person there, with a
face, a family, a job, a few hundred friends and years of posts. Open one of
their friends and you will find the first person listed as a friend, on the
same date, for the same reason. Come back tomorrow, or on another device, and
they will be the same people with a day more behind them.

There is no server, database, account, API key or AI model. The site is a
folder of static files. Your browser works out each person, post and
friendship when you look at it, and forgets it afterwards.

**Everyone and everything here is fictional.** Names are generated, faces are
drawn by code, and news events and public figures are invented. Cities and
countries are real; what happens in them is not.

## Run it

Use the Node version in `.nvmrc`.

```bash
npm ci --ignore-scripts
npm run dev
```

Then open http://localhost:5173. `npm run build` writes the finished site to
`dist/`, which works from any static host and any sub-path.

## What to look at

- **Home**: the world's posts as they are published.
- **A person**: timeline, friends, family, photos, and a life you can play from
  the start.
- **Explore**: filter two billion people by place, age, work, interest or
  temperament. Each result says which index answered it and how many people
  were checked.
- **Time machine**: move the whole site to any moment since 1 March 2009, or
  run time at up to 1,000 times normal speed.
- **Any second**: every post made in one second, all of them, numbered.
- **Statistics**: what is simulated, what your browser has actually built, and
  a benchmark that runs on your machine.

Addresses can be shared. `#/person/7654321` is the same person for everyone,
and `?at=2015-06-01T12:00:00Z` opens a page as it was then.

## Check it

| Command                         | What it does                                                                                      |
| ------------------------------- | ------------------------------------------------------------------------------------------------- |
| `npm run check`                 | Everything required: types, lint, engine tests with coverage, dependency audit, all browser tests |
| `npm run lint`                  | Oxlint, Stylelint, HTML validation and Prettier                                                   |
| `npm run format`                | Apply formatting                                                                                  |
| `npm test`                      | Engine tests                                                                                      |
| `npm run test:e2e`              | Chromium, Firefox, WebKit and phone size, on a production build, with a load budget               |
| `npm run test:a11y`             | Axe on every kind of page at two widths, light and dark, and forced colors                        |
| `npm run test:visual`           | Advisory screenshots against local baselines                                                      |
| `npm run bench`                 | Engine speed outside the browser                                                                  |
| `npm run build && npm run perf` | Load time, scrolling and memory in Chromium                                                       |
| `npm run calibrate`             | Posts, reactions and friends against their targets                                                |
| `npm run repetition`            | How soon a reader meets the same line twice                                                       |
| `npm run golden`                | Record new lines for a later month; refuses to change posts already made                          |
| `npm run real-names`            | Look up every invented name on Wikidata, and leave out famous namesakes (needs the network)       |
| `npm run link-image`            | Redraw the picture shown with shared links (needs Chromium)                                       |

Browser tests need the browsers once per Playwright version:
`npx playwright install chromium firefox webkit`. Set `TEST_PORT` if port 48323 is
taken. For screenshots, run `npm run test:visual -- --update-snapshots` before you
start and `npm run test:visual` afterwards, on the same machine.

Every pull request runs all of this on GitHub (`.github/workflows/checks.yml`).

## Publish it

The site is on GitHub Pages. Merging or pushing doesn't publish it: the workflow in
`.github/workflows/pages.yml` runs only when started by hand. Run **Publish** from the
Actions tab, on `main`. It tests, builds and puts the site online. People have links to
this world, so follow [AGENTS.md](AGENTS.md) when changing what it contains.

For a copy of this repository, first choose Settings → Pages → Source → GitHub Actions.

Shared links show a title and a picture, which need the site's full address. The
workflow passes it on; for another host, build with `SITE_URL=https://example.org/`.

## Read more

- [WORLD.md](WORLD.md): how the world behaves, and where it departs from ours
- [ARCHITECTURE.md](ARCHITECTURE.md): how two billion people fit in a browser
- [BENCHMARKS.md](BENCHMARKS.md): measurements, and how to repeat them
- [ROADMAP.md](ROADMAP.md) and [BACKLOG.md](BACKLOG.md): what is done and what is next
- [ACCESSIBILITY-PLAN.md](ACCESSIBILITY-PLAN.md) and [SECURITY.md](SECURITY.md): what is checked, and what is not yet
- [AGENTS.md](AGENTS.md): rules for changing the code

## Licence

[MIT](LICENSE). The typeface, Schibsted Grotesk, comes from its own package under the
SIL Open Font License 1.1.
