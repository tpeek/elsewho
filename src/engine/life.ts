import { pow } from './exact'
import { Lru } from './cache'
import { civil, dayNumber, yearOf, yearsBetween } from './calendar'
import { INTERESTS } from './data/interests'
import { PET_NAMES } from './data/names'
import { notableOf, type Notable } from './notables'
import { getBlock, getMember, type Member, type OffNetwork, type Union } from './family'
import {
  adoptedWorkplace,
  communitiesOf,
  hobbiesOf,
  schoolOf,
  universityOf,
  workCellOf,
  WORK_STAGES,
  type Community,
  type Hobby,
  type School,
  type University,
  type Workplace,
} from './groups'
import { bucket, cumulative, hash2, hash3, namespace, Rng, unit2, under } from './hash'
import { blockOf, CITIES, COUNTRIES, countryOf, homeCity, ZONES, type City } from './partition'

/**
 * Life histories. Each person's whole biography is laid out as dated facts;
 * a profile "as of" any day is just those facts filtered by date.
 */
const YEAR = 365.2425
const NS_EDU = namespace('education')
const NS_CAREER = namespace('career')
const NS_MOVE = namespace('moves')
const NS_PETS = namespace('pets')
const NS_HOME = namespace('home')
const NS_TRIP = namespace('trips')
const NS_ARC = namespace('projects')
const NS_LOSS = namespace('loss')

/* ---------------------------------------------------------------- education */

/** 0 school, 1 vocational, 2 degree, 3 postgraduate. Depends only on slot and birth. */
export function educationLevel(slot: number, birth: number): 0 | 1 | 2 | 3 {
  const c = countryOf(slot)
  const era = Math.min(1, Math.max(0, (birth + 14000) / 22000)) // later cohorts study more
  const p = c.tertiary * (0.45 + 0.75 * era)
  const u = unit2(NS_EDU, slot, 0)
  return u < p * 0.22 ? 3 : u < p ? 2 : u < p + 0.24 ? 1 : 0
}

export interface Education {
  level: 0 | 1 | 2 | 3
  school: School
  schoolEnd: number
  university: University | null
  uniStart: number
  uniEnd: number
}

function educationOf(m: Member): Education {
  const level = educationLevel(m.slot, m.birth)
  const b = civil(m.birth)
  const schoolEnd = dayNumber(b.y + (b.m >= 9 ? 19 : 18), 6, 12 + (m.slot % 14))
  const y = yearOf(schoolEnd)
  const gap = unit2(NS_EDU, m.slot, 1) < 0.15 ? 1 : 0
  const uniStart = dayNumber(y + gap, 9, 10)
  return {
    level,
    school: schoolOf(m.slot),
    schoolEnd,
    university: level >= 2 ? universityOf(m.slot) : null,
    uniStart: level >= 2 ? uniStart : Infinity,
    uniEnd:
      level >= 2 ? dayNumber(y + gap + (level === 3 ? 6 : 4), 6, 20 + (m.slot % 9)) : Infinity,
  }
}

/* ------------------------------------------------------------------- career */

export interface CareerTiming {
  starts: number[]
  retires: number
}

/** Dates of job changes; a pure function of slot and birth so the graph can use it cheaply. */
export function careerTiming(slot: number, birth: number): CareerTiming {
  const r = new Rng(hash2(NS_CAREER, slot, 0))
  const level = educationLevel(slot, birth)
  const first = birth + ([18.6, 19.8, 22.9, 25][level] + 1.8 * pow(r.f(), 2)) * YEAR
  const retires = Math.floor(birth + (58 + 10 * r.f()) * YEAR)
  const starts = [Math.floor(first)]
  const spans = [1.4 + 4.5 * r.f(), 2 + 8 * r.f(), 4 + 13 * r.f()]
  const jobs = 2 + r.int(WORK_STAGES - 1)
  let at = first
  for (let i = 0; i < jobs - 1; i++) {
    at += spans[i] * YEAR
    if (at > retires - 5 * YEAR) break
    starts.push(Math.floor(at))
  }
  return { starts, retires }
}

export interface Job {
  stage: number
  start: number
  end: number
  title: string
  /** Later title within the same job, and when it was earned. */
  promoted: string | null
  promotedOn: number
  place: Workplace
  /** False when the person had moved away: they are not in the local work graph. */
  local: boolean
}

