import {
  CHRONOTYPES,
  countOnDay,
  localDay,
  localDayIndex,
  membersAt,
  newAccounts,
  postByTicket,
  postBySerial,
  postsOnDay,
  postsPerDay,
  postWindow,
  seatOf,
  serialOf,
  streamChrono,
  streamTier,
  streamZone,
  TIERS,
  wakefulness,
  type PostRef,
} from './activity'
import { cacheStats, clearCaches } from './cache'
import { civil, dayNumber, yearsBetween } from './calendar'
import {
  DAY_MS,
  GENERATOR_VERSION,
  HORIZON_DAYS,
  LAUNCH_DAY,
  POPULATION,
  TARGETS,
  WORLD_SEED,
} from './config'
import { bioOn } from './content/bio'
import { contentOf, type ImageSpec } from './content/compose'
import { INTERESTS } from './data/interests'
import { INDUSTRIES } from './data/work'
import { momentsOf, reactorsAt } from './engagement'
import { eventById, intensity, type WorldEvent } from './events'
import {
  birthdaysToday,
  explore,
  findByName,
  randomMember,
  type ExploreResult,
  type Filters,
} from './explore'
import { getMember, kinLabel, kinOf, lastNameOn, type Member } from './family'
import { homeFeed, livePosts } from './feed'
import {
  friendsBy,
  friendsOn,
  holds,
  kinWord,
  mutualFriends,
  suggestions,
  tieLabel,
  type Friendship,
  type Tie,
} from './graph'
import { community, communityByKey, communityCount, communityMember } from './groups'
import { hash2, namespace, within } from './hash'
import {
  childrenOn,
  cityOn,
  getLife,
  hobbiesOn,
  homeOf,
  jobOn,
  milestonesOf,
  occupationOn,
  partner,
  petsOn,
  relationOn,
  titleOn,
} from './life'
import {
  followersOn,
  followerAt,
  followingOf,
  notableOf,
  notablesOf,
  worldNotables,
} from './notables'
import {
  CITIES,
  COUNTRIES,
  countryOf,
  homeZone,
  idOf,
  isValidId,
  LANGUAGES,
  slotOf,
  ZONES,
} from './partition'
import { personalityOf, TRAITS } from './personality'
import { isOnline, lastSeen } from './presence'
import {
  activitySeries,
  breakdown,
  demographics,
  growthSeries,
  pulse,
  storageAvoided,
} from './stats'
import { postsAbout, topPosts, trending, type Topic } from './trending'
import type { FriendItem, LifeEvent, PersonCard, PersonView, PostView, TopicView } from './views'
import { portraitOn } from './visuals/portrait'
import { weatherOn } from './weather'

/**
 * Everything the interface can ask the world. Requests take ids and an
 * instant, answers are plain JSON, and nothing is remembered between calls
 * except bounded caches.
 */
const NS = namespace('api')
const YEAR = 365.2425
const today = (time: number, slot: number): number => Math.floor(localDay(time, homeZone(slot).idx))

export function cardOf(slot: number, time: number): PersonCard {
  const m = getMember(slot)
  const l = getLife(slot)
  const day = Math.max(today(time, slot), Math.min(m.joined, LAUNCH_DAY + HORIZON_DAYS))
  const occ = occupationOn(l, day)
  const city = cityOn(l, day)
  const star = notableOf(slot, m.seat)
  const joined = time >= joinInstant(m)
  return {
    id: idOf(slot),
    name: `${m.first} ${lastNameOn(m, day)}`,
    first: m.first,
    line: occ.place && occ.place !== 'Public figure' ? `${occ.title} · ${occ.place}` : occ.title,
    city: city.name,
    country: COUNTRIES[city.country].name,
    code: COUNTRIES[city.country].code,
    avatar: portraitOn(m, day, petsOn(l, day)[0]),
    online: joined && isOnline(slot, m.seat, time),
    joined,
    followers: star ? followersOn(star, day) : 0,
  }
}
/** Local day index of the first day someone could have posted. */
const firstDay = (m: Member): number => Math.max(0, Math.floor(m.joined) - LAUNCH_DAY)
const joinInstant = (m: Member): number => m.joined * DAY_MS - homeZone(m.slot).offset * 3_600_000

