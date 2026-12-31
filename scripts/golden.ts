/**
 * Record the current world as the one tests/engine/exact.test.ts expects.
 *
 *   npm run golden               after adding lines that begin in a later month
 *   npm run golden -- replace    a different world: links to posts will break
 *
 * The first refuses if anything people can already have seen would change.
 */
import { readFileSync, writeFileSync } from 'node:fs'
import { GENERATOR_VERSION } from '../src/engine/config'
import { fingerprint, libraryPrint, objections } from '../tests/engine/fingerprint'

const file = new URL('../tests/engine/golden.json', import.meta.url)
const { version, library, ...world } = JSON.parse(readFileSync(file, 'utf8'))
const now = { world: fingerprint(), library: libraryPrint() }

if (process.argv[2] !== 'replace') {
  const wrong = objections(library ?? {}, now.library, Date.now())
  if (version !== GENERATOR_VERSION) wrong.push('GENERATOR_VERSION has changed.')
  else
    for (const part of Object.keys(now.world))
      if (JSON.stringify(now.world[part]) !== JSON.stringify(world[part]))
        wrong.push(`The sample of ${part} is different.`)
  if (wrong.length) {
    console.error(
      [
        'Not recorded, because this changes what people can already have seen:',
        ...wrong.slice(0, 20).map((x) => `  ${x}`),
        ...(wrong.length > 20 ? [`  and ${wrong.length - 20} more`] : []),
        '',
        'New lines need the month they begin in, such as <2027-03>, and it must start after',
        'the next release. For a new world, run: npm run golden -- replace',
      ].join('\n'),
    )
    process.exit(1)
  }
}
writeFileSync(
  file,
  `${JSON.stringify({ version: GENERATOR_VERSION, ...now.world, library: now.library }, null, 1)}\n`,
)
console.log(`Recorded world version ${GENERATOR_VERSION}.`)
