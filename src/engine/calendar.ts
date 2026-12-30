import { sin } from './exact'
import { HORIZON_DAYS, LAUNCH_DAY } from './config'
import { hash1, namespace } from './hash'

/* -------------------------------------------------------------- civil dates */
/* A "day number" is the count of civil days since 1970-01-01.              */

export function dayNumber(y: number, m: number, d: number): number {
  const yy = m <= 2 ? y - 1 : y
  const era = Math.floor(yy / 400)
  const yoe = yy - era * 400
  const doy = Math.floor((153 * (m + (m > 2 ? -3 : 9)) + 2) / 5) + d - 1
  return era * 146097 + yoe * 365 + Math.floor(yoe / 4) - Math.floor(yoe / 100) + doy - 719468
}

export interface Civil {
  y: number
  m: number
  d: number
  /** 0 = Sunday */
  dow: number
}

export function civil(day: number): Civil {
  const n = Math.floor(day)
  const z = n + 719468
  const era = Math.floor(z / 146097)
  const doe = z - era * 146097
  const yoe = Math.floor(
    (doe - Math.floor(doe / 1460) + Math.floor(doe / 36524) - Math.floor(doe / 146096)) / 365,
  )
  const doy = doe - (365 * yoe + Math.floor(yoe / 4) - Math.floor(yoe / 100))
  const mp = Math.floor((5 * doy + 2) / 153)
  const m = mp < 10 ? mp + 3 : mp - 9
  return {
    y: yoe + era * 400 + (m <= 2 ? 1 : 0),
    m,
    d: doy - Math.floor((153 * mp + 2) / 5) + 1,
    dow: (((n + 4) % 7) + 7) % 7,
  }
}

export const yearOf = (day: number): number => civil(day).y

/** Whole years between two day numbers (a birthday-aware age). */
export function yearsBetween(from: number, to: number): number {
  const a = civil(from)
  const b = civil(to)
  return b.y - a.y - (b.m < a.m || (b.m === a.m && b.d < a.d) ? 1 : 0)
}

/** Day number of the anniversary of `day` in year `y`. */
export function anniversary(day: number, y: number): number {
  const c = civil(day)
  return c.m === 2 && c.d === 29 && !(y % 4 === 0 && (y % 100 !== 0 || y % 400 === 0))
    ? dayNumber(y, 3, 1)
    : dayNumber(y, c.m, c.d)
}

export const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
]
export const WEEKDAYS = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
]

/* --------------------------------------------------------- movable holidays */

function easter(y: number): number {
  const a = y % 19
  const b = Math.floor(y / 100)
  const c = y % 100
  const h =
    (19 * a + b - Math.floor(b / 4) - Math.floor((b - Math.floor((b + 8) / 25) + 1) / 3) + 15) % 30
  const l = (32 + 2 * (b % 4) + 2 * Math.floor(c / 4) - h - (c % 4)) % 7
  const m = Math.floor((a + 11 * h + 22 * l) / 451)
  const month = Math.floor((h + l - 7 * m + 114) / 31)
  return dayNumber(y, month, ((h + l - 7 * m + 114) % 31) + 1)
}

function orthodoxEaster(y: number): number {
  const d = (19 * (y % 19) + 15) % 30
  const e = (2 * (y % 4) + 4 * (y % 7) - d + 34) % 7
  const month = Math.floor((d + e + 114) / 31)
  return dayNumber(y, month, ((d + e + 114) % 31) + 1) + 13
}

/** Tabular Islamic calendar: day number of a given hijri date. */
function hijri(y: number, m: number, d: number): number {
  const jd =
    d + Math.ceil(29.5 * (m - 1)) + (y - 1) * 354 + Math.floor((3 + 11 * y) / 30) + 1948439.5 - 1
  return Math.round(jd - 2440587.5)
}

function hijriInYear(gy: number, m: number, d: number): number[] {
  const guess = Math.floor(((gy - 622) * 33) / 32)
  const out: number[] = []
  for (let hy = guess - 1; hy <= guess + 2; hy++) {
    const n = hijri(hy, m, d)
    if (yearOf(n) === gy) out.push(n)
  }
  return out
}

