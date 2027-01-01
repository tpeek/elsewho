import { useEffect, useState } from 'react'
import type { PostView } from '../../engine/views'
import { call } from '../client'
import { now, useClock, useNow } from '../clock'
import { useFacets, useQuery } from '../data'
import {
  ago,
  compact,
  ENDED,
  madeUp,
  full,
  localTime,
  monthText,
  plural,
  spanText,
  stamp,
} from '../format'
import { go, personHref, useRoute } from '../router'
import { useSaved } from '../saved'
import { Bars } from '../ui/charts'
import { Card, Note, PersonRow, PersonTile, SaveButton, Skeleton } from '../ui/people'
import { Avatar } from '../ui/pictures'
import { PostCard } from '../ui/post'
import { KIND, TopicRow } from '../ui/topics'

const minute = (t: number): number => Math.floor(t / 60_000) * 60_000

export function People() {
  const c = useClock()
  const live = useNow(1000)
  const t = Math.floor(useNow(5000) / 20_000) * 20_000
  const { data } = useQuery(`pp${c.jump}`, 'people', [t])
  if (!data)
    return (
      <Card>
        <Skeleton rows={8} />
      </Card>
    )
  return (
    <div>
      <h1 className="page-title">People</h1>
      <Card title="Posting this minute">
        <div className="tiles in-card">
          {data.active.map((p) => (
            <PersonTile key={p.id} card={p} />
          ))}
        </div>
      </Card>
      <div className="two">
        <Card title="Just joined">
          {data.fresh.length ? (
            data.fresh.map((x) => (
              <PersonRow
                key={x.card.id}
                card={x.card}
                note={`${ago(x.time, live)}${live - x.time > 5000 && live - x.time < 86_400_000 ? ' ago' : ''} · ${x.card.city}, ${x.card.country}`}
              />
            ))
          ) : (
            <Note>No new accounts in the last six hours.</Note>
          )}
        </Card>
        <Card title="Birthdays today">
          {data.birthdays.length ? (
            data.birthdays.map((x) => (
              <PersonRow
                key={x.card.id}
                card={x.card}
                note={`Turns ${x.age} · ${x.card.city}, ${x.card.country}`}
              />
            ))
          ) : (
            <Note>None found in today’s sample.</Note>
          )}
        </Card>
      </div>
      <Card title="Most followed in the world">
        {data.stars.length ? (
          <div className="tiles in-card">
            {data.stars.map((p) => (
              <PersonTile key={p.id} card={p} />
            ))}
          </div>
        ) : (
          <Note>Nobody is famous yet. Give it a few years.</Note>
        )}
      </Card>
      <Card title="Best-connected people" more={<a href="#/explore?sort=connected">See more</a>}>
        <Connected t={t} />
      </Card>
    </div>
  )
}
function Connected({ t }: { t: number }) {
  const { data } = useQuery('conn', 'explore', [
    { connected: true },
    Math.floor(t / 86_400_000) * 86_400_000,
    0,
    8,
  ])
  return data ? (
    <div className="tiles in-card">
      {data.people.map((p) => (
        <PersonTile key={p.id} card={p} />
      ))}
    </div>
  ) : (
    <Skeleton />
  )
}

export function Trending() {
  const c = useClock()
  const f = useFacets()
  const [country, setCountry] = useState<number | null>(null)
  const t = minute(useNow(15_000))
  const { data } = useQuery(`tr${country}.${c.jump}`, 'trending', [t, country, 16])
  const top = useQuery(`top${country}.${c.jump}`, 'top', [t, country, 10])
  return (
    <div>
      <div className="title-row">
        <h1 className="page-title">Trending</h1>
        <label className="inline">
          in{' '}
          <select
            value={country ?? ''}
            onChange={(e) => setCountry(e.target.value === '' ? null : Number(e.target.value))}
            aria-label="Country"
          >
            <option value="">the world</option>
            {f &&
              [...f.countries]
                .sort((a, b) => a.name.localeCompare(b.name))
                .map((x) => (
                  <option key={x.idx} value={x.idx}>
                    {x.name}
                  </option>
                ))}
          </select>
        </label>
      </div>
      <div className="columns wide-rail">
        <div className="feed">
          <h2 className="section">Biggest posts of the last two days</h2>
          {top.data ? (
            top.data.length ? (
              top.data.map((p) => (
                <div key={p.post.key} className="top-post">
                  {p.rising && <span className="rising">Rising fast</span>}
                  <PostCard post={p.post} />
                </div>
              ))
            ) : (
              <Card>
                <Note>Nothing has gone viral yet.</Note>
              </Card>
            )
          ) : (
            <Card>
              <Skeleton rows={5} />
            </Card>
          )}
        </div>
        <aside className="rail">
          <Card title="Topics">
            {data ? (
              data.length ? (
                data.map((x) => <TopicRow key={x.id} topic={x} />)
              ) : (
                <Note>Nothing is trending at this moment.</Note>
              )
            ) : (
              <Skeleton rows={8} />
            )}
          </Card>
          <Note>
            Hourly figures are estimates: exact posts per region times the share of people talking
            about each topic.
          </Note>
        </aside>
      </div>
    </div>
  )
}

