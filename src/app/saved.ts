import { useSyncExternalStore } from 'react'

/** Visitor state: the only thing Elsewho stores, and only in this browser. */
export interface Saved {
  id: number
  name: string
  /** Simulated time at which the visitor last looked at this person. */
  seen: number
  added: number
}
interface Store {
  people: Saved[]
  recent: number[]
}
const KEY = 'elsewho.v1'
const load = (): Store => {
  try {
    const s = JSON.parse(localStorage.getItem(KEY) ?? '{}') as Partial<Store>
    return {
      people: Array.isArray(s.people) ? s.people : [],
      recent: Array.isArray(s.recent) ? s.recent : [],
    }
  } catch {
    return { people: [], recent: [] }
  }
}
let store = load()
const listeners = new Set<() => void>()
function save(next: Store): void {
  store = next
  try {
    localStorage.setItem(KEY, JSON.stringify(next))
  } catch {
    // Private windows may refuse; the list then lasts for this visit.
  }
  listeners.forEach((f) => f())
}
window.addEventListener('storage', (e) => {
  if (e.key !== KEY) return
  store = load()
  listeners.forEach((f) => f())
})

export const useSaved = (): Store =>
  useSyncExternalStore(
    (f) => (listeners.add(f), () => listeners.delete(f)),
    () => store,
  )
export const saved = {
  toggle(id: number, name: string, at: number): void {
    const has = store.people.some((p) => p.id === id)
    save({
      ...store,
      people: has
        ? store.people.filter((p) => p.id !== id)
        : [{ id, name, seen: at, added: Date.now() }, ...store.people].slice(0, 200),
    })
  },
  visit(id: number, at: number): void {
    save({
      people: store.people.map((p) => (p.id === id ? { ...p, seen: Math.max(p.seen, at) } : p)),
      recent: [id, ...store.recent.filter((x) => x !== id)].slice(0, 12),
    })
  },
}