/* --------------------------------------------------------------- everything */

export interface Move {
  day: number
  city: City
}
export interface Pet {
  name: string
  species: 'dog' | 'cat' | 'rabbit' | 'parrot'
  coat: number
  from: number
  until: number
}
export interface Trip {
  from: number
  until: number
  city: City
  abroad: boolean
}
export interface ProjectKind {
  id: string
  label: string
  done: string
}
export interface Project {
  kind: ProjectKind
  from: number
  until: number
  finishes: boolean
  detail: string
}

export interface Life {
  member: Member
  education: Education
  jobs: Job[]
  retires: number
  moves: Move[]
  pets: Pet[]
  homeBought: number
  communities: Community[]
  hobbies: Hobby[]
  loss: { day: number; who: string } | null
}

export const PROJECTS: ProjectKind[] = [
  { id: 'marathon', label: 'training for a marathon', done: 'finished a first marathon' },
  { id: 'tenk', label: 'training for a 10k', done: 'ran a first 10k' },
  { id: 'kitchen', label: 'redoing the kitchen', done: 'finished the kitchen' },
  { id: 'fence', label: 'fixing the fence', done: 'finally fixed the fence' },
  {
    id: 'guitar',
    label: 'learning the guitar',
    done: 'played a first whole song for other people',
  },
  { id: 'novel', label: 'writing a novel', done: 'finished the first draft of a novel' },
  {
    id: 'garden',
    label: 'turning the yard into a vegetable garden',
    done: 'harvested a whole dinner from the garden',
  },
  { id: 'language', label: 'learning a new language', done: 'passed a language exam' },
  { id: 'licence', label: 'learning to drive', done: 'passed the driving test' },
  { id: 'bike', label: 'restoring an old bicycle', done: 'got the old bike back on the road' },
  { id: 'quilt', label: 'making a quilt', done: 'finished the quilt' },
  { id: 'shed', label: 'building a shed', done: 'finished the shed' },
  { id: 'books', label: 'reading fifty books this year', done: 'read fifty books in a year' },
  { id: 'attic', label: 'clearing out the attic', done: 'cleared out the attic' },
  { id: 'swim', label: 'learning to swim properly', done: 'swam a first full kilometre' },
  { id: 'bread', label: 'mastering sourdough', done: 'baked the perfect loaf' },
]

const lives = new Lru<number, Life>('life histories', 6000)
export const getLife = (slot: number): Life => lives.get(slot, () => buildLife(getMember(slot)))

function pickDestination(from: City, r: Rng): City | null {
  const c = COUNTRIES[from.country]
  const here = ZONES[from.zone].offset
  const options = c.cities.filter(
    (x) => x.idx !== from.idx && Math.abs(ZONES[x.zone].offset - here) <= 3,
  )
  if (!options.length) return null
  const cum = cumulative(options.map((x) => Math.sqrt(x.blocks)))
  return options[bucket(cum, r.f() * cum[cum.length - 1])]
}

/**
 * Whether someone could ever move city. A pure coin per person, so callers can
 * rule out most people without building their family. Couples move only when
 * both partners hold the coin.
 */
export const mayMove = (slot: number): boolean => unit2(NS_MOVE, slot, 9) < 0.4

function movesOf(m: Member): Move[] {
  const home = homeCity(m.slot)
  const u = m.union
  const out: Move[] = []
  // Children who are members go to school in this city, so their parents stay.
  if (!mayMove(m.slot) || (u && u.children.length)) return out
  if (u && u.b >= 0) {
    if (!mayMove(partner(m)!.slot)) return out
    // Couples move together: both partners read the same key.
    const r = new Rng(hash3(NS_MOVE, blockOf(m.slot), u.a, u.b))
    if (r.chance(0.9)) {
      const day = Math.floor(u.start + (0.8 + 9 * r.f()) * YEAR)
      const city = day < u.ended - 200 ? pickDestination(home, r) : null
      if (city) out.push({ day, city })
    }
    return out
  }
  const r = new Rng(hash2(NS_MOVE, m.slot, 0))
  if (r.chance(0.8)) {
    const day = Math.floor(m.birth + (19.2 + 14 * pow(r.f(), 1.4)) * YEAR)
    const city = pickDestination(home, r)
    if (city) {
      out.push({ day, city })
      if (r.chance(0.35)) {
        const back = r.chance(0.4) ? home : pickDestination(city, r)
        if (back) out.push({ day: Math.floor(day + (2.5 + 9 * r.f()) * YEAR), city: back })
      }
    }
  }
  return out
}

