import { useEffect, useRef, useState } from 'react'
import type { BenchKind, BenchResult } from '../../engine/bench'
import { call, calls, timings } from '../client'
import { now, useClock, useNow } from '../clock'
import { useFacets, useQuery } from '../data'
import { bytes, compact, full } from '../format'
import { POPULATION } from '../../engine/config'
import { Bars, LineChart, Stat } from '../ui/charts'
import { Card, Note, Skeleton } from '../ui/people'
import { Digits } from '../ui/digits'
import { drawnCount } from '../ui/pictures'
import { TopicRow } from '../ui/topics'
import { rendered } from '../ui/virtual'
import { sinceOpened, useTotals } from '../world'

const hour = (t: number): string =>
  new Date(t).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'UTC' })
const day = (t: number): string =>
  new Date(t).toLocaleDateString('en-GB', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    timeZone: 'UTC',
  })
const month = (t: number): string =>
  new Date(t).toLocaleDateString('en-GB', { month: 'short', year: 'numeric', timeZone: 'UTC' })

export function Statistics() {
  const c = useClock()
  const f = useFacets()
  const totals = useTotals(250)
  const [country, setCountry] = useState<number | null>(null)
  const [span, setSpan] = useState<'day' | 'week' | 'years'>('day')
  const slow = useNow(5000)
  const t = Math.floor(slow / 60_000) * 60_000
  const by = useQuery(`bd${c.jump}`, 'breakdown', [t])
  const series = useQuery(`se${span}${country}${c.jump}`, 'series', [
    Math.floor(slow / 600_000) * 600_000,
    span,
    country,
  ])
  const people = useQuery(`de${c.jump}`, 'demographics', [Math.floor(slow / 3_600_000) * 3_600_000])
  const topics = useQuery(`st${c.jump}`, 'trending', [t, null, 5])
  const p = totals?.pulse
  return (
    <div>
      <h1 className="page-title">Statistics</h1>
      <Card className="headline">
        <p className="quiet">Posts since March 2009</p>
        <p className="hero-number">{totals ? <Digits text={full(totals.posts)} /> : '…'}</p>
        <p>
          Every one has a number, an author and a page.{' '}
          <button
            className="text-button"
            onClick={async () => {
              if (totals)
                location.hash = `#/post/${await call('bySerial', 1 + Math.floor(Math.random() * totals.posts))}`
            }}
          >
            Open one at random
          </button>
        </p>
      </Card>
      <div className="stats">
        <Stat
          label="People"
          value={full(POPULATION)}
          kind="exact"
          note={totals ? `${full(totals.members)} have joined so far` : ''}
        />
        <Stat
          label="Online now"
          value={p ? compact(p.online) : '…'}
          kind="estimate"
          note="from each person’s own daily rhythm"
        />
        <Stat
          label="Posts a second"
          value={p ? full(p.postRate) : '…'}
          kind="exact"
          note="average over the last minute"
        />
        <Stat
          label="Comments a second"
          value={p ? full(p.engagedRate.comments) : '…'}
          kind="estimate"
          note="posts × a measured average"
        />
        <Stat
          label="Reactions a second"
          value={p ? full(p.engagedRate.reactions) : '…'}
          kind="estimate"
          note="posts × a measured average"
        />
        <Stat
          label="Posting on a day like today"
          value={people.data ? compact(people.data.dailyPosters) : '…'}
          kind="estimate"
          note="people who post at least once"
        />
      </div>
      <Card
        title="Activity over time"
        more={
          <span className="controls">
            <select
              aria-label="Period"
              value={span}
              onChange={(e) => setSpan(e.target.value as typeof span)}
            >
              <option value="day">Last 24 hours</option>
              <option value="week">Last 7 days</option>
              <option value="years">Since 2009</option>
            </select>
            <select
              aria-label="Country"
              value={country ?? ''}
              onChange={(e) => setCountry(e.target.value === '' ? null : Number(e.target.value))}
            >
              <option value="">Whole world</option>
              {f &&
                [...f.countries]
                  .sort((a, b) => a.name.localeCompare(b.name))
                  .map((x) => (
                    <option key={x.idx} value={x.idx}>
                      {x.name}
                    </option>
                  ))}
            </select>
          </span>
        }
      >
        {series.data ? (
          <LineChart
            data={series.data}
            label="Posts a second"
            unit="posts a second"
            x={span === 'day' ? hour : span === 'week' ? day : month}
          />
        ) : (
          <Skeleton rows={5} />
        )}
        <Note>
          {span === 'day' ? 'Times are UTC. ' : ''}Each point is an exact count divided by the
          length of its interval.
        </Note>
      </Card>
      {by.data ? (
        <div className="two">
          <Card>
            <Bars
              label="Most active countries"
              unit="posts a second"
              rows={by.data.countries.slice(0, 12).map((r) => ({
                key: r.key,
                label: r.label,
                value: r.rate,
                href: `#/country/${r.key}`,
              }))}
            />
          </Card>
          <Card>
            <Bars
              label="Languages people write in"
              unit="posts a second"
              rows={by.data.languages
                .slice(0, 12)
                .map((r) => ({ key: r.key, label: r.label, value: r.rate }))}
            />
          </Card>
          <Card>
            <Bars
              label="Posts a second by time zone"
              unit="posts a second"
              rows={by.data.zones.map((r) => ({ key: r.key, label: r.label, value: r.rate }))}
            />
          </Card>
          <div>
            {people.data && (
              <Card>
                <Bars
                  label="Age of members"
                  unit="people"
                  rows={people.data.ages.map((a) => ({
                    key: a.label,
                    label: a.label,
                    value: a.members,
                  }))}
                />
              </Card>
            )}
            {people.data && (
              <Card>
                <Bars
                  label="How often people post"
                  unit="people"
                  rows={people.data.tiers.map((x) => ({
                    key: x.label,
                    label: x.label,
                    value: x.members,
                    title: `${x.about}. ${compact(x.members)} people`,
                  }))}
                />
                <Note>{loud(people.data.tiers)}</Note>
              </Card>
            )}
            <Card title="Trending topics" more={<a href="#/trending">See all</a>}>
              {topics.data ? (
                topics.data.map((x) => <TopicRow key={x.id} topic={x} />)
              ) : (
                <Skeleton />
              )}
            </Card>
          </div>
        </div>
      ) : (
        <Card>
          <Skeleton rows={8} />
        </Card>
      )}
      <EngineRoom />
      <Bench />
    </div>
  )
}
function loud(tiers: { label: string; members: number; posts: number }[]): string {
  const all = tiers.reduce((a, x) => a + x.members, 0)
  const top = [...tiers].sort((a, b) => b.posts / b.members - a.posts / a.members).slice(0, 2)
  return `The ${top.map((x) => x.label.toLowerCase()).join(' and ')} groups are ${((100 * top.reduce((a, x) => a + x.members, 0)) / all).toFixed(1)}% of members and write ${(100 * top.reduce((a, x) => a + x.posts, 0)).toFixed(0)}% of posts.`
}

