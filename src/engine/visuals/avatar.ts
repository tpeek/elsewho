import { cos, sin } from '../exact'
import { hash2, hash3, namespace, Rng } from '../hash'
import {
  circle,
  dark,
  ellipse,
  fade,
  light,
  line,
  linear,
  mix,
  n1,
  path,
  ramp,
  rect,
} from './paint'

/**
 * Portraits. The face belongs to the person (and partly to their parents);
 * the clothes, expression and background belong to the photo, which changes
 * every year or two. Everything is a small SVG string.
 */
export interface AvatarSpec {
  /** The person. */
  seed: number
  /** Which profile photo. */
  shot: number
  /** Age when the photo was taken. */
  age: number
  gender: 0 | 1 | 2
  skin: number
  hair: number
  /** Seeds of the parents, whose features they may share. */
  kin: number[]
  wrap: 'none' | 'scarf' | 'turban'
  /** Not everyone uses a picture of themselves. */
  kind: 'face' | 'dog' | 'cat' | 'sunset' | 'mountain' | 'flower' | 'sea' | 'letter'
  letter: string
  coat?: number
}

const NS = namespace('avatar')
const SKIN: [number, string][] = [
  [0, '#f9ddc9'],
  [0.14, '#f3cbab'],
  [0.28, '#e6b087'],
  [0.44, '#cd9162'],
  [0.6, '#a96f45'],
  [0.76, '#80502f'],
  [0.9, '#5d3923'],
  [1, '#452a1b'],
]
const HAIR: [number, string][] = [
  [0, '#e7c98b'],
  [0.22, '#c8964f'],
  [0.4, '#9c6233'],
  [0.6, '#694328'],
  [0.8, '#3b271b'],
  [1, '#1b1613'],
]
const DYE = ['#c4476b', '#3f7f8c', '#7a5ba8', '#d98032', '#b43b2e', '#4d8a5b']
const CLOTH = [
  '#24525a',
  '#c9572f',
  '#e7b13c',
  '#39465e',
  '#8c3344',
  '#5f7f56',
  '#f0e6d2',
  '#2b2b33',
  '#a9b8c4',
  '#d98f7a',
  '#6d5a8a',
  '#1f6f6b',
  '#b98a5a',
  '#e4d3c0',
  '#4a6fa0',
]
const BACK = [
  '#cfe0dc',
  '#f2d8b8',
  '#dcd5ea',
  '#f0c9bd',
  '#c8d8e6',
  '#e8e3c9',
  '#b9cfb4',
  '#f3dfa3',
  '#a8c1c9',
  '#e0b9a1',
  '#8fb0a5',
  '#d5c3a8',
  '#6f8f96',
  '#c98f6b',
  '#3f5f66',
  '#4d4a63',
]

/** A feature gene in 0..1: usually your own, sometimes a parent's. */
function gene(s: AvatarSpec, i: number): number {
  const who = hash3(NS, s.seed, i, 1) % 100
  const from = s.kin.length && who < 55 ? s.kin[who % s.kin.length] : s.seed
  return (hash2(NS ^ i, from, 7) % 1000) / 1000
}

function backdrop(r: Rng, defs: string[]): string {
  const c = r.pick(BACK)
  const k = r.f()
  if (k < 0.34) return rect(0, 0, 100, 100, c)
  if (k < 0.52) {
    defs.push(linear('b', [light(c, 0.25), dark(c, 0.18)]))
    return rect(0, 0, 100, 100, 'url(#b)')
  }
  if (k < 0.64) return rect(0, 0, 100, 100, c) + circle(50, 46, 40, light(c, 0.35))
  if (k < 0.74) {
    // Out of doors: sky, a line of green.
    return (
      rect(0, 0, 100, 100, mix('#bcd8e6', c, 0.25)) +
      ellipse(20, 88, 48, 34, '#8fae7c') +
      ellipse(86, 92, 46, 40, '#6f9468') +
      circle(80, 20, 8, '#fff6d8', fade(0.8))
    )
  }
  if (k < 0.82)
    return (
      rect(0, 0, 100, 100, '#a9d3dc') +
      rect(0, 52, 100, 48, '#5e9fb0') +
      rect(0, 78, 100, 22, '#ecd9ae')
    )
  if (k < 0.9) {
    // City lights out of focus.
    let s = rect(0, 0, 100, 100, '#2b2f45')
    for (let i = 0; i < 12; i++)
      s += circle(
        r.f() * 100,
        r.f() * 90,
        3 + 7 * r.f(),
        r.pick(['#f3c45f', '#e98252', '#8fc3d6', '#f0e3c0']),
        fade(0.25 + 0.3 * r.f()),
      )
    return s
  }
  const d = dark(c, 0.16)
  let s = rect(0, 0, 100, 100, c)
  for (let i = 0; i < 5; i++) s += rect(i * 22 - 4, 0, 11, 100, d, fade(0.45))
  return s
}