export const publicText = (text: string): string =>
  text.replace(/⟦(\d+)\|/g, (_, s) => `⟦${idOf(Number(s))}|`)
export const keyOf = (ref: PostRef): string => `${idOf(ref.slot)}-${ref.day}-${ref.ticket}`

/** Parse and verify a post key. Returns undefined when no such post exists. */
export function refOf(key: string): PostRef | undefined {
  const [id, day, ticket] = key.split('-').map(Number)
  if (
    !isValidId(id) ||
    !(day >= 0 && day < HORIZON_DAYS) ||
    !Number.isInteger(day) ||
    !(ticket >= 0) ||
    !Number.isInteger(ticket)
  )
    return undefined
  const slot = slotOf(id)
  return postByTicket(slot, seatOf(slot), day, ticket)
}

export function postView(ref: PostRef, time: number): PostView {
  const c = contentOf(ref)
  const here = c.trip?.city ?? c.city
  return {
    key: keyOf(ref),
    author: cardOf(ref.slot, Math.max(ref.time, time)),
    time: ref.time,
    offset: ZONES[here.zone].offset,
    category: c.category,
    text: publicText(c.text),
    mood: c.mood,
    image: c.image,
    link: c.link,
    topic: c.event ? { id: c.event.id, name: c.event.name, tag: c.event.tag } : null,
    place: here.name,
    away: c.trip !== null,
    milestone: c.milestone && c.milestone.kind !== 'joined' ? c.milestone.kind : null,
    language: countryOf(ref.slot).language,
    moments: momentsOf(ref),
  }
}

const topicView = (t: Topic): TopicView => ({
  id: t.event.id,
  name: t.event.name,
  tag: t.event.tag,
  blurb: t.event.blurb,
  kind: t.event.kind,
  scope: scopeName(t.event),
  perHour: t.perHour,
  phase: t.phase,
  curve: t.curve,
  start: t.event.start * DAY_MS,
})
const scopeName = (e: WorldEvent): string =>
  e.scope === 'world'
    ? 'Worldwide'
    : e.scope === 'country'
      ? COUNTRIES[e.where].name
      : e.scope === 'zone'
        ? COUNTRIES[ZONES[e.where].country].name
        : `${CITIES[e.where].name}, ${COUNTRIES[CITIES[e.where].country].name}`

/** Walk a member's posts backwards from `before`, skipping `skip` days' posts. */
function walk(
  slot: number,
  time: number,
  before: number,
  count: number,
  keep: (r: PostRef) => boolean,
  budget = 7000,
): { refs: PostRef[]; cursor: number | null } {
  const seat = seatOf(slot)
  const m = getMember(slot)
  const refs: PostRef[] = []
  const last = firstDay(m)
  let e = Math.min(localDayIndex(Math.min(before, time), streamZone(seat.stream)), HORIZON_DAYS - 1)
  for (let k = 0; e >= last && k < budget; e--, k++) {
    const posts = postsOnDay(slot, seat, e)
    for (let i = posts.length - 1; i >= 0; i--)
      if (posts[i].time <= time && posts[i].time < before && keep(posts[i])) refs.push(posts[i])
    if (refs.length >= count) break
  }
  const page = refs.slice(0, count)
  const more = refs.length > count || e >= last
  return {
    refs: page,
    cursor:
      more && page.length
        ? page[page.length - 1].time
        : more && e >= last
          ? (LAUNCH_DAY + e) * DAY_MS
          : null,
  }
}

function countPosts(slot: number, time: number, since = 0): number {
  const seat = seatOf(slot)
  const z = streamZone(seat.stream)
  const e1 = localDayIndex(time, z)
  const e0 = Math.max(firstDay(getMember(slot)), since ? localDayIndex(since, z) : 0)
  if (e1 < e0) return 0
  let n = postsOnDay(slot, seat, e1).filter((p) => p.time <= time && p.time > since).length
  for (let e = e1 - 1; e > e0; e--) n += countOnDay(seat, e)
  if (e0 < e1) n += postsOnDay(slot, seat, e0).filter((p) => p.time > since).length
  return n
}