/* ----------------------------------------------- simulated versus measured */

const LABEL: Record<string, string> = {
  person: 'Open a profile',
  feed: 'A page of the feed',
  live: 'New posts',
  post: 'Open a post',
  timeline: 'A page of a timeline',
  comments: 'Comments on a post',
  reactors: 'Who reacted',
  friends: 'A page of friends',
  pulse: 'World totals',
  explore: 'Search with filters',
  trending: 'Trending topics',
  breakdown: 'Totals for every country',
  series: 'Activity chart',
  demographics: 'Ages and habits',
  storage: 'Storage estimate',
  facets: 'Countries and cities',
  suggested: 'Friends of friends',
  mutual: 'Friends in common',
  years: 'Posts by year',
  since: 'News since a visit',
  cards: 'Several people',
  top: 'Biggest posts',
  topic: 'Open a topic',
  people: 'The People page',
  story: 'A life story',
  second: 'One second of posts',
  flashes: 'Sparks on the map',
  random: 'Random person',
  names: 'Search by name',
  country: 'Open a country',
  growth: 'Growth chart',
  world: 'World settings',
  communities: 'List of communities',
  community: 'Open a community',
  bySerial: 'Find a post by number',
  followers: 'List of followers',
  postTime: 'When a post happens',
  randomPost: 'Random post',
}