const cityAt = (moves: Move[], home: City, day: number): City => {
  let c = home
  for (const mv of moves) if (mv.day <= day) c = mv.city
  return c
}

/** True when this person's job starting on day `start` is in their home city. Cheap for most people. */
export function worksLocally(slot: number, start: number): boolean {
  if (!mayMove(slot)) return true
  const home = homeCity(slot)
  return cityAt(movesOf(getMember(slot)), home, start).idx === home.idx
}

function jobsOf(m: Member, moves: Move[]): { jobs: Job[]; retires: number } {
  const { starts, retires } = careerTiming(m.slot, m.birth)
  const level = educationLevel(m.slot, m.birth)
  const home = homeCity(m.slot)
  const jobs = starts.map((start, stage): Job => {
    const city = cityAt(moves, home, start)
    const local = city.idx === home.idx
    const place = local ? workCellOf(m.slot, stage) : adoptedWorkplace(m.slot, stage, city)
    const r = new Rng(hash3(NS_CAREER, m.slot, stage, 1))
    const roles = place.industry.roles.map((x) => {
      const [t, min] = x.split('|')
      const [title, later] = t.split('>')
      return { title, later: later ?? null, min: Number(min) }
    })
    const fit = roles.filter((x) => x.min <= level && x.min >= level - 2)
    const role = r.pick(
      fit.length
        ? fit
        : roles.filter((x) => x.min === 0).length
          ? roles.filter((x) => x.min === 0)
          : roles,
    )
    const end = stage + 1 < starts.length ? starts[stage + 1] : retires
    const when = Math.floor(start + (1.5 + 4 * r.f()) * YEAR)
    const up = role.later && r.chance(0.55) && when < end - 90
    return {
      stage,
      start,
      end,
      title: role.title,
      promoted: up ? role.later : null,
      promotedOn: up ? when : Infinity,
      place,
      local,
    }
  })
  return { jobs, retires }
}

function petsOf(m: Member): Pet[] {
  const r = new Rng(hash2(NS_PETS, m.slot, 0))
  const out: Pet[] = []
  let at = m.birth + (15 + 20 * r.f()) * YEAR
  while (r.chance(0.52) && out.length < 4) {
    const species = (['dog', 'dog', 'dog', 'cat', 'cat', 'cat', 'rabbit', 'parrot'] as const)[
      r.int(8)
    ]
    const span = {
      dog: 9 + 6 * r.f(),
      cat: 11 + 7 * r.f(),
      rabbit: 5 + 4 * r.f(),
      parrot: 18 + 15 * r.f(),
    }[species]
    out.push({
      name: r.pick(PET_NAMES),
      species,
      coat: r.int(1000),
      from: Math.floor(at),
      until: Math.floor(at + span * YEAR),
    })
    at += (r.chance(0.35) ? 0.5 + 4 * r.f() : span + 0.3 + 3 * r.f()) * YEAR
  }
  return out
}

function buildLife(m: Member): Life {
  const moves = movesOf(m)
  const { jobs, retires } = jobsOf(m, moves)
  const communities = communitiesOf(m.slot)
  const u = m.union
  const rh = new Rng(u ? hash3(NS_HOME, blockOf(m.slot), u.a, u.b) : hash2(NS_HOME, m.slot, 0))
  const elder = u ? Math.min(m.birth, u.b >= 0 ? partner(m)!.birth : m.birth) : m.birth
  const bought = Math.floor(Math.max(u ? u.start + 200 : 0, elder + (25 + 20 * rh.f()) * YEAR))
  const buys = rh.chance(u ? 0.62 : 0.32) && (!u || bought < u.ended)
  const rl = new Rng(hash2(NS_LOSS, m.slot, 0))
  const lossDay = Math.floor(m.birth + (17 + 26 * rl.f()) * YEAR)
  return {
    member: m,
    education: educationOf(m),
    jobs,
    retires,
    moves,
    pets: petsOf(m),
    homeBought: buys ? bought : Infinity,
    communities,
    hobbies: hobbiesOf(m.slot, communities),
    // Only relatives who never joined can be lost; see WORLD.md.
    loss:
      !m.parents && rl.chance(0.6)
        ? {
            day: lossDay,
            who: rl.pick(['grandmother', 'grandfather', 'great-aunt', 'grandmother', 'godfather']),
          }
        : null,
  }
}

