import { useEffect } from 'react'
import { clock, useClock, useNow } from '../clock'
import { useQuery } from '../data'
import { full, localDate, localTime, stamp, stripMarks } from '../format'
import { go, personHref, useRoute } from '../router'
import { Card, Note, Skeleton } from '../ui/people'
import { PostCard } from '../ui/post'

export function Post() {
  const key = useRoute().path[1] ?? ''
  const c = useClock()
  const t = Math.floor(useNow(60_000) / 60_000) * 60_000 + 59_999
  const { data, loading } = useQuery(`post${key}.${c.jump}`, 'post', [key, t])
  const when = useQuery(`when${key}`, data === null ? 'postTime' : null, [key])
  useEffect(() => {
    if (data)
      document.title = `${data.post.author.name}: ${stripMarks(data.post.text).slice(0, 50)} · Elsewho`
  }, [data])
  if (data === undefined || (data === null && loading))
    return (
      <div className="narrow">
        <Card>
          <Skeleton rows={5} />
        </Card>
      </div>
    )
  if (data === null) {
    return (
      <div className="narrow">
        <Card>
          {when.data ? (
            <>
              <h1>Not posted yet</h1>
              <Note>This post goes up on {stamp(when.data)} UTC.</Note>
              <button className="button primary" onClick={() => clock.goTo(when.data! + 60_000)}>
                Go to that moment
              </button>
            </>
          ) : (
            <>
              <h1>There’s no such post</h1>
              <Note>
                Post links look like 1234567-6512-3: a person, a day and a post. Check the link and
                try again.
              </Note>
            </>
          )}
        </Card>
      </div>
    )
  }
  const p = data.post
  return (
    <div className="narrow">
      <PostCard key={p.key} post={p} open />
      <Card title="About this post">
        <dl className="details">
          <dt>Post number</dt>
          <dd>{full(data.serial)}</dd>
          <dt>Posted</dt>
          <dd>
            {localDate(p.time, p.offset)}, {localTime(p.time, p.offset)} in {p.place}
          </dd>
          <dt>World time</dt>
          <dd>{stamp(p.time)} UTC</dd>
          <dt>Link</dt>
          <dd>{p.key}</dd>
        </dl>
        <Note>
          No server keeps this post. Its number, author and words all follow from its address, so
          the link will always lead here.
        </Note>
        <p className="row">
          <a className="button" href={personHref(p.author.id)}>
            {p.author.first}’s page
          </a>
          <button
            className="button"
            onClick={() => go(`second/${new Date(p.time).toISOString().slice(0, 19)}Z`)}
          >
            Everything posted that second
          </button>
        </p>
      </Card>
    </div>
  )
}
