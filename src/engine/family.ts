import { pow } from './exact'
import { CLASSES, classOfRole, firstRoleOfClass, joinedOn, seatOf, type Seat } from './activity'
import { Lru } from './cache'
import { dayNumber, yearOf } from './calendar'
import { LOOKS } from './data/looks'
import {
  bucket,
  cumulative,
  hash1,
  hash2,
  namespace,
  normalQuantile,
  Rng,
  unit1,
  unit2,
} from './hash'
import {
  culture,
  givenIndex,
  givenList,
  inflect,
  surname,
  takesSpouseName,
  type Gender,
} from './names'
import { BLOCK, blockOf, CITIES, cityOfBlock, COUNTRIES, idOf, type City } from './partition'

/**
 * Families.
 *
 * A block is 64 people of fixed ages who live near each other. Partners,
 * parents and children are matched *inside* the block, oldest first, so any
 * member of a family can rebuild the whole family from the block number and
 * everyone gets the same answer. Kin who are not among the two billion (young
 * children, a spouse who never signed up) exist by name only.
 */
const YEAR = 365.2425

export interface OffNetwork {
  first: string
  gender: Gender
  birth: number
}

export interface Union {
  id: number
  a: number
  /** Role of the partner, or -1 when the partner is not on Elsewho. */
  b: number
  partner?: OffNetwork & { last: string }
  start: number
  engaged: number
  /** Infinity when it never happens. */
  married: number
  ended: number
  /** Roles of children who are members. */
  children: number[]
  /** Children who are not members. */
  offspring: OffNetwork[]
  last: string
  culture: string
  maxChildren: number
}

export interface Member {
  slot: number
  id: number
  role: number
  seat: Seat
  /** Local day number on which the account opened. */
  joined: number
  birth: number
  gender: Gender
  culture: string
  first: string
  middle: string
  /** Surname at birth, inflected. */
  last: string
  lastBase: string
  /** Extra maternal surname, where the culture and family use one. */
  last2: string
  firstIndex: number
  parents: [number, number] | null
  parentUnion: Union | null
  union: Union | null
  /** 0 light .. 1 deep; inherited. */
  skin: number
  /** Inherited hair pigment, 0 fair .. 1 black. */
  hair: number
}

export interface Block {
  index: number
  city: City
  members: Member[]
}

const NS_BIRTH = namespace('birth')
const NS_BLOCK = namespace('family-block')
const NS_GENDER = namespace('gender')

/** Birth day number: depends only on the slot (via its join date). */
export function birthOf(slot: number, joined: number): number {
  const role = slot % BLOCK
  const k = classOfRole(role)
  const c = CLASSES[k]
  const lo = dayNumber(c.from, 1, 1)
  // Nobody is under 13 when they join.
  const hi = Math.min(dayNumber(c.to, 1, 1), joined - 13 * YEAR - 2)
  const q = (role - firstRoleOfClass(k) + unit1(NS_BIRTH, slot)) / c.roles
  return Math.floor(lo + Math.max(1, hi - lo) * q)
}

export const genderOf = (slot: number): Gender => {
  const u = unit1(NS_GENDER, slot)
  return u < 0.008 ? 2 : u < 0.504 ? 0 : 1
}

const cultureCum = COUNTRIES.map((c) => cumulative(c.cultures.map((x) => x.weight)))

function compatible(a: Gender, b: Gender, sameA: boolean, sameB: boolean): boolean {
  if (a === 2 || b === 2) return true
  return a === b ? sameA && sameB : !sameA && !sameB
}

const blocks = new Lru<number, Block>('family blocks', 3000)
export const getBlock = (index: number): Block => blocks.get(index, () => buildBlock(index))

export function getMember(slot: number): Member {
  const b = blockOf(slot)
  return getBlock(b).members[slot - b * BLOCK]
}