function EngineRoom() {
  const t = useNow(1000)
  const [caches, setCaches] = useState<
    { name: string; size: number; limit: number; made: number }[]
  >([])
  const store = useQuery('store', 'storage', [Math.floor(t / 60_000) * 60_000])
  useEffect(() => {
    void call('engine').then((e) => setCaches(e.caches))
  }, [t])
  const totals = useTotals(500)
  const made = (n: string) => caches.find((x) => x.name === n)?.made ?? 0
  const held = caches.reduce((a, x) => a + x.size, 0)
  const limit = caches.reduce((a, x) => a + x.limit, 0)
  const from = sinceOpened()
  const passed = totals && from ? Math.max(0, totals.posts - from.posts) : 0
  const heap = (performance as unknown as { memory?: { usedJSHeapSize: number } }).memory
    ?.usedJSHeapSize
  const drawn = drawnCount()
  return (
    <>
      <h2 className="section">What your browser is really doing</h2>
      <Card>
        <Note>
          The world above is simulated: it can be counted and opened anywhere, but almost none of it
          has been worked out. These are the three stages, since you opened the page.
        </Note>
        <div className="stages" data-testid="stages">
          <Stat label="Simulated" value={full(passed)} note="posts that happened in the world" />
          <Stat
            label="Materialized"
            value={full(made('posts'))}
            note="posts your browser wrote out in full"
          />
          <Stat
            label="Rendered"
            value={full(rendered.most)}
            note={`posts on the page at once, at most (${rendered.posts} now)`}
          />
        </div>
      </Card>
      <div className="two">
        <Card title="Measured on this device">
          <table className="plain-table">
            <thead>
              <tr>
                <th>Request</th>
                <th>Calls</th>
                <th>Mean</th>
                <th>95th</th>
              </tr>
            </thead>
            <tbody>
              {timings()
                .filter((x) => x.method !== 'engine')
                .slice(0, 10)
                .map((x) => (
                  <tr key={x.method}>
                    <td>{LABEL[x.method] ?? x.method}</td>
                    <td>{x.count}</td>
                    <td>{x.mean.toFixed(1)} ms</td>
                    <td>{x.p95.toFixed(1)} ms</td>
                  </tr>
                ))}
            </tbody>
          </table>
          <Note>
            {full(calls())} requests so far, each timed inside the engine’s worker. Up to 200 are
            kept per kind.
          </Note>
        </Card>
        <Card title="Memory">
          <dl className="details">
            <dt>Profiles worked out</dt>
            <dd>{full(made('life histories'))}</dd>
            <dt>Objects held now</dt>
            <dd>
              {full(held)} of at most {full(limit)}
            </dd>
            <dt>Portraits drawn</dt>
            <dd>{full(drawn.faces)}</dd>
            <dt>Pictures drawn</dt>
            <dd>{full(drawn.scenes)}</dd>
            <dt>Page memory</dt>
            <dd>{heap ? bytes(heap) : 'Not reported by this browser'}</dd>
          </dl>
          <details>
            <summary>Every cache</summary>
            <table className="plain-table">
              <tbody>
                {caches.map((x) => (
                  <tr key={x.name}>
                    <td>{x.name}</td>
                    <td>
                      {full(x.size)} / {full(x.limit)}
                    </td>
                    <td>{full(x.made)} made</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </details>
        </Card>
      </div>
      {store.data && (
        <Card title="Storage avoided">
          <p>
            A normal database would need about <b>{bytes(store.data.total)}</b> for this world.
            Elsewho stores your saved people and nothing else.
          </p>
          <table className="plain-table">
            <thead>
              <tr>
                <th>Kept as rows</th>
                <th>Rows</th>
                <th>Assumed size</th>
                <th>Total</th>
              </tr>
            </thead>
            <tbody>
              {store.data.rows.map((r) => (
                <tr key={r.label}>
                  <td>{r.label}</td>
                  <td>{compact(r.count)}</td>
                  <td>{full(r.bytes)} bytes</td>
                  <td>{bytes(r.count * r.bytes)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <Note>
            An estimate from those assumed row sizes, without pictures, indexes or backups.
          </Note>
        </Card>
      )}
    </>
  )
}

/* --------------------------------------------------------------- benchmark */

const KINDS: [BenchKind, string, string][] = [
  ['events', 'Post events', 'who and when, from an address'],
  ['posts', 'Written posts', 'full text and pictures chosen'],
  ['profiles', 'Life histories', 'family, jobs, homes, education'],
  ['friends', 'Friend lists', 'every friend with a start date'],
  ['engagement', 'Reactions and comments', 'all responses to one post'],
  ['avatars', 'Portraits', 'drawn as SVG'],
  ['pictures', 'Pictures', 'drawn as SVG'],
]
function Bench() {
  const [state, setState] = useState<'idle' | 'running' | 'done'>('idle')
  const [results, setResults] = useState<
    Partial<Record<BenchKind, { made: number; rate: number }>>
  >({})
  const [used, setUsed] = useState(1)
  const live = useRef<Worker[]>([])
  const cores = Math.max(1, Math.min(4, Math.floor((navigator.hardwareConcurrency || 2) / 2)))
  const stop = () => {
    live.current.forEach((w) => w.terminate())
    live.current = []
  }
  useEffect(() => stop, [])
  const run = (n: number) => {
    stop()
    setUsed(n)
    setResults({})
    setState('running')
    let open = n
    for (let i = 0; i < n; i++) {
      const w = new Worker(new URL('../../worker/bench.worker.ts', import.meta.url), {
        type: 'module',
      })
      live.current.push(w)
      w.onmessage = (e: MessageEvent<BenchResult | null>) => {
        const r = e.data
        if (!r) {
          w.terminate()
          if (--open === 0) setState('done')
          return
        }
        setResults((old) => ({
          ...old,
          [r.kind]: {
            made: (old[r.kind]?.made ?? 0) + r.made,
            rate: (old[r.kind]?.rate ?? 0) + (r.made / r.ms) * 1000,
          },
        }))
      }
      w.onerror = () => {
        stop()
        setState('idle')
      }
      w.postMessage({ kinds: KINDS.map((k) => k[0]), ms: 900, time: now(), salt: i * 1000 + 1 })
    }
  }
  const made = Object.values(results).reduce((a, r) => a + r.made, 0)
  return (
    <Card title="Benchmark" className="bench">
      <Note>
        Makes as many real objects as it can for about eight seconds, then throws them away. This
        measures your device, not the world.
      </Note>
      <div className="row">
        <button className="button primary" disabled={state === 'running'} onClick={() => run(1)}>
          {state === 'running' ? 'Running…' : 'Run on one core'}
        </button>
        {cores > 1 && (
          <button className="button" disabled={state === 'running'} onClick={() => run(cores)}>
            Run on {cores} cores
          </button>
        )}
      </div>
      {state !== 'idle' && (
        <table className="plain-table" data-testid="bench">
          <thead>
            <tr>
              <th>Object</th>
              <th>Made</th>
              <th>Each second</th>
            </tr>
          </thead>
          <tbody>
            {KINDS.map(([k, l, about]) => (
              <tr key={k}>
                <td>
                  {l}
                  <small>{about}</small>
                </td>
                <td>{results[k] ? full(results[k].made) : '…'}</td>
                <td>{results[k] ? full(results[k].rate) : '…'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      {state === 'done' && (
        <Note>
          {full(made)} objects made on {used === 1 ? 'one core' : `${used} cores`} and discarded.
          Rates include starting from empty caches, and vary with whatever else your device is
          doing.
        </Note>
      )}
    </Card>
  )
}
