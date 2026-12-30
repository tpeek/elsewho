import { api, type Api } from '../engine/api'

/** Runs the world off the main thread. One message in, one message out. */
export interface Request {
  id: number
  method: keyof Api
  args: unknown[]
}
export type Response = { id: number; ms: number } & (
  { ok: true; value: unknown } | { ok: false; error: string }
)

self.onmessage = (e: MessageEvent<Request>) => {
  const { id, method, args } = e.data
  const start = performance.now()
  let out: Response
  try {
    const f = api[method] as (...a: unknown[]) => unknown
    out = { id, ok: true, value: f(...args), ms: performance.now() - start }
  } catch (error) {
    out = {
      id,
      ok: false,
      error: error instanceof Error ? error.message : String(error),
      ms: performance.now() - start,
    }
  }
  self.postMessage(out)
}
