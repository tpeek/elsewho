import { useEffect, useState } from 'react'
import type { Pulse } from '../engine/stats'
import { call } from './client'
import { now, useClock, useNow } from './clock'

/** The world's running totals, extrapolated between exact readings. */
let last: Pulse | null = null
let opened: { posts: number; time: number; reactions: number } | null = null
export const sinceOpened = (): { posts: number; time: number; reactions: number } | null => opened

export function usePulse(): Pulse | null {
  const c = useClock()
  const [p, setP] = useState<Pulse | null>(last)
  useEffect(() => {
    let on = true
    const read = () => {
      if (document.hidden && last) return
      void call('pulse', now()).then((x) => {
        if (!on) return
        last = x
        opened ??= { posts: x.posts, time: x.time, reactions: x.engaged.reactions }
        setP(x)
      })
    }
    read()
    const id = c.paused ? 0 : setInterval(read, 2000)
    return () => {
      on = false
      clearInterval(id)
    }
  }, [c])
  return p
}

/** Totals right now: the last exact reading plus its rate times the gap. */
export function useTotals(
  ms = 200,
): { posts: number; members: number; reactions: number; comments: number; pulse: Pulse } | null {
  const p = usePulse()
  const t = useNow(ms)
  if (!p) return null
  const s = Math.max(0, Math.min(t - p.time, 6 * 3_600_000)) / 1000
  return {
    posts: Math.floor(p.posts + p.postRate * s),
    members: Math.floor(p.members + p.joinRate * s),
    reactions: Math.floor(p.engaged.reactions + p.engagedRate.reactions * s),
    comments: Math.floor(p.engaged.comments + p.engagedRate.comments * s),
    pulse: p,
  }
}
