/**
 * Look for real things and people that share a name with something in the world.
 * Asks Wikidata about every name the generator can combine, prints what it finds,
 * and records which public figures to leave out. Needs the network; run it after
 * changing a list of names, then `npm run golden`.
 */
import { writeFileSync } from 'node:fs'
import { dayNumber } from '../src/engine/calendar'
import { LEX, SOURCES } from '../src/engine/content/library'
import { INDUSTRIES, COMPANY_WORDS, PLACES } from '../src/engine/data/work'
import { newsNames } from '../src/engine/events'
import { getMember, nameOn } from '../src/engine/family'
import { community, communityCount, schoolName, UNI_KINDS } from '../src/engine/groups'
import { Rng } from '../src/engine/hash'
import { surname } from '../src/engine/names'
import { famousSeats } from '../src/engine/notables'
import { CITIES, COUNTRIES } from '../src/engine/partition'

/** Somebody with this many Wikipedia pages is widely known. */
const KNOWN = 10
const BATCH = 300
const AT_ONCE = 4

interface Found {
  name: string
  kind: string
  pages: number
}

const text = (s: string): string => `"${s.replace(/["\\]/g, '\\$&')}"@en`
async function lookUp(names: string[]): Promise<Found[]> {
  const query = `SELECT ?name ?pages (SAMPLE(?label) AS ?kind) WHERE {
    VALUES ?name { ${names.map((n) => text(n.replace(/’/g, "'"))).join(' ')} }
    { ?x rdfs:label ?name } UNION { ?x skos:altLabel ?name }
    ?x wikibase:sitelinks ?pages; wdt:P31 ?type.
    FILTER(?type NOT IN (wd:Q4167410, wd:Q101352, wd:Q202444, wd:Q13442814))
    OPTIONAL { ?type rdfs:label ?label. FILTER(LANG(?label) = "en") }
  } GROUP BY ?x ?name ?pages`
  for (let attempt = 1; ; attempt++) {
    const answer = await fetch('https://query.wikidata.org/sparql', {
      method: 'POST',
      headers: { Accept: 'application/sparql-results+json', 'User-Agent': 'name-check/1.0' },
      body: new URLSearchParams({ query }),
    }).catch(() => null)
    if (answer?.ok) {
      const { results } = (await answer.json()) as {
        results: { bindings: Record<'name' | 'pages' | 'kind', { value: string } | undefined>[] }
      }
      return results.bindings.map((b) => ({
        name: b.name!.value,
        kind: b.kind?.value ?? 'unknown',
        pages: Number(b.pages!.value),
      }))
    }
    if (attempt === 4)
      throw new Error(`Wikidata did not answer: ${answer?.status ?? 'no connection'}`)
    await new Promise((done) => setTimeout(done, attempt * 5000))
  }
}

async function check(names: Iterable<string>): Promise<Found[]> {
  const all = [...new Set(names)]
  const batches = Array.from({ length: Math.ceil(all.length / BATCH) }, (_, i) =>
    all.slice(i * BATCH, (i + 1) * BATCH),
  )
  const found: Found[] = []
  const work = async (): Promise<void> => {
    for (let b = batches.pop(); b; b = batches.pop()) found.push(...(await lookUp(b)))
  }
  await Promise.all(Array.from({ length: AT_ONCE }, work))
  return found.sort((a, b) => b.pages - a.pages)
}

const r = new Rng(5)
const surnames = new Set(
  COUNTRIES.flatMap((c) => Array.from({ length: 1500 }, () => surname(c.cultures[0].name, r))),
)
const patterns = [...new Set(INDUSTRIES.flatMap((i) => i.places).flatMap((p) => p.names))]
const fill = (mark: string, words: Iterable<string>): string[] =>
  patterns.filter((p) => p.includes(mark)).flatMap((p) => [...words].map((w) => p.replace(mark, w)))
const lists: Record<string, Iterable<string>> = {
  ...newsNames(),
  'books and series': [...LEX.booktitle, ...LEX.showtitle, ...SOURCES],
  universities: PLACES.flatMap((p) => UNI_KINDS.map((k) => `${p} ${k}`)),
  schools: CITIES.flatMap((c) => Array.from({ length: 12 }, (_, i) => schoolName(c, i))),
  businesses: [...fill('{W}', COMPANY_WORDS), ...fill('{P}', PLACES)],
  'family businesses': fill('{S}', surnames).filter((n) => !n.includes('{')),
  communities: [0, 1, 2, 3].flatMap((layer) =>
    (layer < 2 ? COUNTRIES : COUNTRIES.slice(0, 1)).flatMap((c) =>
      Array.from({ length: communityCount(layer) }, (_, i) => community(layer, c.idx, i).name),
    ),
  ),
}
for (const [list, names] of Object.entries(lists)) {
  const found = await check(names)
  console.log(`${list}: ${new Set(found.map((f) => f.name)).size} of ${new Set(names).size}`)
  for (const f of found.slice(0, 12)) console.log(`   ${f.name} (${f.kind}, ${f.pages})`)
}

/** Every name a public figure has had or will have: some change it when they marry. */
const figures = new Map<number, Set<string>>()
for (const c of COUNTRIES)
  for (const { slot, joined } of famousSeats(c.idx)) {
    const m = getMember(slot)
    const names = new Set<string>()
    for (let y = 2009; y <= 2045; y++) names.add(nameOn(m, Math.max(joined, dayNumber(y, 1, 1))))
    figures.set(slot, names)
  }
const known = new Set(
  (await check([...figures.values()].flatMap((names) => [...names])))
    .filter((f) => f.kind === 'human' && f.pages >= KNOWN)
    .map((f) => f.name),
)
const plain = (s: string): string => s.replace(/’/g, "'")
const out = [...figures].filter(([, names]) => [...names].some((n) => known.has(plain(n))))
console.log(`public figures: ${out.length} of ${figures.size} share a name with somebody known`)
writeFileSync(
  new URL('../src/engine/data/namesakes.ts', import.meta.url),
  `/**
 * People who would be public figures here, but whose name belongs to somebody
 * widely known. Written by \`npm run real-names\`. In base 36.
 */
export const NAMESAKES = new Set(
  '${out
    .map(([slot]) => slot)
    .sort((a, b) => a - b)
    .map((slot) => slot.toString(36))
    .join(' ')}'
    .split(' ')
    .map((x) => parseInt(x, 36)),
)
`,
)
writeFileSync(
  new URL('../tests/engine/namesakes.json', import.meta.url),
  `${JSON.stringify([...known].sort(), null, 2)}\n`,
)
