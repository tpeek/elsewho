import { pow } from '../exact'
import { postsOnDay, postSeed, turnOf, type PostRef } from '../activity'
import { Lru } from '../cache'
import { anniversary, civil, holidayOn, WEEKDAYS, yearsBetween } from '../calendar'
import { DAY_MS, LAUNCH_DAY } from '../config'
import { INTERESTS } from '../data/interests'
import { eventsNear, type WorldEvent } from '../events'
import { kinLabel, kinOf, type Kin, type Member } from '../family'
import { hash2, namespace, Rng } from '../hash'
import {
  childrenOn,
  cityOn,
  getLife,
  hobbiesOn,
  jobOn,
  milestonesOf,
  occupationOn,
  partner,
  petsOn,
  projectAt,
  relationOn,
  titleOn,
  tripOn,
  type ChildInfo,
  type Life,
  type Milestone,
  type Pet,
  type Trip,
  article,
  low,
} from '../life'
import { cityOfBlock, CITIES, COUNTRIES, ZONES, blockOf, type City } from '../partition'
import { personalityOf, type Personality } from '../personality'
import { weatherOn, type Weather } from '../weather'
import type { AvatarSpec } from '../visuals/avatar'
import { portraitOn } from '../visuals/portrait'
import type { SceneSpec } from '../visuals/scenes'
import {
  AGE,
  type Block,
  choose,
  CLOCK,
  edition,
  expand,
  fits,
  type Resolver,
  type Template,
  templates,
} from './grammar'
import {
  BIRTHDAY,
  EMOJI,
  EVENT,
  FOOD,
  FOOD_BY_COUNTRY,
  HEADLINES,
  HOLIDAY,
  KIN_NEWS,
  LAUGH,
  LEX,
  MEME_IMAGES,
  NEWS,
  POSTS,
  SOURCES,
  TAILS,
} from './library'
import { HOBBY_MOMENTS, WORK_MOMENTS } from './moments'

export type Category =
  | 'everyday'
  | 'complaint'
  | 'joke'
  | 'question'
  | 'food'
  | 'pets'
  | 'family'
  | 'work'
  | 'exercise'
  | 'hobby'
  | 'travel'
  | 'recommendation'
  | 'nostalgia'
  | 'reflection'
  | 'random'
  | 'article'
  | 'meme'
  | 'local'
  | 'project'
  | 'photo'
  | 'birthday'
  | 'holiday'
  | 'event'
  | 'news'

export type Mood = 'happy' | 'sad' | 'funny' | 'angry' | 'love' | 'neutral' | 'awe'

export type ImageSpec = SceneSpec

export interface PostContent {
  category: Category
  /** Text with people written as ⟦slot|Name⟧. */
  text: string
  /** The library line it was made from, which is how repetition is measured. */
  line: string
  mood: Mood
  /** What replies can refer to: a dish, a pet, a place. */
  subject: string
  image: ImageSpec | null
  link: { title: string; source: string } | null
  milestone: Milestone | null
  /** The relative whose birthday or news it is. */
  relative: number | null
  event: WorldEvent | null
  city: City
  trip: Trip | null
  /** 0..1: how much people like this one. */
  quality: number
}

const NS = namespace('compose')
const YEAR = 365.2425

export const mention = (m: { slot: number }, name: string): string => `⟦${m.slot}|${name}⟧`
export const plainText = (s: string): string => s.replace(/⟦\d+\|([^⟧]*)⟧/g, '$1')

const cache = new Lru<string, PostContent>('posts', 4000)
export const contentOf = (ref: PostRef): PostContent =>
  cache.get(`${ref.slot}.${ref.day}.${ref.ticket}`, () => compose(ref))

const pronoun = (g: 0 | 1 | 2) => ({
  he: ['he', 'she', 'they'][g],
  him: ['him', 'her', 'them'][g],
  his: ['his', 'her', 'their'][g],
})
const upper = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)
const NUM = [
  'zero',
  'one',
  'two',
  'three',
  'four',
  'five',
  'six',
  'seven',
  'eight',
  'nine',
  'ten',
  'eleven',
  'twelve',
]

/** The language someone writes in; used for food, laughter and the "translated" note. */
export function languageOf(slot: number): string {
  const c = COUNTRIES[CITIES[cityOfBlock(blockOf(slot))].country]
  return c.language
}

/** Everything a line can ask about someone at a moment: a pet, a boss, rain. */
export function factsOf(slot: number, time: number): Resolver {
  const life = getLife(slot)
  const m = life.member
  const zone = ZONES[cityOn(life, Math.floor(time / DAY_MS)).zone]
  const day = Math.floor((time + zone.offset * 3_600_000) / DAY_MS)
  const city = cityOn(life, day)
  const here = tripOn(m, day)?.city ?? city
  const local = (time + ZONES[here.zone].offset * 3_600_000) / DAY_MS
  const p = personalityOf(slot, m.seat, (day - m.birth) / YEAR)
  return new Context(life, day, (local - Math.floor(local)) * 24, city, new Rng(0), p)
}

/* ----------------------------------------------------------------- context */