/** Approximate instant of the k-th new moon (Meeus, leading terms), as a UTC day number. */
function newMoon(k: number): number {
  const T = k / 1236.85
  const rad = Math.PI / 180
  const M = (2.5534 + 29.1053567 * k) * rad
  const Mp = (201.5643 + 385.81693528 * k) * rad
  const F = (160.7108 + 390.67050284 * k) * rad
  const jde =
    2451550.09766 +
    29.530588861 * k +
    0.00015437 * T * T -
    0.4072 * sin(Mp) +
    0.17241 * sin(M) +
    0.01608 * sin(2 * Mp) +
    0.01039 * sin(2 * F)
  return jde - 2440587.5
}

function firstNewMoonOnOrAfter(day: number, tz: number): number {
  let k = Math.floor((day - 10962.6) / 29.530588861) - 1
  for (;;) {
    const n = Math.floor(newMoon(k) + tz / 24)
    if (n >= day) return n
    k++
  }
}

/* ----------------------------------------------------------------- holidays */

export interface Holiday {
  id: string
  name: string
  /** Relative posting volume on the day. */
  lift: number
  /** How likely an ordinary post that day is about the holiday. */
  pull: number
}

type Rule = Holiday & { cals: string; days: (y: number) => number[] }
const fixed = (m: number, d: number) => (y: number) => [dayNumber(y, m, d)]
const nth = (m: number, dow: number, n: number) => (y: number) => {
  const first = dayNumber(y, m, 1)
  return [first + ((dow - civil(first).dow + 7) % 7) + 7 * (n - 1)]
}

