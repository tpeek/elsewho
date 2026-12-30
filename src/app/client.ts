import type { Api } from '../engine/api'
import type { Request, Response } from '../worker/engine.worker'

/**
 * Typed calls into the engine worker, with measured latency. If workers are
 * unavailable the engine is loaded on the main thread instead.
 */
type Result<K extends keyof Api> = Awaited<ReturnType<Api[K]>>
interface Pending {
  resolve(v: unknown): void
  reject(e: Error): void
  method: string
}

export interface Timing {
  method: string
  count: number
  mean: number
  p95: number
  worst: number
}

const pending = new Map<number, Pending>()
const samples = new Map<string, number[]>()
let seq = 0

function note(method: string, ms: number): void {
  const list = samples.get(method) ?? []
  list.push(ms)
  if (list.length > 200) list.shift()
  samples.set(method, list)
}

function settle(r: Response): void {
  const p = pending.get(r.id)
  if (!p) return
  pending.delete(r.id)
  note(p.method, r.ms)
  if (r.ok) p.resolve(r.value)
  else p.reject(new Error(r.error))
}

let worker: Worker | null = null
try {
  worker = new Worker(new URL('../worker/engine.worker.ts', import.meta.url), { type: 'module' })
  worker.onmessage = (e: MessageEvent<Response>) => settle(e.data)
  worker.onerror = (e) => {
    // The worker never started: answer from the main thread from now on.
    e.preventDefault()
    worker = null
    const waiting = [...pending.keys()]
    for (const id of waiting) void local(queue.get(id)!)
  }
} catch {
  worker = null
}

const queue = new Map<number, Request>()
async function local(q: Request): Promise<void> {
  const { api } = await import('../engine/api')
  const start = performance.now()
  try {
    const f = api[q.method] as (...a: unknown[]) => unknown
    settle({ id: q.id, ok: true, value: f(...q.args), ms: performance.now() - start })
  } catch (error) {
    settle({
      id: q.id,
      ok: false,
      error: error instanceof Error ? error.message : String(error),
      ms: performance.now() - start,
    })
  }
}

export function call<K extends keyof Api>(
  method: K,
  ...args: Parameters<Api[K]>
): Promise<Result<K>> {
  const id = ++seq
  const q: Request = { id, method, args }
  return new Promise<unknown>((resolve, reject) => {
    pending.set(id, { resolve, reject, method })
    if (worker) {
      queue.set(id, q)
      if (queue.size > 64) queue.delete(queue.keys().next().value as number)
      worker.postMessage(q)
    } else void local(q)
  }) as Promise<Result<K>>
}

export function timings(): Timing[] {
  return [...samples]
    .map(([method, all]) => {
      const s = [...all].sort((a, b) => a - b)
      return {
        method,
        count: s.length,
        mean: s.reduce((a, b) => a + b, 0) / s.length,
        p95: s[Math.min(s.length - 1, Math.floor(s.length * 0.95))],
        worst: s[s.length - 1],
      }
    })
    .sort((a, b) => b.count - a.count)
}
export const calls = (): number => seq
