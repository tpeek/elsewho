import type { Rng } from '../hash'

/** Small colour and shape helpers shared by avatars and scenes. */
export const hex = (r: number, g: number, b: number): string =>
  `#${[r, g, b]
    .map((x) =>
      Math.max(0, Math.min(255, Math.round(x)))
        .toString(16)
        .padStart(2, '0'),
    )
    .join('')}`
export const rgb = (c: string): [number, number, number] => [
  parseInt(c.slice(1, 3), 16),
  parseInt(c.slice(3, 5), 16),
  parseInt(c.slice(5, 7), 16),
]
export function mix(a: string, b: string, t: number): string {
  const [x, y] = [rgb(a), rgb(b)]
  return hex(x[0] + (y[0] - x[0]) * t, x[1] + (y[1] - x[1]) * t, x[2] + (y[2] - x[2]) * t)
}
export const dark = (c: string, t: number): string => mix(c, '#14121a', t)
export const light = (c: string, t: number): string => mix(c, '#fffaf0', t)
/** Colour along a list of [position, colour] stops. */
export function ramp(stops: [number, string][], x: number): string {
  for (let i = 1; i < stops.length; i++)
    if (x <= stops[i][0])
      return mix(
        stops[i - 1][1],
        stops[i][1],
        Math.max(0, (x - stops[i - 1][0]) / (stops[i][0] - stops[i - 1][0])),
      )
  return stops[stops.length - 1][1]
}
export const n1 = (x: number): string => String(Math.round(x * 10) / 10)

export const circle = (x: number, y: number, r: number, fill: string, extra = ''): string =>
  `<circle cx="${n1(x)}" cy="${n1(y)}" r="${n1(r)}" fill="${fill}"${extra}/>`
export const ellipse = (
  x: number,
  y: number,
  rx: number,
  ry: number,
  fill: string,
  extra = '',
): string =>
  `<ellipse cx="${n1(x)}" cy="${n1(y)}" rx="${n1(rx)}" ry="${n1(ry)}" fill="${fill}"${extra}/>`
export const rect = (
  x: number,
  y: number,
  w: number,
  h: number,
  fill: string,
  extra = '',
): string =>
  `<rect x="${n1(x)}" y="${n1(y)}" width="${n1(w)}" height="${n1(h)}" fill="${fill}"${extra}/>`
export const path = (d: string, fill: string, extra = ''): string =>
  `<path d="${d}" fill="${fill}"${extra}/>`
export const line = (d: string, stroke: string, width: number, extra = ''): string =>
  `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${n1(width)}" stroke-linecap="round" stroke-linejoin="round"${extra}/>`
export const fade = (o: number): string => ` opacity="${Math.round(o * 100) / 100}"`

export const linear = (id: string, stops: string[], vertical = true): string =>
  `<linearGradient id="${id}" x1="0" y1="0" x2="${vertical ? 0 : 1}" y2="${vertical ? 1 : 0}">${stops.map((c, i) => `<stop offset="${n1((100 * i) / (stops.length - 1))}%" stop-color="${c}"/>`).join('')}</linearGradient>`
export const radial = (id: string, inner: string, outer: string): string =>
  `<radialGradient id="${id}"><stop offset="0%" stop-color="${inner}"/><stop offset="100%" stop-color="${outer}" stop-opacity="0"/></radialGradient>`

/** A smooth horizontal ridge from x=0 to w, closed at the bottom. */
export function ridge(
  r: Rng,
  w: number,
  h: number,
  y: number,
  amp: number,
  step: number,
  fill: string,
  jag = false,
): string {
  const pts: [number, number][] = []
  for (let x = -step; x <= w + step; x += step * (0.7 + 0.6 * r.f()))
    pts.push([x, y + (r.f() - 0.5) * 2 * amp])
  let d = `M-20 ${h}L${n1(pts[0][0])} ${n1(pts[0][1])}`
  for (let i = 1; i < pts.length; i++) {
    const [x0, y0] = pts[i - 1]
    const [x1, y1] = pts[i]
    d += jag
      ? `L${n1(x1)} ${n1(y1)}`
      : `C${n1((x0 + x1) / 2)} ${n1(y0)} ${n1((x0 + x1) / 2)} ${n1(y1)} ${n1(x1)} ${n1(y1)}`
  }
  return path(`${d}L${w + 20} ${h}Z`, fill)
}

export const esc = (s: string): string =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
