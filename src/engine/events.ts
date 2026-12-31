import { exp, pow } from './exact'
import { civil, dayNumber, holidayOn, isWeekend } from './calendar'
import { Lru } from './cache'
import { INTERESTS, interestIndex } from './data/interests'
import { getMember, nameOn } from './family'
import { hash2, hash3, namespace, Rng, unit2 } from './hash'
import { notablesOf, worldNotables } from './notables'
import { CITIES, COUNTRIES, ZONES, type City } from './partition'
import { weatherOn } from './weather'

/**
 * Shared fictional events. A schedule is generated per week (worldwide and
 * per country) and per year (city festivals); each event has a reach, a rise
 * and a decay, and drifts between regions with a delay. Nothing here refers
 * to real-world news.
 */
export type EventKind =
  | 'show'
  | 'film'
  | 'album'
  | 'meme'
  | 'gadget'
  | 'celebrity'
  | 'sky'
  | 'cup'
  | 'odd'
  | 'storm'
  | 'festival'

export interface WorldEvent {
  id: string
  kind: EventKind
  name: string
  tag: string
  blurb: string
  /** UTC day number when it begins. */
  start: number
  /** Days from start to peak. */
  rise: number
  /** Share of posts about it at the peak, for the average person. */
  reach: number
  scope: 'world' | 'country' | 'zone' | 'city'
  /** Index of the country, zone or city; -1 for world. */
  where: number
  interest: number
  /** Extra vocabulary for posts about the event. */
  vars: Record<string, string>
  /** Public figure involved. */
  who?: number
}

const NS = namespace('world-events')

// Everything named here is invented. `npm run real-names` looks for real things that
// happen to be called the same, in every combination.

const TITLE_A =
  'Salt,Ninth,Borrowed,Paper,Copper,Velvet,Tin,Apricot,Upstairs,Unposted,Crooked,Barefoot,Woollen,Enamel,Lukewarm,Thirteenth,Unlit,Sleepless,Folding,Second-Hand'.split(
    ',',
  )
const TITLE_B =
  'Accordion,Orchestra,Motel,Ferry,Barometer,Trombone,Cartographer,Greenhouse,Switchboard,Bathtub,Postmaster,Aquarium,Escalator,Wardrobe,Ballroom,Telegram,Turnstile,Lighthouse,Weathervane,Suitcase'.split(
    ',',
  )