export function Topic() {
  const id = useRoute().path[1] ?? ''
  const c = useClock()
  const t = Math.floor(useNow(60_000) / 300_000) * 300_000
  const { data } = useQuery(`tp${id}.${c.jump}`, 'topic', [id, t, 0])
  // Finding posts means reading thousands of candidates, so the heading goes first.
  const talk = useQuery(`tq${id}.${c.jump}`, data ? 'topic' : null, [id, t, 12]).data
  if (data === null)
    return (
      <Card>
        <h1>Unknown topic</h1>
        <Note>That link doesn’t match anything that happened here.</Note>
        <a className="button" href="#/trending">
          See what’s trending
        </a>
      </Card>
    )
  if (!data)
    return (
      <Card>
        <Skeleton rows={6} />
      </Card>
    )
  const x = data.topic
  return (
    <div className="narrow">
      <Card className="topic-head">
        <p className="quiet">
          {KIND[x.kind]} · {x.scope}
        </p>
        <h1>{x.name}</h1>
        <p>
          {x.blurb}.{' '}
          {x.start <= t
            ? `Started ${ago(x.start, t)}${t - x.start < 86_400_000 ? ' ago' : ''}.`
            : `Starts ${stamp(x.start)} UTC.`}
        </p>
        <p>
          <b>#{x.tag}</b> ·{' '}
          {x.perHour
            ? `about ${full(x.perHour)} posts an hour, ${x.phase}`
            : 'hardly anyone is talking about it now'}
        </p>
        {data.who && <PersonRow card={data.who} right={<SaveButton card={data.who} compact />} />}
        <Note>Everything about this is invented, including the people in the news.</Note>
      </Card>
      {talk ? (
        talk.posts.map((p) => <PostCard key={p.key} post={p} />)
      ) : (
        <Card>
          <Skeleton rows={5} />
        </Card>
      )}
      <Note>
        {!talk
          ? 'Looking for posts about this…'
          : talk.posts.length
            ? `Found by reading ${full(talk.sampled)} recent posts from the places where people are talking about it.`
            : 'No recent posts turned up in the sample.'}
      </Note>
    </div>
  )
}

export function SavedPeople() {
  const { people, recent } = useSaved()
  const t = minute(useNow(30_000))
  const ids = people.map((p) => p.id)
  const { data } = useQuery('saved', ids.length ? 'cards' : null, [ids, t])
  const rec = useQuery('recent', recent.length ? 'cards' : null, [recent, t])
  return (
    <div>
      <h1 className="page-title">Saved people</h1>
      {people.length === 0 ? (
        <Card>
          <h2>Nobody saved yet</h2>
          <Note>
            Save someone from their page and this list will tell you what they’ve been up to each
            time you return. It’s kept in this browser and nowhere else.
          </Note>
          <a className="button primary" href="#/people">
            Meet some people
          </a>
        </Card>
      ) : (
        <Card>
          {data ? (
            people.map((s) => {
              const card = data.find((x) => x.id === s.id)
              return card && <SavedRow key={s.id} id={s.id} seen={s.seen} t={t} card={card} />
            })
          ) : (
            <Skeleton rows={people.length} />
          )}
        </Card>
      )}
      {rec.data && rec.data.length > 0 && (
        <Card title="Recently viewed">
          <div className="tiles in-card">
            {rec.data.map((p) => (
              <PersonTile key={p.id} card={p} />
            ))}
          </div>
        </Card>
      )}
    </div>
  )
}
function SavedRow({
  id,
  seen,
  t,
  card,
}: {
  id: number
  seen: number
  t: number
  card: Parameters<typeof PersonRow>[0]['card']
}) {
  const { data } = useQuery(`sv${id}`, t > seen ? 'since' : null, [id, seen, t])
  const news = data
    ? [
        data.posts > 0 && plural(data.posts, 'new post'),
        data.friends > 0 && plural(data.friends, 'new friend'),
        data.lost > 0 && `${plural(data.lost, 'friend')} fewer`,
        data.back > 0 && `made up with ${plural(data.back, 'friend')}`,
        ...data.events,
      ]
        .filter(Boolean)
        .join(' · ')
    : ''
  return (
    <PersonRow
      card={card}
      size={56}
      note={
        <>
          {card.line} · {card.city}
          <br />
          <span className={news ? 'news' : ''}>
            {news ||
              `Nothing new since you visited ${ago(seen, t)}${t - seen >= 5000 && t - seen < 86_400_000 ? ' ago' : ''}`}
          </span>
        </>
      }
      right={<SaveButton card={card} compact />}
    />
  )
}

