import { useEffect, useMemo, useState } from 'react'
import type { Filters } from '../../engine/explore'
import type { Trait } from '../../engine/personality'
import type { PersonCard } from '../../engine/views'
import { call } from '../client'
import { now, useClock, useNow } from '../clock'
import { useFacets, useQuery } from '../data'
import { compact, full, PEOPLE } from '../format'
import { go, useRoute } from '../router'
import { randomPerson, Search } from '../shell'
import { Icon } from '../ui/icons'
import { Card, Note, PersonTile, Skeleton } from '../ui/people'

const FIELDS = [
  'country',
  'city',
  'age',
  'job',
  'interest',
  'trait',
  'joined',
  'tier',
  'sort',
] as const
const AGES: [string, string, number, number][] = [
  ['13-17', '13 to 17', 13, 17],
  ['18-24', '18 to 24', 18, 24],
  ['25-34', '25 to 34', 25, 34],
  ['35-49', '35 to 49', 35, 49],
  ['50-64', '50 to 64', 50, 64],
  ['65-', '65 and over', 65, 200],
]

export function Explore() {
  const route = useRoute()
  const f = useFacets()
  const c = useClock()
  const q = route.query
  const get = (k: string) => q.get(k) ?? ''
  const set = (k: string, v: string) => {
    const next = new URLSearchParams(q)
    if (v) next.set(k, v)
    else next.delete(k)
    if (k === 'country') next.delete('city')
    history.replaceState(null, '', `#/explore${next.size ? `?${next}` : ''}`)
    dispatchEvent(new HashChangeEvent('hashchange'))
  }
  const filters = useMemo((): Filters => {
    const n = (k: string) => (q.get(k) ? Number(q.get(k)) : undefined)
    const age = AGES.find((a) => a[0] === q.get('age'))
    const trait = q.get('trait')
    const out: Filters = {
      country: n('country'),
      city: n('city'),
      ageMin: age?.[2],
      ageMax: age?.[3],
      occupation: q.get('job') ?? undefined,
      interest: n('interest'),
      joinedYear: n('joined'),
      tier: n('tier'),
      connected: q.get('sort') === 'connected' || undefined,
      trait: trait ? { id: trait.slice(1) as Trait, high: trait[0] === '+' } : undefined,
    }
    return Object.fromEntries(Object.entries(out).filter(([, v]) => v !== undefined)) as Filters
  }, [q])
  const t = Math.floor(useNow(120_000) / 600_000) * 600_000
  const [pages, setPages] = useState(1)
  const id = `x${JSON.stringify(filters)}${c.jump}`
  const [last, setLast] = useState(id)
  if (last !== id) {
    setLast(id)
    setPages(1)
  }
  const { data, loading } = useQuery(id, 'explore', [filters, t, 0, 24 * pages])
  const used = FIELDS.filter((k) => get(k)).length
  const country = f?.countries.find((x) => String(x.idx) === get('country'))
  const year = new Date(t).getUTCFullYear()
  return (
    <div>
      <section className="explore-top">
        <h1>Find someone</h1>
        <Search big />
        <div className="row">
          <button className="button" onClick={() => void randomPerson()}>
            <Icon name="random" size={18} />
            Random person
          </button>
          <button
            className="button"
            onClick={async () =>
              go(`post/${await call('randomPost', Math.floor(Math.random() * 2 ** 31), now())}`)
            }
          >
            <Icon name="comment" size={18} />
            Random post
          </button>
          <a className="button" href="#/second">
            <Icon name="time" size={18} />
            One second of the world
          </a>
        </div>
      </section>
      <Card title={`Filter ${PEOPLE} people`} more={used > 0 && <a href="#/explore">Clear</a>}>
        {f && (
          <div className="filters">
            <Pick
              label="Country"
              value={get('country')}
              on={(v) => set('country', v)}
              options={[...f.countries]
                .sort((a, b) => a.name.localeCompare(b.name))
                .map((x) => [String(x.idx), x.name])}
              any="Anywhere"
            />
            <Pick
              label="City"
              value={get('city')}
              on={(v) => set('city', v)}
              options={(country?.cities ?? [])
                .slice()
                .sort((a, b) => a.name.localeCompare(b.name))
                .map((x) => [String(x.idx), x.name])}
              any={country ? 'Any city' : 'Pick a country first'}
              off={!country}
            />
            <Pick
              label="Age"
              value={get('age')}
              on={(v) => set('age', v)}
              options={AGES.map((a) => [a[0], a[1]])}
              any="Any age"
            />
            <Pick
              label="Job"
              value={get('job')}
              on={(v) => set('job', v)}
              options={f.occupations.map((x) => [x, x])}
              any="Any job"
            />
            <Pick
              label="Interest"
              value={get('interest')}
              on={(v) => set('interest', v)}
              options={f.interests.map((x) => [String(x.id), x.label])}
              any="Anything"
            />
            <Pick
              label="Personality"
              value={get('trait')}
              on={(v) => set('trait', v)}
              options={f.traits
                .flatMap(
                  (x) =>
                    [
                      [`+${x.id}`, x.high],
                      [`-${x.id}`, x.low],
                    ] as [string, string][],
                )
                .sort((a, b) => a[1].localeCompare(b[1]))}
              any="Anyone"
            />
            <Pick
              label="Joined"
              value={get('joined')}
              on={(v) => set('joined', v)}
              options={Array.from({ length: year - 2008 }, (_, i) => [
                String(year - i),
                String(year - i),
              ])}
              any="Any year"
            />
            <Pick
              label="Posts"
              value={get('tier')}
              on={(v) => set('tier', v)}
              options={f.tiers.map((x) => [String(x.id), `${x.name}: ${x.about}`])}
              any="Any amount"
            />
            <Pick
              label="Order"
              value={get('sort')}
              on={(v) => set('sort', v)}
              options={[['connected', 'Most sociable first']]}
              any="Shuffled"
            />
          </div>
        )}
        {data && (
          <p className="how" data-testid="explore-how">
            <b>
              {data.population === null
                ? ''
                : `${data.estimated ? 'About ' : ''}${data.estimated ? compact(data.population) : full(data.population)} people match. `}
            </b>
            {data.exact
              ? `Read straight from the ${data.index} index; nobody was skipped.`
              : `Found by walking the ${data.index} index in shuffled order and checking ${full(data.tested)} people. These are a fair sample, not the full list.`}
          </p>
        )}
      </Card>
      {data ? (
        data.people.length ? (
          <div className="tiles">
            {data.people.map((p) => (
              <PersonTile key={p.id} card={p} />
            ))}
          </div>
        ) : (
          <Card>
            <Note>
              Nobody turned up among {full(data.tested)} candidates. Someone may still match; loosen
              a filter to find people faster.
            </Note>
          </Card>
        )
      ) : (
        <Card>
          <Skeleton rows={6} />
        </Card>
      )}
      {data && data.people.length >= 24 * pages && pages < 8 && (
        <button className="button center" disabled={loading} onClick={() => setPages(pages + 1)}>
          {loading ? 'Looking…' : 'Show more people'}
        </button>
      )}
      <Communities country={country?.idx ?? null} />
    </div>
  )
}

