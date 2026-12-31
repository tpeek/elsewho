import { describe, expect, it } from 'vitest'
import { postWindow, type PostRef } from '../../src/engine/activity'
import { bioOn } from '../../src/engine/content/bio'
import { AGE } from '../../src/engine/content/grammar'
import { COMMENTS } from '../../src/engine/content/replies'
import { sayings, type Say } from '../../src/engine/content/talk'
import { contentOf, plainText } from '../../src/engine/content/compose'
import { commentsAt } from '../../src/engine/conversations'
import { viralPost } from '../../src/engine/engagement'
import { civil } from '../../src/engine/calendar'
import { LAUNCH_DAY } from '../../src/engine/config'
import { templates } from '../../src/engine/content/grammar'
import { TAILS } from '../../src/engine/content/library'
import { getMember } from '../../src/engine/family'
import { INTERESTS } from '../../src/engine/data/interests'
import { getLife, hobbiesOn } from '../../src/engine/life'
import { ZONES } from '../../src/engine/partition'
import { personalityOf } from '../../src/engine/personality'
import { DAY, NOW, people } from './helpers'

/* Regression: a 14-year-old was dieting and a 16-year-old had a flatmate. */

/** What nobody under 18 here has or does. Kept apart from the engine’s own list. */
const GROWN =
  /\b(mortgage|rent|payday|bills?|(phone to the|was the|ring the) bank|diet|lose weight|wine|beer|pub|drinking|headache|my back (clicked|lets)|ashtray|(at|my|whole|the) office|(my|your|an old) boss|colleagues?|in a meeting|flatmates?|flat (meeting|group chat)|lecture|landlady|plumber|satnav|parallel parked|(I|we) (drove|parked)|drove home|pulled over|my (car|ex|knees?|first job|husband|wife|kids|niece|nephew)|the car wouldn’t|in-laws|(from|to|at|finished|before) work|tell work|instead of working|stop working|being an adult|I’m an adult|adulthood|half my age|my late|settling down|longest relationship|decaf|grinder)\b/i
/** Living at home, nobody rings their mother or goes round to hers. */
const AWAY =
  /\b(rang|called|ring|call) (my )?(mum|dad|mother|father)\b|\bround to (my )?(mum|dad|mother|father)’s|\bat your mum’s\b|I’m visiting|since I left home/i
/** Memories somebody of this age cannot have. */
const BEFORE =
  /\b(dial-up|modem|cassettes?|mixtape|rewinding tapes|phone boxes|test card|burning CDs|off the radio|roll of film|nineties|in my day|thirty years|(twenty|fifteen|ten|eleven) years|when I was (a kid|small|sixteen|young)|at nineteen|at twenty|my old (school|headmaster|passport)|(in|since) (19\d\d|200\d|201\d))\b/i

const ageAt = (slot: number, time: number): number =>
  (time / DAY - getMember(slot).birth) / 365.2425

/** Posts from eight days spread over a year. */
const posts: PostRef[] = [2, 40, 90, 150, 210, 260, 300, 340].flatMap((back) => {
  const w = postWindow(NOW - back * DAY, NOW - (back - 1) * DAY)
  return Array.from({ length: 11_000 }, (_, i) => w.at((i * 48_271_973_111) % w.total))
})
const young = posts.filter((ref) => ageAt(ref.slot, ref.time) < 18)
const said = young.map((ref) => {
  const c = contentOf(ref)
  const text = [plainText(c.text), ...(c.image?.text ?? [])].join(' / ')
  return { ref, c, text, age: ageAt(ref.slot, ref.time) }
})
const wrong = (texts: string[], re: RegExp): string[] =>
  texts.flatMap((t) => (re.test(t) ? [`${re.exec(t)![0]}: ${t}`] : []))

