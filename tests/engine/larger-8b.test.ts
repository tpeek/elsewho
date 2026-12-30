import { vi } from 'vitest'
import { largerWorld } from './larger'

vi.mock('../../src/engine/config', async (original) => {
  const real = await original<typeof import('../../src/engine/config')>()
  const by = 8_000_000_000 / real.POPULATION
  return {
    ...real,
    POPULATION: 8_000_000_000,
    TARGETS: {
      postsPerSecond: real.TARGETS.postsPerSecond * by,
      commentsPerSecond: real.TARGETS.commentsPerSecond * by,
      reactionsPerSecond: real.TARGETS.reactionsPerSecond * by,
    },
  }
})

largerWorld(8_000_000_000)
