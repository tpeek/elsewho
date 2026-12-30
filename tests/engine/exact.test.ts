import { readdirSync, readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { GENERATOR_VERSION } from '../../src/engine/config'
import { cos, exp, log, magnitude, pow, sin } from '../../src/engine/exact'
import { fingerprint } from './fingerprint'
import golden from './golden.json'

describe('exact mathematics', () => {
  it('agrees with the built-in functions to the last digit or two', () => {
    const near = (a: number, b: number, what: string) =>
      expect(Math.abs(a - b), what).toBeLessThanOrEqual(Math.max(Math.abs(b), 1e-3) * 1e-13)
    for (let i = 1; i < 4000; i++) {
      const x = i * 0.0137
      near(log(x), Math.log(x), `log ${x}`)
      near(log(x * 1e-9), Math.log(x * 1e-9), `log ${x}e-9`)
      near(exp(x - 27), Math.exp(x - 27), `exp ${x - 27}`)
      near(pow(x, 1.35), x ** 1.35, `pow ${x}`)
      near(sin(x * 40 - 900), Math.sin(x * 40 - 900), `sin ${x * 40 - 900}`)
      near(cos(x * 40 - 900), Math.cos(x * 40 - 900), `cos ${x * 40 - 900}`)
    }
    expect([exp(0), exp(-800), exp(800), log(1), log(0), pow(0, 2), pow(5, 0)]).toEqual([
      1,
      0,
      Infinity,
      0,
      -Infinity,
      0,
      1,
    ])
    expect([1, 1.99, 2, 1023, 1024].map(magnitude)).toEqual([0, 0, 1, 9, 10])
  })
  /* Regression: trending curves differed in the last digit between Chrome and Safari. */
  it('is the only kind the engine uses', () => {
    const root = new URL('../../src/engine/', import.meta.url)
    for (const f of readdirSync(root, { recursive: true }) as string[]) {
      if (!f.endsWith('.ts') || f === 'exact.ts') continue
      const code = readFileSync(new URL(f, root), 'utf8')
        .replace(/\/\*[\s\S]*?\*\//g, '')
        .replace(/\/\/.*/g, '')
      expect(
        code.match(
          /Math\.(a?sinh?|a?cosh?|a?tanh?|atan2|expm?1?|log(2|10|1p)?|pow|cbrt|hypot|random)\(|\*\*|localeCompare|Date\.now/,
        ),
        f,
      ).toBeNull()
    }
  })
})

/**
 * People have links to this world. If this fails and you did not mean to change
 * it, you have a bug. If you did, raise GENERATOR_VERSION and run
 * `npm run golden`; see AGENTS.md.
 */
describe(`world version ${GENERATOR_VERSION}`, () => {
  it('is still the same world', () => {
    expect({ version: GENERATOR_VERSION, ...fingerprint() }).toEqual(golden)
  })
})