/* ------------------------------------------------------------- state lookup */

export function partner(m: Member): Member | null {
  const u = m.union
  if (!u || u.b < 0) return null
  return getBlock(blockOf(m.slot)).members[u.a === m.role ? u.b : u.a]
}

export type RelationStatus = 'Single' | 'In a relationship' | 'Engaged' | 'Married' | 'Separated'
export function relationOn(
  m: Member,
  day: number,
): { status: RelationStatus; since: number; union: Union | null } {
  const u = m.union
  if (!u || day < u.start) return { status: 'Single', since: 0, union: null }
  if (day >= u.ended)
    return { status: u.married < u.ended ? 'Separated' : 'Single', since: u.ended, union: u }
  if (day >= u.married) return { status: 'Married', since: u.married, union: u }
  if (day >= u.engaged) return { status: 'Engaged', since: u.engaged, union: u }
  return { status: 'In a relationship', since: u.start, union: u }
}

export const cityOn = (l: Life, day: number): City => cityAt(l.moves, homeCity(l.member.slot), day)
export const jobOn = (l: Life, day: number): Job | null =>
  l.jobs.find((j) => day >= j.start && day < j.end) ?? null
export const titleOn = (j: Job, day: number): string =>
  j.promoted && day >= j.promotedOn ? j.promoted : j.title
export const petsOn = (l: Life, day: number): Pet[] =>
  l.pets.filter((p) => day >= p.from && day < p.until)
export const hobbiesOn = (l: Life, day: number): Hobby[] => {
  const age = (day - l.member.birth) / YEAR
  return l.hobbies.filter((h) => age >= h.from && age < h.until)
}

export interface ChildInfo {
  first: string
  birth: number
  gender: 0 | 1 | 2
  slot: number | null
}
export function childrenOn(m: Member, day: number): ChildInfo[] {
  const u = m.union
  if (!u) return []
  const M = getBlock(blockOf(m.slot)).members
  const on = u.children.map((c): ChildInfo => ({
    first: M[c].first,
    birth: M[c].birth,
    gender: M[c].gender,
    slot: M[c].slot,
  }))
  const off = u.offspring.map((o: OffNetwork): ChildInfo => ({
    first: o.first,
    birth: o.birth,
    gender: o.gender,
    slot: null,
  }))
  return [...on, ...off].filter((c) => c.birth <= day).sort((a, b) => a.birth - b.birth)
}

/** What someone does, in a few words, on a day. */
export function occupationOn(
  l: Life,
  day: number,
): { title: string; place: string; job: Job | null } {
  const e = l.education
  const j = jobOn(l, day)
  const star = publicCareer(l, day)
  if (star) return { title: star.kind, place: 'Public figure', job: null }
  if (day >= l.retires) {
    const last = l.jobs[l.jobs.length - 1]
    return {
      title: /carer|parent|Homemaker/i.test(last.title)
        ? last.title
        : `Retired ${low(titleOn(last, l.retires - 1))}`,
      place: '',
      job: null,
    }
  }
  if (day < e.schoolEnd) return { title: 'Student', place: e.school.name, job: null }
  if (e.university && day >= e.uniStart && day < e.uniEnd)
    return { title: 'Student', place: e.university.name, job: null }
  if (j)
    return { title: titleOn(j, day), place: j.place.name === 'At home' ? '' : j.place.name, job: j }
  return { title: e.level === 1 ? 'Apprentice' : 'Looking for work', place: '', job: null }
}

/* -------------------------------------------------------- trips and projects */