function coverOn(slot: number, day: number): ImageSpec {
  const l = getLife(slot)
  const shot = Math.floor((day - l.member.joined) / (400 + (hash2(NS, slot, 5) % 900)))
  const seed = hash2(NS, slot, 100 + shot)
  const topics = hobbiesOn(l, day)
  const city = cityOn(l, day)
  const plain = [
    'landscape',
    'sunset',
    'city',
    'abstract',
    'sea',
    'mountain',
    'night',
    'forest',
    'city',
  ]
  const indoor = [
    'desk',
    'gym',
    'studio',
    'pottery',
    'workshop',
    'chess',
    'coffee',
    'community',
    'court',
    'music',
    'gaming',
    'cinema',
    'family',
    'plate',
    'bread',
    'tent',
    'grill',
    'train',
    'car',
    'pitch',
  ]
  const scene =
    topics.length && seed % 5 < 2
      ? INTERESTS[topics[seed % topics.length].topic].scene
      : plain[seed % plain.length]
  return {
    scene: indoor.includes(scene) ? plain[(seed >>> 4) % plain.length] : scene,
    seed,
    hour: [9, 12, 15, 18.4, 19, 22][(seed >>> 8) % 6],
    sky: (seed >>> 12) % 5 === 0 ? 'cloudy' : 'sunny',
    place: city.idx,
  }
}

function eventsOf(slot: number, day: number, time: number): LifeEvent[] {
  const m = getMember(slot)
  return milestonesOf(slot)
    .filter((e) => e.day <= day && e.kind !== 'relationship')
    .map((e) => ({
      day: e.day,
      kind: e.kind,
      text: e.text,
      who: e.who.filter((s) => s !== m.slot).map((s) => cardOf(s, time)),
    }))
    .reverse()
}

export function personView(slot: number, time: number): PersonView {
  const m = getMember(slot)
  const l = getLife(slot)
  const day = Math.max(today(time, slot), Math.min(m.joined, LAUNCH_DAY + HORIZON_DAYS))
  const age = yearsBetween(m.birth, day)
  const p = personalityOf(slot, m.seat, age)
  const city = cityOn(l, day)
  const home = homeOf(slot)
  const occ = occupationOn(l, day)
  const e = l.education
  const rel = relationOn(m, day)
  const mate = partner(m)
  const card = cardOf(slot, time)
  const friends = friendsOn(slot, time / DAY_MS)
  const tier = TIERS[streamTier(m.seat.stream)]
  const chrono = streamChrono(m.seat.stream)
  const family: PersonView['family'] = kinOf(slot)
    .filter(
      (k) =>
        k.kind !== 'inlaw' &&
        k.kind !== 'ex' &&
        k.member.birth <= day &&
        (k.kind !== 'spouse' || rel.status !== 'Single'),
    )
    .map((k) => {
      const on = k.member.joined <= day
      return {
        label:
          k.kind === 'spouse'
            ? rel.status === 'Married'
              ? kinLabel('spouse', k.member.gender)
              : 'partner'
            : kinLabel(k.kind, k.member.gender),
        name: `${k.member.first} ${lastNameOn(k.member, day)}`,
        card: on ? cardOf(k.member.slot, time) : null,
      }
    })
    .filter(
      (x) =>
        rel.status !== 'Separated' ||
        (x.label !== 'partner' && x.label !== 'husband' && x.label !== 'wife'),
    )
  for (const c of childrenOn(m, day))
    if (c.slot === null)
      family.push({ label: kinLabel('child', c.gender), name: c.first, card: null })
  const education: PersonView['education'] = []
  if (e.university && day >= e.uniStart)
    education.push({
      name: e.university.name,
      detail: day < e.uniEnd ? 'Studying now' : `Graduated ${civil(e.uniEnd).y}`,
    })
  education.push({
    name: e.school.name,
    detail: day < e.schoolEnd ? 'At school now' : `Class of ${civil(e.schoolEnd).y}`,
  })
  const star = notableOf(slot, m.seat)
  return {
    card,
    joinedDay: Math.floor(m.joined),
    birth: m.birth,
    age,
    gender: m.gender,
    pronouns: ['he/him', 'she/her', 'they/them'][m.gender],
    home: { city: home.name, country: COUNTRIES[home.country].name },
    city: {
      name: city.name,
      admin: city.admin,
      country: COUNTRIES[city.country].name,
      lat: city.lat,
      lon: city.lon,
      idx: city.idx,
      countryIdx: city.country,
    },
    offset: ZONES[city.zone].offset,
    language: countryOf(slot).language,
    bio: bioOn(l, day, p),
    cover: coverOn(slot, day),
    occupation: { title: occ.title, place: occ.place },
    education,
    relationship:
      rel.status === 'Single' && !rel.union
        ? { status: 'Single', since: 0, partner: null, partnerName: '' }
        : {
            status: rel.status,
            since: rel.status === 'Single' ? 0 : rel.since,
            partner:
              rel.status !== 'Single' && rel.status !== 'Separated' && mate && mate.joined <= day
                ? cardOf(mate.slot, time)
                : null,
            partnerName:
              rel.status === 'Single' || rel.status === 'Separated'
                ? ''
                : mate
                  ? `${mate.first} ${lastNameOn(mate, day)}`
                  : `${rel.union!.partner!.first} ${rel.union!.partner!.last}`,
          },
    family,
    pets: petsOn(l, day).map((x) => `${x.name} the ${x.species}`),
    interests: hobbiesOn(l, day).map((h) => ({ id: h.topic, label: INTERESTS[h.topic].label })),
    communities: l.communities.map((c) => ({ key: c.key, name: c.name, members: c.members })),
    traits: TRAITS.map((t) => ({ low: t.low, high: t.high, value: p[t.id] }))
      .sort((a, b) => Math.abs(b.value - 0.5) - Math.abs(a.value - 0.5))
      .slice(0, 6),
    friendCount: friends.length,
    friends: [...friends]
      .sort((a, b) => b.closeness - a.closeness)
      .slice(0, 9)
      .map((f) => cardOf(f.slot, time)),
    following: card.joined
      ? followingOf(slot, day)
          .slice(0, 6)
          .map((n) => cardOf(n.slot, time))
      : [],
    posting: {
      name: tier.name,
      about: tier.about,
      perDay: postsPerDay(streamTier(m.seat.stream)),
      chronotype: CHRONOTYPES[chrono],
      hours: Array.from({ length: 24 }, (_, h) => wakefulness(chrono, h + 0.5, 0)),
    },
    postCount: card.joined ? countPosts(slot, time) : 0,
    postsLastWeek: card.joined ? countPosts(slot, time, time - 7 * DAY_MS) : 0,
    lastSeen: card.joined ? lastSeen(slot, m.seat, time, joinInstant(m)) : null,
    events: card.joined ? eventsOf(slot, day, time) : [],
    shot: star ? 1 : 0,
  }
}