function face(s: AvatarSpec): string {
  const r = new Rng(hash3(NS, s.seed, s.shot, 2))
  const defs: string[] = []
  const g = (i: number) => gene(s, i)
  const fem = s.gender === 1 || (s.gender === 2 && g(30) > 0.5)
  const age = s.age
  const skin = ramp(SKIN, s.skin)
  const shade = mix(skin, dark(skin, 0.45), 0.42)
  const deep = mix(skin, '#3a1712', 0.5)
  const flush = mix(skin, '#d6533f', 0.32)

  // Hair colour: inherited pigment, then grey, sometimes dye.
  const greying = Math.max(0, Math.min(1, (age - 36 - 26 * g(1)) / 24))
  const dyes = fem && greying > 0.2 && g(2) < 0.5
  let hair = ramp(HAIR, s.hair)
  if (!dyes) hair = mix(hair, '#dcd9d4', greying * 0.92)
  if (age < 34 && r.chance(0.05)) hair = r.pick(DYE)
  const hairDark = dark(hair, 0.24)
  const hairLight = light(hair, 0.14)

  // Head geometry.
  const w = 17.2 + 3.4 * g(3) - (fem ? 0.9 : 0) + (age < 19 ? 0.4 : 0)
  const h = 22 + 3 * g(4) - (age < 18 ? 1.2 : 0)
  const jaw = (fem ? 0.6 : 0.72) + 0.2 * g(5)
  const cx = 50 + (r.f() - 0.5) * 3
  const cy = 45 + (r.f() - 0.5) * 2
  const chin = cy + h
  const headPath = (grow = 0) => {
    const W = w + grow
    const top = cy - h * 0.92 - grow
    return `M${n1(cx - W)} ${n1(cy - 3)}C${n1(cx - W)} ${n1(top + 6)} ${n1(cx - W * 0.7)} ${n1(top)} ${n1(cx)} ${n1(top)}S${n1(cx + W)} ${n1(top + 6)} ${n1(cx + W)} ${n1(cy - 3)}C${n1(cx + W)} ${n1(cy + h * 0.45)} ${n1(cx + W * jaw)} ${n1(chin)} ${n1(cx)} ${n1(chin + grow)}S${n1(cx - W)} ${n1(cy + h * 0.45)} ${n1(cx - W)} ${n1(cy - 3)}Z`
  }

  /* Clothes. */
  const cloth = r.pick(CLOTH)
  const wide = (fem ? 29 : 33) + 6 * g(6)
  const sh = chin + 11
  const body = `M${n1(cx - wide)} 102C${n1(cx - wide)} ${n1(sh + 6)} ${n1(cx - wide * 0.62)} ${n1(sh)} ${n1(cx - 8)} ${n1(sh - 4)}L${n1(cx + 8)} ${n1(sh - 4)}C${n1(cx + wide * 0.62)} ${n1(sh)} ${n1(cx + wide)} ${n1(sh + 6)} ${n1(cx + wide)} 102Z`
  const neck =
    path(
      `M${n1(cx - 7.2)} ${n1(chin - 9)}V${n1(sh - 2)}Q${n1(cx)} ${n1(sh + 7)} ${n1(cx + 7.2)} ${n1(sh - 2)}V${n1(chin - 9)}Z`,
      skin,
    ) +
    path(
      `M${n1(cx - 7.2)} ${n1(chin - 5)}Q${n1(cx)} ${n1(chin + 6)} ${n1(cx + 7.2)} ${n1(chin - 5)}V${n1(chin + 1)}Q${n1(cx)} ${n1(chin + 10)} ${n1(cx - 7.2)} ${n1(chin + 1)}Z`,
      shade,
      fade(0.7),
    )
  const style = r.f()
  let clothes = path(body, cloth)
  const cd = dark(cloth, 0.22)
  if (style < 0.26)
    clothes += path(
      `M${n1(cx - 9)} ${n1(sh - 4)}Q${n1(cx)} ${n1(sh + 8)} ${n1(cx + 9)} ${n1(sh - 4)}L${n1(cx + 7)} ${n1(sh - 5)}Q${n1(cx)} ${n1(sh + 4)} ${n1(cx - 7)} ${n1(sh - 5)}Z`,
      cd,
    )
  else if (style < 0.46) {
    const shirt = r.chance(0.6) ? '#f4f0e6' : light(cloth, 0.35)
    clothes +=
      path(
        `M${n1(cx - 9)} ${n1(sh - 5)}L${n1(cx)} ${n1(sh + 7)}L${n1(cx - 9)} ${n1(sh + 11)}L${n1(cx - 14)} ${n1(sh - 1)}Z`,
        shirt,
      ) +
      path(
        `M${n1(cx + 9)} ${n1(sh - 5)}L${n1(cx)} ${n1(sh + 7)}L${n1(cx + 9)} ${n1(sh + 11)}L${n1(cx + 14)} ${n1(sh - 1)}Z`,
        shirt,
      )
  } else if (style < 0.6)
    clothes +=
      path(
        `M${n1(cx - 15)} ${n1(sh + 1)}Q${n1(cx - 12)} ${n1(chin - 3)} ${n1(cx)} ${n1(sh + 9)}Q${n1(cx + 12)} ${n1(chin - 3)} ${n1(cx + 15)} ${n1(sh + 1)}Q${n1(cx)} ${n1(sh + 22)} ${n1(cx - 15)} ${n1(sh + 1)}Z`,
        cd,
      ) +
      line(`M${n1(cx - 4)} ${n1(sh + 13)}v9M${n1(cx + 4)} ${n1(sh + 13)}v7`, light(cloth, 0.6), 1)
  else if (style < 0.7)
    clothes +=
      rect(cx - 9, chin + 2, 18, 11, light(cloth, 0.08), ' rx="4"') +
      line(`M${n1(cx - 8)} ${n1(chin + 7)}h16`, cd, 0.8)
  else if (style < 0.82) {
    for (let y = sh + 6; y < 102; y += 7)
      clothes += line(
        `M${n1(cx - wide)} ${n1(y)}h${n1(wide * 2)}`,
        light(cloth, 0.5),
        2.4,
        ' clip-path="url(#c)"',
      )
    defs.push(`<clipPath id="c"><path d="${body}"/></clipPath>`)
  } else if (style < 0.93 && age > 22) {
    clothes +=
      path(
        `M${n1(cx - 8)} ${n1(sh - 5)}L${n1(cx)} ${n1(sh + 16)}L${n1(cx + 8)} ${n1(sh - 5)}Z`,
        r.pick(['#f4f0e6', '#d9e2ea', '#efd9c4']),
      ) +
      path(
        `M${n1(cx - 9)} ${n1(sh - 5)}L${n1(cx)} ${n1(sh + 17)}L${n1(cx - 5)} 102H${n1(cx - 15)}L${n1(cx - 15)} ${n1(sh + 3)}Z`,
        cd,
      ) +
      path(
        `M${n1(cx + 9)} ${n1(sh - 5)}L${n1(cx)} ${n1(sh + 17)}L${n1(cx + 5)} 102H${n1(cx + 15)}L${n1(cx + 15)} ${n1(sh + 3)}Z`,
        cd,
      )
  } else
    clothes += path(
      `M${n1(cx - 9)} ${n1(sh - 5)}L${n1(cx)} ${n1(sh + 10)}L${n1(cx + 9)} ${n1(sh - 5)}Z`,
      skin,
    )

  /* Hair. */
  const top = cy - h * 0.92
  const curly = s.skin > 0.62 ? g(7) < 0.86 : g(7) < 0.2
  const bald = !fem && age > 26 + 40 * g(8) && g(9) < 0.55
  let back = ''
  let front = ''
  const cap = (drop: number, part: number, lift = 3.5) =>
    path(
      `M${n1(cx - w - 1.6)} ${n1(cy - 1 + drop)}C${n1(cx - w - 3.4)} ${n1(top - 1)} ${n1(cx - w * 0.6)} ${n1(top - lift - 1.5)} ${n1(cx)} ${n1(top - lift)}S${n1(cx + w + 3.4)} ${n1(top - 1)} ${n1(cx + w + 1.6)} ${n1(cy - 1 + drop)}C${n1(cx + w - 1)} ${n1(cy - 9)} ${n1(cx + w * 0.75)} ${n1(top + 9)} ${n1(cx + part * w)} ${n1(top + 7.5)}C${n1(cx - w * 0.35)} ${n1(top + 9.5)} ${n1(cx - w + 1.2)} ${n1(cy - 9)} ${n1(cx - w - 1.6)} ${n1(cy - 1 + drop)}Z`,
      hair,
    )
  const wrapColour = r.pick([
    '#24525a',
    '#d9a7a0',
    '#e9dcc3',
    '#3a3f55',
    '#8c3344',
    '#6a7f5a',
    '#c8b2d6',
    '#1f1f26',
    '#c98d4b',
  ])
  if (s.wrap === 'scarf') {
    back = path(
      `M${n1(cx - w - 7)} ${n1(cy + 4)}C${n1(cx - w - 8)} ${n1(top - 9)} ${n1(cx + w + 8)} ${n1(top - 9)} ${n1(cx + w + 7)} ${n1(cy + 4)}C${n1(cx + w + 9)} ${n1(chin + 6)} ${n1(cx + 26)} ${n1(sh + 6)} ${n1(cx + 24)} 102H${n1(cx - 24)}C${n1(cx - 26)} ${n1(sh + 6)} ${n1(cx - w - 9)} ${n1(chin + 6)} ${n1(cx - w - 7)} ${n1(cy + 4)}Z`,
      dark(wrapColour, 0.14),
    )
    front = `<path fill-rule="evenodd" d="M${n1(cx - w - 6.5)} ${n1(cy + 2)}C${n1(cx - w - 7)} ${n1(top - 8)} ${n1(cx + w + 7)} ${n1(top - 8)} ${n1(cx + w + 6.5)} ${n1(cy + 2)}C${n1(cx + w + 7)} ${n1(chin + 3)} ${n1(cx + 14)} ${n1(chin + 12)} ${n1(cx + 18)} ${n1(sh + 16)}Q${n1(cx)} ${n1(sh + 24)} ${n1(cx - 18)} ${n1(sh + 16)}C${n1(cx - 14)} ${n1(chin + 12)} ${n1(cx - w - 7)} ${n1(chin + 3)} ${n1(cx - w - 6.5)} ${n1(cy + 2)}ZM${n1(cx - w + 1.4)} ${n1(cy)}C${n1(cx - w + 2)} ${n1(cy + h * 0.6)} ${n1(cx - w * 0.5)} ${n1(chin - 0.6)} ${n1(cx)} ${n1(chin - 0.6)}S${n1(cx + w - 2)} ${n1(cy + h * 0.6)} ${n1(cx + w - 1.4)} ${n1(cy)}C${n1(cx + w - 2)} ${n1(top + 7)} ${n1(cx - w + 2)} ${n1(top + 7)} ${n1(cx - w + 1.4)} ${n1(cy)}Z" fill="${wrapColour}"/>${line(`M${n1(cx - 12)} ${n1(chin + 5)}Q${n1(cx + 4)} ${n1(chin + 14)} ${n1(cx + 15)} ${n1(chin + 4)}M${n1(cx + w + 2)} ${n1(cy - 8)}Q${n1(cx + w + 6)} ${n1(cy + 8)} ${n1(cx + 13)} ${n1(chin + 5)}`, dark(wrapColour, 0.22), 1)}`
  } else if (s.wrap === 'turban') {
    front =
      path(
        `M${n1(cx - w - 3)} ${n1(cy - 5)}C${n1(cx - w - 9)} ${n1(top - 12)} ${n1(cx + w + 9)} ${n1(top - 14)} ${n1(cx + w + 3)} ${n1(cy - 5)}C${n1(cx + w - 2)} ${n1(top + 7)} ${n1(cx + 4)} ${n1(top + 3)} ${n1(cx)} ${n1(top + 2)}C${n1(cx - 4)} ${n1(top + 3)} ${n1(cx - w + 2)} ${n1(top + 7)} ${n1(cx - w - 3)} ${n1(cy - 5)}Z`,
        wrapColour,
      ) +
      line(
        `M${n1(cx - w - 1)} ${n1(cy - 8)}Q${n1(cx + 4)} ${n1(top - 2)} ${n1(cx + w)} ${n1(top - 5)}M${n1(cx - w - 1)} ${n1(cy - 13)}Q${n1(cx - 2)} ${n1(top - 6)} ${n1(cx + w - 4)} ${n1(top - 8)}M${n1(cx + w)} ${n1(cy - 8)}Q${n1(cx + 6)} ${n1(top)} ${n1(cx)} ${n1(top + 1)}`,
        dark(wrapColour, 0.22),
        1.1,
      )
  } else if (bald) {
    back = path(
      `M${n1(cx - w - 2)} ${n1(cy + 5)}C${n1(cx - w - 3)} ${n1(cy - 12)} ${n1(cx - w + 2)} ${n1(cy - 12)} ${n1(cx - w + 3)} ${n1(cy - 9)}V${n1(cy + 5)}ZM${n1(cx + w + 2)} ${n1(cy + 5)}C${n1(cx + w + 3)} ${n1(cy - 12)} ${n1(cx + w - 2)} ${n1(cy - 12)} ${n1(cx + w - 3)} ${n1(cy - 9)}V${n1(cy + 5)}Z`,
      g(10) < 0.4 ? skin : hair,
    )
    front = ellipse(cx - 5, top + 6, 6, 2.6, light(skin, 0.4), fade(0.45))
  } else if (fem) {
    const long = age > 62 ? g(11) * 0.55 : g(11)
    if (curly) {
      const R = 6.4 + 3 * g(12)
      const puffs = long > 0.45 ? 15 : 10
      for (let i = 0; i < puffs; i++) {
        const a =
          long > 0.45 ? Math.PI * (0.8 + (1.4 * i) / (puffs - 1)) : Math.PI * (1 + i / (puffs - 1))
        back += circle(
          cx + cos(a) * (w + 2.5),
          cy - 6 + sin(a) * (h * 0.86) * (sin(a) > 0 ? 1.1 : 1),
          R,
          i % 3 ? hair : hairDark,
        )
      }
      back += ellipse(cx, cy - 8, w + 4, h * 0.95, hair)
      for (let i = 0; i < 8; i++)
        front += circle(
          cx - w * 0.9 + (w * 1.8 * i) / 7,
          top + 3.4 + 2.6 * Math.abs(i - 3.5) * 0.7,
          4,
          i % 2 ? hair : hairLight,
        )
    } else if (long < 0.26) {
      back = ellipse(cx, cy - 6, w + 3, h * 0.88, hairDark)
      front =
        cap(2, 0.45, 4.5) +
        line(
          `M${n1(cx + 0.4 * w)} ${n1(top + 6)}Q${n1(cx - 4)} ${n1(top + 1)} ${n1(cx - w + 2)} ${n1(cy - 10)}`,
          hairLight,
          1,
          fade(0.8),
        )
    } else if (long < 0.5) {
      const y = chin - 3 + 6 * g(13)
      back = path(
        `M${n1(cx - w - 4)} ${n1(y)}C${n1(cx - w - 7)} ${n1(top - 10)} ${n1(cx + w + 7)} ${n1(top - 10)} ${n1(cx + w + 4)} ${n1(y)}Q${n1(cx)} ${n1(y + 5)} ${n1(cx - w - 4)} ${n1(y)}Z`,
        hairDark,
      )
      front =
        g(14) < 0.45
          ? path(
              `M${n1(cx - w - 2.5)} ${n1(cy + 9)}C${n1(cx - w - 5)} ${n1(top - 7)} ${n1(cx + w + 5)} ${n1(top - 7)} ${n1(cx + w + 2.5)} ${n1(cy + 9)}L${n1(cx + w - 1)} ${n1(cy - 7)}Q${n1(cx)} ${n1(cy - 10.5)} ${n1(cx - w + 1)} ${n1(cy - 7)}Z`,
              hair,
            )
          : cap(10, 0.5 * (g(15) - 0.5) * 2, 4.5)
    } else if (long < 0.66) {
      // Pulled back: bun or ponytail.
      back =
        g(16) < 0.55
          ? circle(cx + 2, top - 5, 7.5, hairDark) + ellipse(cx, cy - 7, w + 2, h * 0.84, hair)
          : path(
              `M${n1(cx + w - 6)} ${n1(top + 4)}C${n1(cx + w + 16)} ${n1(top + 4)} ${n1(cx + w + 10)} ${n1(chin)} ${n1(cx + w + 6)} ${n1(chin + 10)}C${n1(cx + w + 4)} ${n1(chin - 4)} ${n1(cx + w)} ${n1(cy)} ${n1(cx + w - 6)} ${n1(top + 4)}Z`,
              hairDark,
            ) + ellipse(cx, cy - 7, w + 2, h * 0.84, hair)
      front = cap(0, 0, 3)
    } else {
      const y = sh + 10 + 14 * g(13)
      const wave = 3 * g(17)
      back = path(
        `M${n1(cx - w - 4)} ${n1(cy)}C${n1(cx - w - 7)} ${n1(top - 11)} ${n1(cx + w + 7)} ${n1(top - 11)} ${n1(cx + w + 4)} ${n1(cy)}C${n1(cx + w + 4 + wave)} ${n1(cy + 14)} ${n1(cx + w + 3 - wave)} ${n1(chin + 4)} ${n1(cx + w + 6)} ${n1(y)}Q${n1(cx + w - 4)} ${n1(y + 5)} ${n1(cx + 6)} ${n1(sh)}H${n1(cx - 6)}Q${n1(cx - w + 4)} ${n1(y + 5)} ${n1(cx - w - 6)} ${n1(y)}C${n1(cx - w - 3 + wave)} ${n1(chin + 4)} ${n1(cx - w - 4 - wave)} ${n1(cy + 14)} ${n1(cx - w - 4)} ${n1(cy)}Z`,
        hairDark,
      )
      front =
        cap(16, (g(15) - 0.5) * 1.1, 5) +
        line(
          `M${n1(cx - w - 1)} ${n1(cy + 2)}C${n1(cx - w - 1)} ${n1(top + 4)} ${n1(cx - 8)} ${n1(top - 1)} ${n1(cx)} ${n1(top + 1)}`,
          hairLight,
          1.1,
          fade(0.7),
        )
    }
  } else {
    const k = g(11)
    back = ellipse(cx, cy - 7, w + 1.6, h * 0.8, hairDark)
    if (curly) {
      if (k < 0.55 || age > 55)
        front = path(
          `M${n1(cx - w - 1)} ${n1(cy - 5)}C${n1(cx - w - 2.4)} ${n1(top - 1)} ${n1(cx - w * 0.6)} ${n1(top - 3)} ${n1(cx)} ${n1(top - 3)}S${n1(cx + w + 2.4)} ${n1(top - 1)} ${n1(cx + w + 1)} ${n1(cy - 5)}L${n1(cx + w - 2)} ${n1(top + 8)}Q${n1(cx)} ${n1(top + 4)} ${n1(cx - w + 2)} ${n1(top + 8)}Z`,
          hair,
        )
      else {
        back = ellipse(cx, cy - 11, w + 5, h * 0.88, hairDark)
        for (let i = 0; i < 9; i++)
          front += circle(
            cx - w - 1 + ((w * 2 + 2) * i) / 8,
            top + 3 + 1.1 * Math.abs(i - 4),
            4.6,
            i % 2 ? hair : hairDark,
          )
      }
    } else if (k < 0.22)
      front = path(
        `M${n1(cx - w - 0.6)} ${n1(cy - 7)}C${n1(cx - w - 1)} ${n1(top)} ${n1(cx - w * 0.6)} ${n1(top - 1.6)} ${n1(cx)} ${n1(top - 1.6)}S${n1(cx + w + 1)} ${n1(top)} ${n1(cx + w + 0.6)} ${n1(cy - 7)}Q${n1(cx + w * 0.7)} ${n1(top + 7)} ${n1(cx)} ${n1(top + 6)}Q${n1(cx - w * 0.7)} ${n1(top + 7)} ${n1(cx - w - 0.6)} ${n1(cy - 7)}Z`,
        hair,
        fade(0.9),
      )
    else if (k < 0.5)
      front =
        path(
          `M${n1(cx - w - 1)} ${n1(cy - 5)}C${n1(cx - w - 3)} ${n1(top - 3)} ${n1(cx - w * 0.5)} ${n1(top - 7)} ${n1(cx + 2)} ${n1(top - 6)}C${n1(cx + w)} ${n1(top - 6)} ${n1(cx + w + 3)} ${n1(top + 1)} ${n1(cx + w + 1)} ${n1(cy - 5)}Q${n1(cx + w - 1.6)} ${n1(top + 10)} ${n1(cx + w * 0.72)} ${n1(top + 7)}Q${n1(cx - 2)} ${n1(top + 9)} ${n1(cx - w * 0.62)} ${n1(top + 4.6)}Q${n1(cx - w + 1)} ${n1(top + 9)} ${n1(cx - w - 1)} ${n1(cy - 5)}Z`,
          hair,
        ) +
        line(
          `M${n1(cx - w * 0.6)} ${n1(top + 4.4)}Q${n1(cx - 2)} ${n1(top - 3)} ${n1(cx + w * 0.7)} ${n1(top - 0.5)}`,
          hairLight,
          1,
          fade(0.7),
        )
    else if (k < 0.72) {
      let d = `M${n1(cx - w - 1)} ${n1(cy - 5)}L${n1(cx - w - 2)} ${n1(top + 1)}`
      for (let i = 0; i <= 6; i++)
        d += `L${n1(cx - w + (w * 2 * i) / 6 - 2)} ${n1(top - 6 + (i % 2) * 2.5)}L${n1(cx - w + (w * 2 * (i + 0.5)) / 6)} ${n1(top - 2)}`
      front = path(
        `${d}L${n1(cx + w + 1)} ${n1(cy - 5)}Q${n1(cx + w * 0.8)} ${n1(top + 7)} ${n1(cx)} ${n1(top + 6)}Q${n1(cx - w * 0.8)} ${n1(top + 7)} ${n1(cx - w - 1)} ${n1(cy - 5)}Z`,
        hair,
      )
    } else if (k < 0.9 || age > 50)
      front = path(
        `M${n1(cx - w - 1.4)} ${n1(cy - 3)}C${n1(cx - w - 4)} ${n1(top - 4)} ${n1(cx - 6)} ${n1(top - 7)} ${n1(cx + 3)} ${n1(top - 5)}C${n1(cx + w + 2)} ${n1(top - 6)} ${n1(cx + w + 3)} ${n1(top + 2)} ${n1(cx + w + 1.4)} ${n1(cy - 3)}Q${n1(cx + w - 1)} ${n1(top + 11)} ${n1(cx + w * 0.5)} ${n1(top + 10)}Q${n1(cx)} ${n1(top + 13)} ${n1(cx - w * 0.6)} ${n1(top + 9)}Q${n1(cx - w + 1)} ${n1(top + 11)} ${n1(cx - w - 1.4)} ${n1(cy - 3)}Z`,
        hair,
      )
    else {
      back = path(
        `M${n1(cx - w - 4)} ${n1(chin + 5)}C${n1(cx - w - 6)} ${n1(top - 9)} ${n1(cx + w + 6)} ${n1(top - 9)} ${n1(cx + w + 4)} ${n1(chin + 5)}Z`,
        hairDark,
      )
      front = cap(12, 0.1, 4)
    }
  }

  /* Head and ears. */
  const ears =
    s.wrap === 'scarf'
      ? ''
      : ellipse(cx - w - 0.6, cy + 2, 3, 4.6, shade) + ellipse(cx + w + 0.6, cy + 2, 3, 4.6, shade)
  let f =
    back +
    (s.wrap === 'scarf' ? '' : clothes) +
    neck +
    (s.wrap === 'scarf' ? clothes.replace(neck, '') : '') +
    ears +
    path(headPath(), skin)
  f += path(
    `M${n1(cx + w)} ${n1(cy - 3)}C${n1(cx + w)} ${n1(cy + h * 0.45)} ${n1(cx + w * jaw)} ${n1(chin)} ${n1(cx)} ${n1(chin)}C${n1(cx + w * jaw * 0.7)} ${n1(chin - 3)} ${n1(cx + w * 0.72)} ${n1(cy + h * 0.4)} ${n1(cx + w)} ${n1(cy - 3)}Z`,
    shade,
    fade(0.45),
  )

  /* Beard sits under the mouth. */
  const beardy =
    !fem &&
    age > 19 &&
    (s.wrap === 'turban' || g(18) < 0.5 + (s.hair > 0.5 ? 0.1 : 0)) &&
    r.chance(0.82)
  const mouthY = cy + h * 0.56
  if (beardy) {
    const full = s.wrap === 'turban' ? 1 : g(19)
    if (full > 0.45)
      f += path(
        `M${n1(cx - w)} ${n1(cy + 2)}C${n1(cx - w)} ${n1(cy + h * 0.5)} ${n1(cx - w * jaw)} ${n1(chin + 3 * full)} ${n1(cx)} ${n1(chin + 4 * full)}S${n1(cx + w)} ${n1(cy + h * 0.5)} ${n1(cx + w)} ${n1(cy + 2)}Q${n1(cx + w * 0.8)} ${n1(cy + h * 0.4)} ${n1(cx + 7)} ${n1(mouthY - 4)}Q${n1(cx)} ${n1(mouthY - 6)} ${n1(cx - 7)} ${n1(mouthY - 4)}Q${n1(cx - w * 0.8)} ${n1(cy + h * 0.4)} ${n1(cx - w)} ${n1(cy + 2)}Z`,
        hair,
        fade(0.94),
      )
    else if (full > 0.25)
      f += path(
        `M${n1(cx - w * 0.98)} ${n1(cy + 4)}C${n1(cx - w)} ${n1(cy + h * 0.5)} ${n1(cx - w * jaw)} ${n1(chin)} ${n1(cx)} ${n1(chin)}S${n1(cx + w)} ${n1(cy + h * 0.5)} ${n1(cx + w * 0.98)} ${n1(cy + 4)}Q${n1(cx + w * 0.7)} ${n1(cy + h * 0.5)} ${n1(cx + 7)} ${n1(mouthY - 4)}H${n1(cx - 7)}Q${n1(cx - w * 0.7)} ${n1(cy + h * 0.5)} ${n1(cx - w * 0.98)} ${n1(cy + 4)}Z`,
        hair,
        fade(0.3),
      )
    else
      f += path(
        `M${n1(cx - 7)} ${n1(mouthY - 1.4)}Q${n1(cx - 4)} ${n1(mouthY - 5)} ${n1(cx)} ${n1(mouthY - 3.6)}Q${n1(cx + 4)} ${n1(mouthY - 5)} ${n1(cx + 7)} ${n1(mouthY - 1.4)}Q${n1(cx)} ${n1(mouthY - 2.6)} ${n1(cx - 7)} ${n1(mouthY - 1.4)}Z`,
        hair,
      )
  }

  /* Features. */
  const ey = cy + 1.6
  const ex = 6.6 + 1.7 * g(20)
  const mood = r.f()
  const brow = dark(hair, greying > 0.6 ? 0.1 : 0.3)
  const by = ey - 6 - 1.2 * g(21) - (mood > 0.86 ? 1.6 : 0)
  const bw = fem ? 1.25 : 1.9
  const slant = (g(22) - 0.4) * 2
  f += line(
    `M${n1(cx - ex - 4)} ${n1(by + 1)}Q${n1(cx - ex)} ${n1(by - 1.6)} ${n1(cx - ex + 3.8)} ${n1(by + slant * 0.4)}M${n1(cx + ex + 4)} ${n1(by + 1)}Q${n1(cx + ex)} ${n1(by - 1.6)} ${n1(cx + ex - 3.8)} ${n1(by + slant * 0.4)}`,
    brow,
    bw,
  )
  const shades = r.chance(0.045)
  if (!shades) {
    if (mood < 0.2)
      f += line(
        `M${n1(cx - ex - 2.6)} ${n1(ey + 0.6)}Q${n1(cx - ex)} ${n1(ey - 2.4)} ${n1(cx - ex + 2.6)} ${n1(ey + 0.6)}M${n1(cx + ex - 2.6)} ${n1(ey + 0.6)}Q${n1(cx + ex)} ${n1(ey - 2.4)} ${n1(cx + ex + 2.6)} ${n1(ey + 0.6)}`,
        '#241a18',
        1.5,
      )
    else {
      const iris =
        s.hair < 0.5 && s.skin < 0.25
          ? ['#4f7d8f', '#5d7d57', '#6b4a2e', '#597a9a'][Math.floor(g(23) * 4)]
          : '#38241a'
      const look = (r.f() - 0.5) * 1.2
      const open = 1.75 + 0.75 * g(24) - (age > 60 ? 0.3 : 0)
      for (const side of [-1, 1]) {
        const x = cx + side * ex
        f +=
          ellipse(x, ey, 3.2, open, '#fffdf8') +
          circle(x + look, ey, Math.min(1.85, open), iris) +
          circle(x + look + 0.5, ey - 0.6, 0.5, '#fff')
        f += line(
          `M${n1(x - 3.3)} ${n1(ey - 0.4)}Q${n1(x)} ${n1(ey - open - 1.1)} ${n1(x + 3.3)} ${n1(ey - 0.4)}`,
          '#241a18',
          fem ? 1.15 : 0.85,
        )
        if (fem && g(25) > 0.35)
          f += line(`M${n1(x + side * 3.2)} ${n1(ey - 0.6)}l${n1(side * 1.4)} -1.1`, '#241a18', 0.8)
      }
    }
  }
  const nw = 1.7 + 1.5 * g(26)
  const ny = cy + h * 0.3
  f += line(
    g(27) < 0.5
      ? `M${n1(cx - 0.6)} ${n1(ey + 2)}Q${n1(cx + nw + 1)} ${n1(ny)} ${n1(cx - nw * 0.4)} ${n1(ny + 0.6)}`
      : `M${n1(cx - nw)} ${n1(ny)}Q${n1(cx)} ${n1(ny + 2)} ${n1(cx + nw)} ${n1(ny)}`,
    deep,
    1,
    fade(0.55),
  )
  const lip =
    fem && r.chance(0.5)
      ? r.pick(['#b8434a', '#c45a55', '#9e3445', '#cf7a70'])
      : mix(skin, '#a2382f', 0.45)
  const mw = 4.4 + 2.4 * g(28)
  if (mood < 0.42)
    f +=
      path(
        `M${n1(cx - mw)} ${n1(mouthY - 0.6)}Q${n1(cx)} ${n1(mouthY + 0.6)} ${n1(cx + mw)} ${n1(mouthY - 0.6)}Q${n1(cx + mw * 0.5)} ${n1(mouthY + 5.2)} ${n1(cx)} ${n1(mouthY + 5.2)}T${n1(cx - mw)} ${n1(mouthY - 0.6)}Z`,
        '#6e2320',
      ) +
      path(
        `M${n1(cx - mw + 0.8)} ${n1(mouthY)}Q${n1(cx)} ${n1(mouthY + 1)} ${n1(cx + mw - 0.8)} ${n1(mouthY)}Q${n1(cx)} ${n1(mouthY + 3.2)} ${n1(cx - mw + 0.8)} ${n1(mouthY)}Z`,
        '#fffaf2',
      )
  else if (mood < 0.8)
    f += line(
      `M${n1(cx - mw)} ${n1(mouthY)}Q${n1(cx + (g(29) - 0.5) * 3)} ${n1(mouthY + 3.6)} ${n1(cx + mw)} ${n1(mouthY - 0.3)}`,
      lip,
      1.7,
    )
  else
    f += line(
      `M${n1(cx - mw * 0.8)} ${n1(mouthY + 0.8)}Q${n1(cx)} ${n1(mouthY + 1.6)} ${n1(cx + mw * 0.8)} ${n1(mouthY + 0.6)}`,
      lip,
      1.7,
    )
  if (mood < 0.6 && s.skin < 0.6)
    f +=
      circle(cx - ex - 3, cy + h * 0.33, 3, flush, fade(0.4)) +
      circle(cx + ex + 3, cy + h * 0.33, 3, flush, fade(0.4))
  if (s.skin < 0.24 && g(31) < 0.16)
    for (let i = 0; i < 9; i++)
      f += circle(
        cx + (i % 2 ? 1 : -1) * (2.6 + ((i * 1.7) % 8)),
        cy + h * 0.24 + ((i * 2.3) % 4),
        0.5,
        deep,
        fade(0.45),
      )
  if (age > 46) {
    const o = Math.min(0.55, (age - 46) / 55 + 0.12)
    f += line(
      `M${n1(cx - 6.6)} ${n1(ny + 0.6)}Q${n1(cx - 8.6)} ${n1(mouthY - 3)} ${n1(cx - 7.6)} ${n1(mouthY)}M${n1(cx + 6.6)} ${n1(ny + 0.6)}Q${n1(cx + 8.6)} ${n1(mouthY - 3)} ${n1(cx + 7.6)} ${n1(mouthY)}`,
      deep,
      0.8,
      fade(o),
    )
    if (age > 58)
      f += line(
        `M${n1(cx - 7)} ${n1(top + 11.4)}q7 -1.4 14 0M${n1(cx - ex - 5)} ${n1(ey + 1.4)}l-2 1.2M${n1(cx + ex + 5)} ${n1(ey + 1.4)}l2 1.2M${n1(cx - ex - 2)} ${n1(ey + 4)}q2 1.2 4 0.2M${n1(cx + ex - 2)} ${n1(ey + 4)}q2 1.2 4 0.2`,
        deep,
        0.7,
        fade(o),
      )
  }

  f += front
  /* Glasses and extras go on last. */
  if (shades)
    f +=
      rect(cx - ex - 5, ey - 3.4, 9.6, 6.8, '#1c1c22', ' rx="2.6"') +
      rect(cx + ex - 4.6, ey - 3.4, 9.6, 6.8, '#1c1c22', ' rx="2.6"') +
      line(`M${n1(cx - 2)} ${n1(ey - 1.6)}h4`, '#1c1c22', 1.4) +
      line(`M${n1(cx - ex - 2.6)} ${n1(ey + 1.6)}l3 -3.4`, '#fff', 0.8, fade(0.35))
  else if (g(32) < 0.18 + Math.max(0, age - 38) * 0.012) {
    const fr = ['#2b2320', '#7a4d2b', '#9aa3a8', '#24525a', '#8c3344'][Math.floor(g(33) * 5)]
    const round = g(34) < 0.5
    for (const side of [-1, 1])
      f += round
        ? `<circle cx="${n1(cx + side * ex)}" cy="${n1(ey)}" r="5" fill="#fff" fill-opacity=".14" stroke="${fr}" stroke-width="1.1"/>`
        : `<rect x="${n1(cx + side * ex - 5)}" y="${n1(ey - 3.8)}" width="10" height="7.8" rx="2.4" fill="#fff" fill-opacity=".14" stroke="${fr}" stroke-width="1.2"/>`
    f += line(
      `M${n1(cx - ex + 5)} ${n1(ey - 0.8)}Q${n1(cx)} ${n1(ey - 2)} ${n1(cx + ex - 5)} ${n1(ey - 0.8)}M${n1(cx - ex - 5)} ${n1(ey - 0.8)}L${n1(cx - w)} ${n1(ey - 1.4)}M${n1(cx + ex + 5)} ${n1(ey - 0.8)}L${n1(cx + w)} ${n1(ey - 1.4)}`,
      fr,
      1,
    )
  }
  if (fem && s.wrap === 'none' && r.chance(0.4))
    f += circle(cx - w - 1, cy + 8, 1.3, '#e8bf56') + circle(cx + w + 1, cy + 8, 1.3, '#e8bf56')
  if (s.wrap === 'none' && r.chance(0.07)) {
    const c = r.pick(CLOTH)
    f +=
      path(
        `M${n1(cx - w - 2.6)} ${n1(cy - 7)}C${n1(cx - w - 3)} ${n1(top - 11)} ${n1(cx + w + 3)} ${n1(top - 11)} ${n1(cx + w + 2.6)} ${n1(cy - 7)}Z`,
        c,
      ) +
      rect(cx - w - 3.2, cy - 11, w * 2 + 6.4, 5.4, light(c, 0.16), ' rx="2.4"') +
      (r.chance(0.5) ? circle(cx, top - 9, 3.4, light(c, 0.4)) : '')
  } else if (s.wrap === 'none' && r.chance(0.05)) {
    const c = r.pick(CLOTH)
    f +=
      path(
        `M${n1(cx - w - 1.4)} ${n1(cy - 8)}C${n1(cx - w)} ${n1(top - 9)} ${n1(cx + w)} ${n1(top - 9)} ${n1(cx + w + 1.4)} ${n1(cy - 8)}Z`,
        c,
      ) +
      path(
        `M${n1(cx - w - 1)} ${n1(cy - 9)}Q${n1(cx + 4)} ${n1(cy - 12)} ${n1(cx + w + 9)} ${n1(cy - 6)}Q${n1(cx + 6)} ${n1(cy - 7)} ${n1(cx - w - 1)} ${n1(cy - 7)}Z`,
        dark(c, 0.25),
      )
  }
  const zoom = 1 + 0.22 * r.f()
  const tilt = (r.f() - 0.5) * 9
  return svg(
    defs,
    backdrop(r, defs) +
      `<g transform="rotate(${n1(tilt)} 50 70) translate(${n1(50 - 50 * zoom)} ${n1(54 - 50 * zoom)}) scale(${n1(zoom * 10) === '10' ? 1 : Math.round(zoom * 100) / 100})">${f}</g>`,
  )
}