export function Between() {
  const r = useRoute()
  const [a, b] = [Number(r.path[1]), Number(r.path[2])]
  const t = Math.floor(useNow(600_000) / 3_600_000) * 3_600_000
  const cards = useQuery(`bt${a}.${b}`, 'cards', [[a, b], t])
  const { data, error } = useQuery(`b${a}.${b}`, 'mutual', [a, b, t])
  if (error)
    return (
      <Card>
        <Note>{error}</Note>
      </Card>
    )
  if (!data || !cards.data || cards.data.length < 2)
    return (
      <Card>
        <Skeleton rows={6} />
      </Card>
    )
  const [x, y] = cards.data
  const how =
    data.tie === 'family' || data.tie === 'chance' || !data.tie
      ? ''
      : data.tie === 'neighbour'
        ? `, ${data.label}`
        : `, through ${data.label}`
  return (
    <div>
      <h1 className="page-title">
        {x.name} and {y.name}
      </h1>
      <Card className="between">
        <div>
          <a href={personHref(x.id)}>
            <Avatar spec={x.avatar} size={96} />
            <b>{x.name}</b>
          </a>
          <a href={personHref(y.id)}>
            <Avatar spec={y.avatar} size={96} />
            <b>{y.name}</b>
          </a>
        </div>
        <p>
          {data.tie === 'family' && `${y.first} is ${x.first}’s ${data.label}. `}
          {data.end && !data.friends
            ? `Friends on Elsewho ${spanText(data.since, data.until!)}${how}. They ${ENDED[data.end]}.`
            : data.friends
              ? `Friends on Elsewho since ${monthText(data.since)}${how}.`
              : 'Not friends with each other.'}{' '}
          {data.again && `They ${madeUp(data.until!, data.again)}. `}
          {plural(data.people.length, 'mutual friend')}.
        </p>
      </Card>
      <Card title="Mutual friends">
        <div className="people-grid">
          {data.people.map((p) => (
            <PersonRow key={p.id} card={p} size={56} />
          ))}
        </div>
        {!data.people.length && <Note>They have no friends in common.</Note>}
      </Card>
    </div>
  )
}

export function Community() {
  const key = useRoute().path[1] ?? ''
  const t = Math.floor(useNow(600_000) / 3_600_000) * 3_600_000
  const [n, setN] = useState(24)
  const { data } = useQuery(`c${key}`, 'community', [key, t, 0, n])
  if (data === null)
    return (
      <Card>
        <h1>No such community</h1>
        <a className="button" href="#/explore">
          Browse communities
        </a>
      </Card>
    )
  if (!data)
    return (
      <Card>
        <Skeleton rows={6} />
      </Card>
    )
  return (
    <div>
      <Card className="topic-head">
        <p className="quiet">
          {data.scope} community · {data.topic}
        </p>
        <h1>{data.name}</h1>
        <p>
          {full(data.members)} members. Everyone listed has this community on their own profile.
        </p>
      </Card>
      <div className="tiles">
        {data.people.map((p) => (
          <PersonTile key={p.id} card={p} />
        ))}
      </div>
      <button className="button center" onClick={() => setN(n + 48)}>
        Show more members
      </button>
      {data.related.length > 0 && (
        <Card title={`More about ${data.topic.toLowerCase()}`}>
          <ul className="communities">
            {data.related.map((c) => (
              <li key={c.key}>
                <a href={`#/community/${c.key}`}>
                  <b>{c.name}</b>
                  <small>{compact(c.members)} members</small>
                </a>
              </li>
            ))}
          </ul>
        </Card>
      )}
    </div>
  )
}