/** The trip a person took in a given year, if any. Couples travel together. */
export function tripIn(m: Member, year: number): Trip | null {
  const mid = dayNumber(year, 7, 1)
  const rel = relationOn(m, mid)
  const together =
    rel.union && rel.union.b >= 0 && rel.status !== 'Single' && rel.status !== 'Separated'
  const r = new Rng(
    together
      ? hash3(under(NS_TRIP, blockOf(m.slot)), rel.union!.a, rel.union!.b, year)
      : hash3(NS_TRIP, m.slot, year, 0),
  )
  if (yearsBetween(m.birth, mid) < 19 || !r.chance(0.42)) return null
  const from =
    dayNumber(year, 1, 1) + Math.floor(20 + 320 * (r.chance(0.6) ? 0.42 + 0.24 * r.f() : r.f()))
  const home = homeCity(m.slot)
  const abroad = r.chance(0.45)
  let city: City
  if (abroad) {
    city = CITIES[r.int(CITIES.length)]
    if (city.country === home.country) return null
  } else {
    const options = COUNTRIES[home.country].cities.filter((c) => c.idx !== home.idx)
    if (!options.length) return null
    city = r.pick(options)
  }
  return { from, until: from + 3 + r.int(abroad ? 13 : 6), city, abroad }
}

export function tripOn(m: Member, day: number): Trip | null {
  const y = yearOf(day)
  const t = tripIn(m, y)
  return t && day >= t.from && day < t.until + 1 ? t : null
}

const PERIOD = 210
/** Long-running personal projects: at most one per 210-day period. */
export function projectAt(m: Member, day: number): Project | null {
  const phase = hash2(NS_ARC, m.slot, 0) % PERIOD
  const p = projectInPeriod(m, Math.floor((day - phase) / PERIOD))
  return p && day >= p.from && day <= p.until + 12 ? p : null
}
export function projectInPeriod(m: Member, i: number): Project | null {
  const r = new Rng(hash3(NS_ARC, m.slot, i, 1))
  if (!r.chance(0.4)) return null
  const phase = hash2(NS_ARC, m.slot, 0) % PERIOD
  const from = i * PERIOD + phase + r.int(40)
  if (from < m.birth + 18 * YEAR) return null
  const old = from - m.birth > 62 * YEAR
  const kind = PROJECTS[r.int(PROJECTS.length)]
  if (old && (kind.id === 'marathon' || kind.id === 'licence')) return null
  if (kind.id === 'licence' && from - m.birth > 40 * YEAR) return null
  return {
    kind,
    from,
    until: from + 45 + r.int(110),
    finishes: r.chance(0.62),
    detail: r.pick(INTERESTS).label,
  }
}
export const projectPeriod = (m: Member, day: number): number =>
  Math.floor((day - (hash2(NS_ARC, m.slot, 0) % PERIOD)) / PERIOD)

/* --------------------------------------------------------------- milestones */

export type MilestoneKind =
  | 'joined'
  | 'born'
  | 'graduated'
  | 'university'
  | 'job'
  | 'promotion'
  | 'retired'
  | 'moved'
  | 'relationship'
  | 'engaged'
  | 'married'
  | 'separated'
  | 'child'
  | 'grandchild'
  | 'pet'
  | 'petloss'
  | 'home'
  | 'trip'
  | 'project'
  | 'loss'
  | 'hobby'

export interface Milestone {
  day: number
  kind: MilestoneKind
  text: string
  /** Other members involved. */
  who: number[]
  /** Name of an off-network person, pet or place involved. */
  name?: string
  city?: City
  weight: number
}

/** Everything that happens to a person, sorted by date. Includes the future: filter by day. */
const milestoneCache = new Lru<number, Milestone[]>('milestones', 3000)
export const milestonesOf = (slot: number): Milestone[] =>
  milestoneCache.get(slot, () => buildMilestones(getLife(slot)))