const svg = (defs: string[], body: string): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">${defs.length ? `<defs>${defs.join('')}</defs>` : ''}${body}</svg>`

export const COATS: [string, string][] = [
  ['#8a5a34', '#f2e3cd'],
  ['#2c2724', '#5a4a40'],
  ['#d9a968', '#f7ead2'],
  ['#efe6d8', '#cdbda6'],
  ['#6b6a70', '#c9c8cc'],
  ['#b5652e', '#fbeedd'],
  ['#4a3a30', '#c98f52'],
  ['#e4c49a', '#fff6e8'],
]

/** A dog's or cat's head, centred in a 100×100 box. */
export function animalHead(kind: 'dog' | 'cat', coat: number, seed: number): string {
  const [base, patch] = COATS[coat % COATS.length]
  const r = new Rng(hash2(NS, seed, 40))
  const d = dark(base, 0.25)
  let s = ''
  if (kind === 'dog') {
    const floppy = coat % 3 !== 1
    s += floppy
      ? path('M26 34C10 34 10 66 20 72C30 70 34 50 34 38Z', d) +
        path('M74 34C90 34 90 66 80 72C70 70 66 50 66 38Z', d)
      : path('M24 42L22 12L44 28Z', base) +
        path('M76 42L78 12L56 28Z', base) +
        path('M27 34L26 19L38 28Z', dark(patch, 0.1)) +
        path('M73 34L74 19L62 28Z', dark(patch, 0.1))
    s += ellipse(50, 52, 27, 30, base)
    if (r.chance(0.6)) s += ellipse(63, 44, 10, 13, coat % 2 ? patch : d, fade(0.85))
    s += path('M50 26Q43 46 40 56Q30 62 34 74Q50 88 66 74Q70 62 60 56Q57 46 50 26Z', patch)
    s +=
      circle(38, 47, 3.6, '#221a17') +
      circle(62, 47, 3.6, '#221a17') +
      circle(39.2, 45.8, 1.1, '#fff') +
      circle(63.2, 45.8, 1.1, '#fff')
    s +=
      path('M43 60Q50 56 57 60Q56 67 50 68Q44 67 43 60Z', '#221a17') +
      line('M50 68V73M50 73Q44 79 39 74M50 73Q56 79 61 74', '#221a17', 1.8)
    if (r.chance(0.65)) s += path('M45 76Q50 79 55 76Q56 88 50 89Q44 88 45 76Z', '#e0736f')
  } else {
    s +=
      path('M25 44L22 14L46 27Z', base) +
      path('M75 44L78 14L54 27Z', base) +
      path('M29 35L27 21L39 28Z', '#e3a39a') +
      path('M71 35L73 21L61 28Z', '#e3a39a')
    s += ellipse(50, 53, 30, 27, base)
    if (coat % 3 !== 2)
      s += line('M50 28v9M42 29l2 8M58 29l-2 8M22 52l8 2M22 59l8 0M78 52l-8 2M78 59l-8 0', d, 2.6)
    s += ellipse(42, 65, 9.5, 8, patch) + ellipse(58, 65, 9.5, 8, patch)
    const eye = ['#c7a63a', '#7fa35b', '#6fa3b8'][seed % 3]
    for (const x of [37, 63])
      s +=
        ellipse(x, 50, 5.6, 5.4, eye) +
        ellipse(x, 50, r.chance(0.5) ? 1.5 : 3, 4.8, '#1b1614') +
        circle(x + 1.3, 48.2, 1.1, '#fff')
    s +=
      path('M46 59h8l-4 4Z', '#c9736b') +
      line('M50 63v3M50 66q-4 4 -8 1M50 66q4 4 8 1', '#3a2a25', 1.4) +
      line('M30 64l-15 -2M30 68l-14 3M70 64l15 -2M70 68l14 3', '#f6efe4', 0.9, fade(0.8))
  }
  return s
}

