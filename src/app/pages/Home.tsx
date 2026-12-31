import { useCallback, useEffect, useState, useSyncExternalStore } from 'react'
import type { PostView } from '../../engine/views'
import { call } from '../client'
import { clock, now, useClock, useNow } from '../clock'
import { useFacets, useQuery } from '../data'
import { ago, capital, compact, full, PEOPLE, plural } from '../format'
import { useSaved } from '../saved'
import { Icon } from '../ui/icons'
import { Card, Note, PersonRow, SaveButton, Skeleton } from '../ui/people'
import { PostCard } from '../ui/post'
import { TopicRow } from '../ui/topics'
import { VirtualList } from '../ui/virtual'

/* ------------------------------------------------------------- feed store */

/** Kept outside React so that coming back to the feed finds it as it was. */
interface Feed {
  key: string
  country: number | null
  posts: PostView[]
  fresh: PostView[]
  newest: Set<string>
  cursor: number
  covered: number
  last: number
  loading: boolean
}
const MOST = 1200
let feed: Feed = {
  key: '',
  country: null,
  posts: [],
  fresh: [],
  newest: new Set(),
  cursor: 0,
  covered: 0,
  last: 0,
  loading: false,
}
let live = true
const listeners = new Set<() => void>()
const update = (x: Partial<Feed>): void => {
  feed = { ...feed, ...x }
  listeners.forEach((f) => f())
}
const useFeed = (): Feed =>
  useSyncExternalStore(
    (f) => (listeners.add(f), () => listeners.delete(f)),
    () => feed,
  )

async function restart(key: string, country: number | null): Promise<void> {
  const t = now()
  update({
    key,
    country,
    posts: [],
    fresh: [],
    newest: new Set(),
    cursor: t,
    covered: 0,
    last: t,
    loading: true,
  })
  const page = await call('feed', t, t, 10, country)
  if (feed.key === key)
    update({ posts: page.posts, cursor: page.cursor, covered: page.covered, loading: false })
}
async function more(): Promise<void> {
  if (feed.loading || !feed.posts.length || feed.posts.length >= MOST) return
  const { key } = feed
  update({ loading: true })
  const page = await call('feed', now(), feed.cursor, 10, feed.country)
  if (feed.key !== key) return
  const have = new Set(feed.posts.map((p) => p.key))
  update({
    posts: [...feed.posts, ...page.posts.filter((p) => !have.has(p.key))],
    cursor: page.cursor,
    covered: feed.covered + page.covered,
    loading: false,
  })
}
function merge(): void {
  const have = new Set(feed.posts.map((p) => p.key))
  const add = feed.fresh.filter((p) => !have.has(p.key))
  update({
    posts: [...add, ...feed.posts].slice(0, MOST),
    fresh: [],
    newest: new Set(add.map((p) => p.key)),
  })
}

/** New posts wait while somebody is pointing at something, so that nothing moves from under a click. */
const STILL = 1500
let pressed = false
let pointed = -STILL
const onPointer = (e: PointerEvent): void => {
  pressed = e.type === 'pointerdown' || (pressed && e.type === 'pointermove')
  pointed = performance.now()
}
const POINTER = ['pointerdown', 'pointermove', 'pointerup', 'pointercancel'] as const
function catchUp(): void {
  const still = !pressed && performance.now() - pointed >= STILL
  if (live && still && scrollY < 140 && feed.fresh.length) merge()
}

let polling = false
async function poll(): Promise<void> {
  if (polling || !feed.last || feed.loading || document.hidden) return
  const span = 6000 * clock.get().speed
  const to = now()
  if (Math.floor(to / span) <= Math.floor(feed.last / span)) return
  polling = true
  const { key, last } = feed
  try {
    const posts = await call('live', last, to, span, feed.country)
    if (feed.key !== key) return
    // At high speeds a batch can reach back past posts already shown; the feed stays in order.
    const top = Math.max(feed.fresh[0]?.time ?? 0, feed.posts[0]?.time ?? 0)
    const newer = posts.filter((p) => p.time > top).sort((a, b) => b.time - a.time)
    update({ last: to, fresh: [...newer, ...feed.fresh].slice(0, 40) })
  } finally {
    polling = false
  }
}

/* ------------------------------------------------------------------- page */

const keyOf = (p: PostView): string => p.key