const WEST = 'us eu lat latS south phil afr'
const RULES: Rule[] = [
  { id: 'newyear', name: 'New Year’s Day', lift: 1.24, pull: 0.45, cals: '*', days: fixed(1, 1) },
  { id: 'nye', name: 'New Year’s Eve', lift: 1.16, pull: 0.35, cals: '*', days: fixed(12, 31) },
  {
    id: 'valentine',
    name: 'Valentine’s Day',
    lift: 1.05,
    pull: 0.2,
    cals: `${WEST} japan china hindu budd orth`,
    days: fixed(2, 14),
  },
  {
    id: 'womensday',
    name: 'Women’s Day',
    lift: 1.04,
    pull: 0.12,
    cals: 'orth eu lat latS china afr',
    days: fixed(3, 8),
  },
  { id: 'easter', name: 'Easter', lift: 1.06, pull: 0.25, cals: WEST, days: (y) => [easter(y)] },
  {
    id: 'pascha',
    name: 'Easter',
    lift: 1.08,
    pull: 0.3,
    cals: 'orth',
    days: (y) => [orthodoxEaster(y)],
  },
  {
    id: 'carnival',
    name: 'Carnival',
    lift: 1.08,
    pull: 0.25,
    cals: 'latS lat',
    days: (y) => [easter(y) - 48, easter(y) - 47],
  },
  {
    id: 'mothersday',
    name: 'Mother’s Day',
    lift: 1.08,
    pull: 0.3,
    cals: 'us eu lat latS south phil japan hindu china',
    days: nth(5, 0, 2),
  },
  {
    id: 'fathersday',
    name: 'Father’s Day',
    lift: 1.04,
    pull: 0.2,
    cals: 'us eu lat phil japan hindu',
    days: nth(6, 0, 3),
  },
  { id: 'halloween', name: 'Halloween', lift: 1.06, pull: 0.25, cals: 'us', days: fixed(10, 31) },
  {
    id: 'thanksgiving',
    name: 'Thanksgiving',
    lift: 1.06,
    pull: 0.4,
    cals: 'us',
    days: nth(11, 4, 4),
  },
  { id: 'deadday', name: 'Día de Muertos', lift: 1.04, pull: 0.2, cals: 'lat', days: fixed(11, 2) },
  { id: 'xmaseve', name: 'Christmas Eve', lift: 1.08, pull: 0.35, cals: WEST, days: fixed(12, 24) },
  { id: 'christmas', name: 'Christmas', lift: 1.12, pull: 0.45, cals: WEST, days: fixed(12, 25) },
  {
    id: 'xmasorth',
    name: 'Orthodox Christmas',
    lift: 1.06,
    pull: 0.25,
    cals: 'orth',
    days: fixed(1, 7),
  },
  {
    id: 'ramadan',
    name: 'the first day of Ramadan',
    lift: 1.05,
    pull: 0.3,
    cals: 'musl muslW irn',
    days: (y) => hijriInYear(y, 9, 1),
  },
  {
    id: 'eid',
    name: 'Eid al-Fitr',
    lift: 1.18,
    pull: 0.45,
    cals: 'musl muslW irn',
    days: (y) => hijriInYear(y, 10, 1).flatMap((d) => [d, d + 1]),
  },
  {
    id: 'eidadha',
    name: 'Eid al-Adha',
    lift: 1.12,
    pull: 0.4,
    cals: 'musl muslW irn',
    days: (y) => hijriInYear(y, 12, 10),
  },
  { id: 'nowruz', name: 'Nowruz', lift: 1.16, pull: 0.45, cals: 'irn', days: fixed(3, 21) },
  {
    id: 'diwali',
    name: 'Diwali',
    lift: 1.18,
    pull: 0.45,
    cals: 'hindu',
    days: (y) => [firstNewMoonOnOrAfter(dayNumber(y, 10, 17), 5.5)],
  },
  {
    id: 'holi',
    name: 'Holi',
    lift: 1.12,
    pull: 0.35,
    cals: 'hindu',
    days: (y) => [firstNewMoonOnOrAfter(dayNumber(y, 2, 14), 5.5) + 15],
  },
  {
    id: 'lunar',
    name: 'Lunar New Year',
    lift: 1.18,
    pull: 0.45,
    cals: 'china',
    days: (y) => {
      const d = firstNewMoonOnOrAfter(dayNumber(y, 1, 21), 8)
      return [d, d + 1]
    },
  },
  {
    id: 'midautumn',
    name: 'Mid-Autumn Festival',
    lift: 1.06,
    pull: 0.25,
    cals: 'china',
    days: (y) => [firstNewMoonOnOrAfter(dayNumber(y, 8, 25), 8) + 14],
  },
  { id: 'songkran', name: 'Songkran', lift: 1.14, pull: 0.4, cals: 'budd', days: fixed(4, 13) },
  {
    id: 'vesak',
    name: 'Vesak',
    lift: 1.04,
    pull: 0.2,
    cals: 'budd',
    days: (y) => [firstNewMoonOnOrAfter(dayNumber(y, 4, 18), 7) + 15],
  },
  {
    id: 'blossom',
    name: 'cherry blossom season',
    lift: 1.03,
    pull: 0.12,
    cals: 'japan',
    days: (y) => [0, 1, 2, 3, 4].map((i) => dayNumber(y, 3, 28) + i),
  },
  {
    id: 'roshhashanah',
    name: 'Rosh Hashanah',
    lift: 1.08,
    pull: 0.35,
    cals: 'heb',
    days: (y) => [firstNewMoonOnOrAfter(dayNumber(y, 9, 5), 2) + 1],
  },
  {
    id: 'neighborday',
    name: 'Neighbour Day',
    lift: 1.03,
    pull: 0.14,
    cals: '*',
    days: (y) => nth(9, 6, 3)(y),
  },
]

/* ---------------------------------------------------------------- calendars */