export function Country() {
  const f = useFacets()
  const code = useRoute().path[1] ?? ''
  const c = f?.countries.find((x) => x.code === code)
  const t = minute(useNow(30_000))
  const { data } = useQuery(`co${code}`, c ? 'country' : null, [c?.idx ?? 0, t])
  const feed = useQuery(`cf${code}`, c ? 'feed' : null, [t, t, 6, c?.idx ?? 0])
  if (f && !c)
    return (
      <Card>
        <h1>No such country</h1>
        <a className="button" href="#/map">
          Back to the map
        </a>
      </Card>
    )
  if (!c || !data)
    return (
      <Card>
        <Skeleton rows={6} />
      </Card>
    )
  return (
    <div>
      <Card className="topic-head">
        <p className="quiet">Most people here write in {data.language}</p>
        <h1>{data.name}</h1>
        <p>
          {full(data.members)} members today, of {full(data.population)} who will ever join.{' '}
          <a href={`#/explore?country=${c.idx}`}>Browse them</a>
        </p>
      </Card>
      <div className="columns wide-rail">
        <div className="feed">
          {feed.data ? (
            feed.data.posts.map((p) => <PostCard key={p.key} post={p} />)
          ) : (
            <Card>
              <Skeleton rows={5} />
            </Card>
          )}
        </div>
        <aside className="rail">
          <Card title="Cities">
            <ul className="plain">
              {data.cities.map((x) => (
                <li key={x.idx}>
                  <a href={`#/explore?country=${c.idx}&city=${x.idx}`}>
                    <b>{x.name}</b>
                    <small>
                      {localTime(t, x.offset)} · {x.temp}°,{' '}
                      {
                        (
                          {
                            sunny: 'clear',
                            cloudy: 'cloudy',
                            rain: 'rain',
                            storm: 'storms',
                            snow: 'snow',
                            fog: 'fog',
                            windy: 'windy',
                          } as Record<string, string>
                        )[x.sky]
                      }{' '}
                      · {compact(x.people)} people
                    </small>
                  </a>
                </li>
              ))}
            </ul>
          </Card>
          {data.stars.length > 0 && (
            <Card title="Public figures">
              {data.stars.map((p) => (
                <PersonRow
                  key={p.id}
                  card={p}
                  note={`${p.line} · ${compact(p.followers)} followers`}
                />
              ))}
            </Card>
          )}
        </aside>
      </div>
    </div>
  )
}

/** Every post made in one second of the world, listed from the first to the last. */
export function Second() {
  const r = useRoute()
  const at = Date.parse(r.path[1] ?? '')
  const [start] = useState(() => Math.floor(now() / 1000) * 1000 - 60_000)
  const t = Number.isNaN(at) ? start : Math.floor(at / 1000) * 1000
  const [page, setPage] = useState(0)
  const [data, setData] = useState<{
    total: number
    posts: PostView[]
    perCountry: { name: string; posts: number }[]
  } | null>(null)
  useEffect(() => setPage(0), [t])
  useEffect(() => {
    let on = true
    setData(null)
    void call('second', t, page * 20, 20).then((d) => {
      if (on) setData(d)
    })
    return () => {
      on = false
    }
  }, [t, page])
  const future = t > now()
  const jump = (ms: number) => go(`second/${new Date(t + ms).toISOString().slice(0, 19)}Z`)
  const last = data ? Math.max(0, Math.ceil(data.total / 20) - 1) : 0
  return (
    <div>
      <Card className="topic-head">
        <p className="quiet">One second of the world</p>
        <h1>{stamp(t)} UTC</h1>
        {future ? (
          <Note>That second hasn’t happened yet.</Note>
        ) : (
          <p>
            {data ? (
              <>
                <b data-testid="second-total">{full(data.total)}</b> posts were made in this second.
                All of them are here, on {full(last + 1)} pages, and each is on its author’s own
                timeline too.
              </>
            ) : (
              'Counting…'
            )}
          </p>
        )}
        <div className="row">
          <button className="button" onClick={() => jump(-3_600_000)}>
            An hour earlier
          </button>
          <button className="button" onClick={() => jump(-1000)}>
            Previous second
          </button>
          <button className="button" disabled={t + 1000 > now()} onClick={() => jump(1000)}>
            Next second
          </button>
        </div>
      </Card>
      {data && !future && (
        <div className="columns wide-rail">
          <div className="feed">
            {data.posts.map((p) => (
              <PostCard key={p.key} post={p} />
            ))}
            <div className="row pager">
              <button
                className="button"
                disabled={page === 0}
                onClick={() => {
                  setPage(page - 1)
                  scrollTo(0, 0)
                }}
              >
                Previous
              </button>
              <label>
                Page{' '}
                <input
                  type="number"
                  min={1}
                  max={last + 1}
                  value={page + 1}
                  onChange={(e) => setPage(Math.min(last, Math.max(0, Number(e.target.value) - 1)))}
                />{' '}
                of {full(last + 1)}
              </label>
              <button
                className="button"
                disabled={page >= last}
                onClick={() => {
                  setPage(page + 1)
                  scrollTo(0, 0)
                }}
              >
                Next
              </button>
            </div>
          </div>
          <aside className="rail">
            <Card>
              <Bars
                label="Where they came from"
                unit="posts"
                rows={data.perCountry.map((x) => ({ key: x.name, label: x.name, value: x.posts }))}
              />
            </Card>
          </aside>
        </div>
      )}
    </div>
  )
}