export function Home() {
  const c = useClock()
  const facets = useFacets()
  const f = useFeed()
  const [country, setCountry] = useState<number | null>(feed.country)
  const [on, setOn] = useState(live)
  const key = `${c.jump}|${country}`
  useEffect(() => {
    if (feed.key !== key) void restart(key, country)
  }, [key, country])
  useEffect(() => {
    const id = setInterval(() => void poll().then(catchUp), 1000)
    POINTER.forEach((x) => addEventListener(x, onPointer, { passive: true }))
    return () => {
      clearInterval(id)
      POINTER.forEach((x) => removeEventListener(x, onPointer))
      pressed = false
    }
  }, [])
  const end = useCallback(() => void more(), [])
  const share = f.covered && f.posts.length ? Math.round(f.covered / f.posts.length) : 0
  return (
    <div className="columns">
      <div className="feed">
        <Welcome />
        <div className="feed-bar">
          <label>
            Posts from{' '}
            <select
              value={country ?? ''}
              onChange={(e) => setCountry(e.target.value === '' ? null : Number(e.target.value))}
              aria-label="Country"
            >
              <option value="">everywhere</option>
              {facets &&
                [...facets.countries]
                  .sort((a, b) => a.name.localeCompare(b.name))
                  .map((x) => (
                    <option key={x.idx} value={x.idx}>
                      {x.name}
                    </option>
                  ))}
            </select>
          </label>
          <button
            className={on ? 'live on' : 'live'}
            aria-pressed={on}
            onClick={() => {
              live = !on
              setOn(!on)
              if (live) merge()
            }}
          >
            <i />
            {c.paused ? 'Paused' : on ? 'Live' : 'Live is off'}
          </button>
        </div>
        {f.fresh.length > 0 && (
          <div className="pill-place">
            <button
              className="pill"
              onClick={() => {
                merge()
                scrollTo({ top: 0, behavior: 'smooth' })
              }}
            >
              {plural(f.fresh.length, 'new post')}
            </button>
          </div>
        )}
        {f.posts.length === 0 ? (
          f.loading ? (
            <>
              <Card>
                <Skeleton rows={4} />
              </Card>
              <Card>
                <Skeleton rows={4} />
              </Card>
            </>
          ) : (
            <Card>
              <Note>
                Nobody has posted here yet. Elsewho opened on 1 March 2009; try a later date.
              </Note>
            </Card>
          )
        ) : (
          <VirtualList
            items={f.posts}
            keyOf={keyOf}
            estimate={300}
            gap={14}
            onEnd={end}
            render={(p) => <PostCard post={p} fresh={f.newest.has(p.key)} />}
          />
        )}
        <p className="feed-end">
          {f.posts.length >= MOST
            ? `That’s ${full(MOST)} posts. Use the time machine to go further back.`
            : f.loading && f.posts.length
              ? 'Loading earlier posts…'
              : ''}
        </p>
      </div>
      <aside className="rail">
        <Trends country={country} />
        <Suggested />
        <Birthdays />
        {share > 1 && (
          <p className="note">
            You’re seeing about 1 in every {compact(share)} posts made in this time. The rest exist
            too: <a href="#/second">open any second</a> to list them all.
          </p>
        )}
      </aside>
    </div>
  )
}

function Welcome() {
  const [shown, setShown] = useState(() => {
    try {
      return localStorage.getItem('elsewho.hello') !== '1'
    } catch {
      return true
    }
  })
  if (!shown) return null
  return (
    <section className="card welcome">
      <button
        className="close"
        aria-label="Dismiss"
        onClick={() => {
          setShown(false)
          try {
            localStorage.setItem('elsewho.hello', '1')
          } catch {
            /* fine */
          }
        }}
      >
        <Icon name="close" size={18} />
      </button>
      <h1>{capital(PEOPLE)} strangers, none of them real</h1>
      <p>
        Everyone on Elsewho is made up. Your browser works them out as you look: their families,
        friends, jobs and every post since 2009. Follow anyone, anywhere. They’ll be the same when
        you come back.
      </p>
    </section>
  )
}

const minute = (t: number): number => Math.floor(t / 60_000) * 60_000

export function Trends({ country }: { country: number | null }) {
  const t = minute(useNow(20_000))
  const { data } = useQuery(`trends${country}`, 'trending', [t, country, 6])
  return (
    <Card title="Trending" more={<a href="#/trending">See all</a>}>
      {data ? (
        data.length ? (
          data.map((x) => <TopicRow key={x.id} topic={x} />)
        ) : (
          <Note>Nothing is trending yet.</Note>
        )
      ) : (
        <Skeleton />
      )}
    </Card>
  )
}

function Suggested() {
  const c = useClock()
  const mine = useSaved().people
  const t = minute(useNow(300_000))
  const [seed, setSeed] = useState(0)
  const from = mine.length ? mine[seed % mine.length] : null
  const known = useQuery(`sg${from?.id ?? 0}`, from ? 'suggested' : null, [from?.id ?? 1, t, 4])
  const open = useQuery(`ex${seed}${c.jump}`, from ? null : 'explore', [
    { tier: 4 },
    t,
    seed * 7,
    4,
  ])
  const list = from
    ? known.data?.map((x) => ({
        card: x.card,
        note: plural(x.mutual, 'friend') + ` in common with ${from.name.split(' ')[0]}`,
      }))
    : open.data?.people.map((card) => ({ card, note: undefined }))
  return (
    <Card
      title={from ? 'Friends of friends' : 'People to meet'}
      more={
        <button className="text-button" onClick={() => setSeed(seed + 1)}>
          Show others
        </button>
      }
    >
      {list ? (
        list.map((x) => (
          <PersonRow
            key={x.card.id}
            card={x.card}
            note={x.note}
            right={<SaveButton card={x.card} compact />}
          />
        ))
      ) : (
        <Skeleton />
      )}
    </Card>
  )
}

function Birthdays() {
  const c = useClock()
  const t = minute(useNow(20_000))
  const { data } = useQuery(`people${c.jump}`, 'people', [t])
  const now_ = useNow(60_000)
  if (!data) return null
  return (
    <>
      {data.birthdays.length > 0 && (
        <Card title="Birthdays today">
          {data.birthdays.slice(0, 3).map((b) => (
            <PersonRow
              key={b.card.id}
              card={b.card}
              note={`Turns ${b.age} today in ${b.card.city}`}
            />
          ))}
        </Card>
      )}
      {data.fresh.length > 0 && (
        <Card title="Just joined">
          {data.fresh.slice(0, 3).map((b) => (
            <PersonRow
              key={b.card.id}
              card={b.card}
              note={`${ago(b.time, now_)}${now_ - b.time > 5000 && now_ - b.time < 86_400_000 ? ' ago' : ''} from ${b.card.city}`}
            />
          ))}
        </Card>
      )}
    </>
  )
}