const ENDINGS = ['Night', 'Low Tide', 'Dawn', 'the End']
const MEMES: [string, string][] = [
  ['the goose on the escalator', 'GooseOnTheEscalator'],
  ['Gerald the traffic cone', 'GeraldTheCone'],
  ['the man who waved back at nobody', 'WavedAtNobody'],
  ['the “technically it’s a soup” argument', 'TechnicallySoup'],
  ['the cat in the choir', 'ChoirCat'],
  ['the slow-motion umbrella', 'UmbrellaGuy'],
  ['putting a tiny hat on it', 'TinyHat'],
  ['the grandma reviewing sandwiches', 'SandwichGran'],
  ['the potato that looks disappointed', 'DisappointedPotato'],
  ['the wrong wedding speech', 'WrongWedding'],
  ['the pigeon with a commute', 'CommuterPigeon'],
  ['saying “and that’s the weather” after everything', 'AndThatsTheWeather'],
  ['the sofa stuck in the stairwell', 'StairwellSofa'],
  ['the dog who quits', 'DogWhoQuits'],
  ['the ten-second nap challenge', 'TenSecondNap'],
  ['the toddler news anchor', 'ToddlerNews'],
  ['the horse at the drive-through', 'DriveThruHorse'],
  ['the extremely polite burglar', 'PoliteBurglar'],
  ['blue spaghetti', 'BlueSpaghetti'],
  ['the lift that says thank you', 'ThankYouLift'],
  ['the uncle who found the zoom button', 'ZoomUncle'],
  ['the crab with the spoon', 'SpoonCrab'],
  ['the world’s least dramatic explosion', 'SmallExplosion'],
  ['the accordion on the 6am train', 'SixAMAccordion'],
  ['three owls, one jumper', 'ThreeOwls'],
  ['the “one more chair” video', 'OneMoreChair'],
]
const ODD: [string, string][] = [
  ['the cow loose in {C}', 'the cow'],
  ['the {C} swan who won’t leave the car park', 'the swan'],
  ['the {C} man who built a boat too big for his garage', 'the boat man'],
  ['the bakery in {C} giving away bread to anyone who can whistle', 'the whistling bakery'],
  ['the giant hole in {C} nobody will admit to digging', 'the hole'],
  ['the wedding in {C} where the best man was a donkey', 'the donkey'],
  ['the {C} bus that has been following the wrong route for a week', 'the bus'],
  ['the statue in {C} with the wrong head', 'the statue'],
  ['the mystery piano on the beach near {C}', 'the piano'],
  ['the {C} library book returned after 71 years', 'the book'],
  ['the {C} street that painted every door orange', 'the orange doors'],
  ['the power cut in {C} that turned into a street party', 'the street party'],
  ['the pumpkin in {C} the size of a car', 'the pumpkin'],
  ['the {C} twins who got married to twins on the wrong days', 'the twins'],
  ['the parrot in {C} that ordered groceries', 'the parrot'],
  ['the escaped ostrich of {C}', 'the ostrich'],
]
const FESTS = [
  'Lantern Walk',
  'Harvest Supper Week',
  'River Lights Week',
  'Night Market Week',
  'Jazz on the Steps',
  'Kite Festival',
  'Food Street Festival',
  'Festival of Small Boats',
  'Second-hand Book Week',
  'Winter Lights',
  'Flower Parade',
  'Old Town Marathon',
]
const BRANDS = 'Quillop,Brindolo,Wexlit,Tummerly,Orrivo,Plimmet'.split(',')
const GADGETS = ['Fold', 'Frame', 'Pebble', 'Buds', 'Glass', 'Loop', 'Slate']
/** What a country's football cup is called; there is one a year. */
const CUPS =
  'Harvest Shield,Brass Whistle,Tin Crown,Rope and Bell,Ferryman’s Cup,Walnut Trophy,Iron Teapot,Long Ladle,Striped Pennant,Postman’s Bell,Stone Goblet,Winter Lantern'.split(
    ',',
  )
const CLUBS =
  'Lamplighters,Beekeepers,Ferrymen,Night Owls,Clockmakers,Lanterns,Postmen,Foxgloves,Kettles,Bellringers'.split(
    ',',
  )
const STORMS =
  'Archibald,Barnaby,Clementine,Drusilla,Euphemia,Fennimore,Gwendolyn,Horatio,Ignatius,Jocasta,Leopold,Marigold,Nettie,Ottoline,Perpetua,Quentin,Rosalind,Sylvester,Tabitha,Thaddeus,Wilhelmina,Winnifred,Bartholomew,Zebedee'.split(
    ',',
  )

const topic = (id: string): number => interestIndex.get(id) ?? -1
const camel = (s: string): string =>
  s
    .replace(/[^\p{L}\p{N} ]/gu, '')
    .split(' ')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join('')
const title = (r: Rng): string => {
  const a = r.pick(TITLE_A)
  const b = r.pick(TITLE_B)
  return r.pick([
    `The ${a} ${b}`,
    `${a} ${b}`,
    `The ${b} at ${r.pick(ENDINGS)}`,
    `Nobody’s ${b}`,
    `Goodbye, ${a} ${b}`,
  ])
}

