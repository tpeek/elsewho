import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import type { PersonView, PostView } from '../../engine/views'
import { call } from '../client'
import { clock, now, useClock, useNow } from '../clock'
import { useQuery } from '../data'
import {
  ago,
  capital,
  compact,
  dayText,
  ENDED,
  full,
  localTime,
  madeUp,
  monthText,
  plural,
  spanText,
} from '../format'
import { go, personHref, postHref, useRoute } from '../router'
import { saved, useSaved } from '../saved'
import { Icon } from '../ui/icons'
import { Card, Note, PersonRow, SaveButton, Skeleton, Star } from '../ui/people'
import { Avatar, Picture } from '../ui/pictures'
import { milestoneInfo, PostCard, ShareButton } from '../ui/post'
import { VirtualList } from '../ui/virtual'
import { randomPerson } from '../shell'

const TABS: [string, string][] = [
  ['', 'Timeline'],
  ['about', 'About'],
  ['friends', 'Friends'],
  ['photos', 'Photos'],
  ['life', 'Life story'],
]

export function Person() {
  const route = useRoute()
  const id = Number(route.path[1])
  const tab = route.path[2] ?? ''
  const c = useClock()
  const t = Math.floor(useNow(c.speed > 1 ? 2500 : 30_000) / 30_000) * 30_000
  const { data: p, error } = useQuery(`p${id}`, 'person', [id, t])
  const mine = useSaved().people.find((x) => x.id === id)
  const seen = useMemo(() => mine?.seen, [id]) // eslint-disable-line react-hooks/exhaustive-deps
  const name = p?.card.name
  useEffect(() => {
    if (name) {
      document.title = `${name} · Elsewho`
      saved.visit(id, now())
    }
  }, [id, name])
  if (error)
    return (
      <Card>
        <h1>No such person</h1>
        <Note>{error}</Note>
        <button className="button primary" onClick={() => void randomPerson()}>
          Meet someone at random
        </button>
      </Card>
    )
  if (!p)
    return (
      <Card>
        <Skeleton rows={8} />
      </Card>
    )
  return (
    <div className="profile">
      <section className="card hero">
        <Picture spec={p.cover} wide className="cover" />
        <div className="hero-row">
          <Avatar spec={p.card.avatar} size={148} online={p.card.online} ring />
          <div className="hero-name">
            <h1>
              {p.card.name}
              {p.card.followers > 0 && <Star />}
            </h1>
            <p>
              {p.occupation.title}
              {p.occupation.place && ` · ${p.occupation.place}`}
            </p>
            <p className="quiet">
              {p.card.followers > 0 && (
                <>
                  <a href={`${personHref(id)}/followers`}>{compact(p.card.followers)} followers</a>{' '}
                  ·{' '}
                </>
              )}
              <a href={`${personHref(id)}/friends`}>{plural(p.friendCount, 'friend')}</a> ·{' '}
              <Presence p={p} />
            </p>
          </div>
          <div className="hero-actions">
            <SaveButton card={p.card} />
            <ShareButton path={`person/${id}`} label />
          </div>
        </div>
        <nav className="subtabs" aria-label={`${p.card.first}’s pages`}>
          {TABS.map(([k, l]) => (
            <a
              key={k}
              href={`${personHref(id)}${k && `/${k}`}`}
              aria-current={tab === k ? 'page' : undefined}
            >
              {l}
            </a>
          ))}
        </nav>
      </section>
      {!p.card.joined && <NotYet p={p} />}
      {p.card.joined && seen !== undefined && !tab && <Since id={id} from={seen} t={t} />}
      {tab === 'about' ? (
        <About p={p} />
      ) : tab === 'friends' ? (
        <Friends p={p} t={t} />
      ) : tab === 'followers' ? (
        <Followers p={p} t={t} />
      ) : tab === 'photos' ? (
        <Photos p={p} t={t} />
      ) : tab === 'life' ? (
        <Life p={p} t={t} />
      ) : (
        <div className="profile-body">
          <div className="profile-side">
            <Intro p={p} />
            <FriendsCard p={p} />
            <MutualCard p={p} t={t} />
          </div>
          {p.card.joined && <Timeline p={p} />}
        </div>
      )}
    </div>
  )
}

