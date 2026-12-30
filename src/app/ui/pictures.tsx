import { memo } from 'react'
import { Lru } from '../../engine/cache'
import type { ImageSpec } from '../../engine/content/compose'
import { avatarSvg, type AvatarSpec } from '../../engine/visuals/avatar'
import { sceneSvg } from '../../engine/visuals/scenes'

/** Drawn on demand, kept as data URIs in two bounded caches. */
const faces = new Lru<string, string>('drawn portraits', 600)
const scenes = new Lru<string, string>('drawn pictures', 80)
const uri = (svg: string): string =>
  `data:image/svg+xml,${svg.replace(/%/g, '%25').replace(/#/g, '%23').replace(/"/g, "'").replace(/</g, '%3C').replace(/>/g, '%3E')}`

export const faceUri = (spec: AvatarSpec): string =>
  faces.get(`${spec.seed}.${spec.shot}.${spec.age}.${spec.kind}`, () => uri(avatarSvg(spec)))
export const drawnCount = (): { faces: number; scenes: number } => ({
  faces: faces.made,
  scenes: scenes.made,
})

export const Avatar = memo(
  function Avatar({
    spec,
    size,
    online = false,
    ring = false,
  }: {
    spec: AvatarSpec
    size: number
    online?: boolean
    ring?: boolean
  }) {
    return (
      <span
        className={`avatar${online ? ' online' : ''}${ring ? ' ring' : ''}`}
        style={{ width: size, height: size }}
      >
        <img
          src={faceUri(spec)}
          width={size}
          height={size}
          alt=""
          loading="lazy"
          decoding="async"
        />
      </span>
    )
  },
  (a, b) =>
    a.size === b.size &&
    a.online === b.online &&
    a.ring === b.ring &&
    a.spec.seed === b.spec.seed &&
    a.spec.shot === b.spec.shot &&
    a.spec.age === b.spec.age,
)

const WORDS: Record<string, string> = {
  plate: 'a plate of food',
  cake: 'a birthday cake',
  meme: 'a meme',
  sunset: 'a sunset',
  snow: 'a snowy landscape',
  night: 'a night view',
  landscape: 'a landscape',
  city: 'a city street',
  sea: 'the sea',
  beach: 'a beach',
  garden: 'a garden',
  abstract: 'an abstract pattern',
  mountain: 'a mountain',
  wicket: 'a cricket match',
  pitch: 'a football match',
  court: 'a basketball hoop',
  tennis: 'a tennis court',
  window: 'a window',
  road: 'an open road',
  fireworks: 'fireworks',
  snowhouse: 'a house in the snow',
  storm: 'a storm over the city',
  house: 'a house',
  workshop: 'a workbench',
  bread: 'a loaf of bread',
  books: 'bookshelves',
  family: 'a group photo',
  community: 'a group of people',
}

export const Picture = memo(
  function Picture({
    spec,
    wide = false,
    className = '',
  }: {
    spec: ImageSpec
    wide?: boolean
    className?: string
  }) {
    const src = scenes.get(
      `${wide ? 'w' : ''}${spec.scene}.${spec.seed}.${spec.hour}.${spec.sky}.${spec.coat ?? ''}.${spec.place ?? ''}.${spec.dish ?? ''}.${spec.text?.join('|') ?? ''}.${spec.people?.length ?? ''}`,
      () => uri(sceneSvg(spec, wide ? 1200 : 400)),
    )
    const alt =
      spec.scene === 'meme'
        ? `Meme: ${spec.text?.join(' / ')}`
        : `Illustration of ${spec.dish || WORDS[spec.scene] || `a ${spec.scene}`}`
    return (
      <img
        className={`picture ${className}`}
        src={src}
        alt={alt}
        width={wide ? 1200 : 400}
        height={300}
        decoding="async"
      />
    )
  },
  (a, b) =>
    a.spec.seed === b.spec.seed &&
    a.spec.scene === b.spec.scene &&
    a.spec.hour === b.spec.hour &&
    a.wide === b.wide,
)