function make(
  kind: EventKind,
  r: Rng,
  id: string,
  start: number,
  scope: 'world' | 'country',
  where: number,
): WorldEvent {
  const country = where >= 0 ? COUNTRIES[where] : null
  const base = { id, kind, start, scope, where, vars: {} as Record<string, string> }
  const size = scope === 'world' ? 1 : 1.35
  const loud = 0.35 + 1.5 * pow(r.f(), 2.2)
  switch (kind) {
    case 'show': {
      const t = title(r)
      return {
        ...base,
        name: t,
        tag: camel(t),
        blurb: `New season of the ${r.pick(['drama', 'mystery', 'comedy', 'thriller', 'family saga'])} everyone is arguing about`,
        rise: 3,
        reach: 0.014 * loud * size,
        interest: topic('tv'),
        vars: {
          title: t,
          detail: r.pick([
            'the brother',
            'the letter',
            'the lighthouse',
            'episode four',
            'the dinner scene',
            'the dog',
            'the aunt',
          ]),
        },
      }
    }
    case 'film': {
      const t = title(r)
      return {
        ...base,
        name: t,
        tag: camel(t),
        blurb: `Film now in cinemas ${country ? `across ${country.name}` : 'worldwide'}`,
        rise: 3.5,
        reach: 0.012 * loud * size,
        interest: topic('film'),
        vars: {
          title: t,
          detail: r.pick([
            'the last ten minutes',
            'the train scene',
            'the soundtrack',
            'the twist',
            'the ending',
            'the horse',
          ]),
        },
      }
    }
    case 'album':
    case 'celebrity': {
      const pool = country ? notablesOf(country.idx).slice(0, 30) : worldNotables().slice(0, 50)
      const n = pool[r.int(pool.length)]
      const name = nameOn(getMember(n.slot), Math.floor(start))
      if (kind === 'album') {
        const t = title(r)
        return {
          ...base,
          name: `${name}: “${t}”`,
          tag: camel(t),
          blurb: `New album from ${name}`,
          rise: 2,
          reach: 0.011 * loud * size,
          interest: topic('music'),
          vars: {
            title: t,
            name,
            detail: r.pick([
              'track three',
              'the last song',
              'the slow one',
              'the opening',
              'the one with the choir',
            ]),
          },
          who: n.slot,
        }
      }
      const what = r.pick([
        'is taking a year off',
        'is writing a cookbook',
        'is moving to a lighthouse',
        'announced a farewell tour',
        'cut their hair',
        'adopted three donkeys',
        'is starting a tiny museum',
        'is running a marathon backwards for charity',
        'opened a bakery',
        'admitted they can’t swim',
      ])
      return {
        ...base,
        name: `${name} ${what}`,
        tag: camel(name),
        blurb: `${name}, ${n.kind.toLowerCase()}, made the announcement on Elsewho`,
        rise: 1.2,
        reach: 0.011 * loud * size,
        interest: -1,
        vars: { name, what },
        who: n.slot,
      }
    }
    case 'meme': {
      const [name, tag] = r.pick(MEMES)
      return {
        ...base,
        name: name.charAt(0).toUpperCase() + name.slice(1),
        tag,
        blurb: 'A joke that got out of hand',
        rise: 2,
        reach: 0.02 * loud * size,
        interest: -1,
        vars: { meme: name },
      }
    }
    case 'gadget': {
      const t = `${r.pick(BRANDS)} ${r.pick(GADGETS)} ${2 + r.int(8)}`
      return {
        ...base,
        name: t,
        tag: camel(t),
        blurb: 'Gadget launch',
        rise: 1.2,
        reach: 0.009 * loud * size,
        interest: topic('tech'),
        vars: {
          title: t,
          detail: r.pick([
            'the battery',
            'the price',
            'the hinge',
            'the colour',
            'the missing charger',
            'the camera',
          ]),
        },
      }
    }
    case 'sky': {
      const t = `Comet ${r.pick(STORMS)}`
      return {
        ...base,
        name: t,
        tag: camel(t),
        blurb: 'Visible to the naked eye for about a week',
        rise: 3,
        reach: 0.014 * loud,
        interest: topic('stargazing'),
        vars: { title: t },
      }
    }
    case 'cup': {
      if (!country) {
        const a = COUNTRIES[r.int(COUNTRIES.length)].name
        let b = COUNTRIES[r.int(COUNTRIES.length)].name
        if (a === b) b = 'Uruguay'
        const x = r.int(4)
        return {
          ...base,
          name: `Lantern Cup final: ${a} v ${b}`,
          tag: 'LanternCup',
          blurb: `${a} ${x + 1}, ${b} ${x} after extra time`,
          rise: 0.35,
          reach: 0.12,
          interest: topic('football'),
          vars: { a, b, score: `${x + 1}–${x}`, cup: 'the Lantern Cup' },
        }
      }
      const cs = country.cities
      const club = r.int(CLUBS.length)
      const a = `${r.pick(cs).name} ${CLUBS[club]}`
      const b = `${r.pick(cs).name} ${CLUBS[(club + 1 + r.int(CLUBS.length - 1)) % CLUBS.length]}`
      const y = r.int(3)
      const cup = CUPS[hash2(NS, country.idx, 78) % CUPS.length]
      return {
        ...base,
        name: `${a} v ${b}`,
        tag: `${country.code}CupFinal`,
        blurb: `Final of the ${cup}, ${country.name}: ${a} ${y + 1}–${y} ${b}`,
        rise: 0.35,
        reach: 0.05 * loud,
        interest: topic('football'),
        vars: { a, b, score: `${y + 1}–${y}`, cup: `the ${cup}` },
      }
    }
    default: {
      const c = country ?? COUNTRIES[0]
      const [name, short] = r.pick(ODD)
      const city = r.pick(c.cities).name
      const t = name.replace('{C}', city)
      return {
        ...base,
        kind: 'odd',
        name: t.charAt(0).toUpperCase() + t.slice(1),
        tag: camel(`${city} ${short.replace('the ', '')}`),
        blurb: `Local story from ${city}`,
        rise: 1,
        reach: 0.018 * loud,
        interest: -1,
        vars: { story: t, short, city },
      }
    }
  }
}