function Presence({ p }: { p: PersonView }) {
  const t = useNow(10_000)
  if (p.card.online) return <span className="on-now">Active now</span>
  if (p.lastSeen)
    return (
      <>
        Active{' '}
        {t - p.lastSeen < 86_400_000
          ? `${ago(p.lastSeen, t)} ago`.replace('just now ago', 'just now')
          : `on ${ago(p.lastSeen, t)}`}
      </>
    )
  return <>{p.card.joined ? 'Rarely here' : 'Not a member yet'}</>
}

function NotYet({ p }: { p: PersonView }) {
  return (
    <Card>
      <h2>{p.card.first} hasn’t joined yet</h2>
      <Note>
        At the moment you’re viewing, this account doesn’t exist. {p.card.first} joins Elsewho on{' '}
        {dayText(p.joinedDay)}.
      </Note>
      <button className="button primary" onClick={() => clock.goTo((p.joinedDay + 1) * 86_400_000)}>
        Go to that day
      </button>
    </Card>
  )
}

function Since({ id, from, t }: { id: number; from: number; t: number }) {
  const { data } = useQuery(`since${id}`, t - from > 3_600_000 ? 'since' : null, [id, from, t])
  const near = useNow(60_000)
  if (!data) return null
  const bits = [
    data.posts && plural(data.posts, 'new post'),
    data.friends > 0 && plural(data.friends, 'new friend'),
    data.lost > 0 && `${plural(data.lost, 'friend')} fewer`,
    data.back > 0 && `made up with ${plural(data.back, 'friend')}`,
    ...data.events,
  ].filter(Boolean) as string[]
  return (
    <Card className="since">
      <p>
        <b>Since you were last here</b> ({ago(from, near)}
        {near - from < 86_400_000 ? ' ago' : ''}): {bits.length ? bits.join('. ') : 'nothing new'}.
      </p>
    </Card>
  )
}

const Fact = ({ icon, children }: { icon: string; children: ReactNode }) => (
  <li>
    <Icon name={icon} size={19} />
    <span>{children}</span>
  </li>
)

function Intro({ p }: { p: PersonView }) {
  const t = useNow(15_000)
  return (
    <Card title="Intro">
      {p.bio && (
        <p className="bio" dir="auto">
          {p.bio}
        </p>
      )}
      <ul className="facts">
        <Fact icon="work">
          {p.occupation.title}
          {p.occupation.place && ` at ${p.occupation.place}`}
        </Fact>
        {p.education.slice(0, 2).map((e) => (
          <Fact key={e.name} icon="study">
            {e.name}, <span className="quiet">{e.detail.toLowerCase()}</span>
          </Fact>
        ))}
        <Fact icon="pin">
          Lives in{' '}
          <a href={`#/explore?city=${p.city.idx}&country=${p.city.countryIdx}`}>
            {p.city.name}, {p.city.country}
          </a>
        </Fact>
        {p.home.city !== p.city.name && (
          <Fact icon="home">
            From {p.home.city}, {p.home.country}
          </Fact>
        )}
        <Fact icon="heart">
          {p.relationship?.partnerName ? (
            <>
              {p.relationship.status === 'In a relationship'
                ? 'With'
                : p.relationship.status === 'Engaged'
                  ? 'Engaged to'
                  : 'Married to'}{' '}
              {p.relationship.partner ? (
                <a href={personHref(p.relationship.partner.id)}>{p.relationship.partnerName}</a>
              ) : (
                p.relationship.partnerName
              )}
            </>
          ) : (
            p.relationship?.status
          )}
        </Fact>
        {p.pets.length > 0 && <Fact icon="paw">{p.pets.join(' and ')}</Fact>}
        <Fact icon="time">{localTime(t, p.offset)} there now</Fact>
        <Fact icon="flag">Joined {monthText(p.joinedDay)}</Fact>
      </ul>
      {p.interests.length > 0 && (
        <p className="chips">
          {p.interests.map((i) => (
            <a key={i.id} href={`#/explore?interest=${i.id}`}>
              {i.label}
            </a>
          ))}
        </p>
      )}
    </Card>
  )
}

