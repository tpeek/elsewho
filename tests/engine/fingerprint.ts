import { postWindow } from '../../src/engine/activity'
import { api, keyOf } from '../../src/engine/api'
import { dayNumber } from '../../src/engine/calendar'
import { editionsOf, type Block } from '../../src/engine/content/grammar'
import * as library from '../../src/engine/content/library'
import { HOBBY_MOMENTS, WORK_MOMENTS } from '../../src/engine/content/moments'
import { COMMENTS } from '../../src/engine/content/replies'
import { viralPost } from '../../src/engine/engagement'
import { getMember } from '../../src/engine/family'
import { later } from '../../src/engine/later'
import { avatarSvg } from '../../src/engine/visuals/avatar'
import { portraitOn } from '../../src/engine/visuals/portrait'
import { SCENE_NAMES, sceneSvg } from '../../src/engine/visuals/scenes'

const NOW = Date.UTC(2026, 11, 28, 15)

/** FNV-1a over the JSON of a value: enough to notice any change at all. */
const digest = (x: unknown): string => {
  const s = JSON.stringify(x)
  let h = 0x811c9dc5
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 0x01000193)
  return (h >>> 0).toString(16).padStart(8, '0')
}

const isBlock = (x: unknown): x is Block => typeof (x as Block | null)?.text === 'string'
/** A list of lines as it stood at first (under ''), and from each month in which it grew. */
const monthsOf = (block: Block): Record<string, string> => {
  const { from, lists } = editionsOf(block)
  return Object.fromEntries(
    from.map((day, i) => [
      day ? new Date(day * 86_400_000).toISOString().slice(0, 7) : '',
      digest(
        lists[i].text
          .split('\n')
          .map((l) => l.trim())
          .filter(Boolean),
      ),
    ]),
  )
}
export type LibraryPrint = Record<string, Record<string, string>>
/**
 * Every list of words, whole. Which line a post gets depends on all the others
 * in its list, so one change to a list that is in use changes posts everywhere,
 * most of them outside the sample below.
 */
export function libraryPrint(): LibraryPrint {
  const out: LibraryPrint = {}
  const banks = Object.entries({ ...library, HOBBY_MOMENTS, WORK_MOMENTS, COMMENTS })
  for (const [name, bank] of banks) {
    if (isBlock(bank)) out[name] = monthsOf(bank)
    else if (Array.isArray(bank)) out[name] = { '': digest(bank) }
    else
      for (const [key, list] of Object.entries(bank))
        out[`${name}.${key}`] = isBlock(list) ? monthsOf(list) : { '': digest(list) }
  }
  return out
}

/** The day begins this long before midnight UTC in the first time zone to reach it. */
const FIRST = 14 * 3_600_000
/**
 * What in a changed library would alter posts that people can already have seen.
 * A month that has not begun is nobody's yet, so its lines can still change.
 */
export function objections(recorded: LibraryPrint, current: LibraryPrint, now: number): string[] {
  const out: string[] = []
  const begun = (month: string): boolean => {
    const [y, m] = month.split('-').map(Number)
    return !month || dayNumber(y, m, 1) * 86_400_000 - FIRST <= now
  }
  for (const [name, months] of Object.entries(recorded)) {
    const list = current[name]
    if (!list) out.push(`${name} is gone.`)
    else
      for (const [month, print] of Object.entries(months)) {
        if (list[month] === print || !begun(month)) continue
        out.push(`${name}: the lines ${month ? `from ${month}` : 'without a month'} have changed.`)
        break // The later months include these lines.
      }
  }
  for (const [name, months] of Object.entries(current)) {
    const old = recorded[name]
    // Only new words for a slot are never missed until something asks for them.
    if (!old && !name.startsWith('LEX.'))
      out.push(`${name} is a new list. Until now its posts were made from another one.`)
    for (const month of Object.keys(months))
      if (month && !old?.[month] && begun(month))
        out.push(`${name}: ${month} has begun, so its lines would change posts already made.`)
  }
  return out
}

/** A sample of everything a visitor could have bookmarked. */
export function fingerprint(): Record<string, string[]> {
  const w = postWindow(NOW - 86_400_000 * 900, NOW)
  const ids = Array.from({ length: 24 }, (_, i) => 1 + ((i * 84_271_973) % 2_000_000_000))
  const refs = Array.from({ length: 24 }, (_, i) => w.at((i * 7_919_001_337_001) % w.total))
  const keys = [
    ...refs,
    ...[3, 40, 90].flatMap((zone) => viralPost(zone, refs[zone % 24].day, 1) ?? []),
  ].map(keyOf)
  return {
    totals: [2009, 2014, 2020, 2026].map((y) => digest(api.pulse(Date.UTC(y, 6, 1, 9)))),
    people: ids.map((id) => digest(api.person(id, NOW))),
    friends: ids.slice(0, 12).map((id) => digest(api.friends(id, NOW, 0, 40, null))),
    posts: refs.map((r) => digest(api.post(keyOf(r), NOW))),
    comments: keys.map((k) => digest([later.commentTimes(k), later.comments(k, NOW, 0, 40)])),
    faces: refs.slice(0, 12).map((r) => digest(avatarSvg(portraitOn(getMember(r.slot), r.day)))),
    scenes: SCENE_NAMES.map((scene, seed) =>
      digest(sceneSvg({ scene, seed, hour: seed % 24, sky: 'sunny', place: seed })),
    ),
    feed: [digest(api.feed(NOW, NOW, 6, null))],
    trending: [digest(api.trending(NOW, null, 20))],
  }
}