class Context implements Resolver {
  readonly m: Member
  readonly age: number
  readonly hour: number
  readonly weather: Weather
  readonly kids: ChildInfo[]
  readonly pets: Pet[]
  readonly trip: Trip | null
  readonly dow: number
  readonly married: boolean
  readonly together: boolean
  private values = new Map<string, string>()
  private kinCache: Kin[] | null = null
  vars: Record<string, string> = {}
  subject = ''
  /** Which child a line is about: "taller than me now" is not the five-year-old. */
  ages: [from: number, to: number] = [3, 18]

  constructor(
    readonly life: Life,
    readonly day: number,
    hour: number,
    readonly city: City,
    readonly r: Rng,
    readonly p: Personality,
  ) {
    this.m = life.member
    this.age = yearsBetween(this.m.birth, day)
    this.hour = hour
    this.trip = tripOn(this.m, day)
    this.weather = weatherOn(this.trip ? this.trip.city : city, day)
    this.kids = childrenOn(this.m, day)
    this.pets = petsOn(life, day)
    this.dow = civil(day).dow
    const rel = relationOn(this.m, day)
    this.together = rel.union !== null && rel.status !== 'Separated' && rel.status !== 'Single'
    this.married = rel.status === 'Married'
  }

  get kin(): Kin[] {
    return (this.kinCache ??= kinOf(this.m.slot))
  }
  private kid(from: number, to: number): ChildInfo | undefined {
    return this.kids.find((k) => {
      const a = yearsBetween(k.birth, this.day)
      return a >= from && a <= to
    })
  }

  has(c: string): boolean {
    const h = this.hour
    const w = this.weather
    if (CLOCK[c]) return CLOCK[c][1](h)
    /* Where someone works, and as what: <at-fire/police>, <as-nurse>. See data/work.ts. */
    if (/^a[ts]-/.test(c)) {
      const j = jobOn(this.life, this.day)
      const title = j ? j.title.toLowerCase().replace(/ /g, '-') : ''
      return c
        .slice(3)
        .split('/')
        .some((x) => (c[1] === 't' ? j?.place.kind.id === x : title.includes(x)))
    }
    /* What they are in the middle of: <on-garden/shed>. The ids are in life.ts. */
    if (c.startsWith('on-')) return c.slice(3).split('/').includes(this.vars.project)
    switch (c) {
      case 'morning':
        return h >= 5 && h < 11
      case 'midday':
        return h >= 11 && h < 14
      case 'afternoon':
        return h >= 14 && h < 17
      case 'evening':
        return h >= 17 && h < 22
      case 'night':
        return h >= 22 || h < 4
      case 'mon':
        return this.dow === 1
      case 'fri':
        return this.dow === 5
      case 'weekend':
        return this.dow === 0 || this.dow === 6
      case 'weekday':
        return this.dow > 0 && this.dow < 6
      case 'rain':
        return w.sky === 'rain'
      case 'storm':
        return w.sky === 'storm'
      case 'snow':
        return w.sky === 'snow'
      case 'fog':
        return w.sky === 'fog'
      case 'windy':
        return w.sky === 'windy'
      case 'sunny':
        return w.sky === 'sunny' && h > 7 && h < 20
      case 'hot':
        return w.temp >= 32
      case 'cold':
        return w.temp <= 3
      case 'spring':
      case 'summer':
      case 'autumn':
      case 'winter':
        return w.season === c
      case 'partner':
        return this.together
      case 'single':
        return !this.together
      case 'married':
        return this.married
      case 'kids':
        return this.kid(3, 18) !== undefined
      case 'smallkids':
        return this.kid(3, 7) !== undefined
      case 'schoolkids':
        return this.kid(6, 12) !== undefined
      case 'teens':
        return this.kid(13, 18) !== undefined
      case 'grandkids':
        return (
          this.age > 48 &&
          this.kin.some((k) => k.kind === 'grandchild' && k.member.birth < this.day)
        )
      case 'sibling':
        return this.kin.some((k) => k.kind === 'sibling')
      case 'parentAlive':
        return this.age < 62
      case 'pet':
        return this.pets.length > 0
      case 'dog':
      case 'cat':
      case 'rabbit':
      case 'parrot':
        return this.pets.some((x) => x.species === c)
      case 'job':
        return jobOn(this.life, this.day) !== null && this.day < this.life.retires
      /* Somewhere to go, with other people in it and somebody in charge of them. */
      case 'boss': {
        const j = jobOn(this.life, this.day)
        return (
          !!j &&
          this.day < this.life.retires &&
          !['home', 'household'].includes(j.place.industry.id) &&
          !/owner$|^Farmer$/.test(j.title)
        )
      }
      case 'student':
        return occupationOn(this.life, this.day).title === 'Student'
      case 'retired':
        return this.day >= this.life.retires
      case 'promoted': {
        const j = jobOn(this.life, this.day)
        return !!j && this.day > j.promotedOn
      }
      case 'longjob': {
        const j = jobOn(this.life, this.day)
        return !!j && this.day - j.start > 6 * YEAR
      }
      case 'newjob': {
        const j = jobOn(this.life, this.day)
        return !!j && this.day - j.start < 40
      }
      case 'home':
        return this.day >= this.life.homeBought
      case 'movedin':
        return this.life.moves.some(
          (x) => x.day < this.day && this.day - x.day < 12 * YEAR && this.day - x.day > 300,
        )
      case 'trip':
        return this.trip !== null
      case 'teen':
        return this.age < 19
      /* Still at school, and a day when it is open. */
      case 'pupil':
        return this.day < this.life.education.schoolEnd
      case 'term': {
        const { m, d } = civil(this.day)
        const holidays = w.season === 'summer' || (m === 12 && d > 19) || (m === 1 && d < 4)
        return this.has('pupil') && this.has('weekday') && !holidays
      }
      case 'young':
        return this.age < 32
      case 'old':
        return this.age >= 58
      case 'grump':
        return this.p.optimism < 0.42
      case 'sunnyp':
        return this.p.optimism > 0.62
      case 'warm':
        return this.p.expressiveness > 0.5
      case 'early':
      case 'middle':
      case 'late':
        return this.vars.stage === c
      default:
        return AGE.test(c) && this.age >= parseInt(c)
    }
  }