function FriendsCard({ p }: { p: PersonView }) {
  if (!p.friends.length) return null
  return (
    <Card
      title="Friends"
      more={<a href={`${personHref(p.card.id)}/friends`}>All {full(p.friendCount)}</a>}
    >
      <div className="friend-grid">
        {p.friends.map((f) => (
          <a key={f.id} href={personHref(f.id)}>
            <Avatar spec={f.avatar} size={84} />
            <span>{f.name}</span>
          </a>
        ))}
      </div>
    </Card>
  )
}

/** Friends shared with someone the visitor has saved or just looked at. */
function MutualCard({ p, t }: { p: PersonView; t: number }) {
  const s = useSaved()
  const other = [...s.people.map((x) => x.id), ...s.recent].find((x) => x !== p.card.id)
  const who = useQuery(`mc${other}`, other && p.card.joined ? 'cards' : null, [[other ?? 1], t])
  const { data } = useQuery(`m${p.card.id}.${other}`, other && p.card.joined ? 'mutual' : null, [
    p.card.id,
    other ?? 1,
    t,
  ])
  const card = who.data?.[0]
  if (!data || !card || (!data.tie && !data.people.length)) return null
  return (
    <Card title={`In common with ${card.first}`}>
      {data.tie && (
        <Note>
          {p.card.first} and <a href={personHref(card.id)}>{card.name}</a>{' '}
          {data.end && !data.friends
            ? `were friends until ${monthText(data.until!)}. They ${ENDED[data.end]}.`
            : `have been friends since ${monthText(data.since)}.`}
          {data.again && ` They ${madeUp(data.until!, data.again)}.`}
        </Note>
      )}
      {data.people.slice(0, 5).map((x) => (
        <PersonRow key={x.id} card={x} />
      ))}
      {data.people.length > 0 && (
        <a className="text-button" href={`#/between/${p.card.id}/${card.id}`}>
          {plural(data.people.length, 'mutual friend')}
        </a>
      )}
    </Card>
  )
}

const keyOf = (x: PostView): string => x.key

