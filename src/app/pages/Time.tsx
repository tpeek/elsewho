import { useState } from 'react'
import { clock, END, isPast, LAUNCH, SPEEDS, useClock, useNow } from '../clock'
import { useQuery } from '../data'
import { compact, full, stamp } from '../format'
import { useSaved } from '../saved'
import { Digits } from '../ui/digits'
import { Icon } from '../ui/icons'
import { LineChart } from '../ui/charts'
import { Card, Note, PersonRow, Skeleton } from '../ui/people'
import { PostCard } from '../ui/post'
import { TopicRow } from '../ui/topics'
import { useTotals } from '../world'

const MOMENTS: [string, number][] = [
  ['Opening day', Date.UTC(2009, 2, 1, 18)],
  ['The first Christmas', Date.UTC(2009, 11, 25, 15)],
  ['New Year 2012', Date.UTC(2012, 0, 1, 0, 5)],
  ['Summer 2015', Date.UTC(2015, 6, 11, 17)],
  ['Spring 2020', Date.UTC(2020, 3, 5, 18)],
  ['Last New Year', Date.UTC(new Date().getUTCFullYear(), 0, 1, 0, 5)],
]
const local = (t: number): string => new Date(t).toISOString().slice(0, 16)

export function TimeMachine() {
  const c = useClock()
  const past = isPast(c)
  const t = useNow(1000)
  const totals = useTotals(200)
  const [when, setWhen] = useState(() => local(t))
  const growth = useQuery('growth', 'growth', [Math.floor(Date.now() / 86_400_000) * 86_400_000])
  const minute = Math.floor(t / 60_000) * 60_000
  const then = useQuery(`tt${c.jump}`, 'trending', [minute, null, 5])
  const feed = useQuery(`tf${c.jump}`, 'feed', [minute, minute, 5, null])
  const mine = useSaved()
  const ids = [...new Set([...mine.people.map((p) => p.id), ...mine.recent])].slice(0, 6)
  const people = useQuery(`tp${c.jump}`, ids.length ? 'cards' : null, [ids, minute])
  const go = (time: number) => {
    clock.goTo(time)
    setWhen(local(time))
  }
  return (
    <div>
      <h1 className="page-title">Time machine</h1>
      <Card className="machine">
        <p className="quiet">
          {past
            ? t > Date.now()
              ? 'You’re in the future'
              : 'You’re in the past'
            : 'You’re in the present'}
        </p>
        <p className="hero-number small" data-testid="machine-time">
          <Digits text={stamp(t)} />
        </p>
        <p>
          {totals ? (
            <>
              {full(totals.members)} people had joined and written {full(totals.posts)} posts.
            </>
          ) : (
            '…'
          )}{' '}
          {past && 'Every page now shows the world as it was then.'}
        </p>
        <form
          className="row"
          onSubmit={(e) => {
            e.preventDefault()
            const v = Date.parse(`${when}Z`)
            if (!Number.isNaN(v)) go(v)
          }}
        >
          <label className="pick">
            <span>Date and time (UTC)</span>
            <input
              type="datetime-local"
              value={when}
              min={local(LAUNCH)}
              max={local(END)}
              onChange={(e) => setWhen(e.target.value)}
            />
          </label>
          <button className="button primary">Go there</button>
          {!c.live && (
            <button
              type="button"
              className="button"
              onClick={() => {
                clock.present()
                setWhen(local(Date.now()))
              }}
            >
              Return to now
            </button>
          )}
        </form>
        <div className="row">
          <button className="button" onClick={() => clock.toggle()}>
            <Icon name={c.paused ? 'play' : 'pause'} size={16} />
            {c.paused ? 'Resume' : 'Pause'}
          </button>
          <span className="segmented" role="group" aria-label="Speed">
            {SPEEDS.map((s) => (
              <button
                key={s}
                aria-pressed={c.speed === s && !c.paused}
                onClick={() => clock.setSpeed(s)}
              >
                {full(s)}×
              </button>
            ))}
          </span>
        </div>
        <p className="chips">
          {MOMENTS.map(([l, m]) => (
            <button key={l} onClick={() => go(m)}>
              {l}
            </button>
          ))}
          <button onClick={() => go(LAUNCH + Math.floor(Math.random() * (Date.now() - LAUNCH)))}>
            Surprise me
          </button>
        </p>
      </Card>
      <Card>
        {growth.data ? (
          <LineChart
            data={growth.data}
            label="People who have joined"
            unit="people"
            mark={t}
            onPick={(x) => go(x + 15 * 3_600_000)}
            x={(x) =>
              new Date(x).toLocaleDateString('en-GB', {
                month: 'short',
                year: 'numeric',
                timeZone: 'UTC',
              })
            }
          />
        ) : (
          <Skeleton rows={5} />
        )}
        <Note>Pick any point on the line to go there.</Note>
      </Card>
      <div className="columns wide-rail">
        <div className="feed">
          <h2 className="section">
            {past ? 'What people were posting' : 'What people are posting'}
          </h2>
          {feed.data ? (
            feed.data.posts.length ? (
              feed.data.posts.map((p) => <PostCard key={p.key} post={p} />)
            ) : (
              <Card>
                <Note>Not a single post yet.</Note>
              </Card>
            )
          ) : (
            <Card>
              <Skeleton rows={5} />
            </Card>
          )}
        </div>
        <aside className="rail">
          <Card title={past ? 'Trending then' : 'Trending'}>
            {then.data ? (
              then.data.length ? (
                then.data.map((x) => <TopicRow key={x.id} topic={x} />)
              ) : (
                <Note>No topics yet.</Note>
              )
            ) : (
              <Skeleton />
            )}
          </Card>
          {people.data && people.data.length > 0 && (
            <Card title={past ? 'People you know, then' : 'People you know'}>
              {people.data.map((p) => (
                <PersonRow key={p.id} card={p} note={p.joined ? undefined : 'Not on Elsewho yet'} />
              ))}
            </Card>
          )}
          <Note>{compact(totals?.pulse.postRate ?? 0)} posts a second at this moment.</Note>
        </aside>
      </div>
    </div>
  )
}
