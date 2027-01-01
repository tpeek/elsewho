import { POPULATION } from '../engine/config'

const EN = 'en-GB'
const int = new Intl.NumberFormat('en')
export const full = (n: number): string => int.format(Math.round(n))

/** 2,000,000,000 as "two billion"; 2,500,000,000 as "2.5 billion". */
export function inWords(n: number): string {
  const [size, name] =
    n >= 1e12
      ? [1e12, 'trillion']
      : n >= 1e9
        ? [1e9, 'billion']
        : n >= 1e6
          ? [1e6, 'million']
          : [1, '']
  const x = Math.round((n / size) * 10) / 10
  return `${['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'][x] ?? x} ${name}`.trim()
}
export const PEOPLE = inWords(POPULATION)
export const capital = (s: string): string => s.charAt(0).toUpperCase() + s.slice(1)

/** 1,284 · 12.9K · 4.2M · 15.0T */
export function compact(n: number): string {
  const a = Math.abs(n)
  if (a < 10_000) return a < 10 && a % 1 ? n.toFixed(1) : full(n)
  for (const [d, s] of [
    [1e15, 'Q'],
    [1e12, 'T'],
    [1e9, 'B'],
    [1e6, 'M'],
    [1e3, 'K'],
  ] as const) {
    if (a >= d * 0.9995) {
      const x = n / d
      return `${x.toFixed(Math.abs(x) >= 99.95 ? 0 : 1).replace(/\.0$/, '')}${s}`
    }
  }
  return full(n)
}
export function bytes(n: number): string {
  const u = ['B', 'KB', 'MB', 'GB', 'TB', 'PB', 'EB']
  let i = 0
  while (n >= 1000 && i < u.length - 1) {
    n /= 1000
    i++
  }
  return `${n >= 100 || i === 0 ? Math.round(n) : n.toFixed(1)} ${u[i]}`
}

/** "just now", "4 min", "3 h", "Tue 14:02", "12 March", "12 March 2014" */
export function ago(time: number, now: number): string {
  const s = (now - time) / 1000
  if (s < 5) return 'just now'
  if (s < 60) return `${Math.floor(s)} s`
  if (s < 3600) return `${Math.floor(s / 60)} min`
  if (s < 86_400) return `${Math.floor(s / 3600)} h`
  const d = new Date(time)
  if (s < 6 * 86_400) return d.toLocaleDateString(EN, { weekday: 'long', timeZone: 'UTC' })
  return d.toLocaleDateString(EN, {
    day: 'numeric',
    month: 'long',
    timeZone: 'UTC',
    ...(d.getUTCFullYear() === new Date(now).getUTCFullYear() ? {} : { year: 'numeric' }),
  })
}
export const dayText = (day: number, year = true): string =>
  new Date(day * 86_400_000).toLocaleDateString(EN, {
    day: 'numeric',
    month: 'long',
    timeZone: 'UTC',
    ...(year ? { year: 'numeric' } : {}),
  })
export const monthText = (day: number): string =>
  new Date(day * 86_400_000).toLocaleDateString(EN, {
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  })
/** Two dates as “from March 2019 to June 2023”, or “in June 2023”. */
export const spanText = (from: number, to: number): string => {
  const [a, b] = [monthText(from), monthText(to)]
  return a === b ? `in ${a}` : `from ${a} to ${b}`
}
/** How two friends stopped being friends, after “They”. */
export const ENDED = {
  apart: 'drifted apart',
  row: 'fell out',
  split: 'lost touch after the split',
}
/** When two friends fell out and made up, after “They”. */
export const madeUp = (until: number, again: number): string => {
  const [a, b] = [monthText(until), monthText(again)]
  return a === b ? `fell out and made up in ${a}` : `fell out in ${a} and made up in ${b}`
}
/** Clock time where someone lives. */
export const localTime = (time: number, offset: number): string =>
  new Date(time + offset * 3_600_000).toLocaleTimeString(EN, {
    hour: '2-digit',
    minute: '2-digit',
    timeZone: 'UTC',
  })
export const localDate = (time: number, offset: number): string =>
  new Date(time + offset * 3_600_000).toLocaleDateString(EN, {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  })
export const stamp = (time: number): string =>
  new Date(time)
    .toLocaleString(EN, {
      weekday: 'short',
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      timeZone: 'UTC',
    })
    .replace(',', '')
export const plural = (n: number, one: string, many = `${one}s`): string =>
  `${full(n)} ${n === 1 ? one : many}`
export const stripMarks = (s: string): string => s.replace(/⟦\d+\|([^⟧]*)⟧/g, '$1')
