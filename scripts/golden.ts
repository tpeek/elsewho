/** Record the current world as the one tests/engine/exact.test.ts expects. */
import { writeFileSync } from 'node:fs'
import { GENERATOR_VERSION } from '../src/engine/config'
import { fingerprint } from '../tests/engine/fingerprint'

writeFileSync(
  new URL('../tests/engine/golden.json', import.meta.url),
  `${JSON.stringify({ version: GENERATOR_VERSION, ...fingerprint() }, null, 1)}\n`,
)
