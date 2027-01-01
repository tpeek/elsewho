import type { Category, ImageSpec, Mood } from './content/compose'
import type { Moments } from './live'
import type { AvatarSpec } from './visuals/avatar'

/** Plain, serialisable shapes that cross from the worker to the page. */

export interface PersonCard {
  id: number
  name: string
  first: string
  /** One line: what they do. */
  line: string
  city: string
  country: string
  code: string
  avatar: AvatarSpec
  online: boolean
  /** False when the account does not exist yet at the viewed moment. */
  joined: boolean
  /** Followers, for public figures. */
  followers: number
}

export interface PostView {
  key: string
  author: PersonCard
  time: number
  /** Hours east of UTC where the author lives. */
  offset: number
  category: Category
  /** Text with people written as ⟦id|Name⟧. */
  text: string
  mood: Mood
  image: ImageSpec | null
  link: { title: string; source: string } | null
  topic: { id: string; name: string; tag: string } | null
  place: string
  away: boolean
  milestone: string | null
  language: string
  moments: Moments
}

export interface ReplyItem {
  author: PersonCard
  time: number
  text: string
  /** What the author of the post would call them: brother, aunt. */
  tie: string | null
  byAuthor: boolean
}
export interface CommentItem extends ReplyItem {
  /** The conversation so far, in order of time. `to` is the line each answers: 0 is the comment. */
  replies: (ReplyItem & { to: number })[]
}

export interface LifeEvent {
  day: number
  kind: string
  text: string
  who: PersonCard[]
}

export interface PersonView {
  card: PersonCard
  joinedDay: number
  birth: number
  age: number
  gender: number
  pronouns: string
  home: { city: string; country: string }
  city: {
    name: string
    admin: string
    country: string
    lat: number
    lon: number
    idx: number
    countryIdx: number
  }
  offset: number
  language: string
  bio: string
  cover: ImageSpec
  occupation: { title: string; place: string }
  education: { name: string; detail: string }[]
  relationship: {
    status: string
    since: number
    partner: PersonCard | null
    partnerName: string
  } | null
  family: { label: string; name: string; card: PersonCard | null }[]
  pets: string[]
  interests: { id: number; label: string }[]
  communities: { key: string; name: string; members: number }[]
  traits: { low: string; high: string; value: number }[]
  friendCount: number
  friends: PersonCard[]
  following: PersonCard[]
  posting: { name: string; about: string; perDay: number; chronotype: string; hours: number[] }
  postCount: number
  postsLastWeek: number
  lastSeen: number | null
  events: LifeEvent[]
  shot: number
}

export interface FriendItem {
  card: PersonCard
  since: number
  /** When it ended, and whether they drifted apart, fell out, or a couple split up. */
  until: number | null
  end: 'apart' | 'row' | 'split' | null
  /** When they made up. */
  again: number | null
  tie: string
  label: string
}

export interface TopicView {
  id: string
  name: string
  tag: string
  blurb: string
  kind: string
  scope: string
  perHour: number
  phase: 'rising' | 'peaking' | 'fading'
  curve: number[]
  start: number
}