function buildBlock(index: number): Block {
  const city = CITIES[cityOfBlock(index)]
  const country = COUNTRIES[city.country]
  const rng = new Rng(hash1(NS_BLOCK, index))

  const members: Member[] = []
  for (let role = 0; role < BLOCK; role++) {
    const slot = index * BLOCK + role
    const seat = seatOf(slot)
    const joined = joinedOn(seat)
    members.push({
      slot,
      id: idOf(slot),
      role,
      seat,
      joined,
      birth: birthOf(slot, joined),
      gender: genderOf(slot),
      culture: '',
      first: '',
      middle: '',
      last: '',
      lastBase: '',
      last2: '',
      firstIndex: 0,
      parents: null,
      parentUnion: null,
      union: null,
      skin: 0,
      hair: 0,
    })
  }
  const order = [...members].sort((x, y) => x.birth - y.birth)

  // Ancestor sets as two 32-bit masks; overlapping sets mean blood relatives.
  const ancLo = new Int32Array(BLOCK)
  const ancHi = new Int32Array(BLOCK)
  const unions: Union[] = []
  const open: Member[] = []
  const same = members.map((m) => unit2(NS_GENDER, m.slot, 7) < 0.05)
  const familyDouble = rng.chance(0.35)
  let settled = 0

  const addUnion = (a: Member, b: Member | null, r: Rng): Union => {
    const youngest = Math.max(a.birth, b ? b.birth : a.birth + (r.f() - 0.5) * 6 * YEAR)
    const start = youngest + (18.6 + 13 * pow(r.f(), 1.7)) * YEAR
    const engaged = start + (0.7 + 3.6 * r.f()) * YEAR
    const marries = r.chance(0.76)
    const married = marries ? engaged + (0.3 + 1.3 * r.f()) * YEAR : Infinity
    const splits = r.chance(marries ? 0.24 : 0.5)
    const ended = splits
      ? marries
        ? married + (1.5 + 20 * r.f()) * YEAR
        : start + (0.6 + 6 * r.f()) * YEAR
      : Infinity
    const u: Union = {
      id: unions.length,
      a: a.role,
      b: b ? b.role : -1,
      start: Math.floor(start),
      engaged: marries && engaged < ended ? Math.floor(engaged) : Infinity,
      married: Math.floor(married),
      ended: Math.floor(ended),
      children: [],
      offspring: [],
      last: '',
      culture: '',
      maxChildren:
        r.f() < 0.13 ? 0 : 1 + Math.floor((a.birth < 5500 ? 4.6 : 3.4) * pow(r.f(), 1.35)),
    }
    // Children take the father's culture and surname (else the elder parent's).
    const father = b && b.gender === 0 && a.gender !== 0 ? b : a
    u.culture = father.culture
    u.last =
      father.culture === 'icelandic'
        ? culture('icelandic').last[father.firstIndex % culture('icelandic').last.length]
        : father.lastBase
    if (!b) {
      const g: Gender =
        a.gender === 2 ? (r.int(2) as Gender) : same[a.role] ? a.gender : ((1 - a.gender) as Gender)
      const list = givenList(a.culture, g, r)
      const base = surname(a.culture, r)
      u.partner = {
        first: list[givenIndex(list, yearOf(youngest), r)],
        gender: g,
        birth: Math.floor(youngest),
        last: inflect(base, a.culture, g),
      }
      if (a.gender === 1 && g === 0)
        u.last = a.culture === 'icelandic' ? r.pick(culture('icelandic').last) : base
    }
    a.union = u
    if (b) b.union = u
    unions.push(u)
    return u
  }

  for (const p of order) {
    const r = new Rng(hash2(NS_BLOCK, p.slot, 1))

    // Anyone more than ten years older has finished looking inside the block.
    while (settled < order.length && order[settled].birth < p.birth - 10 * YEAR) {
      const q = order[settled++]
      if (!q.union) {
        const i = open.indexOf(q)
        if (i >= 0) open.splice(i, 1)
        const rq = new Rng(hash2(NS_BLOCK, q.slot, 2))
        if (rq.chance(0.78)) addUnion(q, null, rq)
      }
    }

    // Parents: any couple here who could have had a child on that date.
    if (r.chance(0.86)) {
      let best: Union | null = null
      let bestScore = 0
      for (const u of unions) {
        if (
          u.children.length >= u.maxChildren ||
          p.birth < u.start + 0.7 * YEAR ||
          p.birth > u.ended
        )
          continue
        const a = members[u.a]
        const other = u.b >= 0 ? members[u.b] : u.partner!
        const ageA = (p.birth - a.birth) / YEAR
        const ageB = (p.birth - other.birth) / YEAR
        const limit = (g: Gender, age: number) => age > 18.8 && age < (g === 1 ? 43.5 : 57)
        if (!limit(a.gender, ageA) || !limit(other.gender, ageB)) continue
        if (u.children.some((c) => Math.abs(members[c].birth - p.birth) < 1.05 * YEAR)) continue
        const prime = 1 - Math.abs((ageA + ageB) / 2 - 29.5) / 22
        const score = prime * (0.35 + r.f())
        if (score > bestScore) {
          best = u
          bestScore = score
        }
      }
      if (best) {
        best.children.push(p.role)
        p.parentUnion = best
        p.parents = [best.a, best.b]
      }
    }

    // Identity: inherited where there is someone to inherit from.
    const year = yearOf(p.birth)
    const ma = p.parents ? members[p.parents[0]] : null
    const pa = p.parents && p.parents[1] >= 0 ? members[p.parents[1]] : null
    p.culture = p.parentUnion
      ? p.parentUnion.culture
      : country.cultures[bucket(cultureCum[country.idx], r.f() * cultureCum[country.idx].at(-1)!)]
          .name
    const list = givenList(p.culture, p.gender, r)
    p.firstIndex = givenIndex(list, year, r)
    // Avoid giving siblings the same name.
    if (
      p.parentUnion?.children.some((c) => c !== p.role && members[c].first === list[p.firstIndex])
    )
      p.firstIndex = (p.firstIndex + 1 + r.int(5)) % list.length
    p.first = list[p.firstIndex]
    p.middle = p.culture === 'anglo' && r.chance(0.09) ? 'ABCDEFGHJKLMNPRSTW'[r.int(18)] : ''
    p.lastBase = p.parentUnion ? p.parentUnion.last : surname(p.culture, r)
    p.last = inflect(p.lastBase, p.culture, p.gender)
    if (culture(p.culture).double && familyDouble && p.culture !== 'portuguese') {
      const mother = [ma, pa].find((x) => x && x.gender === 1)
      const m2 = mother
        ? mother.lastBase
        : surname(
            p.culture,
            new Rng(p.parentUnion ? hash2(NS_BLOCK, index, p.parentUnion.id) : r.u32()),
          )
      if (m2 !== p.last) p.last2 = m2
    }
    const [skin, spread, hair] = LOOKS[p.culture]
    const own = skin + spread * normalQuantile(0.02 + 0.96 * r.f())
    const pigment =
      hair === 'fair'
        ? 0.1 + 0.8 * r.f()
        : hair === 'brown'
          ? 0.45 + 0.5 * r.f()
          : 0.86 + 0.14 * r.f()
    const blend = (x: number, a?: number, b?: number) =>
      a === undefined ? x : b === undefined ? (a + x) / 2 : (a + b) / 2 + (x - (a + b) / 2) * 0.12
    p.skin = Math.min(1, Math.max(0, blend(own, ma?.skin, pa?.skin)))
    p.hair = Math.min(1, Math.max(0, blend(pigment, ma?.hair, pa?.hair)))

    ancLo[p.role] = p.role < 32 ? 1 << p.role : 0
    ancHi[p.role] = p.role >= 32 ? 1 << (p.role - 32) : 0
    for (const q of [ma, pa]) {
      if (!q) continue
      ancLo[p.role] |= ancLo[q.role]
      ancHi[p.role] |= ancHi[q.role]
    }

    // Partner: an unattached, unrelated person of similar age.
    if (r.chance(0.7)) {
      let best = -1
      let bestScore = 0
      for (let i = 0; i < open.length; i++) {
        const q = open[i]
        const gap = (p.birth - q.birth) / YEAR
        if (gap > 9.5 || !compatible(p.gender, q.gender, same[p.role], same[q.role])) continue
        if ((ancLo[p.role] & ancLo[q.role]) | (ancHi[p.role] & ancHi[q.role])) continue
        const score = (1.2 - gap / 9.5) * (0.4 + r.f())
        if (score > bestScore) {
          best = i
          bestScore = score
        }
      }
      if (best >= 0 && r.chance(0.8)) {
        const q = open.splice(best, 1)[0]
        addUnion(q, p, r)
      } else open.push(p)
    }
  }
  for (const q of order.slice(settled)) {
    if (q.union) continue
    const rq = new Rng(hash2(NS_BLOCK, q.slot, 2))
    if (rq.chance(0.78)) addUnion(q, null, rq)
  }

  // Children who are not members, so that families are not oddly small.
  for (const u of unions) {
    const r = new Rng(hash2(NS_BLOCK, index, 1000 + u.id))
    const want = u.maxChildren - u.children.length
    const a = members[u.a]
    const other = u.b >= 0 ? members[u.b] : u.partner!
    const last = Math.min(u.ended, Math.max(a.birth, other.birth) + 40 * YEAR)
    for (let i = 0; i < want; i++) {
      const birth = Math.floor(u.start + 1.2 * YEAR + pow(r.f(), 1.3) * 13 * YEAR)
      if (birth > last) continue
      const near = (d: number) => Math.abs(d - birth) < 1.3 * YEAR
      if (u.children.some((c) => near(members[c].birth)) || u.offspring.some((o) => near(o.birth)))
        continue
      const gender = r.int(2) as Gender
      const list = givenList(u.culture, gender, r)
      const first = list[givenIndex(list, yearOf(birth) + 4, r)]
      if (
        u.children.some((c) => members[c].first === first) ||
        u.offspring.some((o) => o.first === first)
      )
        continue
      u.offspring.push({ first, gender, birth })
    }
    u.offspring.sort((x, y) => x.birth - y.birth)
    u.children.sort((x, y) => members[x].birth - members[y].birth)
  }
  return { index, city, members }
}

