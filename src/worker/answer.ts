import { api } from '../engine/api'
import type { later } from '../engine/later'

/** Everything the page can ask: one message in, one message out. */
export type Questions = typeof api & typeof later
export interface Request {
  id: number
  method: keyof Questions
  args: unknown[]
}
export type Response = { id: number; ms: number } & (
  { ok: true; value: unknown } | { ok: false; error: string }
)

let rest: Promise<typeof later> | null = null
/** Comments are downloaded when somebody first asks about them. If that fails, the next question tries again. */
const loadRest = (): Promise<typeof later> =>
  (rest ??= import('../engine/later').then(
    (m) => m.later,
    (error) => {
      rest = null
      throw error
    },
  ))

export async function answer({ id, method, args }: Request): Promise<Response> {
  let start = performance.now()
  try {
    const known = Object.hasOwn(api, method) ? api : await loadRest()
    start = performance.now()
    const f = (known as Record<string, (...a: unknown[]) => unknown>)[method]
    return { id, ok: true, value: f(...args), ms: performance.now() - start }
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error)
    return { id, ok: false, error: message, ms: performance.now() - start }
  }
}