function buildMilestones(l: Life): Milestone[] {
  const m = l.member
  const e = l.education
  const out: Milestone[] = []
  const add = (
    day: number,
    kind: MilestoneKind,
    text: string,
    weight: number,
    extra: Partial<Milestone> = {},
  ) => {
    if (Number.isFinite(day))
      out.push({ day: Math.floor(day), kind, text, weight, who: [], ...extra })
  }
  add(m.birth, 'born', `Born in ${homeCity(m.slot).name}`, 1)
  add(m.joined, 'joined', 'Joined Elsewho', 1)
  add(e.schoolEnd, 'graduated', `Finished school at ${e.school.name}`, 2, { name: e.school.name })
  if (e.university) {
    add(e.uniStart, 'university', `Started at ${e.university.name}`, 1, { name: e.university.name })
    add(e.uniEnd, 'graduated', `Graduated from ${e.university.name}`, 3, {
      name: e.university.name,
    })
  }
  for (const j of l.jobs) {
    const home = j.place.industry.id === 'household'
    const self = j.place.industry.id === 'home'
    add(
      j.start,
      'job',
      home
        ? `Became ${article(j.title)}`
        : self
          ? `Went self-employed as ${article(j.title)}`
          : `Started work as ${article(j.title)} at ${j.place.name}`,
      2,
      { name: j.place.name },
    )
    if (j.promoted)
      add(j.promotedOn, 'promotion', `Promoted to ${low(j.promoted)} at ${j.place.name}`, 2, {
        name: j.promoted,
      })
  }
  add(l.retires, 'retired', 'Retired', 3)
  let prev = homeCity(m.slot)
  for (const mv of l.moves) {
    add(mv.day, 'moved', `Moved from ${prev.name} to ${mv.city.name}`, 3, {
      city: mv.city,
      name: prev.name,
    })
    prev = mv.city
  }
  const u = m.union
  if (u) {
    const p = partner(m)
    const name = p ? p.first : u.partner!.first
    const who = p ? [p.slot] : []
    add(u.start, 'relationship', `Started seeing ${name}`, 2, { who, name })
    if (u.engaged < u.ended) add(u.engaged, 'engaged', `Got engaged to ${name}`, 3, { who, name })
    if (u.married < u.ended) add(u.married, 'married', `Married ${name}`, 4, { who, name })
    add(
      u.ended,
      'separated',
      `${u.married < u.ended ? 'Separated from' : 'Broke up with'} ${name}`,
      2,
      { who, name },
    )
    for (const c of childrenOn(m, Infinity)) {
      add(c.birth, 'child', `${c.first} was born`, 4, {
        who: c.slot === null ? [] : [c.slot],
        name: c.first,
      })
      if (c.slot !== null) {
        for (const g of childrenOn(getMember(c.slot), Infinity))
          add(g.birth, 'grandchild', `Became a grandparent: ${g.first} was born`, 3, {
            who: g.slot === null ? [] : [g.slot],
            name: g.first,
          })
      }
    }
  }
  for (const p of l.pets) {
    add(p.from, 'pet', `Adopted ${p.name} the ${p.species}`, 2, { name: p.name })
    add(p.until, 'petloss', `Said goodbye to ${p.name}`, 2, { name: p.name })
  }
  add(l.homeBought, 'home', 'Bought a home', 3)
  if (l.loss)
    add(
      l.loss.day,
      'loss',
      `Lost ${m.gender === 1 ? 'her' : m.gender === 0 ? 'his' : 'their'} ${l.loss.who}`,
      3,
      { name: l.loss.who },
    )
  for (const h of l.hobbies) {
    const day = m.birth + h.from * YEAR
    if (day > m.joined && h.from > 14)
      add(day, 'hobby', `Got into ${low(INTERESTS[h.topic].label)}`, 1, {
        name: low(INTERESTS[h.topic].label),
      })
  }
  const y0 = Math.max(yearOf(m.joined), yearOf(m.birth) + 18)
  for (let y = y0; y <= 2045; y++) {
    const t = tripIn(m, y)
    if (t && t.from > m.joined)
      add(t.from, 'trip', `Travelled to ${t.city.name}, ${COUNTRIES[t.city.country].name}`, 1, {
        city: t.city,
        name: t.city.name,
      })
  }
  for (
    let i = projectPeriod(m, m.joined), end = projectPeriod(m, dayNumber(2045, 1, 1));
    i <= end;
    i++
  ) {
    const p = projectInPeriod(m, i)
    if (p?.finishes && p.from > m.joined)
      add(p.until, 'project', cap(p.kind.done), 2, { name: p.kind.label })
  }
  return out.sort((a, b) => a.day - b.day)
}

/** Mid-sentence form of a title or label; QA, HR and DIY stay as they are. */
export const low = (s: string): string => s.replace(/[A-Z][a-zà-ÿ]+/g, (w) => w.toLowerCase())
export const article = (title: string): string =>
  `${/^([aeiou]|HR)/i.test(title) ? 'an' : 'a'} ${low(title)}`
export const cap = (s: string): string => s.charAt(0).toUpperCase() + s.slice(1)

/** The city someone was born and raised in. */
export const homeOf = (slot: number): City => homeCity(slot)

/** Occupation on a day, taking public careers into account. */
export function publicCareer(l: Life, day: number): Notable | null {
  const n = notableOf(l.member.slot, l.member.seat)
  return n && day >= n.fameFrom ? n : null
}