/* --------------------------------------------------------------- kin lookup */

export type KinKind =
  | 'spouse'
  | 'parent'
  | 'child'
  | 'sibling'
  | 'grandparent'
  | 'grandchild'
  | 'auntuncle'
  | 'niecenephew'
  | 'cousin'
  | 'inlaw'
  | 'ex'
export interface Kin {
  kind: KinKind
  member: Member
}

/** Relatives of a member who are themselves on Elsewho. */
export function kinOf(slot: number): Kin[] {
  const block = getBlock(blockOf(slot))
  const M = block.members
  const me = M[slot % BLOCK]
  const seen = new Set<number>([me.role])
  const out: Kin[] = []
  const add = (kind: KinKind, role: number) => {
    if (role < 0 || seen.has(role)) return
    seen.add(role)
    out.push({ kind, member: M[role] })
  }
  const partnerOf = (m: Member) =>
    m.union && m.union.b >= 0 ? (m.union.a === m.role ? m.union.b : m.union.a) : -1
  const childrenOf = (role: number) => M[role].union?.children ?? []
  const parentsOf = (role: number) => (M[role].parents ?? []).filter((x) => x >= 0)
  const siblingsOf = (role: number) =>
    (M[role].parentUnion?.children ?? []).filter((x) => x !== role)

  add('spouse', partnerOf(me))
  parentsOf(me.role).forEach((x) => add('parent', x))
  childrenOf(me.role).forEach((x) => add('child', x))
  siblingsOf(me.role).forEach((x) => add('sibling', x))
  for (const p of parentsOf(me.role)) {
    parentsOf(p).forEach((x) => add('grandparent', x))
    siblingsOf(p).forEach((x) => {
      add('auntuncle', x)
      childrenOf(x).forEach((c) => add('cousin', c))
    })
  }
  for (const c of childrenOf(me.role)) childrenOf(c).forEach((x) => add('grandchild', x))
  for (const s of siblingsOf(me.role)) {
    childrenOf(s).forEach((x) => add('niecenephew', x))
    add('inlaw', partnerOf(M[s]))
  }
  const sp = partnerOf(me)
  if (sp >= 0) {
    parentsOf(sp).forEach((x) => add('inlaw', x))
    siblingsOf(sp).forEach((x) => add('inlaw', x))
  }
  for (const c of childrenOf(me.role)) add('inlaw', partnerOf(M[c]))
  return out
}

