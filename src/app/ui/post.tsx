import { Fragment, memo, useMemo, useState, type ReactNode } from 'react'
import { countsOf } from '../../engine/live'
import type { CommentItem, PersonCard, PostView, ReplyItem } from '../../engine/views'
import { call } from '../client'
import { clock, isPast, now, useNow } from '../clock'
import { useQuery, useSpoken, type Spoken } from '../data'
import { ago, compact, full, localDate, localTime } from '../format'
import { personHref, postHref, share } from '../router'
import { Icon, REACTION_NAMES, ReactionIcon } from './icons'
import { PersonRow, Star } from './people'
import { Avatar, Picture } from './pictures'

/** Post text with people and hashtags turned into links. */
export function RichText({ text, topic }: { text: string; topic?: PostView['topic'] }) {
  const parts: ReactNode[] = []
  text.split(/(⟦\d+\|[^⟧]*⟧|#[\p{L}\p{N}]+)/u).forEach((p, i) => {
    const who = /^⟦(\d+)\|([^⟧]*)⟧$/.exec(p)
    if (who)
      parts.push(
        <a key={i} href={personHref(Number(who[1]))} className="mention">
          {who[2]}
        </a>,
      )
    else if (p.startsWith('#') && p.length > 1)
      parts.push(
        topic && topic.tag === p.slice(1) ? (
          <a key={i} href={`#/topic/${topic.id}`} className="tag">
            {p}
          </a>
        ) : (
          <span key={i} className="tag">
            {p}
          </span>
        ),
      )
    else if (p) parts.push(<Fragment key={i}>{p}</Fragment>)
  })
  return <>{parts}</>
}

const MILESTONE: Record<string, [string, string]> = {
  graduated: ['Graduation', 'study'],
  university: ['Started university', 'study'],
  job: ['New job', 'work'],
  promotion: ['Promotion', 'work'],
  retired: ['Retired', 'work'],
  moved: ['Moved city', 'pin'],
  relationship: ['New relationship', 'heart'],
  engaged: ['Engaged', 'heart'],
  married: ['Married', 'heart'],
  separated: ['Life change', 'info'],
  child: ['New baby', 'heart'],
  grandchild: ['New grandchild', 'heart'],
  pet: ['New pet', 'paw'],
  petloss: ['Loss', 'paw'],
  home: ['New home', 'home'],
  project: ['Finished something', 'flag'],
  loss: ['Loss', 'heart'],
  hobby: ['New interest', 'star'],
  trip: ['Trip', 'pin'],
}
export const milestoneInfo = (kind: string): [string, string] =>
  MILESTONE[kind] ?? ['Life event', 'star']

export const PostCard = memo(
  function PostCard({
    post,
    open = false,
    fresh = false,
  }: {
    post: PostView
    open?: boolean
    fresh?: boolean
  }) {
    const t = useNow(1000)
    const [thread, setThread] = useState(open)
    const [who, setWho] = useState(false)
    const spoken = useSpoken(post)
    const c = countsOf(post.moments, spoken.times ?? [], t)
    const said = spoken.times && c.comments
    const top = c.types
      .map((n, i) => ({ n, i }))
      .filter((x) => x.n > 0)
      .sort((a, b) => b.n - a.n)
      .slice(0, 3)
    const short = !post.image && !post.link && post.text.length < 85
    const a = post.author
    const life = post.milestone ? milestoneInfo(post.milestone) : null
    return (
      <article className={`card post${fresh ? ' fresh' : ''}`} aria-label={`Post by ${a.name}`}>
        <header>
          <a href={personHref(a.id)} aria-label={a.name}>
            <Avatar spec={a.avatar} size={44} online={a.online} />
          </a>
          <div className="post-by">
            <a href={personHref(a.id)}>
              <b>{a.name}</b>
              {a.followers > 0 && <Star />}
            </a>
            <small>
              <a
                href={postHref(post.key)}
                title={`${localDate(post.time, post.offset)}, ${localTime(post.time, post.offset)} in ${post.place}`}
              >
                <time dateTime={new Date(post.time).toISOString()}>{ago(post.time, t)}</time>
              </a>
              <span>
                {' '}
                · {post.away ? 'visiting ' : ''}
                {post.place}
              </span>
              {post.language !== 'English' && (
                <span className="translated"> · Translated from {post.language}</span>
              )}
            </small>
          </div>
          {life && (
            <span className="milestone">
              <Icon name={life[1]} size={15} />
              {life[0]}
            </span>
          )}
        </header>
        <p className={short ? 'post-text big' : 'post-text'} dir="auto">
          <RichText text={post.text} topic={post.topic} />
        </p>
        {post.image && <Picture spec={post.image} />}
        {post.link && (
          <div className="link-card">
            <small>{post.link.source}</small>
            <b>{post.link.title}</b>
          </div>
        )}
        <div className="post-counts">
          {c.reactions > 0 ? (
            <button
              onClick={() => setWho(!who)}
              aria-expanded={who}
              aria-label={`${compact(c.reactions)} ${c.reactions === 1 ? 'reaction' : 'reactions'}. Show who reacted`}
            >
              <span className="faces">
                {top.map((x) => (
                  <ReactionIcon key={x.i} type={x.i} />
                ))}
              </span>
              {compact(c.reactions)}
            </button>
          ) : (
            <span className="quiet">No reactions yet</span>
          )}
          <span className="spacer" />
          <button onClick={() => setThread(!thread)} aria-expanded={thread}>
            <Icon name="comment" size={17} />
            {said ? compact(said) : ''}
            <span className="wide">{said === 1 ? 'comment' : said ? 'comments' : 'Comments'}</span>
          </button>
          <ShareButton path={`post/${post.key}`} count={c.shares} />
        </div>
        {who && <Reactors post={post} total={c.reactions} types={c.types} />}
        {thread && <Comments post={post} count={said} spoken={spoken} />}
      </article>
    )
  },
  (x, y) => x.post === y.post && x.open === y.open && x.fresh === y.fresh,
)

