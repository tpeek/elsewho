import { expect, it } from 'vitest'
import { bench, type BenchKind } from '../../src/engine/bench'
import { NOW } from './helpers'

it('makes real things for every benchmark, and refuses one it does not know', () => {
  const kinds: BenchKind[] = [
    'events',
    'posts',
    'profiles',
    'friends',
    'engagement',
    'avatars',
    'pictures',
  ]
  for (const kind of kinds) expect(bench(kind, 1, NOW, 1).made).toBeGreaterThan(0)
  for (const name of ['nothing', 'toString', 'constructor'])
    expect(() => bench(name as BenchKind, 1, NOW, 1)).toThrow('There is no benchmark')
})
