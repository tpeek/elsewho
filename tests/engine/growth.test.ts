import { describe, expect, it } from 'vitest'
import { postWindow } from '../../src/engine/activity'
import { dayNumber } from '../../src/engine/calendar'
import { LAUNCH_DAY } from '../../src/engine/config'
import { contentOf } from '../../src/engine/content/compose'
import { edition, templates, type Block } from '../../src/engine/content/grammar'
import * as library from '../../src/engine/content/library'
import { HOBBY_MOMENTS, WORK_MOMENTS } from '../../src/engine/content/moments'
import { COMMENTS } from '../../src/engine/content/replies'
import { sayings } from '../../src/engine/content/talk'
import { commentsAt, commentTimes } from '../../src/engine/conversations'
import { viralPost } from '../../src/engine/engagement'
import { fingerprint, libraryPrint, objections } from './fingerprint'
import golden from './golden.json'

/**
 * The library grows after people have shared links to posts. Here every list
 * gains lines from March 2027 before anything has been read, as it would in a
 * new release. This file has the modules to itself, so no other test sees them.
 */
const NEW = 'Nobody had written this before March'
const MARCH = dayNumber(2027, 3, 1)
const isBlock = (x: unknown): x is Block => typeof (x as Block | null)?.text === 'string'
const banks = Object.values({ ...library, HOBBY_MOMENTS, WORK_MOMENTS })
for (const bank of banks)
  for (const block of isBlock(bank) ? [bank] : Object.values(bank).filter(isBlock))
    block.text = `<2027-03>${NEW}.\n${block.text}\n<2027-03>${NEW}, or after|it|cat\n`
for (const block of Object.values(COMMENTS)) {
  const [first, ...rest] = block.text.trim().split('\n')
  block.text = [
    `<2027-03>${NEW}.\n> a: ${NEW}, says the author.\n>> cx: ${NEW}, says the other.`,
    `${first}\n> cx: <2027-03>${NEW}, in answer.\n> a: <2027-03>${NEW}, in answer.`,
    ...rest,
  ].join('\n')
}

const at = (y: number, m: number, d: number): number => Date.UTC(y, m - 1, d)
const sample = (from: number, to: number, n: number) => {
  const w = postWindow(from, to)
  return Array.from({ length: n }, (_, i) => w.at((i * 48_271_973_111) % w.total))
}
const said = (ref: Parameters<typeof commentsAt>[0], now: number): string =>
  JSON.stringify(commentsAt(ref, now, 0, 60)).toLowerCase()
const isNew = (s: string): boolean => /before march/i.test(s)

describe('a library that has grown', () => {
  /* Regression: one more line in each list used to change 96 of 100 old posts. */
  it('leaves every post and comment from before as it was', () => {
    expect(golden).toMatchObject(fingerprint())
  })
  it('uses new lines from the first day of their month, where the author lives', () => {
    let fresh = 0
    for (const ref of sample(at(2027, 2, 27), at(2027, 3, 4), 4000)) {
      const c = contentOf(ref)
      if (!isNew(c.line + c.text + (c.link?.title ?? '') + (c.image?.text ?? []).join())) continue
      fresh++
      expect(LAUNCH_DAY + ref.day, c.text).toBeGreaterThanOrEqual(MARCH)
    }
    expect(fresh).toBeGreaterThan(40)
  })
  it('adds nothing to a conversation under an older post, however late people join in', () => {
    const may = at(2027, 5, 1)
    const viral = (day: number) =>
      [1, 5, 9, 14, 20].flatMap((zone) => viralPost(zone, day - LAUNCH_DAY, 0) ?? [])
    const old = [...sample(at(2027, 2, 28), at(2027, 3, 1), 4000), ...viral(MARCH - 1)].filter(
      (ref) => LAUNCH_DAY + ref.day < MARCH,
    )
    let late = 0
    for (const ref of old) {
      expect(isNew(said(ref, may))).toBe(false)
      late += commentTimes(ref).filter((t) => t > at(2027, 3, 1) + 12 * 3_600_000).length
    }
    expect(late, 'comments made in March').toBeGreaterThan(100)
    const later = [...sample(at(2027, 3, 3), at(2027, 3, 5), 1500), ...viral(MARCH + 3)]
    expect(later.filter((ref) => isNew(said(ref, may))).length).toBeGreaterThan(5)
  })
})

