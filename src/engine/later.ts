import { cardOf, kinWordAt, publicText, refOf } from './api'
import { commentsAt, commentTimes, type CommentView, type ReplyView } from './conversations'
import type { CommentItem, ReplyItem } from './views'

/**
 * What the interface asks once posts are on the screen. This file, and whatever
 * only it needs, is a download of its own, so that nobody waits for the words of
 * comments to read the first post. The rest of the engine must not import it.
 */
export const later = {
  /** When the author and friends speak under a post, in order. */
  commentTimes(key: string): number[] {
    const ref = refOf(key)
    return ref ? commentTimes(ref) : []
  },
  comments(
    key: string,
    time: number,
    offset: number,
    limit: number,
  ): { items: CommentItem[]; threads: number } {
    const ref = refOf(key)
    if (!ref) return { items: [], threads: 0 }
    const c = commentsAt(ref, time, offset, limit)
    const item = (x: ReplyView | CommentView): ReplyItem => ({
      author: cardOf(x.slot, time),
      time: x.time,
      text: publicText(x.text),
      tie: x.tie === 'family' ? kinWordAt(ref.slot, x.slot, x.time) : null,
      byAuthor: x.tie === null,
    })
    return {
      threads: c.threads,
      items: c.items.map((x) => ({
        ...item(x),
        replies: x.replies.map((y) => ({ ...item(y), to: y.to })),
      })),
    }
  },
}