/** Activity calendars: which days are weekend, which hemisphere, which holidays. */
const DEFS: Record<string, { weekend: number[]; south: boolean }> = {
  us: { weekend: [0, 6], south: false },
  lat: { weekend: [0, 6], south: false },
  latS: { weekend: [0, 6], south: true },
  eu: { weekend: [0, 6], south: false },
  orth: { weekend: [0, 6], south: false },
  muslW: { weekend: [0, 6], south: false },
  musl: { weekend: [5, 6], south: false },
  irn: { weekend: [4, 5], south: false },
  heb: { weekend: [5, 6], south: false },
  afr: { weekend: [0, 6], south: false },
  south: { weekend: [0, 6], south: true },
  hindu: { weekend: [0, 6], south: false },
  budd: { weekend: [0, 6], south: false },
  china: { weekend: [0, 6], south: false },
  japan: { weekend: [0, 6], south: false },
  phil: { weekend: [0, 6], south: false },
}
export const CALENDARS = Object.keys(DEFS)

const holidayMaps = new Map<string, Map<number, Holiday>>()

function holidayMap(cal: string, year: number): Map<number, Holiday> {
  const key = `${cal}${year}`
  let map = holidayMaps.get(key)
  if (!map) {
    map = new Map()
    for (const r of RULES) {
      if (r.cals !== '*' && !r.cals.split(' ').includes(cal)) continue
      for (const d of r.days(year)) map.set(d, r)
    }
    holidayMaps.set(key, map)
  }
  return map
}

export const holidayOn = (cal: string, day: number): Holiday | undefined =>
  holidayMap(cal, yearOf(day)).get(Math.floor(day))

export const isWeekend = (cal: string, day: number): boolean =>
  DEFS[cal].weekend.includes((((Math.floor(day) + 4) % 7) + 7) % 7)

/** 0 = weekday rhythm, 1 = weekend/holiday rhythm. */
export const dayType = (cal: string, day: number): 0 | 1 =>
  isWeekend(cal, day) || (holidayOn(cal, day)?.pull ?? 0) >= 0.3 ? 1 : 0

const NS_TIDE = namespace('activity-tide')
const DOW_LIFT = [1, 0.985, 0.99, 1.0, 1.01, 1.03, 1.0]

/** Slow worldwide mood shared by everyone: interpolated weekly noise. */
let tide: Float64Array | null = null
function tideTable(): Float64Array {
  if (!tide) {
    tide = new Float64Array(HORIZON_DAYS + 1)
    for (let i = 0; i <= HORIZON_DAYS; i++) {
      const day = LAUNCH_DAY + i
      const w = Math.floor(day / 7)
      const a = hash1(NS_TIDE, w) / 4294967296
      const b = hash1(NS_TIDE, w + 1) / 4294967296
      tide[i] = 1 + 0.06 * (a + (b - a) * (day / 7 - w) - 0.5)
    }
  }
  return tide
}

const liftTables = new Map<string, Float64Array>()
/**
 * Relative posting volume for every day of the horizon, index 0 = launch day.
 * Only +, -, *, / are used so that every browser computes bit-identical
 * timelines.
 */
export function liftTable(cal: string): Float64Array {
  let t = liftTables.get(cal)
  if (t) return t
  t = new Float64Array(HORIZON_DAYS + 1)
  const mood = tideTable()
  const { weekend, south } = DEFS[cal]
  const last = LAUNCH_DAY + HORIZON_DAYS
  for (let y = yearOf(LAUNCH_DAY); y <= yearOf(last); y++) {
    const from = dayNumber(y, 1, 1)
    const to = dayNumber(y + 1, 1, 1)
    const jan15 = from + 14
    const holidays = holidayMap(cal, y)
    for (let day = Math.max(from, LAUNCH_DAY); day < to && day <= last; day++) {
      // Winter evenings are longer: a triangle wave peaking in January/July.
      const phase = ((day - jan15) / 365.25 + 1) % 1
      const tri = Math.abs(phase - 0.5) * 4 - 1
      const dow = (day + 4) % 7
      const h = holidays.get(day)
      const v =
        (1 + 0.035 * tri * (south ? -1 : 1)) *
        DOW_LIFT[dow] *
        (weekend.includes(dow) ? 1.05 : 1) *
        mood[day - LAUNCH_DAY] *
        (h ? h.lift : 1)
      t[day - LAUNCH_DAY] = Math.min(1.32, v)
    }
  }
  liftTables.set(cal, t)
  return t
}