describe('an edition of a list', () => {
  const list: Block = {
    text: '\nOld.\n<rain,2027-03>Wet.\n> a: Under it.\n>> c: Further.\nAlso old.\n> x: <2028-01>Late.\n> a: Early.\n',
  }
  const on = (y: number, m: number) => edition(list, dayNumber(y, m, 1))
  it('has the lines in use that day, in their order', () => {
    expect(templates(on(2027, 2)).map((t) => t.source)).toEqual(['Old.', 'Also old.'])
    expect(templates(on(2027, 3)).map((t) => t.nodes)).toEqual([['Old.'], ['Wet.'], ['Also old.']])
    expect(templates(on(2027, 3))[1].need, 'the month is no condition').toEqual(['rain'])
  })
  it('leaves out what was said below a comment that is not in use yet', () => {
    const shape = (y: number, m: number) =>
      sayings(on(y, m)).map((s) => `${s.nodes} ${s.replies.map((x) => x.nodes)}`)
    expect(shape(2027, 2)).toEqual(['Old. ', 'Also old. Early.'])
    expect(shape(2027, 12)).toEqual(['Old. ', 'Wet. Under it.', 'Also old. Early.'])
    expect(shape(2028, 1)).toEqual(['Old. ', 'Wet. Under it.', 'Also old. Late.,Early.'])
  })
  it('is the list itself where nothing has a month', () => {
    const plain = { text: 'One.\nTwo.' }
    expect(edition(plain, 0)).toBe(plain)
  })
  it('refuses a month that does not exist', () => {
    expect(() => edition({ text: '<2027-13>No.' }, 0)).toThrow(/2027-13/)
  })
})

describe('recording the world', () => {
  const now = at(2027, 2, 10)
  const old = { 'POSTS.joke': { '': 'aa', '2026-11': 'bb' }, LEX: { '': 'cc' } }
  const with_ = (x: Record<string, Record<string, string>>) =>
    objections(old, { ...old, ...x }, now)
  it('lets lines in that begin later', () => {
    expect(with_({ 'POSTS.joke': { ...old['POSTS.joke'], '2027-03': 'dd' } })).toEqual([])
    expect(with_({ 'LEX.gadget': { '': 'ee' } }), 'words for new lines').toEqual([])
  })
  it('lets a month change until it begins', () => {
    const planned = { 'POSTS.joke': { '': 'aa', '2027-03': 'dd' } }
    const more = { 'POSTS.joke': { '': 'aa', '2027-03': 'de' } }
    expect(objections(planned, more, now)).toEqual([])
    expect(objections(planned, { 'POSTS.joke': { '': 'aa' } }, now)).toEqual([])
    expect(objections(planned, more, at(2027, 3, 2))[0]).toMatch(/from 2027-03 have changed/)
  })
  it('refuses to change lines that are in use', () => {
    expect(with_({ 'POSTS.joke': { '': 'ax', '2026-11': 'bb' } })[0]).toMatch(/POSTS\.joke/)
    expect(with_({ 'POSTS.joke': { '': 'aa' } })[0]).toMatch(/POSTS\.joke.*2026-11/)
    expect(objections(old, { LEX: old.LEX }, now)[0]).toMatch(/POSTS\.joke/)
  })
  it('refuses a new list, which takes over posts another one made', () => {
    expect(with_({ 'HOLIDAY.teaday': { '2027-03': 'ee' } })[0]).toMatch(/HOLIDAY\.teaday/)
  })
  it('refuses a month that has begun anywhere on Earth', () => {
    const early = { 'POSTS.joke': { ...old['POSTS.joke'], '2027-03': 'dd' } }
    expect(objections(old, { ...old, ...early }, Date.UTC(2027, 1, 28, 9))).toEqual([])
    expect(objections(old, { ...old, ...early }, Date.UTC(2027, 1, 28, 11))[0]).toMatch(/2027-03/)
  })
  it('covers every list, and still knows the first version of one that has grown', () => {
    const grown = libraryPrint()
    expect(Object.keys(grown)).toEqual(Object.keys(golden.library))
    expect(Object.keys(grown).length).toBeGreaterThan(200)
    for (const [name, months] of Object.entries(golden.library))
      expect(grown[name][''], name).toBe(months[''])
    expect(grown['COMMENTS.any']['2027-03']).toMatch(/^[0-9a-f]{8}$/)
    expect(objections(golden.library, grown, at(2027, 2, 10))).toEqual([])
  })
})
