import { useEffect, useState, useSyncExternalStore } from 'react'

/**
 * The simulated clock. Elsewho's "now" is an anchor plus elapsed real time
 * times a speed; everything on screen is asked for as of this instant.
 */
export interface ClockState {
  /** Real and simulated time at the last change. */
  real: number
  sim: number
  speed: number
  paused: boolean
  /** True while following the real clock. */
  live: boolean
  /** Increases whenever time jumps, so views know to start over. */
  jump: number
}
export const LAUNCH = Date.UTC(2009, 2, 1)
export const END = Date.UTC(2044, 11, 31)
export const SPEEDS = [1, 10, 100, 1000] as const

const start = Date.now()
let state: ClockState = { real: start, sim: start, speed: 1, paused: false, live: true, jump: 0 }
const listeners = new Set<() => void>()
const set = (next: Partial<ClockState>): void => {
  state = { ...state, ...next }
  listeners.forEach((f) => f())
}
const clamp = (t: number): number => Math.min(END, Math.max(LAUNCH, t))

export const now = (): number =>
  state.live
    ? Date.now()
    : clamp(state.paused ? state.sim : state.sim + (Date.now() - state.real) * state.speed)
export const clock = {
  get: (): ClockState => state,
  goTo(time: number): void {
    set({ real: Date.now(), sim: clamp(time), live: false, jump: state.jump + 1 })
  },
  present(): void {
    set({
      real: Date.now(),
      sim: Date.now(),
      live: true,
      paused: false,
      speed: 1,
      jump: state.jump + 1,
    })
  },
  toggle(): void {
    set({ sim: now(), real: Date.now(), paused: !state.paused, live: false })
  },
  setSpeed(speed: number): void {
    set({ sim: now(), real: Date.now(), speed, paused: false, live: false })
  },
}
export const useClock = (): ClockState =>
  useSyncExternalStore(
    (f) => (listeners.add(f), () => listeners.delete(f)),
    () => state,
  )

/** Simulated time, re-read every `ms` real milliseconds and on every jump. */
export function useNow(ms: number): number {
  const c = useClock()
  const [t, setT] = useState(now)
  useEffect(() => {
    setT(now())
    if (c.paused) return
    const id = setInterval(() => {
      if (!document.hidden) setT(now())
    }, ms)
    return () => clearInterval(id)
  }, [c, ms])
  return t
}
/** True when the world on screen is not the present one. */
export const isPast = (c: ClockState): boolean => !c.live && Math.abs(now() - Date.now()) > 90_000
