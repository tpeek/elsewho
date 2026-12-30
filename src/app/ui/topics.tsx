import type { TopicView } from '../../engine/views'
import { compact } from '../format'
import { Spark } from './charts'

export const KIND: Record<string, string> = {
  show: 'Series',
  film: 'Film',
  album: 'Music',
  meme: 'Joke',
  gadget: 'Gadgets',
  celebrity: 'Public figures',
  sky: 'Night sky',
  cup: 'Football',
  odd: 'Odd news',
  storm: 'Weather',
  festival: 'Festival',
}

export function TopicRow({ topic: t }: { topic: TopicView }) {
  return (
    <a className="topic-row" href={`#/topic/${t.id}`}>
      <span>
        <small>
          {KIND[t.kind]} · {t.scope}
        </small>
        <b>#{t.tag}</b>
        <small>
          {compact(t.perHour)} posts an hour, {t.phase}
        </small>
      </span>
      <Spark data={t.curve} />
    </a>
  )
}