function Timeline({ p }: { p: PersonView }) {
  const id = p.card.id
  const c = useClock()
  const [from, setFrom] = useState<number | null>(null)
  const [posts, setPosts] = useState<PostView[] | null>(null)
  const [cursor, setCursor] = useState<number | null>(null)
  const busy = useRef(false)
  const token = `${id}.${c.jump}.${from}`
  const current = useRef(token)
  current.current = token
  const years = useQuery(`y${id}.${c.jump}`, 'years', [
    id,
    Math.floor(now() / 3_600_000) * 3_600_000,
  ])

  useEffect(() => {
    setPosts(null)
    const t = now()
    void call('timeline', id, t, Math.min(from ?? t, t), 10, false).then((r) => {
      if (current.current !== token) return
      setPosts(r.posts)
      setCursor(r.cursor)
    })
  }, [id, from, token])

  // New posts by this person arrive while you watch.
  const tick = useNow(c.speed > 1 ? 1500 : 10_000)
  useEffect(() => {
    if (from !== null || !posts) return
    void call('timeline', id, tick, tick, 5, false).then((r) => {
      if (current.current !== token) return
      setPosts((old) => {
        if (!old) return old
        const have = new Set(old.map(keyOf))
        const add = r.posts.filter((x) => !have.has(x.key))
        return add.length ? [...add, ...old] : old
      })
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tick])

  const more = () => {
    if (busy.current || cursor === null || !posts) return
    busy.current = true
    void call('timeline', id, now(), cursor, 12, false).then((r) => {
      busy.current = false
      if (current.current !== token) return
      setPosts((old) => {
        const have = new Set(old?.map(keyOf))
        return [...(old ?? []), ...r.posts.filter((x) => !have.has(x.key))]
      })
      setCursor(r.cursor)
    })
  }
  return (
    <div className="feed">
      {years.data && years.data.length > 1 && p.postCount > 0 && (
        <div className="feed-bar">
          <label>
            Posts from{' '}
            <select
              value={from ?? ''}
              onChange={(e) => setFrom(e.target.value ? Number(e.target.value) : null)}
              aria-label="Year"
            >
              <option value="">any year, newest first</option>
              {years.data.map((y) => (
                <option key={y.year} value={Date.UTC(y.year + 1, 0, 1)}>
                  {y.year} ({full(y.posts)})
                </option>
              ))}
            </select>
          </label>
          <span className="quiet">{plural(p.postCount, 'post')} in all</span>
        </div>
      )}
      {posts === null ? (
        <Card>
          <Skeleton rows={5} />
        </Card>
      ) : posts.length === 0 ? (
        <Card>
          <Note>
            {p.posting.perDay === 0
              ? `${p.card.first} reads, reacts and never posts.`
              : `${p.card.first} hasn’t posted yet.`}
          </Note>
        </Card>
      ) : (
        <VirtualList
          items={posts}
          keyOf={keyOf}
          estimate={260}
          gap={14}
          onEnd={more}
          render={(x) => <PostCard post={x} />}
        />
      )}
      {posts && cursor === null && posts.length > 0 && (
        <p className="feed-end">
          {p.card.first} joined Elsewho on {dayText(p.joinedDay)}. There’s nothing before this.
        </p>
      )}
    </div>
  )
}

function About({ p }: { p: PersonView }) {
  const peak = Math.max(...p.posting.hours)
  return (
    <div className="two">
      <div>
        <Intro p={p} />
        <Card title="Family">
          {p.family.length ? (
            p.family.map((f, i) =>
              f.card ? (
                <PersonRow key={f.card.id} card={f.card} note={capital(f.label)} />
              ) : (
                <div className="person-row offnet" key={i}>
                  <span className="blank" />
                  <span className="person-text">
                    <b>{f.name}</b>
                    <small>{capital(f.label)}, not on Elsewho</small>
                  </span>
                </div>
              ),
            )
          ) : (
            <Note>No relatives of {p.card.first}’s are on Elsewho.</Note>
          )}
        </Card>
      </div>
      <div>
        <Card title="Personality">
          <ul className="traits">
            {p.traits.map((x) => (
              <li key={x.high}>
                <span>{x.low}</span>
                <span className="slider">
                  <i style={{ left: `${x.value * 100}%` }} />
                </span>
                <span>{x.high}</span>
              </li>
            ))}
          </ul>
        </Card>
        <Card title="Habits">
          <p className="note">
            {p.posting.name} poster: {p.posting.about}. {p.posting.chronotype}. {full(p.postCount)}{' '}
            posts so far, {full(p.postsLastWeek)} in the last week.
          </p>
          <div
            className="hours"
            role="img"
            aria-label={`Most active around ${p.posting.hours.indexOf(peak)}:00 local time`}
          >
            {p.posting.hours.map((h, i) => (
              <i key={i} style={{ height: `${(100 * h) / peak}%` }} title={`${i}:00`} />
            ))}
          </div>
          <p className="hours-axis">
            <span>00:00</span>
            <span>06:00</span>
            <span>12:00</span>
            <span>18:00</span>
            <span>24:00</span>
          </p>
        </Card>
        {p.communities.length > 0 && (
          <Card title="Communities">
            <ul className="plain">
              {p.communities.map((c) => (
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
        {p.following.length > 0 && (
          <Card title="Follows">
            {p.following.map((f) => (
              <PersonRow key={f.id} card={f} />
            ))}
          </Card>
        )}
        <Card title="Details">
          <dl className="details">
            <dt>ID</dt>
            <dd>{full(p.card.id)}</dd>
            <dt>Born</dt>
            <dd>
              {dayText(p.birth)} ({p.age})
            </dd>
            <dt>Pronouns</dt>
            <dd>{p.pronouns}</dd>
            <dt>Writes in</dt>
            <dd>{p.language}</dd>
            <dt>Joined</dt>
            <dd>{dayText(p.joinedDay)}</dd>
          </dl>
        </Card>
      </div>
    </div>
  )
}

const TIE: Record<string, string> = {
  family: 'Family',
  neighbour: 'Neighbours',
  school: 'School',
  university: 'University',
  work: 'Work',
  community: 'Communities',
  chance: 'Met by chance',
}
function Friends({ p, t }: { p: PersonView; t: number }) {
  const [tie, setTie] = useState<string | null>(null)
  const [n, setN] = useState(30)
  const { data } = useQuery(`f${p.card.id}`, 'friends', [p.card.id, t, 0, n, tie])
  if (!data)
    return (
      <Card>
        <Skeleton rows={6} />
      </Card>
    )
  const counts: Record<string, number> = { ...data.ties, past: data.past, back: data.back }
  const total = tie ? (counts[tie] ?? 0) : data.total
  const show = (k: string) => () => {
    setTie(k)
    setN(30)
  }
  return (
    <Card title={`${plural(data.total, 'friend')}`}>
      <p className="chips">
        <button aria-pressed={!tie} onClick={() => setTie(null)}>
          Everyone
        </button>
        {Object.entries(TIE)
          .filter(([k]) => data.ties[k])
          .map(([k, l]) => (
            <button key={k} aria-pressed={tie === k} onClick={show(k)}>
              {l} {data.ties[k]}
            </button>
          ))}
        {data.back > 0 && (
          <button aria-pressed={tie === 'back'} onClick={show('back')}>
            Made up {data.back}
          </button>
        )}
        {data.past > 0 && (
          <button aria-pressed={tie === 'past'} onClick={show('past')}>
            No longer friends {data.past}
          </button>
        )}
      </p>
      <div className="people-grid">
        {data.items.map((f) => (
          <PersonRow
            key={f.card.id}
            card={f.card}
            size={56}
            note={
              <>
                {capital(f.label)}
                <br />
                {f.again
                  ? `Friends since ${monthText(f.since)}. They ${madeUp(f.until!, f.again)}.`
                  : f.end
                    ? `Friends ${spanText(f.since, f.until!)}. They ${ENDED[f.end]}.`
                    : `Friends since ${monthText(f.since)}`}
              </>
            }
            right={
              <a className="quiet-link" href={`#/between/${p.card.id}/${f.card.id}`}>
                Mutual
              </a>
            }
          />
        ))}
      </div>
      {data.items.length < total && (
        <button className="button" onClick={() => setN(n + 60)}>
          Show more
        </button>
      )}
    </Card>
  )
}
function Followers({ p, t }: { p: PersonView; t: number }) {
  const { data } = useQuery(`fl${p.card.id}`, 'followers', [p.card.id, t, 0, 48])
  if (!data)
    return (
      <Card>
        <Skeleton rows={6} />
      </Card>
    )
  return (
    <Card title={`${full(data.total)} followers`}>
      <Note>Newest first. Each follower is a member whose own profile lists {p.card.first}.</Note>
      <div className="people-grid">
        {data.people.map((x) => (
          <PersonRow key={x.id} card={x} size={56} />
        ))}
      </div>
    </Card>
  )
}

function Photos({ p, t }: { p: PersonView; t: number }) {
  const [pages, setPages] = useState<{ posts: PostView[]; cursor: number | null } | null>(null)
  const load = (before: number) =>
    void call('timeline', p.card.id, t, before, 18, true).then((r) =>
      setPages((old) => ({
        posts: [...(before === t ? [] : (old?.posts ?? [])), ...r.posts],
        cursor: r.cursor,
      })),
    )
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => {
    setPages(null)
    load(t)
  }, [p.card.id])
  if (!pages)
    return (
      <Card>
        <Skeleton rows={6} />
      </Card>
    )
  return (
    <Card title="Photos">
      {pages.posts.length ? (
        <div className="photo-grid">
          {pages.posts.map((x) => (
            <a key={x.key} href={postHref(x.key)}>
              <Picture spec={x.image!} />
            </a>
          ))}
        </div>
      ) : (
        <Note>No photos in the last couple of years.</Note>
      )}
      {pages.cursor !== null && pages.posts.length > 0 && (
        <button className="button" onClick={() => load(pages.cursor!)}>
          Earlier photos
        </button>
      )}
    </Card>
  )
}

/** A life, one year at a time. */
function Life({ p, t }: { p: PersonView; t: number }) {
  const day = Math.floor(t / 86_400_000) * 86_400_000
  const { data } = useQuery(`story${p.card.id}`, 'story', [p.card.id, day])
  const [i, setI] = useState<number | null>(null)
  const [playing, setPlaying] = useState(false)
  const last = (data?.frames.length ?? 1) - 1
  useEffect(() => {
    if (!playing) return
    const id = setInterval(
      () =>
        setI((x) => {
          const next = (x ?? 0) + 1
          if (next >= last) setPlaying(false)
          return Math.min(last, next)
        }),
      1100,
    )
    return () => clearInterval(id)
  }, [playing, last])
  if (!data)
    return (
      <Card>
        <Skeleton rows={6} />
      </Card>
    )
  const at = Math.min(i ?? last, last)
  const f = data.frames[at]
  return (
    <>
      {f && (
        <Card className="life">
          <div className="life-now">
            <Avatar spec={f.card.avatar} size={132} />
            <div>
              <p className="quiet">{new Date(f.day * 86_400_000).getUTCFullYear()}</p>
              <h2>
                {f.card.name}, {f.age}
              </h2>
              <p>
                {f.card.line}
                <br />
                {f.card.city} · {f.relationship}
                {f.friends > 0 && ` · ${plural(f.friends, 'friend')} on Elsewho`}
              </p>
            </div>
          </div>
          <div className="life-bar">
            <button
              className="round"
              aria-label={playing ? 'Stop' : 'Play this life'}
              onClick={() => {
                if (!playing && at >= last) setI(0)
                setPlaying(!playing)
              }}
            >
              <Icon name={playing ? 'pause' : 'play'} size={18} />
            </button>
            <input
              type="range"
              min={0}
              max={last}
              value={at}
              onChange={(e) => {
                setPlaying(false)
                setI(Number(e.target.value))
              }}
              aria-label="Year"
            />
          </div>
          <ul className="life-events">
            {f.events.length ? (
              f.events.map((e) => <li key={e}>{e}</li>)
            ) : (
              <li className="quiet">A year without big news.</li>
            )}
          </ul>
          {f.day >= p.joinedDay && (
            <button
              className="text-button"
              onClick={() => {
                clock.goTo(f.day * 86_400_000)
                go(`person/${p.card.id}`)
              }}
            >
              See {p.card.first}’s page as it was in {new Date(f.day * 86_400_000).getUTCFullYear()}
            </button>
          )}
        </Card>
      )}
      <Card title="Everything so far">
        <ol className="events">
          {p.events.map((e, k) => (
            <li key={k}>
              <span className="event-icon">
                <Icon name={milestoneInfo(e.kind)[1]} size={16} />
              </span>
              <div>
                <b>{e.text}</b>
                <small>{dayText(e.day)}</small>
              </div>
              {e.who[0] && (
                <a href={personHref(e.who[0].id)} aria-label={e.who[0].name}>
                  <Avatar spec={e.who[0].avatar} size={36} />
                </a>
              )}
            </li>
          ))}
        </ol>
      </Card>
    </>
  )
}
