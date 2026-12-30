import { postWindow } from './activity'
import { clearCaches } from './cache'
import { contentOf } from './content/compose'
import { engagementOf } from './engagement'
import { getMember } from './family'
import { friendsOn } from './graph'
import { hash2, namespace, within } from './hash'
import { getLife } from './life'
import { POPULATION_SLOTS } from './partition'
import { avatarSvg } from './visuals/avatar'
import { portraitOn } from './visuals/portrait'
import { sceneSvg } from './visuals/scenes'

/**
 * Benchmarks: make as many real objects as fit in a time budget and throw
 * them away. The same functions the interface uses, no shortcuts.
 */
export type BenchKind =
  'events' | 'posts' | 'profiles' | 'friends' | 'engagement' | 'avatars' | 'pictures'
export interface BenchResult {
  kind: BenchKind
  made: number
  ms: number
}
const NS = namespace('bench')

export function bench(kind: BenchKind, budgetMs: number, time: number, salt: number): BenchResult {
  clearCaches()
  const w = postWindow(time - 86_400_000, time)
  const day = Math.floor(time / 86_400_000)
  let sink = 0
  const post = (i: number) => w.at(Math.floor((hash2(NS, i, salt) * 1.37e4) % w.total))
  const who = (i: number) => within(hash2(NS, i, salt + 1), POPULATION_SLOTS)
  const work: Record<BenchKind, (i: number) => void> = {
    events: (i) => {
      sink += post(i).time
    },
    posts: (i) => {
      sink += contentOf(post(i)).text.length
    },
    profiles: (i) => {
      sink += getLife(who(i)).jobs.length
    },
    friends: (i) => {
      sink += friendsOn(who(i), day).length
    },
    engagement: (i) => {
      sink += engagementOf(post(i)).reactions.length
    },
    avatars: (i) => {
      sink += avatarSvg(portraitOn(getMember(who(i)), day)).length
    },
    pictures: (i) => {
      sink += sceneSvg({
        scene: ['landscape', 'plate', 'city', 'dog', 'sunset'][i % 5],
        seed: i,
        hour: 10,
        sky: 'sunny',
        place: i % 600,
      }).length
    },
  }
  const f = Object.hasOwn(work, kind) ? work[kind] : null
  if (typeof f !== 'function') throw new Error(`There is no benchmark called ${kind}.`)
  const start = performance.now()
  let made = 0
  while (performance.now() - start < budgetMs) for (let k = 0; k < 16; k++) f(made++)
  const ms = performance.now() - start
  clearCaches()
  if (sink < 0) throw new Error('unreachable')
  return { kind, made, ms }
}
