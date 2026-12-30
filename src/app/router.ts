import { useSyncExternalStore } from 'react'
import { clock } from './clock'

/** Hash routes work on any static host and make every person and post a link. */
export interface Route {
  path: string[]
  query: URLSearchParams
  href: string
}
function parse(): Route {
  const raw = location.hash.replace(/^#\/?/, '')
  const [p, q = ''] = raw.split('?')
  return {
    path: p.split('/').filter(Boolean).map(decodeURIComponent),
    query: new URLSearchParams(q),
    href: raw,
  }
}
let route = parse()
const listeners = new Set<() => void>()
const scroll = new Map<string, number>()
let popped = false

function applyTime(r: Route): void {
  const at = r.query.get('at')
  const t = at ? Date.parse(at) : Number.NaN
  if (!Number.isNaN(t)) clock.goTo(t)
}
applyTime(route)
history.scrollRestoration = 'manual'
window.addEventListener('popstate', () => {
  popped = true
})
window.addEventListener('hashchange', () => {
  route = parse()
  applyTime(route)
  const y = popped ? (scroll.get(route.href) ?? 0) : 0
  popped = false
  listeners.forEach((f) => f())
  const restore = (tries: number) => {
    scrollTo(0, y)
    if (y && Math.abs(scrollY - y) > 4 && tries) requestAnimationFrame(() => restore(tries - 1))
  }
  requestAnimationFrame(() => restore(20))
})
window.addEventListener('scroll', () => scroll.set(route.href, scrollY), { passive: true })

export const useRoute = (): Route =>
  useSyncExternalStore(
    (f) => (listeners.add(f), () => listeners.delete(f)),
    () => route,
  )
export const go = (path: string): void => {
  location.hash = `#/${path}`
}
export const personHref = (id: number): string => `#/person/${id}`
export const postHref = (key: string): string => `#/post/${key}`
/** A link that opens at the same moment for someone else. */
export function share(path: string, at: number | null): string {
  return `${location.origin}${location.pathname}#/${path}${at === null ? '' : `?at=${new Date(at).toISOString().slice(0, 19)}Z`}`
}