export function kinLabel(kind: KinKind, g: Gender): string {
  const t: Record<KinKind, [string, string, string]> = {
    spouse: ['husband', 'wife', 'partner'],
    parent: ['father', 'mother', 'parent'],
    child: ['son', 'daughter', 'child'],
    sibling: ['brother', 'sister', 'sibling'],
    grandparent: ['grandfather', 'grandmother', 'grandparent'],
    grandchild: ['grandson', 'granddaughter', 'grandchild'],
    auntuncle: ['uncle', 'aunt', 'relative'],
    niecenephew: ['nephew', 'niece', 'relative'],
    cousin: ['cousin', 'cousin', 'cousin'],
    inlaw: ['in-law', 'in-law', 'in-law'],
    ex: ['ex', 'ex', 'ex'],
  }
  return t[kind][g]
}

/** Married name in effect on a day: surnames can change at a wedding. */
export function lastNameOn(m: Member, day: number): string {
  const u = m.union
  if (u && day >= u.married && m.gender === 1) {
    const husband =
      u.b < 0 ? u.partner! : getBlock(blockOf(m.slot)).members[u.a === m.role ? u.b : u.a]
    if (husband.gender === 0 && takesSpouseName(m.culture, u.a, m.slot)) {
      if (u.b < 0) return inflect(u.partner!.last, m.culture, 1)
      const h = husband as Member
      return inflect(h.lastBase, h.culture, 1)
    }
  }
  return m.last2 ? `${m.last} ${m.last2}` : m.last
}

export const nameOn = (m: Member, day: number): string =>
  `${m.first}${m.middle ? ` ${m.middle}.` : ''} ${lastNameOn(m, day)}`