  slot(name: string): string {
    const known = this.values.get(name)
    if (known !== undefined) return known
    const low = name.charAt(0).toLowerCase() + name.slice(1)
    const v = low !== name ? upper(this.slot(low)) : this.resolve(name)
    this.values.set(name, v)
    return v
  }

  private resolve(name: string): string {
    if (this.vars[name] !== undefined) return this.vars[name]
    const { r, m, day } = this
    const base = name.replace(/\d+$/, '')
    const country = COUNTRIES[this.city.country]
    const number = (a: number, b: number) => a + r.int(b - a + 1)
    switch (name) {
      case 'spouse2':
        return this.together ? this.slot('spouse') : 'Nobody'
      case 'weekday2':
        return WEEKDAYS[1 + r.int(5)]
      case 'temp2':
        return String(weatherOn(this.city, day - 2).temp)
      case 'tripcity2':
        return r.pick(country.cities).name
      case 'n2':
        return String(number(2, 9))
    }
    switch (base) {
      case 'n':
        return String(number(3, 14))
      case 'age':
        return String(this.age)
      case 'temp':
        return String(this.weather.temp)
      case 'city':
        return this.city.name
      case 'country':
        return withArticle(country.name)
      case 'weekday':
        return WEEKDAYS[this.dow]
      case 'season':
        return this.weather.season === 'wet' || this.weather.season === 'dry'
          ? 'January'
          : ['spring', 'summer', 'autumn', 'winter'][r.int(4)]
      case 'year':
        return String(civil(day).y)
      case 'oldyear':
        return String(
          Math.max(1955, civil(m.birth).y + number(12, Math.max(13, Math.min(24, this.age - 4)))),
        )
      case 'transit':
        return ['bus', 'train', 'metro', 'tram', 'bus'][hash2(NS, this.city.idx, 1) % 5]
      case 'boy':
        return m.gender === 1 ? 'girl' : m.gender === 0 ? 'boy' : 'kid'
      case 'spouse':
      case 'spousehim':
      case 'spousehis':
      case 'spouserel': {
        const s = partner(m)
        const u = m.union!
        const g = s ? s.gender : u.partner!.gender
        if (base === 'spousehim') return pronoun(g).him
        if (base === 'spousehis') return pronoun(g).his
        const rel = this.married
          ? ['husband', 'wife', 'spouse'][g]
          : ['boyfriend', 'girlfriend', 'partner'][g]
        if (base === 'spouserel') return rel
        const first = s ? s.first : u.partner!.first
        const named = s && s.joined < day ? mention(s, first) : first
        return r.chance(0.55) ? named : r.chance(0.5) ? `my ${rel}` : named
      }
      case 'kid':
      case 'kidage':
      case 'kidhis':
      case 'kidhim': {
        const pick = this.kid(...this.ages)
        if (!pick) return base === 'kid' ? 'the little one' : base === 'kidage' ? 'six' : 'their'
        const a = yearsBetween(pick.birth, day)
        if (base === 'kidage') return a < 13 ? NUM[a] : String(a)
        if (base === 'kidhis') return pronoun(pick.gender).his
        if (base === 'kidhim') return pronoun(pick.gender).him
        return pick.first
      }
      case 'age-kid': {
        const k = this.kid(3, 7)
        return k ? NUM[yearsBetween(k.birth, day)] : 'five'
      }
      case 'grandkid':
        return this.kin.find((k) => k.kind === 'grandchild')?.member.first ?? 'The little one'
      case 'parent': {
        const own = this.kin.filter((k) => k.kind === 'parent')
        if (own.length && r.chance(0.35) && this.age >= 18) {
          const k = r.pick(own)
          return k.member.joined < day ? mention(k.member, k.member.first) : k.member.first
        }
        const g = own.length ? r.pick(own).member.gender : r.int(2)
        return g === 1
          ? r.pick(['mum', 'my mother', 'mum'])
          : g === 0
            ? r.pick(['dad', 'my father', 'dad'])
            : 'my parent'
      }
      case 'sibling': {
        const k = r.pick(this.kin.filter((x) => x.kind === 'sibling'))
        return k.member.joined < day ? mention(k.member, k.member.first) : k.member.first
      }
      case 'friend':
        return r.pick(['my cousin', 'a friend', 'an old friend', 'my neighbour'])
      case 'pet':
      case 'dog':
      case 'cat':
      case 'rabbit':
      case 'parrot':
      case 'petage': {
        const p = this.pets.find((x) =>
          base === 'pet' || base === 'petage' ? true : x.species === base,
        )
        if (base === 'petage') {
          const a = p ? Math.max(1, Math.round((day - p.from) / YEAR)) : 3
          return NUM[a] ?? String(a)
        }
        if (p) this.subject = p.name
        return p?.name ?? 'the cat'
      }
      case 'food': {
        const list = (
          r.chance(0.72)
            ? (FOOD_BY_COUNTRY[country.code] ?? FOOD[country.language] ?? FOOD.any)
            : FOOD.any
        ).split(',')
        const f = r.pick(list)
        this.subject ||= f
        return f
      }
      /* Without its article: “the omelette”, not “the an omelette”. */
      case 'dish':
        return this.slot('food').replace(/^an? /, '')
      case 'breakfast':
        return r.pick([
          'cold leftovers',
          'eggs, the good way',
          'toast and too much butter',
          'last night’s rice',
          'coffee and more coffee',
          'cake',
          'soup',
        ])
      case 'job': {
        const j = jobOn(this.life, day)
        return j ? low(titleOn(j, day)) : 'human being'
      }
      case 'ajob': {
        const j = jobOn(this.life, day)
        return article(j ? titleOn(j, day) : 'person')
      }
      case 'athing':
        return article(this.slot('thing'))
      case 'company':
        return jobOn(this.life, day)?.place.name ?? 'work'
      case 'jobyears': {
        const j = jobOn(this.life, day)
        const a = j ? Math.floor((day - j.start) / YEAR) : 7
        return upper(NUM[a] ?? String(a))
      }
      case 'years': {
        const a = m.union ? Math.max(1, Math.floor((day - m.union.start) / YEAR)) : 1
        return NUM[a] ?? String(a)
      }
      case 'yearsin': {
        const mv = this.life.moves.filter((x) => x.day < day).at(-1)
        const a = mv ? Math.max(1, Math.floor((day - mv.day) / YEAR)) : 1
        return upper(NUM[a] ?? String(a))
      }
      case 'oldcity': {
        const i = this.life.moves.filter((x) => x.day < day).length
        return i > 1 ? this.life.moves[i - 2].city.name : CITIES[cityOfBlock(blockOf(m.slot))].name
      }
      case 'school':
        return this.life.education.school.name
      case 'tripcity':
        return this.trip?.city.name ?? r.pick(country.cities).name
      case 'tripday':
        return this.trip ? NUM[Math.min(12, day - this.trip.from + 1)] : 'one'
      case 'projecting':
        return this.vars.projecting ?? 'this project'
      case 'weight':
        return `${(2.6 + 1.6 * r.f()).toFixed(1)} kilos`
      default: {
        const list = LEX[base]
        if (!list) return base
        // "[veg] and [veg2]" should be two vegetables.
        const used = this.values.get(name === base ? `${base}2` : base)
        return r.pick(used === undefined ? list : list.filter((x) => x !== used))
      }
    }
  }
}