describe('somebody under 18', () => {
  it('posts nothing only an adult would', () => {
    expect(said.length).toBeGreaterThan(1200)
    const texts = said.map((x) => x.text)
    expect(wrong(texts, GROWN)).toEqual([])
    expect(wrong(texts, AWAY)).toEqual([])
  })
  it('is not touched or flattered by strangers', () => {
    const texts = said.map((x) => x.text)
    expect(wrong(texts, /hugged a stranger|kissed my head|kind face/i)).toEqual([])
  })
  it('remembers only what they were there for', () => {
    expect(
      wrong(
        said.map((x) => x.text),
        BEFORE,
      ),
    ).toEqual([])
  })
  it('has plenty to say about their own life', () => {
    const lines = said.map((x) => x.c.line)
    const own = lines.filter((l) => /^<[^>]*\b(teen|pupil)\b/.test(l))
    expect(own.length / lines.length).toBeGreaterThan(0.09)
    expect(new Set(own).size).toBeGreaterThan(30)
  })
  it('comments like one too, on friends’ posts and among strangers', () => {
    const by: string[] = []
    const read = (ref: PostRef, limit: number) => {
      for (const c of commentsAt(ref, NOW, 0, limit).items)
        for (const x of [c, ...c.replies])
          if (ageAt(x.slot, x.time) < 18) by.push(plainText(x.text))
    }
    for (const ref of young) read(ref, 30)
    for (let zone = 0; zone < ZONES.length; zone += 5)
      for (let rank = 0; rank < 4; rank++) {
        const ref = viralPost(zone, posts[0].day - 3, rank)
        if (ref) read(ref, 300)
      }
    expect(by.length).toBeGreaterThan(400)
    expect([GROWN, AWAY, BEFORE].flatMap((re) => wrong(by, re))).toEqual([])
  })
  it('has a profile that suits their age', () => {
    const day = Math.floor(NOW / DAY)
    const minors = people(40_000, 7).filter((s) => {
      const m = getMember(s)
      return m.joined <= day && ageAt(s, NOW) < 18
    })
    expect(minors.length).toBeGreaterThan(300)
    const hobbies = minors.flatMap((s) => hobbiesOn(getLife(s), day))
    expect(hobbies.filter((h) => INTERESTS[h.topic].id === 'parenting')).toEqual([])
    const bios = minors.map((s) =>
      bioOn(getLife(s), day, personalityOf(s, getMember(s).seat, ageAt(s, NOW))),
    )
    expect(wrong(bios, GROWN)).toEqual([])
    expect(wrong(bios, /golf|the fence|tote bags|parenting/i)).toEqual([])
  })
})

describe('strangers’ comments', () => {
  /* A teenager in the crowd must have something to say wherever an adult has. */
  it('leave something for every age', () => {
    const strangers = (s: Say) => s.replies.filter((x) => x.who === 'x' || x.who === 'cx')
    const depth = (s: Say): number => strangers(s).reduce((d, x) => Math.max(d, 1 + depth(x)), 0)
    const stuck = new Set<string>()
    const walk = (s: Say) => {
      const answers = strangers(s)
      for (const x of answers)
        if (!answers.some((y) => depth(y) >= depth(x) && !y.need.some((c) => AGE.test(c))))
          stuck.add(`${x.source}, after ${s.source}`)
      s.replies.forEach(walk)
    }
    for (const bank of Object.values(COMMENTS)) sayings(bank).forEach(walk)
    expect([...stuck]).toEqual([])
  })
})

describe('school', () => {
  it('is only for those who still go, on days it is open', () => {
    let lessons = 0
    for (const { ref, c } of said) {
      if (!/^<[^>]*\bterm\b/.test(c.line)) continue
      lessons++
      const day = LAUNCH_DAY + ref.day
      const { m, dow } = civil(day)
      expect(day, c.line).toBeLessThan(getLife(ref.slot).education.schoolEnd)
      expect(dow, c.line).toBeGreaterThan(0)
      expect(dow, c.line).toBeLessThan(6)
      if (c.city.lat > 35) expect([7, 8], c.line).not.toContain(m)
    }
    expect(lessons).toBeGreaterThan(30)
  })
})

describe('a second thought', () => {
  /* Regression: “dad was asleep in nine minutes Love them”. */
  it('starts a new sentence', () => {
    const tails = Object.values(TAILS).flatMap((b) => templates(b).map((t) => t.source))
    for (const { text } of said)
      for (const tail of tails)
        if (text.endsWith(` ${tail}`))
          expect(text.slice(0, -tail.length - 1), tail).not.toMatch(/[\p{L}\d]$/u)
  })
})