const weeks = new Lru<string, WorldEvent[]>('event weeks', 900)

function worldWeek(w: number): WorldEvent[] {
  return weeks.get(`w${w}`, () => {
    const out: WorldEvent[] = []
    const r = new Rng(hash2(NS, w, 0))
    const kinds: EventKind[] = [
      r.pick(['show', 'film', 'show'] as const),
      'meme',
      r.pick(['album', 'celebrity', 'gadget', 'meme'] as const),
    ]
    if (r.chance(0.07)) kinds.push('sky')
    kinds.forEach((k, i) =>
      out.push(make(k, r, `w${w}.${i}`, w * 7 + r.int(7) + 0.3 + 0.4 * r.f(), 'world', -1)),
    )
    // The Lantern Cup final: every second July.
    const c = civil(w * 7)
    if (c.y % 2 === 0) {
      const day = dayNumber(c.y, 7, 13)
      if (day >= w * 7 && day < w * 7 + 7)
        out.push(make('cup', r, `w${w}.c`, day + 0.75, 'world', -1))
    }
    return out
  })
}

function countryWeek(country: number, w: number): WorldEvent[] {
  return weeks.get(`c${country}.${w}`, () => {
    const out: WorldEvent[] = []
    const r = new Rng(hash3(NS, country, w, 1))
    const off = ZONES[COUNTRIES[country].zones[0].idx].offset / 24
    const n = r.chance(0.85) ? 1 + r.int(2) : 0
    for (let i = 0; i < n; i++)
      out.push(
        make(
          r.pick(['odd', 'odd', 'meme', 'celebrity', 'show', 'album'] as const),
          r,
          `c${country}.${w}.${i}`,
          w * 7 + r.int(7) + 0.35 + 0.4 * r.f() - off,
          'country',
          country,
        ),
      )
    if (hash2(NS, country, 77) % 52 === ((w % 52) + 52) % 52)
      out.push(make('cup', r, `c${country}.${w}.c`, w * 7 + 3 + 0.8 - off, 'country', country))
    return out
  })
}

/** Storms are read back from the weather, so the posts and the sky agree. */
function stormAt(city: City, day: number): WorldEvent | null {
  const d = Math.floor(day)
  if (weatherOn(city, d).sky !== 'storm') return null
  let from = d
  while (from > d - 4 && weatherOn(city, from - 1).sky === 'storm') from--
  return makeStorm(city, from)
}

function makeStorm(city: City, from: number): WorldEvent {
  const cell = Math.round(city.lat / 5) * 100 + Math.round(city.lon / 5)
  const name = `Storm ${STORMS[hash3(NS, cell, from, 5) % STORMS.length]}`
  return {
    id: `s${city.idx}.${from}`,
    kind: 'storm',
    name,
    tag: camel(name),
    blurb: `Heavy weather over ${city.name}`,
    start: from - ZONES[city.zone].offset / 24,
    rise: 0.7,
    reach: 0.05,
    scope: 'city',
    where: city.idx,
    interest: -1,
    vars: { storm: name },
  }
}

export function festivalOf(city: City, year: number): WorldEvent {
  const h = hash2(NS, city.idx, 11)
  const name = `${city.name} ${FESTS[h % FESTS.length]}`
  const start =
    dayNumber(year, 1 + (h % 12), 5 + ((h >>> 8) % 18)) +
    (hash3(NS, city.idx, year, 12) % 5) -
    ZONES[city.zone].offset / 24
  return {
    id: `f${city.idx}.${year}`,
    kind: 'festival',
    name,
    tag: camel(name),
    blurb: `Annual festival in ${city.name}`,
    start: start + 0.4,
    rise: 1.6,
    reach: 0.07,
    scope: 'city',
    where: city.idx,
    interest: -1,
    vars: { fest: name, city: city.name },
  }
}