/** The author and the relatives most likely to be in the picture, as they look that year. */
function familyPhoto(c: Context, m: Member, day: number): AvatarSpec[] {
  const rank = {
    spouse: c.together ? 0 : 9,
    child: 1,
    parent: 2,
    sibling: 3,
    grandchild: 1,
  } as Record<string, number>
  const near = c.kin
    .filter((k) => (rank[k.kind] ?? 9) < 5 && k.member.birth < day - 13 * YEAR)
    .sort((a, b) => rank[a.kind] - rank[b.kind])
  return [m, ...near.slice(0, 2 + (m.slot % 2)).map((k) => k.member)].map((x) => ({
    ...portraitOn(x, day),
    kind: 'face' as const,
    age: yearsBetween(x.birth, day),
  }))
}

/* --------------------------------------------------------------- composing */

/** True when this is the author's first post on or after `since` (day number). */
function firstSince(ref: PostRef, seat: Member['seat'], since: number): boolean {
  const from = Math.max(0, since - LAUNCH_DAY)
  for (let e = ref.day; e >= from; e--) {
    const posts = postsOnDay(ref.slot, seat, e)
    if (posts.length && (e !== ref.day || posts[0].pos !== ref.pos)) return false
  }
  return true
}

function eventAffinity(e: WorldEvent, c: Context, topics: number[]): number {
  let a = e.interest >= 0 ? (topics.includes(e.interest) ? 3 : 0.6) : 1
  if (e.kind === 'meme') a *= c.age < 30 ? 1.5 : c.age < 45 ? 1 : 0.35
  if (e.kind === 'odd' || e.kind === 'festival') a *= 0.6 + c.age / 70
  return a
}

const MOODS: Partial<Record<Category, Mood>> = {
  complaint: 'angry',
  joke: 'funny',
  meme: 'funny',
  family: 'love',
  pets: 'love',
  birthday: 'happy',
  travel: 'awe',
  photo: 'awe',
  reflection: 'love',
  nostalgia: 'love',
  holiday: 'happy',
  exercise: 'happy',
}
const PHOTO_ODDS: Partial<Record<Category, number>> = {
  photo: 1,
  food: 0.5,
  pets: 0.62,
  travel: 0.7,
  meme: 1,
  holiday: 0.35,
  hobby: 0.3,
  project: 0.35,
  family: 0.16,
  local: 0.25,
  exercise: 0.2,
  everyday: 0.06,
  birthday: 0.25,
  random: 0.04,
}
const PROJECT_WORDS: Record<string, string> = {
  marathon: 'training for a marathon',
  tenk: 'training for a 10k',
  kitchen: 'redoing the kitchen',
  fence: 'fixing the fence',
  guitar: 'learning the guitar',
  novel: 'writing a novel',
  garden: 'digging up the yard for vegetables',
  language: 'learning a new language',
  licence: 'learning to drive',
  bike: 'restoring an old bicycle',
  quilt: 'making a quilt',
  shed: 'building a shed',
  books: 'trying to read fifty books this year',
  attic: 'clearing out the attic',
  swim: 'learning to swim properly',
  bread: 'trying to master sourdough',
}

