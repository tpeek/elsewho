import type { ReactNode } from 'react'
import type { PersonCard } from '../../engine/views'
import { now } from '../clock'
import { compact } from '../format'
import { personHref } from '../router'
import { saved, useSaved } from '../saved'
import { Icon } from './icons'
import { Avatar } from './pictures'

export function PersonRow({
  card,
  note,
  size = 44,
  right,
}: {
  card: PersonCard
  note?: ReactNode
  size?: number
  right?: ReactNode
}) {
  return (
    <div className="person-row">
      <a href={personHref(card.id)} className="person-link">
        <Avatar spec={card.avatar} size={size} online={card.online} />
        <span className="person-text">
          <b>
            {card.name}
            {card.followers > 0 && <Star />}
          </b>
          <small>{note ?? `${card.line} · ${card.city}`}</small>
        </span>
      </a>
      {right}
    </div>
  )
}
export const Star = () => (
  <span className="famous" title="Public figure">
    <Icon name="star" size={13} />
  </span>
)

export function PersonTile({ card, note }: { card: PersonCard; note?: ReactNode }) {
  return (
    <a href={personHref(card.id)} className="tile">
      <Avatar spec={card.avatar} size={72} online={card.online} />
      <b>
        {card.name}
        {card.followers > 0 && <Star />}
      </b>
      <span>{card.line}</span>
      <small>
        {note ??
          (card.followers
            ? `${compact(card.followers)} followers`
            : `${card.city}, ${card.country}`)}
      </small>
    </a>
  )
}

export function SaveButton({
  card,
  compact: small = false,
}: {
  card: { id: number; name: string }
  compact?: boolean
}) {
  const has = useSaved().people.some((p) => p.id === card.id)
  return (
    <button
      className={has ? 'button on' : 'button'}
      aria-pressed={has}
      aria-label={has ? `Remove ${card.name} from saved people` : `Save ${card.name}`}
      onClick={() => saved.toggle(card.id, card.name, now())}
    >
      <Icon name={has ? 'check' : 'saved'} size={18} />
      {!small && (has ? 'Saved' : 'Save')}
    </button>
  )
}

export function Card({
  title,
  more,
  children,
  className = '',
}: {
  title?: ReactNode
  more?: ReactNode
  children: ReactNode
  className?: string
}) {
  return (
    <section className={`card ${className}`}>
      {title && (
        <header className="card-head">
          <h2>{title}</h2>
          {more}
        </header>
      )}
      {children}
    </section>
  )
}
export const Skeleton = ({ rows = 3 }: { rows?: number }) => (
  <div className="skeleton" aria-label="Loading">
    {Array.from({ length: rows }, (_, i) => (
      <i key={i} />
    ))}
  </div>
)
export const Note = ({ children }: { children: ReactNode }) => <p className="note">{children}</p>
