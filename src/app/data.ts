import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import type { Api, Facets } from '../engine/api'
import { call } from './client'

/** Answers kept for instant back-navigation. Bounded. */
const cache = new Map<string, unknown>()
const LIMIT = 160

export interface Loaded<T> {
  data: T | undefined
  error: string | null
  loading: boolean
}

/**
 * Ask the engine something. While a new answer is on its way the previous one
 * stays, unless `identity` (who or what is being looked at) has changed.
 */
export function useQuery<K extends keyof Api>(
  identity: string,
  method: K | null,
  args: Parameters<Api[K]>,
): Loaded<Awaited<ReturnType<Api[K]>>> {
  type T = Awaited<ReturnType<Api[K]>>
  const key = method === null ? '' : `${method}${JSON.stringify(args)}`
  const [state, setState] = useState<{
    identity: string
    data: T | undefined
    error: string | null
    key: string
  }>(() => ({
    identity,
    data: cache.get(key) as T | undefined,
    error: null,
    key: cache.has(key) ? key : '',
  }))
  const latest = useRef(key)
  latest.current = key
  useEffect(() => {
    if (!key || method === null) return
    if (cache.has(key)) {
      setState({ identity, data: cache.get(key) as T, error: null, key })
      return
    }
    call(method, ...args).then(
      (v) => {
        cache.set(key, v)
        if (cache.size > LIMIT) cache.delete(cache.keys().next().value as string)
        if (latest.current === key) setState({ identity, data: v as T, error: null, key })
      },
      (e: Error) => {
        if (latest.current === key) setState({ identity, data: undefined, error: e.message, key })
      },
    )
    // `key` stands for method and args.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, identity])
  const mine = state.identity === identity
  return {
    data: mine ? state.data : undefined,
    error: mine ? state.error : null,
    loading: state.key !== key,
  }
}

/* ------------------------------------------------------ fixed world facts */

let facets: Facets | null = null
const waiting = new Set<() => void>()
void call('facets').then((f) => {
  facets = f
  waiting.forEach((x) => x())
})
export const useFacets = (): Facets | null =>
  useSyncExternalStore(
    (f) => (waiting.add(f), () => waiting.delete(f)),
    () => facets,
  )