function compose(ref: PostRef): PostContent {
  const life = getLife(ref.slot)
  const m = life.member
  const day = LAUNCH_DAY + ref.day
  const city = cityOn(life, day)
  const r = new Rng(postSeed(ref))
  const here = tripOn(m, day)?.city ?? city
  const local = (ref.time + ZONES[here.zone].offset * 3_600_000) / DAY_MS
  const hour = (local - Math.floor(local)) * 24
  const p = personalityOf(ref.slot, m.seat, (day - m.birth) / YEAR)
  const c = new Context(life, day, hour, city, r, p)
  const topics = hobbiesOn(life, day).map((h) => h.topic)

  /** The library as it was that day. */
  const lines = (block: Block): Template[] => templates(edition(block, day))
  let category: Category = 'everyday'
  let pool: readonly Template[] = []
  let text = ''
  let line = ''
  const turn = { who: ref.slot, at: turnOf(ref, m.seat) }
  const write = (t: Template) => {
    line = t.source
    c.ages = t.need.includes('smallkids')
      ? [3, 7]
      : t.need.includes('schoolkids')
        ? [6, 12]
        : t.need.includes('teens')
          ? [13, 18]
          : [3, 18]
    text = expand(t.nodes, r, c)
      .replace(/\s+/g, ' ')
      .replace(/ ([,.!?])/g, '$1')
      .replace(/\b([Aa]) (?=8\b|8\d\b|11\b|18\b)/g, '$1n ')
      .trim()
  }
  let milestone: Milestone | null = null
  let relative: number | null = null
  let event: WorldEvent | null = null
  let mood: Mood | null = null
  let scene = ''
  let emojiKey = ''

  const person = (x: Member, first = x.first) => (x.joined < day ? mention(x, first) : first)
  const setWho = (name: string, g: 0 | 1 | 2, x?: Member) => {
    const pn = pronoun(g)
    Object.assign(c.vars, {
      who: x ? person(x, name) : name,
      whohe: pn.he,
      whohim: pn.him,
      whohis: upper(pn.his),
      whoHe: upper(pn.he),
    })
  }

  /* 1. Something happened to the author. */
  const recent = milestonesOf(ref.slot).filter(
    (x) => x.day > day - 15 && x.day <= day && x.day >= Math.floor(m.joined) && NEWS[x.kind],
  )
  if (recent.length) {
    const top = recent.reduce((a, b) => (b.weight > a.weight ? b : a))
    if (
      firstSince(ref, m.seat, top.day) &&
      (top.weight > 1 || top.kind === 'joined' || r.chance(0.5))
    ) {
      milestone = top
      category = 'news'
      pool = lines(NEWS[top.kind])
      c.vars.name = top.name ?? ''
      if (top.kind === 'moved') c.vars.newcity = top.city!.name
      if (top.kind === 'project') c.vars.name = top.text.charAt(0).toLowerCase() + top.text.slice(1)
      const first = kinOf(ref.slot).find((k) => k.member.slot === top.who[0])?.member
      const off = m.union?.offspring.find((o) => o.first === top.name && o.birth === top.day)
      const g = first
        ? first.gender
        : off
          ? off.gender
          : m.union?.partner && top.name === m.union.partner.first
            ? m.union.partner.gender
            : 2
      setWho(top.name ?? '', g, first)
      mood =
        top.kind === 'petloss' || top.kind === 'loss' || top.kind === 'separated' ? 'sad' : 'happy'
      c.subject = top.name ?? ''
      emojiKey = mood === 'sad' ? 'sad' : 'news'
      if (top.kind === 'moved') scene = 'city'
      if (top.kind === 'pet') scene = life.pets.find((x) => x.name === top.name)?.species ?? 'dog'
      if (top.kind === 'home') scene = 'house'
    }
  }

  /* 2. Birthdays: the author's own, then close relatives'. */
  const y = civil(day).y
  if (!pool.length) {
    const own = anniversary(m.birth, y)
    if ((day === own || day === own + 1) && r.chance(0.8) && firstSince(ref, m.seat, own)) {
      category = 'birthday'
      pool = lines(BIRTHDAY.own)
      c.subject = 'birthday'
    } else {
      const close = c.kin.filter(
        (k) =>
          (k.kind === 'spouse'
            ? c.together
            : ['child', 'parent', 'sibling', 'grandchild'].includes(k.kind)) &&
          k.member.birth < day &&
          anniversary(k.member.birth, y) === day,
      )
      if (close.length && r.chance(0.6) && firstSince(ref, m.seat, day)) {
        const k = r.pick(close)
        category = 'birthday'
        pool = lines(k.kind === 'child' && r.chance(0.6) ? BIRTHDAY.child : BIRTHDAY.kin)
        setWho(k.member.first, k.member.gender, k.member)
        c.vars.rel =
          k.kind === 'spouse' && !c.married
            ? ['boyfriend', 'girlfriend', 'partner'][k.member.gender]
            : kinLabel(k.kind, k.member.gender)
        c.vars.whoage = String(yearsBetween(k.member.birth, day))
        c.subject = k.member.first
        relative = k.member.slot
        mood = 'love'
      }
    }
  }

  /* 3. News of close relatives. */
  if (!pool.length && r.chance(0.3)) {
    for (const k of c.kin) {
      if (!['child', 'sibling', 'parent', 'grandchild'].includes(k.kind)) continue
      const hit = milestonesOf(k.member.slot).find(
        (x) =>
          x.day > day - 5 &&
          x.day <= day &&
          KIN_NEWS[x.kind] &&
          (x.kind !== 'child' || k.kind !== 'child'),
      )
      if (!hit || !firstSince(ref, m.seat, hit.day)) continue
      category = 'news'
      milestone = hit
      pool = lines(KIN_NEWS[hit.kind])
      setWho(k.member.first, k.member.gender, k.member)
      c.vars.rel = kinLabel(k.kind, k.member.gender)
      c.subject = k.member.first
      relative = k.member.slot
      mood = 'happy'
      emojiKey = 'news'
      break
    }
  }

  /* 4. The calendar, a trip, shared events, a project. */
  const cal = COUNTRIES[city.country].calendar
  const holiday = pool.length ? undefined : holidayOn(cal, day)
  if (holiday && r.chance(holiday.pull)) {
    category = 'holiday'
    const own = HOLIDAY[holiday.id]
    pool = own ? (r.chance(0.8) ? lines(own) : lines(HOLIDAY.any)) : lines(HOLIDAY.any)
    c.vars.holiday = holiday.name
    c.subject = holiday.name
    if (['christmas', 'xmaseve'].includes(holiday.id) && c.weather.temp < 20) scene = 'snowhouse'
    else if (['newyear', 'nye', 'lunar', 'diwali'].includes(holiday.id)) scene = 'fireworks'
  }
  if (!pool.length && c.trip && r.chance(0.72)) {
    category = 'travel'
    pool = lines(POSTS.travel)
    c.subject = c.trip.city.name
    scene =
      Math.abs(c.trip.city.lat) < 34 && r.chance(0.5)
        ? 'beach'
        : r.pick(['city', 'landscape', 'city', 'sea', 'mountain'])
  }
  if (!pool.length) {
    const near = eventsNear(city, ref.time / DAY_MS).map((x) => ({
      ...x,
      w: x.level * eventAffinity(x.event, c, topics),
    }))
    const total = near.reduce((a, x) => a + x.w, 0)
    const u = r.f()
    if (u < Math.min(0.3, total)) {
      let acc = u * (total / Math.min(0.3, total))
      const hit = near.find((x) => (acc -= x.w) <= 0) ?? near[near.length - 1]
      event = hit.event
      category = 'event'
      pool = lines(EVENT[event.kind])
      Object.assign(c.vars, event.vars, { oddcity: event.vars.city ?? city.name })
      if (event.who !== undefined) {
        const star = getLife(event.who).member
        c.vars.name = mention(star, event.vars.name)
        c.vars.whohim = pronoun(star.gender).him
      }
      c.subject =
        event.vars.title ?? event.vars.short ?? event.vars.fest ?? event.vars.storm ?? event.name
      mood =
        event.kind === 'storm'
          ? 'awe'
          : event.kind === 'meme' || event.kind === 'odd'
            ? 'funny'
            : 'neutral'
      scene = { festival: 'fireworks', storm: 'storm', sky: 'night' }[event.kind as string] ?? ''
    }
  }
  if (!pool.length) {
    const project = projectAt(m, day)
    if (project && r.chance(0.13)) {
      category = 'project'
      const x = (day - project.from) / (project.until - project.from)
      c.vars.stage = x < 0.25 ? 'early' : x < 0.75 ? 'middle' : 'late'
      c.vars.project = project.kind.id
      c.vars.projecting = PROJECT_WORDS[project.kind.id]
      c.subject = project.kind.id === 'licence' ? 'driving' : 'project'
      pool = lines(POSTS.project)
      scene =
        {
          garden: 'garden',
          kitchen: 'workshop',
          fence: 'workshop',
          shed: 'workshop',
          bread: 'bread',
          marathon: 'trail',
          tenk: 'trail',
          bike: 'workshop',
          books: 'books',
          novel: 'books',
          quilt: 'yarn',
          swim: 'sea',
        }[project.kind.id] ?? ''
    }
  }

  /* 5. An ordinary day: weighted by who they are. */
  if (!pool.length) {
    const photoLover = topics.some((t) => INTERESTS[t].id === 'photography') ? 2.2 : 1
    const sporty = topics.some((t) => INTERESTS[t].group === 'sport')
    const foodie = topics.some((t) => INTERESTS[t].group === 'food')
    const hasJob = c.has('job')
    const famous = c.has('smallkids') || c.has('teens') || c.has('grandkids') || c.together
    const weights: [Category, number][] = [
      ['everyday', 15],
      ['hobby', Math.min(15, 6 * topics.length)],
      ['complaint', 9 * (1.35 - p.optimism) * (1.2 - 0.5 * p.agreeableness)],
      ['joke', 8 * p.humor],
      ['question', 8 * p.curiosity],
      ['food', foodie ? 12 : 7],
      ['pets', c.pets.length ? 9 : 0],
      ['family', famous ? 11 * (0.4 + p.expressiveness) : 4],
      ['work', hasJob ? 9 : 0],
      ['exercise', sporty ? 5 : 1.5],
      ['recommendation', 5 * (0.4 + p.agreeableness)],
      ['nostalgia', 6.5 * p.nostalgia * (c.age > 24 ? 1 : 0.2)],
      ['reflection', 5.5 * p.expressiveness],
      ['random', 6 * (0.3 + p.curiosity * p.humor * 2)],
      ['article', c.age > 25 ? 5 : 2],
      ['meme', c.age < 40 ? 7 * p.humor : 2.5 * p.humor],
      ['local', 5],
      ['photo', 7.5 * photoLover],
    ]
    let u = r.f() * weights.reduce((a, [, w]) => a + w, 0)
    category = weights.find(([, w]) => (u -= w) <= 0)?.[0] ?? 'everyday'
    if (category === 'hobby' || (category === 'exercise' && sporty && r.chance(0.5))) {
      const mine =
        category === 'exercise' ? topics.filter((x) => INTERESTS[x].group === 'sport') : topics
      const all = mine.flatMap((x) => lines(HOBBY_MOMENTS[INTERESTS[x].id]))
      const t = choose(all, r, c, turn)
      if (t) {
        const about =
          INTERESTS[mine.find((x) => lines(HOBBY_MOMENTS[INTERESTS[x].id]).includes(t))!]
        write(t)
        c.subject = low(about.label)
        scene = about.scene
        category = 'hobby'
      } else category = 'everyday'
    } else if (category === 'work') {
      const industry = jobOn(life, day)!.place.industry.id
      const t =
        industry === 'household' || r.chance(0.62)
          ? choose(lines(WORK_MOMENTS[industry]), r, c, turn)
          : null
      if (t) write(t)
      c.subject = 'work'
      pool = lines(POSTS.work)
    } else {
      pool = lines(POSTS[category as keyof typeof POSTS])
    }
  }

  if (!text) {
    write(choose(pool, r, c, turn) ?? choose(lines(POSTS.everyday), r, c, turn)!)
  }

  /* Second beats: storytellers say more, the terse stop here. */
  if (
    category !== 'meme' &&
    category !== 'photo' &&
    text.length < 150 &&
    r.chance(0.02 + 0.2 * p.verbosity * p.verbosity)
  ) {
    const tail = r.pick(lines(TAILS[category] ?? TAILS['*']).filter((t) => fits(t, c)))
    if (mood !== 'sad' && tail)
      text += `${/[\p{L}\d]$/u.test(text) ? '.' : ''} ${expand(tail.nodes, r, c)}`
  }

  /* Pictures and links. */
  let image: ImageSpec | null = null
  let link: PostContent['link'] = null
  const sky = c.weather.sky
  const imageSeed = r.u32()
  if (category === 'article') {
    c.vars.city = city.name
    const h = choose(lines(HEADLINES), r, c)!
    link = { title: expand(h.nodes, r, c), source: r.pick(SOURCES) }
    c.subject = 'article'
  } else if (category === 'meme') {
    // Only the age matters: a caption about tonight is not said tonight.
    const caption = r.pick(
      lines(MEME_IMAGES).filter((t) => t.need.every((n) => !AGE.test(n) || c.has(n))),
    )
    const [top, bottom, pic] = expand(caption.nodes, r, c).split('|')
    image = {
      scene: 'meme',
      seed: imageSeed,
      hour,
      sky,
      text: [top, bottom],
      coat: { cat: 0, dog: 1, goose: 2 }[pic],
    }
  } else {
    const odds =
      (category === 'news'
        ? scene
          ? 0.7
          : 0.18
        : category === 'event'
          ? scene
            ? 0.45
            : 0
          : (PHOTO_ODDS[category] ?? 0)) *
      (topics.some((t) => INTERESTS[t].id === 'photography') ? 1.3 : 1)
    if (mood !== 'sad' && r.chance(odds)) {
      let coat: number | undefined
      if (
        category === 'pets' ||
        (category === 'news' && ['dog', 'cat', 'rabbit', 'parrot'].includes(scene))
      ) {
        const pet = life.pets.find((x) => x.name === c.subject) ?? c.pets[0]
        scene = pet?.species ?? 'cat'
        coat = pet?.coat
      }
      if (category === 'food') scene = 'plate'
      if (category === 'birthday') scene = 'cake'
      if (category === 'photo' || !scene) {
        scene =
          hour >= 17 && hour < 20.5 && sky !== 'rain'
            ? 'sunset'
            : sky === 'snow'
              ? 'snow'
              : hour >= 20.5 || hour < 5
                ? 'night'
                : r.pick([
                    'landscape',
                    'city',
                    'sea',
                    'garden',
                    'abstract',
                    'mountain',
                    'window',
                    'road',
                  ])
      }
      image = {
        scene,
        seed: imageSeed,
        hour: Math.round(hour * 10) / 10,
        sky,
        coat,
        place: here.idx,
      }
      if (scene === 'plate') image.dish = c.subject
      if (category === 'family' || (scene === 'community' && category === 'birthday'))
        Object.assign(image, { scene: 'family', people: familyPhoto(c, m, day) })
    }
  }
  if (category === 'photo' && !c.subject) c.subject = 'photo'
  if (category === 'photo' && image?.scene === 'sunset') emojiKey = 'dusk'

  text = style(
    text,
    c,
    r,
    emojiKey || category,
    mood ?? MOODS[category] ?? 'neutral',
    languageOf(ref.slot),
  )

  return {
    category,
    text,
    line,
    mood: mood ?? MOODS[category] ?? 'neutral',
    subject: c.subject,
    image,
    link,
    milestone,
    relative,
    event,
    city: here,
    trip: c.trip,
    quality: Math.min(
      1,
      0.15 +
        0.35 * r.f() +
        0.25 * pow(r.f(), 3) +
        (image ? 0.12 : 0) +
        (category === 'news' ? 0.35 : category === 'birthday' ? 0.3 : 0) +
        0.1 * p.humor,
    ),
  }
}