export function ShareButton({
  path,
  count,
  label = false,
}: {
  path: string
  count?: number
  label?: boolean
}) {
  const [done, setDone] = useState(false)
  const copy = async () => {
    const url = share(path, isPast(clock.get()) ? now() : null)
    try {
      await navigator.clipboard.writeText(url)
    } catch {
      prompt('Copy this link', url)
    }
    setDone(true)
    setTimeout(() => setDone(false), 1600)
  }
  const text = done ? 'Link copied' : label ? 'Share' : count ? compact(count) : ''
  // What is read out starts with what is shown, so people who speak to their device can say it.
  const name = done || !text ? text : label ? 'Share: copy link' : `${text} shares. Copy link`
  return (
    <button
      className={label ? 'button' : undefined}
      onClick={copy}
      aria-label={name || 'Copy link'}
    >
      <Icon name={done ? 'check' : 'share'} size={17} />
      {text}
    </button>
  )
}

function Reactors({ post, total, types }: { post: PostView; total: number; types: number[] }) {
  const [list, setList] = useState<{ person: PersonCard; time: number; type: number }[]>([])
  const [size, setSize] = useState(0)
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const at = useMemo(now, [total > 200 ? 200 : total])
  const first = useQuery(post.key, 'reactors', [post.key, at, 0, 12])
  const items = list.length ? list : (first.data ?? [])
  const more = async () => {
    const at = now()
    const next = await call('reactors', post.key, at, 0, size + 36)
    setSize(size + 24)
    setList(next)
  }
  return (
    <div className="who">
      <p className="mix">
        {types.map((n, i) =>
          n ? (
            <span key={i}>
              <ReactionIcon type={i} size={16} />
              {REACTION_NAMES[i]} {compact(n)}
            </span>
          ) : null,
        )}
      </p>
      {items.map((x) => (
        <PersonRow
          key={x.person.id}
          card={x.person}
          size={34}
          right={<ReactionIcon type={x.type} />}
        />
      ))}
      {total > items.length && items.length > 0 && (
        <button className="text-button" onClick={more}>
          Show more of {full(total)}
        </button>
      )}
    </div>
  )
}

function Comments({
  post,
  count,
  spoken,
}: {
  post: PostView
  /** Null until it is known. */
  count: number | null
  spoken: Spoken
}) {
  const [limit, setLimit] = useState(5)
  // Ask again only when the visible count has moved.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const at = useMemo(now, [count])
  const { data } = useQuery(post.key, count ? 'comments' : null, [post.key, at, 0, limit])
  if (spoken.failed)
    return (
      <p className="note" role="alert">
        The comments didn’t load.{' '}
        <button className="text-button" onClick={spoken.retry}>
          Try again
        </button>
      </p>
    )
  if (count === 0) return <p className="note">No comments yet.</p>
  if (count === null || !data) return <p className="note">Loading comments…</p>
  // Replies are comments too, so what is shown and what is left add up to the post's count.
  const shown = data.items.reduce((n, c) => n + 1 + c.replies.length, 0)
  return (
    <div className="thread">
      {data.items.map((c, i) => (
        <Comment key={`${c.author.id}.${i}`} c={c} author={post.author} />
      ))}
      {data.threads > data.items.length && (
        <button className="text-button" onClick={() => setLimit(limit + (limit < 20 ? 10 : 40))}>
          Show more comments ({full(count - shown)} more)
        </button>
      )}
    </div>
  )
}

function Comment({ c, author }: { c: CommentItem; author: PersonCard }) {
  return (
    <article className="comment">
      <Said x={c} author={author} size={34} />
      {c.replies.length > 0 && (
        <ol className="replies" aria-label={`Replies to ${c.author.name}`}>
          {c.replies.map((x, i) => (
            <li key={`${x.author.id}.${x.time}`} className="comment">
              <Said
                x={x}
                author={author}
                size={26}
                to={x.to === i ? undefined : x.to ? c.replies[x.to - 1] : c}
              />
            </li>
          ))}
        </ol>
      )}
    </article>
  )
}

/** One line of a conversation: who, what and when, and to what if that isn’t the line above. */
function Said({
  x,
  author,
  size,
  to,
}: {
  x: ReplyItem
  author: PersonCard
  size: number
  to?: ReplyItem
}) {
  const t = useNow(30_000)
  const href = personHref(x.author.id)
  return (
    <>
      <a href={href} aria-label={x.author.name} className="said-by">
        <Avatar spec={x.author.avatar} size={size} />
      </a>
      <div className="said">
        <div className="bubble">
          <a href={href}>
            <b>{x.author.name}</b>
          </a>
          {x.byAuthor ? (
            <em>Author</em>
          ) : (
            x.tie && (
              <em>
                {author.first}’s {x.tie}
              </em>
            )
          )}
          {to && (
            <p className="answering" dir="auto">
              To {to.author.first}: “{to.text}”
            </p>
          )}
          <p dir="auto">
            <RichText text={x.text} />
          </p>
        </div>
        <small>{ago(x.time, t)}</small>
      </div>
    </>
  )
}