/** Share of ordinary posts about an event at an instant (UTC day number), in a zone. */
export function intensity(e: WorldEvent, day: number, zone: number): number {
  // Jokes and shows spread between regions with a delay.
  const delay =
    e.scope === 'world' && e.kind !== 'cup' && e.kind !== 'sky'
      ? unit2(NS, hash2(NS, zone, 3), e.id.length * 131 + Math.floor(e.start * 10)) * 2.2
      : 0
  const x = (day - e.start - delay) / e.rise
  if (x <= 0 || x > 9) return 0
  const s = x * exp(1 - x)
  return e.reach * s * Math.sqrt(s)
}

/** Events that someone in `city` could be talking about right now. */
export function eventsNear(city: City, day: number): { event: WorldEvent; level: number }[] {
  const w = Math.floor(day / 7)
  const all: WorldEvent[] = []
  for (let i = w - 3; i <= w; i++) all.push(...worldWeek(i), ...countryWeek(city.country, i))
  const local = day + ZONES[city.zone].offset / 24
  all.push(festivalOf(city, civil(local).y))
  const storm = stormAt(city, local)
  if (storm) all.push(storm)
  const out: { event: WorldEvent; level: number }[] = []
  for (const event of all) {
    const level = intensity(event, day, city.zone)
    if (level > 0.0004) out.push({ event, level })
  }
  return out
}

export function eventsIn(country: number | null, day: number): WorldEvent[] {
  const w = Math.floor(day / 7)
  const out: WorldEvent[] = []
  for (let i = w - 3; i <= w; i++) {
    out.push(...worldWeek(i))
    if (country !== null) out.push(...countryWeek(country, i))
    else for (const c of COUNTRIES) out.push(...countryWeek(c.idx, i))
  }
  const y = civil(day).y
  for (const c of country === null ? COUNTRIES.slice(0, 40) : [COUNTRIES[country]]) {
    for (const city of c.cities) {
      out.push(festivalOf(city, y))
      if (country !== null) {
        const s = stormAt(city, day + ZONES[city.zone].offset / 24)
        if (s) out.push(s)
      }
    }
  }
  return out.filter((e) => e.start <= day)
}

export function eventById(id: string): WorldEvent | undefined {
  const [head, b, c] = [id.slice(0, 1), ...id.slice(1).split('.')]
  if (head === 'w') return worldWeek(Number(b)).find((e) => e.id === id)
  if (head === 'c' && COUNTRIES[Number(b)])
    return countryWeek(Number(b), Number(c)).find((e) => e.id === id)
  if (head === 'f' && CITIES[Number(b)] && Number(c) > 2000)
    return festivalOf(CITIES[Number(b)], Number(c))
  if (head === 's' && CITIES[Number(b)] && Number(c) > 0)
    return makeStorm(CITIES[Number(b)], Number(c))
  return undefined
}

export { holidayOn, INTERESTS, isWeekend }

/** Every name the news can make, for scripts/real-names.ts. */
export function newsNames(): Record<string, string[]> {
  const each = (a: string[], b: string[]): string[] => a.flatMap((x) => b.map((y) => `${x} ${y}`))
  const cities = [...new Set(COUNTRIES.flatMap((c) => c.cities.map((x) => x.name)))]
  const titles = each(TITLE_A, TITLE_B)
  return {
    titles: [
      ...titles,
      ...titles.map((t) => `The ${t}`),
      ...titles.map((t) => `Goodbye, ${t}`),
      ...each(
        TITLE_B,
        ENDINGS.map((x) => `at ${x}`),
      ).map((t) => `The ${t}`),
      ...TITLE_B.map((b) => `Nobody’s ${b}`),
    ],
    gadgets: [...BRANDS, ...each(BRANDS, GADGETS)],
    clubs: each(cities, CLUBS),
    cups: [...CUPS, 'Lantern Cup'],
    storms: each(['Storm', 'Hurricane', 'Typhoon', 'Cyclone', 'Tropical Storm', 'Comet'], STORMS),
    festivals: each(cities, FESTS),
  }
}