/* -------------------------------------------------------------------- voice */

export interface Voice {
  lower: boolean
  noStop: boolean
  typo: number
  dots: boolean
  shout: boolean
}

const NS_VOICE = namespace('voice')
/** Permanent habits of punctuation and spelling. */
export function voiceOf(slot: number, birth: number, p: Personality): Voice {
  const r = new Rng(hash2(NS_VOICE, slot, 0))
  const year = birth / YEAR + 1970
  const young = Math.min(1, Math.max(0, (year - 1980) / 28))
  return {
    lower: r.chance(0.02 + 0.3 * young * (1.2 - p.formality)),
    noStop: r.chance(0.12 + 0.45 * young),
    typo: (0.02 + 0.16 * pow(r.f(), 3)) * (1.25 - p.formality),
    dots: r.chance(year < 1968 ? 0.22 : 0.02),
    shout: r.chance(year < 1965 ? 0.05 : 0.006),
  }
}

const outside = (s: string, f: (t: string) => string): string =>
  s
    .split(/(⟦[^⟧]*⟧)/)
    .map((x, i) => (i % 2 ? x : f(x)))
    .join('')

/** Rewrite clean text in someone's own hand. */
export function applyVoice(text: string, v: Voice, p: Personality, r: Rng): string {
  let s = text
  if (r.chance(v.typo)) s = outside(s, (t) => typo(t, r))
  if (v.dots && r.chance(0.7)) s = outside(s, (t) => t.replace(/([a-z])\. (?=[A-Z])/g, '$1... '))
  if (v.noStop) s = s.replace(/([^.!?])\.$/, '$1')
  else if (p.expressiveness > 0.72 && r.chance(0.35))
    s = s.replace(/([^.!?])\.$/, r.chance(0.5) ? '$1!' : '$1!!')
  if (v.lower) s = outside(s, (t) => t.toLowerCase())
  else if (v.shout) s = outside(s, (t) => t.toUpperCase())
  return s
}