function Pick({
  label,
  value,
  on,
  options,
  any,
  off = false,
}: {
  label: string
  value: string
  on(v: string): void
  options: [string, string][]
  any: string
  off?: boolean
}) {
  return (
    <label className="pick">
      <span>{label}</span>
      <select aria-label={label} value={value} disabled={off} onChange={(e) => on(e.target.value)}>
        <option value="">{any}</option>
        {options.map(([v, l]) => (
          <option key={v} value={v}>
            {l}
          </option>
        ))}
      </select>
    </label>
  )
}

export function Communities({ country }: { country: number | null }) {
  const { data } = useQuery(`cm${country}`, 'communities', [country, 12])
  if (!data) return null
  return (
    <Card title="Communities">
      <ul className="communities">
        {data.map((c) => (
          <li key={c.key}>
            <a href={`#/community/${c.key}`}>
              <b>{c.name}</b>
              <small>
                {c.topic} · {compact(c.members)} members
              </small>
            </a>
          </li>
        ))}
      </ul>
    </Card>
  )
}

const ROUNDS = 14
interface Found {
  people: PersonCard[]
  scanned: number
  hits: number
  pool: number
  countries: number
  rounds: number
}

export function SearchResults() {
  const q = useRoute().path[1] ?? ''
  const [t] = useState(now)
  const [found, setFound] = useState<Found | null>(null)
  useEffect(() => {
    let on = true
    void (async () => {
      let all: Found = { people: [], scanned: 0, hits: 0, pool: 0, countries: 0, rounds: 0 }
      while (on && all.rounds < ROUNDS && all.people.length < 24) {
        const r = await call('names', q, t, 24, all.rounds)
        const have = new Set(all.people.map((p) => p.id))
        all = {
          people: [...all.people, ...r.people.filter((p) => !have.has(p.id))].slice(0, 24),
          scanned: all.scanned + r.scanned,
          hits: all.hits + r.hits,
          pool: r.pool,
          countries: r.countries,
          rounds: all.rounds + 1,
        }
        if (on) setFound(all)
      }
    })()
    return () => {
      on = false
    }
  }, [q, t])
  const looking = !found || (found.rounds < ROUNDS && found.people.length < 24)
  return (
    <div>
      <section className="explore-top">
        <h1>People called “{q}”</h1>
        <Search big />
      </section>
      {found && (
        <p className="how standalone" data-testid="search-how">
          {found.hits > 0 && (
            <>
              <b>
                Roughly{' '}
                {compact(Number(((found.hits / found.scanned) * found.pool).toPrecision(2)))} of
                them exist.
              </b>{' '}
            </>
          )}
          {looking ? 'Looking… ' : ''}Checked {full(found.scanned)} people in{' '}
          {found.countries === 1 ? 'one country' : `${found.countries} countries`} where that name
          is used. Checking everyone would take your browser more than a day.
        </p>
      )}
      {found && found.people.length > 0 && (
        <div className="tiles">
          {found.people.map((p) => (
            <PersonTile key={p.id} card={p} />
          ))}
        </div>
      )}
      {!found?.people.length &&
        (looking ? (
          <Card>
            <Skeleton rows={6} />
          </Card>
        ) : (
          <Card>
            <Note>
              Nobody in the sample has that name. Try a first name on its own, or browse by country.
            </Note>
            <a className="button" href="#/explore">
              Browse people
            </a>
          </Card>
        ))}
    </div>
  )
}