/** What a relative of the author is to them at an instant. */
export const kinWordAt = (author: number, slot: number, time: number): string | null =>
  kinWord(author, slot, today(time, author))
/** What has come between two friends so far: nothing tells of an ending, or of peace, to come. */
const endingOf = (f: Friendship, time: number): Pick<FriendItem, 'until' | 'end' | 'again'> => {
  const over = f.until <= time / DAY_MS
  return {
    until: over ? f.until : null,
    end: over ? f.end : null,
    again: f.again <= time / DAY_MS ? f.again : null,
  }
}

const need = (id: number): number => {
  if (!isValidId(id))
    throw new Error(
      `There is no person ${id}. IDs run from 1 to ${POPULATION.toLocaleString('en')}.`,
    )
  return slotOf(id)
}

export interface Facets {
  countries: {
    idx: number
    code: string
    name: string
    language: string
    people: number
    cities: { idx: number; name: string; lat: number; lon: number; people: number; zone: number }[]
  }[]
  interests: { id: number; label: string; group: string }[]
  occupations: string[]
  tiers: { id: number; name: string; about: string }[]
  traits: { id: string; low: string; high: string }[]
  languages: string[]
}

export const api = {
  facets(): Facets {
    return {
      countries: COUNTRIES.map((c) => ({
        idx: c.idx,
        code: c.code,
        name: c.name,
        language: c.language,
        people: c.blocks * 64,
        cities: c.cities.map((x) => ({
          idx: x.idx,
          name: x.name,
          lat: x.lat,
          lon: x.lon,
          people: x.blocks * 64,
          zone: x.zone,
        })),
      })),
      interests: INTERESTS.map((i, id) => ({ id, label: i.label, group: i.group })).sort((a, b) =>
        a.label < b.label ? -1 : 1,
      ),
      occupations: [
        ...new Set(
          INDUSTRIES.flatMap((i) => i.places)
            .flatMap((p) => p.roles)
            .map((r) => r.split('|')[0].split('>')[0]),
        ),
      ].sort(),
      tiers: TIERS.map((t, id) => ({ id, name: t.name, about: t.about })),
      traits: TRAITS.map((t) => ({ ...t })),
      languages: LANGUAGES,
    }
  },
  world: () => ({
    seed: WORLD_SEED,
    version: GENERATOR_VERSION,
    population: POPULATION,
    targets: TARGETS,
    launch: LAUNCH_DAY * DAY_MS,
    horizon: (LAUNCH_DAY + HORIZON_DAYS) * DAY_MS,
  }),
  pulse,

  feed(
    now: number,
    before: number,
    count: number,
    country: number | null,
  ): { posts: PostView[]; cursor: number; covered: number } {
    const f = homeFeed(now, before, count, country)
    return { posts: f.refs.map((r) => postView(r, now)), cursor: f.cursor, covered: f.covered }
  },
  live(from: number, to: number, span: number, country: number | null): PostView[] {
    return livePosts(from, to, span, country, 6).map((r) => postView(r, to))
  },
  second(
    time: number,
    offset: number,
    limit: number,
  ): { total: number; posts: PostView[]; perCountry: { name: string; posts: number }[] } {
    const from = Math.floor(time / 1000) * 1000
    const w = postWindow(from - 1, from + 999)
    const posts: PostView[] = []
    for (let i = offset; i < Math.min(w.total, offset + limit); i++)
      posts.push(postView(w.at(i), from + 1000))
    const by = COUNTRIES.map((c) => ({
      name: c.name,
      posts: postWindow(
        from - 1,
        from + 999,
        c.zones.map((z) => z.idx),
      ).total,
    })).sort((a, b) => b.posts - a.posts)
    return { total: w.total, posts, perCountry: by.slice(0, 8) }
  },

  /** A few real posts from a window with where they were made, for the map. */
  flashes(from: number, to: number, count: number): { city: number; key: string; time: number }[] {
    const w = postWindow(from, to)
    if (!w.total) return []
    return Array.from({ length: Math.min(count, w.total) }, (_, i) => {
      const ref = w.at(within(hash2(NS, Math.floor(from / 250), i), w.total))
      return {
        city: cityOn(getLife(ref.slot), LAUNCH_DAY + ref.day).idx,
        key: keyOf(ref),
        time: ref.time,
      }
    })
  },

  person: (id: number, time: number): PersonView => personView(need(id), time),
  cards: (ids: number[], time: number): PersonCard[] =>
    ids.filter(isValidId).map((id) => cardOf(slotOf(id), time)),
  timeline(
    id: number,
    time: number,
    before: number,
    count: number,
    photos: boolean,
  ): { posts: PostView[]; cursor: number | null } {
    const slot = need(id)
    const t = walk(
      slot,
      time,
      before,
      count,
      photos
        ? (r) => {
            const c = contentOf(r)
            return c.image !== null && c.image.scene !== 'meme'
          }
        : () => true,
      photos ? 900 : 7000,
    )
    return { posts: t.refs.map((r) => postView(r, time)), cursor: t.cursor }
  },
  /** Posts per year, exact, so a long history can be jumped through. */
  years(id: number, time: number): { year: number; posts: number }[] {
    const slot = need(id)
    const m = getMember(slot)
    const seat = m.seat
    const end = localDayIndex(time, streamZone(seat.stream))
    const out: { year: number; posts: number }[] = []
    for (let y = civil(m.joined).y; dayNumber(y, 1, 1) - LAUNCH_DAY <= end; y++) {
      let n = 0
      for (
        let e = Math.max(firstDay(m), dayNumber(y, 1, 1) - LAUNCH_DAY);
        e < Math.min(end, dayNumber(y + 1, 1, 1) - LAUNCH_DAY);
        e++
      )
        n += countOnDay(seat, e)
      if (civil(LAUNCH_DAY + end).y === y)
        n += postsOnDay(slot, seat, end).filter((p) => p.time <= time).length
      out.push({ year: y, posts: n })
    }
    return out.reverse()
  },
  friends(
    id: number,
    time: number,
    offset: number,
    limit: number,
    tie: string | null,
  ): {
    total: number
    /** How many are no longer friends, and how many fell out but made up. */
    past: number
    back: number
    ties: Record<string, number>
    items: FriendItem[]
  } {
    const slot = need(id)
    const day = time / DAY_MS
    const ever = friendsBy(slot, day)
    const all = ever.filter((f) => holds(f, day))
    const back = all.filter((f) => f.until <= day)
    const ties: Record<string, number> = {}
    for (const f of all) ties[f.tie] = (ties[f.tie] ?? 0) + 1
    const list =
      tie === 'past'
        ? ever.filter((f) => !holds(f, day)).sort((a, b) => b.until - a.until)
        : tie === 'back'
          ? back.sort((a, b) => b.again - a.again)
          : all
              .filter((f) => !tie || f.tie === (tie as Tie))
              .sort((a, b) => b.closeness - a.closeness || a.since - b.since)
    return {
      total: all.length,
      past: ever.length - all.length,
      back: back.length,
      ties,
      items: list.slice(offset, offset + limit).map((f) => ({
        card: cardOf(f.slot, time),
        since: f.since,
        ...endingOf(f, time),
        tie: f.tie,
        label: tieLabel(slot, f, today(time, slot)),
      })),
    }
  },
  mutual(
    a: number,
    b: number,
    time: number,
  ): {
    friends: boolean
    /** When they became friends, if they ever have, when and how it ended, and when they made up. */
    since: number
    until: number | null
    end: FriendItem['end']
    again: number | null
    tie: Tie | null
    label: string
    people: PersonCard[]
  } {
    const [x, y] = [need(a), need(b)]
    const day = time / DAY_MS
    const tie = friendsBy(x, day).find((f) => f.slot === y)
    return {
      friends: !!tie && holds(tie, day),
      since: tie?.since ?? 0,
      ...(tie ? endingOf(tie, time) : { until: null, end: null, again: null }),
      tie: tie?.tie ?? null,
      label: tie ? tieLabel(x, tie, today(time, x)) : '',
      people: mutualFriends(x, y, day).map((s) => cardOf(s, time)),
    }
  },
  suggested(id: number, time: number, limit: number): { card: PersonCard; mutual: number }[] {
    const slot = need(id)
    return suggestions(slot, time / DAY_MS, limit).map((s) => ({
      card: cardOf(s.slot, time),
      mutual: s.mutual,
    }))
  },
  followers(
    id: number,
    time: number,
    offset: number,
    limit: number,
  ): { total: number; people: PersonCard[] } {
    const slot = need(id)
    const n = notableOf(slot, seatOf(slot))
    const total = n ? followersOn(n, today(time, slot)) : 0
    const people: PersonCard[] = []
    for (let i = total - 1 - offset; i >= 0 && people.length < limit; i--)
      people.push(cardOf(followerAt(n!, i), time))
    return { total, people }
  },
  /** A yearly summary of a life, for playing it back. */
  story(
    id: number,
    time: number,
  ): {
    from: number
    frames: {
      day: number
      age: number
      card: PersonCard
      relationship: string
      friends: number
      events: string[]
    }[]
  } {
    const slot = need(id)
    const m = getMember(slot)
    const l = getLife(slot)
    const end = today(time, slot)
    const events = milestonesOf(slot)
    const frames = []
    const y0 = civil(m.birth).y + 13
    for (let y = Math.max(y0, civil(end).y - 45); y <= civil(end).y; y++) {
      const day = Math.min(end, dayNumber(y, 12, 28))
      if (day < m.birth + 13 * YEAR) continue
      const pretend = day * DAY_MS
      const card = cardOf(slot, pretend)
      const j = jobOn(l, day)
      frames.push({
        day,
        age: yearsBetween(m.birth, day),
        card: {
          ...card,
          avatar: {
            ...portraitOn(m, Math.max(day, m.joined)),
            age: yearsBetween(m.birth, day),
            kind: 'face' as const,
          },
          line: j
            ? `${titleOn(j, day)}${j.place.name === 'At home' ? '' : ` · ${j.place.name}`}`
            : occupationOn(l, day).title,
          city: cityOn(l, day).name,
        },
        relationship: relationOn(m, day).status,
        friends: friendsOn(slot, day).length,
        events: events
          .filter((e) => e.kind !== 'trip' && civil(e.day).y === y && e.day <= end)
          .map((e) => e.text),
      })
    }
    return { from: m.birth, frames }
  },
  /** What a saved person has been up to since a moment. */
  since(
    id: number,
    from: number,
    time: number,
  ): { posts: number; events: string[]; friends: number; lost: number; back: number } {
    const slot = need(id)
    const [d0, d1] = [today(from, slot), today(time, slot)]
    const then = friendsOn(slot, from / DAY_MS)
    const now = friendsOn(slot, time / DAY_MS)
    const lost = then.filter((f) => !holds(f, time / DAY_MS)).length
    const back = now.filter((f) => f.since <= from / DAY_MS && !holds(f, from / DAY_MS)).length
    return {
      posts: countPosts(slot, time, from),
      events: milestonesOf(slot)
        .filter((e) => e.day > d0 && e.day <= d1)
        .map((e) => e.text),
      friends: now.length - (then.length - lost) - back,
      lost,
      back,
    }
  },

  post(key: string, time: number): { post: PostView; serial: number; rank: number } | null {
    const ref = refOf(key)
    return ref && ref.time <= time
      ? { post: postView(ref, time), serial: serialOf(ref), rank: ref.pos }
      : null
  },
  /** When a real post has not happened yet at the viewed instant. */
  postTime(key: string): number | null {
    return refOf(key)?.time ?? null
  },
  bySerial(serial: number): string | null {
    const ref = postBySerial(serial)
    return ref ? keyOf(ref) : null
  },
  reactors(
    key: string,
    time: number,
    offset: number,
    limit: number,
  ): { person: PersonCard; time: number; type: number }[] {
    const ref = refOf(key)
    return ref
      ? reactorsAt(ref, time, offset, limit).map((r) => ({
          person: cardOf(r.slot, time),
          time: r.time,
          type: r.type,
        }))
      : []
  },

  trending: (time: number, country: number | null, limit: number): TopicView[] =>
    trending(time, country, limit).map(topicView),
  topic(
    id: string,
    time: number,
    limit: number,
  ): { topic: TopicView; posts: PostView[]; sampled: number; who: PersonCard | null } | null {
    const e = eventById(id)
    if (!e) return null
    const day = time / DAY_MS
    const z =
      e.scope === 'world'
        ? 0
        : e.scope === 'country'
          ? COUNTRIES[e.where].zones[0].idx
          : e.scope === 'zone'
            ? e.where
            : CITIES[e.where].zone
    const known = trending(time, e.scope === 'world' ? null : ZONES[z].country, 400).find(
      (t) => t.event.id === id,
    )
    const level = intensity(e, day, z)
    const topic = topicView(
      known ?? {
        event: e,
        perHour: 0,
        phase: 'fading',
        curve: Array.from(
          { length: 24 },
          (_, i) => intensity(e, day - 7 + (7 * i) / 23, z) / e.reach,
        ),
      },
    )
    const found =
      limit > 0 && level > 0.0004 && day >= e.start
        ? postsAbout(e, time, limit, 2400)
        : { refs: [], sampled: 0 }
    return {
      topic,
      posts: found.refs.map((r) => postView(r, time)),
      sampled: found.sampled,
      who: e.who === undefined ? null : cardOf(e.who, time),
    }
  },
  top: (
    time: number,
    country: number | null,
    limit: number,
  ): { post: PostView; rising: boolean }[] =>
    topPosts(time, country, limit).map((t) => ({ post: postView(t.ref, time), rising: t.rising })),

  explore(
    f: Filters,
    time: number,
    cursor: number,
    limit: number,
  ): Omit<ExploreResult, 'slots'> & { people: PersonCard[]; ms: number } {
    const t0 = performance.now()
    const { slots, ...rest } = explore(f, time, cursor, limit)
    return { ...rest, people: slots.map((s) => cardOf(s, time)), ms: performance.now() - t0 }
  },
  /** One round of a name search. Ask for the next round to keep looking. */
  names(
    query: string,
    time: number,
    limit: number,
    round = 0,
  ): { people: PersonCard[]; scanned: number; hits: number; pool: number; countries: number } {
    const { slots, ...rest } = findByName(query, time, limit, round)
    return { ...rest, people: slots.map((s) => cardOf(s, time)) }
  },
  random: (n: number, time: number): number => idOf(randomMember(n, time)),
  randomPost(n: number, time: number): string {
    const w = postWindow(time - DAY_MS, time)
    return keyOf(w.at(within(hash2(NS, n, 77), w.total)))
  },
  people(time: number): {
    active: PersonCard[]
    fresh: { card: PersonCard; time: number }[]
    birthdays: { card: PersonCard; age: number }[]
    stars: PersonCard[]
  } {
    const w = postWindow(time - 60_000, time)
    const active = [
      ...new Set(
        Array.from(
          { length: 8 },
          (_, i) => w.at(within(hash2(NS, Math.floor(time / 60_000), i), w.total)).slot,
        ),
      ),
    ]
    return {
      active: active.map((s) => cardOf(s, time)),
      fresh: newAccounts(time - 6 * 3_600_000, time, 8).map((x) => ({
        card: cardOf(x.slot, time),
        time: x.time,
      })),
      birthdays: birthdaysToday(time, 8).map((s) => ({
        card: cardOf(s, time),
        age: yearsBetween(getMember(s).birth, today(time, s)),
      })),
      stars: worldNotables()
        .filter((n) => n.fameFrom < time / DAY_MS)
        .slice(0, 12)
        .map((n) => cardOf(n.slot, time))
        .sort((a, b) => b.followers - a.followers)
        .slice(0, 8),
    }
  },
  community(
    key: string,
    time: number,
    offset: number,
    limit: number,
  ): {
    key: string
    name: string
    topic: string
    topicId: number
    members: number
    scope: string
    people: PersonCard[]
    related: { key: string; name: string; members: number }[]
  } | null {
    const c = communityByKey(key)
    if (!c) return null
    const people: PersonCard[] = []
    for (let i = offset; i < c.members && people.length < limit; i++) {
      const card = cardOf(communityMember(c, i), time)
      if (card.joined) people.push(card)
    }
    const related = []
    for (let i = 0; i < communityCount(c.layer) && related.length < 6; i++) {
      const o = community(c.layer, Math.max(0, c.country), i)
      if (o.topic === c.topic && o.key !== c.key)
        related.push({ key: o.key, name: o.name, members: o.members })
    }
    return {
      key: c.key,
      name: c.name,
      topic: INTERESTS[c.topic].label,
      topicId: c.topic,
      members: c.members,
      scope: c.country < 0 ? 'Worldwide' : COUNTRIES[c.country].name,
      people,
      related,
    }
  },
  communities(
    country: number | null,
    limit: number,
  ): { key: string; name: string; members: number; topic: string }[] {
    const layers = country === null ? [2, 3] : [0, 1]
    return layers
      .flatMap((l) =>
        Array.from({ length: communityCount(l) }, (_, i) => community(l, country ?? 0, i)),
      )
      .sort((a, b) => b.members - a.members)
      .slice(0, limit)
      .map((c) => ({
        key: c.key,
        name: c.name,
        members: c.members,
        topic: INTERESTS[c.topic].label,
      }))
  },
  country(
    idx: number,
    time: number,
  ): {
    name: string
    code: string
    language: string
    members: number
    population: number
    stars: PersonCard[]
    cities: {
      idx: number
      name: string
      people: number
      sky: string
      temp: number
      offset: number
    }[]
  } {
    const c = COUNTRIES[idx]
    return {
      name: c.name,
      code: c.code,
      language: c.language,
      population: c.blocks * 64,
      members: c.zones.reduce((a, z) => a + membersAt(time, z.idx), 0),
      stars: notablesOf(idx)
        .slice(0, 6)
        .map((n) => cardOf(n.slot, time))
        .filter((x) => x.followers > 0),
      cities: [...c.cities]
        .sort((a, b) => b.blocks - a.blocks)
        .slice(0, 12)
        .map((x) => {
          const w = weatherOn(x, localDay(time, x.zone))
          return {
            idx: x.idx,
            name: x.name,
            people: x.blocks * 64,
            sky: w.sky,
            temp: w.temp,
            offset: ZONES[x.zone].offset,
          }
        }),
    }
  },

  breakdown,
  series: activitySeries,
  growth: growthSeries,
  demographics,
  storage: (time: number) => storageAvoided(pulse(time)),
  engine: () => ({ caches: cacheStats() }),
  clear: () => clearCaches(),
}
