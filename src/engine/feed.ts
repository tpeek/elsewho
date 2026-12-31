import { log, magnitude } from './exact'
import { postWindow, type PostRef } from './activity'
import { contentOf } from './content/compose'
import { stirredAt } from './engagement'
import { hash3, namespace, within } from './hash'
import { COUNTRIES } from './partition'

/**
 * The home feed.
 *
 * The world produces tens of thousands of posts a second; a person can read
 * perhaps one every few seconds. The feed walks back through a fixed grid of
 * time buckets that widen with age, draws a few posts uniformly from each
 * bucket and keeps the liveliest: the best-looking ones, and once posts are
 * old enough to have been read, the ones people answered. Buckets are anchored to absolute time, so
 * every visitor who opens the site at the same moment sees the same feed.
 */
const NS = namespace('feed')
const BASE = 12_000

export interface FeedPage {
  refs: PostRef[]
  /** Pass back to continue further into the past. */
  cursor: number
  /** Total posts published in the time the page covers. */
  covered: number
}

/** The library line a post was made from, so a page never shows the same joke twice in other words. */
export const lineOf = (ref: PostRef): string => {
  const c = contentOf(ref)
  return c.line + (c.image?.text?.[0] ?? '')
}

/** Up to about one extra point for a post that got people talking. */
function answered(ref: PostRef, now: number): number {
  if (now - ref.time < 240_000) return 0
  const n = stirredAt(ref, now)
  return 0.16 * (log(1 + n.reactions + 3 * n.comments) / Math.LN2)
}

function pick(
  from: number,
  to: number,
  zones: number[] | undefined,
  tries: number,
  seen: Set<string>,
  salt: number,
  now = 0,
): { ref: PostRef | null; total: number } {
  const w = postWindow(from, to, zones)
  if (w.total === 0) return { ref: null, total: 0 }
  const drawn: { ref: PostRef; score: number }[] = []
  for (let i = 0; i < tries; i++) {
    const ref = w.at(within(hash3(NS, Math.floor(from / 1000), i, salt), w.total))
    const c = contentOf(ref)
    if (seen.has(lineOf(ref))) continue
    drawn.push({
      ref,
      score:
        c.quality +
        (c.image && c.image.scene !== 'meme' ? 0.12 : 0) +
        (c.text.length > 60 ? 0.12 : 0) +
        (c.category === 'hobby' || c.category === 'work' ? 0.05 : 0),
    })
  }
  // Working out who answered a post means visiting its author's friends, so
  // only the three best-looking candidates are asked.
  drawn.sort((a, b) => b.score - a.score)
  const best =
    drawn
      .slice(0, 3)
      .map((d) => ({ ref: d.ref, score: d.score + answered(d.ref, now) }))
      .sort((a, b) => b.score - a.score)[0]?.ref ?? null
  if (best) seen.add(lineOf(best))
  return { ref: best, total: w.total }
}

const zonesOf = (country: number | null): number[] | undefined =>
  country === null ? undefined : COUNTRIES[country].zones.map((z) => z.idx)

export function homeFeed(
  now: number,
  before: number,
  count: number,
  country: number | null,
): FeedPage {
  const zones = zonesOf(country)
  const seen = new Set<string>()
  const refs: PostRef[] = []
  let t = before
  let covered = 0
  for (let guard = 0; refs.length < count && guard < count * 4; guard++) {
    const age = now - t
    const span = BASE * (1 << Math.min(8, magnitude(Math.max(1, age / 9_000))))
    const from = Math.floor((t - 1) / span) * span
    const { ref, total } = pick(from, Math.min(t, from + span), zones, 5, seen, 0, now)
    covered += total
    if (ref) refs.push(ref)
    t = from
  }
  return { refs: refs.sort((a, b) => b.time - a.time), cursor: t, covered }
}

/** Fresh posts published in (from, to], one per bucket of `span` ms. */
export function livePosts(
  from: number,
  to: number,
  span: number,
  country: number | null,
  max: number,
): PostRef[] {
  const zones = zonesOf(country)
  const out: PostRef[] = []
  const seen = new Set<string>()
  for (let b = Math.floor(from / span); b < Math.floor(to / span) && out.length < max; b++) {
    const { ref } = pick(b * span, (b + 1) * span, zones, 4, seen, 1)
    if (ref) out.push(ref)
  }
  return out.reverse()
}