function style(
  text: string,
  c: Context,
  r: Rng,
  emojiKey: string,
  mood: Mood,
  language: string,
): string {
  const { p, m } = c
  let s = applyVoice(text, voiceOf(m.slot, m.birth, p), p, r)
  if (mood === 'funny' && r.chance(0.22 * p.expressiveness + 0.05))
    s = `${s} ${r.pick(LAUGH[language] ?? ['haha', 'hahaha', 'lol'])}`
  else if (c.age < 34 && mood !== 'sad' && r.chance(0.05))
    s = r.pick([`ok but ${lead(s)}`, `not to be dramatic but ${lead(s)}`, `honestly ${lead(s)}`])
  if (r.chance(pow(p.emoji, 1.6) * 0.95)) {
    const set = EMOJI[emojiKey] ?? EMOJI.everyday
    const n = p.emoji > 0.75 && r.chance(0.5) ? 2 + r.int(2) : 1
    const e = r.pick(set)
    s += ` ${n === 1 ? e : r.chance(0.5) ? e.repeat(n) : e + r.pick(set)}`
  }
  if (c.age < 45 && r.chance(0.035) && c.subject && c.subject.length < 22)
    s += ` #${c.subject.replace(/[^\p{L}\p{N}]/gu, '')}`
  return s
}

const withArticle = (name: string): string =>
  /^(United|Netherlands|Philippines|Dominican|Gambia|Bahamas|Maldives|DR )/.test(name)
    ? `the ${name}`
    : name

const lead = (s: string): string =>
  /^(I|I’\w+|[A-Z]{2,}|⟦)/.test(s) ? s : s.charAt(0).toLowerCase() + s.slice(1)

function typo(t: string, r: Rng): string {
  const words = t.split(' ')
  const ok = words.map((w, i) => (/^[a-z]{5,}$/.test(w) ? i : -1)).filter((i) => i >= 0)
  if (!ok.length) return t
  const i = r.pick(ok)
  const w = words[i]
  const k = 1 + r.int(w.length - 3)
  words[i] = r.pick([
    w.slice(0, k) + w[k + 1] + w[k] + w.slice(k + 2),
    w.slice(0, k) + w.slice(k + 1),
    w.slice(0, k) + w[k] + w.slice(k),
  ])
  return words.join(' ')
}
