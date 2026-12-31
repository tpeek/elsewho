import { hash1, namespace, Rng } from '../hash'
import { INTERESTS } from '../data/interests'
import {
  childrenOn,
  cityOn,
  hobbiesOn,
  homeOf,
  jobOn,
  low,
  occupationOn,
  petsOn,
  relationOn,
  titleOn,
  type Life,
} from '../life'
import { COUNTRIES } from '../partition'
import type { Personality } from '../personality'
import { yearsBetween } from '../calendar'

const NS = namespace('bio')

/** A short profile bio, rewritten by circumstances rather than at random. */
export function bioOn(l: Life, day: number, p: Personality): string {
  const r = new Rng(hash1(NS, l.member.slot))
  if (r.chance(0.16)) return ''
  const m = l.member
  const age = yearsBetween(m.birth, day)
  const hobbies = hobbiesOn(l, day).map((h) => low(INTERESTS[h.topic].label))
  const city = cityOn(l, day)
  const occ = occupationOn(l, day)
  const job = jobOn(l, day)
  const kids = childrenOn(m, day).length
  const pets = petsOn(l, day)
  const rel = relationOn(m, day)
  const from = homeOf(m.slot)
  const bits: string[] = []
  const title = job ? titleOn(job, day) : occ.title
  if (r.chance(0.55) && title !== 'Looking for work')
    bits.push(
      r.pick([title, job ? `${title} by day` : title, job ? `${title}, for my sins` : title]),
    )
  if (hobbies.length && r.chance(0.6))
    bits.push(
      r.pick([
        `${cap(hobbies[0])} person`,
        hobbies.length > 1 ? `${cap(hobbies[0])}, ${hobbies[1]}, in that order` : cap(hobbies[0]),
        `Probably thinking about ${hobbies[0]}`,
        `${cap(hobbies[hobbies.length - 1])} when it’s dry`,
      ]),
    )
  if (kids && r.chance(0.55))
    bits.push(
      kids === 1
        ? r.pick(['Parent of one', 'One kid, no sleep'])
        : `${['', '', 'Two', 'Three', 'Four', 'Five', 'Six'][Math.min(6, kids)]} kids${r.chance(0.4) ? ', one bathroom' : ''}`,
    )
  if (pets.length && r.chance(0.5))
    bits.push(
      r.pick([`${pets[0].name}’s human`, `Lives with a ${pets[0].species} called ${pets[0].name}`]),
    )
  if (city.idx !== from.idx && r.chance(0.6))
    bits.push(r.pick([`${from.name} → ${city.name}`, `${from.name} born, ${city.name} based`]))
  else if (r.chance(0.3))
    bits.push(
      r.pick([
        `${city.name}, always`,
        `${city.name} till I die`,
        `Somewhere in ${COUNTRIES[city.country].name}`,
      ]),
    )
  if (rel.status === 'Married' && r.chance(0.2)) bits.push('Happily outnumbered')
  if (bits.length < 2 || r.chance(0.3))
    bits.push(
      r.pick(
        age < 18
          ? [
              'Hi mum',
              'Here for the pictures',
              'Not as serious as my photo',
              'Posting instead of revising',
              'Low battery',
              'Mostly on the bus',
              'Will talk to your dog',
              'Ask me about anything except maths',
              'Loud laugh, sorry',
              'Probably late',
              'Shortest in the photo',
              'I read more than I post',
            ]
          : [
              'Here for the pictures',
              'Bad at replying, good at soup',
              'I read more than I post',
              'Not as serious as my photo',
              'Ask me about the fence',
              'Still figuring out the settings',
              'Tea first',
              'Will talk to your dog',
              'Mostly harmless',
              'Trying to be outside more',
              'Opinions borrowed',
              'If found, return to the nearest bakery',
              'Quietly winning',
              'Doing my best, results vary',
              'Loud laugh, sorry',
              'Collector of tote bags',
              p.humor > 0.6 ? 'Funnier in person. Not much funnier.' : 'Keep it kind',
              age > 55 ? 'Learned this from the grandchildren' : 'Low battery',
              'No, I don’t play golf',
            ],
      ),
    )
  const sep = r.pick(['. ', ' · ', '. ', ' | ', '. '])
  let s = bits.slice(0, 3).join(sep)
  if (sep === '. ') s += '.'
  return s
}
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)