export function avatarSvg(s: AvatarSpec): string {
  if (s.kind === 'face') return face(s)
  const r = new Rng(hash3(NS, s.seed, s.shot, 3))
  const defs: string[] = []
  const c = r.pick(BACK)
  switch (s.kind) {
    case 'dog':
    case 'cat':
      return svg(
        defs,
        rect(0, 0, 100, 100, c) +
          ellipse(50, 104, 34, 30, COATS[(s.coat ?? 0) % COATS.length][0]) +
          animalHead(s.kind, s.coat ?? 0, s.seed),
      )
    case 'sunset': {
      defs.push(linear('b', ['#4a4a78', '#c9606a', '#f3a65a', '#f8d58c']))
      return svg(
        defs,
        rect(0, 0, 100, 100, 'url(#b)') +
          circle(30 + 40 * r.f(), 62, 11, '#fff0c4') +
          rect(0, 68, 100, 32, '#3b3a58') +
          rect(20, 72, 60, 1.4, '#f3b46a', fade(0.7)) +
          rect(32, 78, 36, 1.4, '#f3b46a', fade(0.5)),
      )
    }
    case 'mountain':
      return svg(
        defs,
        rect(0, 0, 100, 100, '#bfd9df') +
          path('M-5 82L30 32L58 72L74 48L106 86V101H-5Z', '#6c8a96') +
          path('M30 32L20 47L28 45L33 50L40 46Z', '#fff') +
          path('M74 48L67 58L74 57L80 58Z', '#fff') +
          path('M-5 84Q30 72 60 84T106 80V101H-5Z', '#56785e'),
      )
    case 'flower': {
      const p = r.pick(['#d9536a', '#e8a13c', '#b57fc4', '#f3ede0', '#e2705a'])
      let s2 = rect(0, 0, 100, 100, r.pick(['#5f7f56', '#8fae9a', '#e8e3c9']))
      const k = 6 + r.int(4)
      for (let i = 0; i < k; i++)
        s2 += `<ellipse cx="50" cy="27" rx="11" ry="20" fill="${i % 2 ? p : light(p, 0.15)}" transform="rotate(${Math.round((360 * i) / k)} 50 50)"/>`
      return svg(defs, s2 + circle(50, 50, 10, '#e9bf4b') + circle(50, 50, 5, '#b9812c'))
    }
    case 'sea':
      return svg(
        defs,
        rect(0, 0, 100, 100, '#cfe6e8') +
          rect(0, 46, 100, 54, '#3f8c9c') +
          path('M0 60Q12 55 25 60T50 60T75 60T100 60V70H0Z', '#5fa7b3') +
          path('M0 80Q15 74 30 80T60 80T100 78V100H0Z', '#ead6a8') +
          path(`M${n1(40 + 20 * r.f())} 44l0 -20l14 18Z`, '#fbf4e6'),
      )
    default:
      return svg(
        defs,
        rect(0, 0, 100, 100, c) +
          `<text x="50" y="68" text-anchor="middle" font-family="Georgia,serif" font-size="54" fill="${dark(c, 0.72)}">${s.letter}</text>`,
      )
  }
}
