import { cos, pow, sin } from '../exact'
import { hash2, namespace, Rng } from '../hash'
import { animalHead, avatarSvg, COATS, type AvatarSpec } from './avatar'
import {
  circle,
  dark,
  ellipse,
  esc,
  fade,
  light,
  line,
  linear,
  mix,
  n1,
  path,
  radial,
  rect,
  ridge,
} from './paint'

/**
 * Pictures. Each scene is a small procedural illustration composed from the
 * hour, the weather and two seeds: one for the photo, one for the place, so a
 * city's skyline is the same in everybody's pictures of it.
 */
export interface SceneSpec {
  scene: string
  seed: number
  hour: number
  sky: string
  text?: [string, string]
  coat?: number
  place?: number
  dish?: string
  /** People in the frame, for family and group pictures. */
  people?: AvatarSpec[]
}

const NS = namespace('scene')

class Frame {
  readonly r: Rng
  readonly place: Rng
  readonly defs: string[] = []
  readonly H = 300
  out = ''
  readonly night: boolean
  readonly dusk: boolean
  constructor(
    readonly s: SceneSpec,
    readonly W: number,
  ) {
    this.r = new Rng(hash2(NS, s.seed, 1))
    this.place = new Rng(hash2(NS, s.place ?? s.seed, 2))
    this.night = s.hour >= 20.5 || s.hour < 5
    this.dusk = !this.night && (s.hour >= 17.3 || s.hour < 6.8)
  }
  add(...x: string[]): this {
    this.out += x.join('')
    return this
  }
  /** Tint a daylight colour for the hour and weather. */
  t(c: string): string {
    if (this.night) return mix(c, '#161b38', 0.62)
    if (this.dusk) return mix(c, '#c46a4c', 0.2)
    return this.dull ? mix(c, '#7f8a92', 0.3) : c
  }
  get dull(): boolean {
    return ['rain', 'storm', 'fog', 'cloudy', 'snow'].includes(this.s.sky)
  }
  x(a = 0, b = 1): number {
    return this.W * (a + (b - a) * this.r.f())
  }

  sky(horizon = 300): this {
    const { r, W } = this
    let stops = ['#5ea3cf', '#a9d3e2', '#e9f1e4']
    if (this.night) stops = ['#0f1530', '#232a52', '#4a4870']
    else if (this.dusk)
      stops = r.pick([
        ['#3d4478', '#bb5f74', '#f29a5c', '#f8d68f'],
        ['#4f6fa3', '#d98f86', '#f6c07a', '#fbe3b0'],
        ['#5b4a86', '#d9687a', '#f7b267'],
      ])
    if (this.dull)
      stops = stops.map((c) => mix(c, this.night ? '#2c3040' : '#a4aeb4', this.dusk ? 0.35 : 0.62))
    this.defs.push(linear('sky', stops))
    this.add(rect(0, 0, W, horizon, 'url(#sky)'))
    if (this.night && !this.dull) {
      let s = ''
      for (let i = 0; i < W / 8; i++)
        s += circle(
          r.f() * W,
          r.f() * horizon * 0.85,
          0.4 + 0.9 * r.f(),
          '#fff8e2',
          fade(0.4 + 0.6 * r.f()),
        )
      const x = this.x(0.12, 0.88)
      this.defs.push(radial('glow', '#fff3cf', '#fff3cf'))
      this.add(
        s,
        circle(x, 56, 48, 'url(#glow)', fade(0.35)),
        circle(x, 56, 15, '#fff6dc'),
        r.chance(0.6) ? circle(x + 7, 52, 13, '#1f264a') : '',
      )
    } else if (!this.dull) {
      const x = this.x(0.12, 0.88)
      const y = this.dusk ? horizon * (0.62 + 0.2 * r.f()) : 40 + 40 * r.f()
      this.defs.push(radial('glow', this.dusk ? '#ffe2a8' : '#fffbe6', '#ffe2a8'))
      this.add(
        circle(x, y, this.dusk ? 120 : 70, 'url(#glow)', fade(0.75)),
        circle(x, y, this.dusk ? 24 : 17, '#fff5d6'),
      )
    }
    return this
  }
  clouds(n: number, y = 80): this {
    const c = this.night ? '#4b5072' : this.dusk ? '#f6c4a2' : this.dull ? '#d3d9da' : '#ffffff'
    for (let i = 0; i < n; i++) {
      const x = this.x()
      const yy = 24 + y * this.r.f()
      const k = 0.6 + this.r.f()
      this.add(
        `<g${fade(this.dull ? 0.85 : 0.72)}>`,
        ellipse(x, yy, 44 * k, 10 * k, c),
        ellipse(x - 14 * k, yy - 7 * k, 19 * k, 12 * k, c),
        ellipse(x + 12 * k, yy - 10 * k, 23 * k, 15 * k, c),
        '</g>',
      )
    }
    return this
  }
  weather(): this {
    const { r, W } = this
    let s = ''
    if (this.s.sky === 'rain' || this.s.sky === 'storm') {
      for (let i = 0; i < W / 6; i++) {
        const x = r.f() * W
        const y = r.f() * 290
        s += `M${n1(x)} ${n1(y)}l-3 ${n1(9 + 8 * r.f())}`
      }
      this.add(line(s, '#dfeaf0', 1.1, fade(0.5)))
    } else if (this.s.sky === 'snow') {
      for (let i = 0; i < W / 5; i++)
        s += circle(r.f() * W, r.f() * 300, 1 + 2 * r.f(), '#fff', fade(0.85))
      this.add(s)
    } else if (this.s.sky === 'fog')
      this.add(
        rect(0, 120, W, 180, '#e6eaea', fade(0.32)),
        rect(0, 170, W, 60, '#e6eaea', fade(0.25)),
      )
    return this
  }
  ridge(y: number, amp: number, step: number, c: string, jag = false, seeded = false): this {
    return this.add(
      ridge(seeded ? this.place : this.r, this.W, this.H, y, amp, step, this.t(c), jag),
    )
  }
  pine(x: number, y: number, h: number, c: string): string {
    const f = this.t(c)
    return (
      rect(x - h * 0.04, y - h * 0.15, h * 0.08, h * 0.17, this.t('#5a4030')) +
      path(
        `M${n1(x)} ${n1(y - h)}L${n1(x + h * 0.2)} ${n1(y - h * 0.62)}H${n1(x + h * 0.11)}L${n1(x + h * 0.27)} ${n1(y - h * 0.34)}H${n1(x + h * 0.15)}L${n1(x + h * 0.33)} ${n1(y - h * 0.08)}H${n1(x - h * 0.33)}L${n1(x - h * 0.15)} ${n1(y - h * 0.34)}H${n1(x - h * 0.27)}L${n1(x - h * 0.11)} ${n1(y - h * 0.62)}H${n1(x - h * 0.2)}Z`,
        f,
      )
    )
  }
  tree(x: number, y: number, h: number, c: string): string {
    return (
      path(
        `M${n1(x - h * 0.05)} ${n1(y)}L${n1(x - h * 0.03)} ${n1(y - h * 0.5)}H${n1(x + h * 0.03)}L${n1(x + h * 0.05)} ${n1(y)}Z`,
        this.t('#6b4a35'),
      ) +
      circle(x, y - h * 0.68, h * 0.27, this.t(c)) +
      circle(x - h * 0.18, y - h * 0.54, h * 0.2, this.t(dark(c, 0.12))) +
      circle(x + h * 0.19, y - h * 0.56, h * 0.21, this.t(light(c, 0.12)))
    )
  }
  person(x: number, y: number, h: number, c?: string): string {
    const r = this.r
    const skin = r.pick(['#f1c8a6', '#cd9162', '#8a5836', '#5d3923', '#e6b087'])
    const top = c ?? r.pick(['#c9572f', '#24525a', '#e7b13c', '#8c3344', '#39465e', '#f0e6d2'])
    return (
      rect(
        x - h * 0.1,
        y - h * 0.42,
        h * 0.09,
        h * 0.42,
        this.t('#2f3342'),
        ` rx="${n1(h * 0.03)}"`,
      ) +
      rect(
        x + h * 0.01,
        y - h * 0.42,
        h * 0.09,
        h * 0.42,
        this.t('#2f3342'),
        ` rx="${n1(h * 0.03)}"`,
      ) +
      rect(x - h * 0.14, y - h * 0.78, h * 0.28, h * 0.42, this.t(top), ` rx="${n1(h * 0.09)}"`) +
      circle(x, y - h * 0.89, h * 0.1, this.t(skin)) +
      path(
        `M${n1(x - h * 0.1)} ${n1(y - h * 0.89)}a${n1(h * 0.1)} ${n1(h * 0.1)} 0 0 1 ${n1(h * 0.2)} 0Z`,
        this.t(r.pick(['#2a1e18', '#6b4a35', '#c49a5a'])),
      )
    )
  }
  skyline(y: number, scale: number, c: string): string {
    const p = this.place
    let s = ''
    const lit = this.night || this.dusk
    for (let x = -10; x < this.W + 10;) {
      const w = (18 + 26 * p.f()) * scale
      const h = (30 + 105 * pow(p.f(), 1.7)) * scale
      const f = this.t(mix(c, p.pick(['#c98f6b', '#7f95a3', '#e0cfae', '#8a7a86']), 0.4 * p.f()))
      const kind = p.f()
      s += rect(x, y - h, w, h + 60, f)
      if (kind < 0.12)
        s += path(
          `M${n1(x)} ${n1(y - h)}L${n1(x + w / 2)} ${n1(y - h - 26 * scale)}L${n1(x + w)} ${n1(y - h)}Z`,
          f,
        )
      else if (kind < 0.2)
        s += path(`M${n1(x)} ${n1(y - h)}a${n1(w / 2)} ${n1(w / 2)} 0 0 1 ${n1(w)} 0Z`, f)
      else if (kind < 0.3) s += rect(x + w / 2 - 1, y - h - 22 * scale, 2, 22 * scale, f)
      const cw = 7 * scale
      for (let wx = x + cw * 0.6; wx < x + w - cw * 0.6; wx += cw)
        for (let wy = y - h + 6 * scale; wy < y - 4; wy += 9 * scale)
          if (p.chance(lit ? 0.42 : 0.6))
            s += rect(
              wx,
              wy,
              3 * scale,
              4.4 * scale,
              lit ? '#ffd98a' : light(f, 0.35),
              fade(lit ? 0.9 : 0.6),
            )
      x += w + 1.5 * p.f()
    }
    return s
  }
  water(y: number, c = '#3f86a0'): this {
    const { r, W, H } = this
    this.defs.push(linear('water', [this.t(light(c, 0.3)), this.t(c), this.t(dark(c, 0.25))]))
    this.add(rect(0, y, W, H - y, 'url(#water)'))
    let s = ''
    for (let i = 0; i < W / 9; i++) {
      const yy = y + 5 + (H - y - 8) * pow(r.f(), 1.5)
      s += `M${n1(r.f() * W)} ${n1(yy)}h${n1(8 + ((yy - y) / 6) * (0.6 + r.f()))}`
    }
    return this.add(line(s, this.dusk ? '#ffd9a0' : '#eaf6f5', 1.4, fade(0.42)))
  }
  room(wall: string, floor: string, y = 215): this {
    const { W } = this
    return this.add(
      rect(0, 0, W, 300, this.night ? mix(wall, '#3a2c2a', 0.35) : wall),
      rect(0, y, W, 300 - y, floor),
      rect(0, y - 5, W, 6, light(wall, 0.45)),
    )
  }
  windowPane(x: number, y: number, w: number, h: number): this {
    const c = this.night
      ? ['#141a36', '#3a3b63']
      : this.dusk
        ? ['#7b88b4', '#f4bf8d']
        : this.dull
          ? ['#9fb0b8', '#d5dcdb']
          : ['#8cc4dd', '#e2f0e6']
    this.defs.push(linear('pane', c))
    this.add(rect(x - 6, y - 6, w + 12, h + 12, '#f6efe2'), rect(x, y, w, h, 'url(#pane)'))
    if (this.s.sky === 'rain' || this.s.sky === 'storm') {
      let s = ''
      for (let i = 0; i < 26; i++)
        s += `M${n1(x + 4 + this.r.f() * (w - 8))} ${n1(y + this.r.f() * (h - 16))}l-1 ${n1(6 + 8 * this.r.f())}`
      this.add(line(s, '#eef4f5', 1.2, fade(0.7)))
    } else if (this.s.sky === 'snow')
      for (let i = 0; i < 26; i++)
        this.add(circle(x + this.r.f() * w, y + this.r.f() * h, 1.6, '#fff'))
    return this.add(
      rect(x + w / 2 - 2, y, 4, h, '#f6efe2'),
      rect(x, y + h / 2 - 2, w, 4, '#f6efe2'),
    )
  }
  table(kind = this.r.int(4)): this {
    const { r, W } = this
    if (kind === 0) {
      const c = r.pick(['#9a6a44', '#7d5236', '#c39a6b', '#5f4433'])
      this.add(rect(0, 0, W, 300, c))
      for (let y = 0; y < 300; y += 50)
        this.add(
          rect(0, y, W, 1.6, dark(c, 0.35)),
          line(
            `M${n1(r.f() * W)} ${y + 18}q60 ${n1(-8 + 16 * r.f())} 130 0M${n1(r.f() * W)} ${y + 34}q50 6 110 0`,
            dark(c, 0.18),
            1.2,
          ),
        )
    } else if (kind === 1) {
      const c = r.pick(['#d6e2dd', '#ecd9c0', '#e7c8c0', '#cfd6e3'])
      this.add(rect(0, 0, W, 300, c))
      const d = dark(c, 0.14)
      for (let x = 0; x < W; x += 44) this.add(rect(x, 0, 22, 300, d, fade(0.5)))
      for (let y = 0; y < 300; y += 44) this.add(rect(0, y, W, 22, d, fade(0.5)))
    } else if (kind === 2) {
      this.add(rect(0, 0, W, 300, '#ece9e4'))
      for (let i = 0; i < 5; i++)
        this.add(
          line(
            `M${n1(r.f() * W)} -5q${n1(-60 + 120 * r.f())} 150 ${n1(-80 + 160 * r.f())} 310`,
            '#c9c6c4',
            1 + 2 * r.f(),
            fade(0.6),
          ),
        )
    } else
      this.add(rect(0, 0, W, 300, r.pick(['#2f4a4f', '#c9775a', '#3a3a48', '#dcb75c', '#708b75'])))
    return this
  }
  shadow(x: number, y: number, rx: number, ry: number): string {
    return ellipse(x, y, rx, ry, '#1a1410', fade(0.22))
  }
  mug(x: number, y: number, k: number, c = '#f3ede2'): string {
    return (
      this.shadow(x + 6 * k, y + 8 * k, 34 * k, 32 * k) +
      rect(x + 22 * k, y - 6 * k, 24 * k, 12 * k, c, ` rx="${n1(6 * k)}"`) +
      circle(x, y, 30 * k, c) +
      circle(x, y, 25 * k, dark(c, 0.1)) +
      circle(x, y, 23.5 * k, '#6a412a') +
      path(
        `M${n1(x - 13 * k)} ${n1(y - 3 * k)}q6.5 ${n1(-12 * k)} 13 ${n1(-2 * k)}q8 ${n1(-10 * k)} 13 ${n1(2 * k)}q0 ${n1(9 * k)} -13 ${n1(17 * k)}q-13 ${n1(-8 * k)} -13 ${n1(-17 * k)}Z`,
        '#e8cfae',
      )
    )
  }
  svg(): string {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${this.W} 300" preserveAspectRatio="xMidYMid slice">${this.defs.length ? `<defs>${this.defs.join('')}</defs>` : ''}${this.out}</svg>`
  }
}

/* -------------------------------------------------------------------- food */

const FRUIT: Record<string, [string, string, number]> = {
  mango: ['#f0a03c', '#f7c765', 25],
  watermelon: ['#4f8a4a', '#e2574c', 40],
  peaches: ['#f0a26b', '#e8785a', 25],
  cherries: ['#a3243b', '#c93f4d', 13],
  papaya: ['#ee9440', '#f4b562', 36],
  figs: ['#5b3a5e', '#c9667a', 19],
  strawberries: ['#d23c3c', '#e86a5a', 16],
  plums: ['#5a3566', '#7d4c86', 21],
  melon: ['#cfd28a', '#eef0c0', 38],
  persimmon: ['#e4732b', '#f0913f', 25],
}
const DISH: [RegExp, string][] = [
  [/^(mango|watermelon|peaches|cherries|papaya|figs|strawberries|plums|melon|persimmon)$/, 'fruit'],
  [/pizza|focaccia/, 'pizza'],
  [
    /soup|stew|ramen|pho|laksa|curry|chilli|borsch|borsh|żurek|solyanka|broth|dal |mole|pozole|goulash|cassoulet|feijoada|moqueca|egusi|callaloo|sambar|chole|gumbo|tagine|lentej|fasolada|caldo|rendang|sinigang|adobo|kheer/,
    'bowl',
  ],
  [
    /noodle|pasta|carbonara|ragù|spätzle|pad thai|spaghetti|lasagne|mac and|bún|mie|udon|soba|jajang/,
    'noodles',
  ],
  [/rice|biryani|risotto|paella|nasi|pilaf|pelau|plov|waakye|arroz|bibimbap/, 'rice'],
  [
    /taco|arepa|empanada|dumpling|pierogi|pelmeni|varenyky|gyoza|momo|patties|samosa|bitterballen|arancini|coxinha|suya|puff puff|croquet|kelewele|moi moi|vada|doubles|gnocchi|spring roll/,
    'bites',
  ],
  [/salad|colcannon|stamppot|ratatouille|matapa|chakalaka|gemista/, 'salad'],
  [/fish|mussel|prawn|crab|sushi|ceviche|bacalhau|tilapia|herring|salmon|saltfish/, 'fish'],
  [
    /pancake|crêpe|blini|syrniki|deruny|dosa|roti|flatbread|paratha|tortilla|injera|chapati/,
    'stack',
  ],
  [/cake|tart|churro|brigadeiro|tiramis|pavlova|pudding|pie|quiche|halva|baklava|mochi/, 'slice'],
  [/burger|bread|toast|roll|sandwich|bunny|rolex|bánh/, 'sandwich'],
  [/omelette|egg/, 'egg'],
]

function dishOn(f: Frame, name: string, x: number, y: number, R: number): void {
  const r = f.r
  const kind = DISH.find(([re]) => re.test(name))?.[1] ?? r.pick(['meat', 'meat', 'rice', 'bowl'])
  const china = r.pick(['#f7f2e8', '#e9eef0', '#2f4a55', '#efe0c8', '#f4d9cd'])
  const deep = kind === 'bowl' || kind === 'noodles'
  f.add(
    f.shadow(x + 8, y + 12, R + 4, R + 2),
    circle(x, y, R, china),
    circle(x, y, R * 0.8, deep ? dark(china, 0.2) : dark(china, 0.05)),
  )
  const herbs = (n: number, spread: number, c = '#5d8a45') => {
    for (let i = 0; i < n; i++) {
      const a = r.f() * 6.28
      const d = r.f() * spread
      f.add(
        `<ellipse cx="${n1(x + cos(a) * d)}" cy="${n1(y + sin(a) * d)}" rx="4.6" ry="2" fill="${c}" transform="rotate(${r.int(180)} ${n1(x + cos(a) * d)} ${n1(y + sin(a) * d)})"/>`,
      )
    }
  }
  const q = R * 0.76
  switch (kind) {
    case 'fruit': {
      const [skin, flesh, size] = FRUIT[name]
      const cut = size > 30 || name === 'figs' || name === 'mango'
      const n = Math.max(3, Math.round(170 / size))
      for (let i = 0; i < n; i++) {
        const a = (i / n) * 6.28 + 0.4 * r.f()
        const d = q * (i % 2 ? 0.62 : 0.4)
        const [cx, cy] = [Math.round(x + cos(a) * d), Math.round(y + sin(a) * d)]
        if (cut && i % 3 !== 2) {
          f.add(circle(cx, cy, size, skin), circle(cx, cy, size * 0.84, flesh))
          for (let k = 0; k < (name === 'mango' ? 0 : 7); k++)
            f.add(
              ellipse(
                cx + cos(k * 0.9) * size * 0.38,
                cy + sin(k * 0.9) * size * 0.38,
                2.6,
                1.9,
                name === 'melon' ? '#d9c98a' : '#33241f',
              ),
            )
        } else {
          f.add(
            circle(cx, cy, size, skin),
            circle(cx - size * 0.28, cy - size * 0.3, size * 0.3, light(skin, 0.35), fade(0.6)),
          )
          f.add(
            size < 20
              ? line(`M${cx} ${n1(cy - size)}q5 -9 12 -11`, '#5d7a3c', 2.2)
              : path(`M${cx} ${n1(cy - size)}q9 -13 21 -7q-7 11 -21 7Z`, '#5d8a45'),
          )
        }
      }
      break
    }
    case 'pizza':
      f.add(
        circle(x, y, R * 0.92, '#d29a54'),
        circle(x, y, R * 0.8, '#c8462f'),
        circle(x, y, R * 0.76, '#f0cd7c'),
      )
      for (let i = 0; i < 11; i++) {
        const a = i * 0.9
        const d = R * (0.2 + 0.46 * r.f())
        f.add(circle(x + cos(a) * d, y + sin(a) * d, R * 0.1, i % 3 ? '#b93b2b' : '#f8f0dd'))
      }
      herbs(7, R * 0.6)
      f.add(
        line(
          `M${n1(x - R * 0.92)} ${n1(y)}H${n1(x + R * 0.92)}M${n1(x)} ${n1(y - R * 0.92)}V${n1(y + R * 0.92)}`,
          '#b9803f',
          1.4,
          fade(0.6),
        ),
      )
      break
    case 'bowl': {
      const c = /bors/.test(name)
        ? '#a32a3c'
        : r.pick(['#c96a2c', '#a8552a', '#d9a441', '#8a4a2a', '#cf7f39'])
      f.add(circle(x, y, q, c), circle(x - 6, y - 6, q * 0.8, light(c, 0.12)))
      for (let i = 0; i < 9; i++) {
        const a = r.f() * 6.28
        const d = q * 0.68 * r.f()
        f.add(
          `<rect x="${n1(x + cos(a) * d - 7)}" y="${n1(y + sin(a) * d - 6)}" width="15" height="12" rx="4" fill="${r.pick(['#8a4b2b', '#e5b45a', '#e07b39', '#f0dcb0', '#6f8f4a'])}" transform="rotate(${r.int(90)} ${n1(x)} ${n1(y)})"/>`,
        )
      }
      f.add(line(`M${n1(x - 26)} ${n1(y - 14)}q24 -18 48 4`, '#fff3dc', 6, fade(0.8)))
      herbs(9, q * 0.7)
      break
    }
    case 'noodles':
      f.add(circle(x, y, q, r.pick(['#b5482c', '#d9a95a', '#c98a3f'])))
      for (let i = 0; i < 26; i++) {
        const a = r.f() * 6.28
        const d = q * 0.62 * r.f()
        f.add(
          line(
            `M${n1(x + cos(a) * d - 22)} ${n1(y + sin(a) * d)}q12 ${n1(-16 + 8 * r.f())} 22 0t22 ${n1(-4 + 8 * r.f())}`,
            i % 3 ? '#f1d389' : '#e3b965',
            4,
          ),
        )
      }
      f.add(circle(x + 8, y - 6, 13, '#b5482c'), circle(x - 16, y + 12, 8, '#8c3a26'))
      herbs(6, q * 0.5)
      break
    case 'rice':
      f.add(circle(x, y, q, r.pick(['#d97f3a', '#efe3c6', '#e0b04c', '#c9682f'])))
      for (let i = 0; i < 70; i++) {
        const a = r.f() * 6.28
        const d = q * 0.94 * Math.sqrt(r.f())
        f.add(
          ellipse(
            x + cos(a) * d,
            y + sin(a) * d,
            3,
            1.5,
            r.pick(['#f6ecd2', '#eec27a', '#f9f3e2', '#d9823f']),
          ),
        )
      }
      for (let i = 0; i < 5; i++) {
        const a = i * 1.3
        f.add(
          ellipse(
            x + cos(a) * q * 0.4,
            y + sin(a) * q * 0.36,
            13,
            9,
            r.pick(['#8a4b2b', '#a55a2c', '#b5452f']),
          ),
        )
      }
      herbs(8, q * 0.8)
      break
    case 'bites':
      for (let i = 0; i < 8; i++) {
        const a = (i / 7) * 6.28
        const d = i === 7 ? 0 : q * 0.62
        const px = x + cos(a) * d
        const py = y + sin(a) * d
        const c = r.pick(['#d9a05a', '#c98540', '#e6bd80'])
        f.add(
          `<g transform="rotate(${Math.round((a * 180) / Math.PI)} ${n1(px)} ${n1(py)})">${path(`M${n1(px - 19)} ${n1(py + 9)}a19 19 0 0 1 38 0Z`, c)}${line(`M${n1(px - 16)} ${n1(py + 7)}q3 -4 6 0t6 0t6 0t6 0t6 0`, dark(c, 0.25), 1.6)}</g>`,
        )
      }
      break
    case 'salad':
      for (let i = 0; i < 26; i++) {
        const a = r.f() * 6.28
        const d = q * 0.75 * Math.sqrt(r.f())
        f.add(
          `<ellipse cx="${n1(x + cos(a) * d)}" cy="${n1(y + sin(a) * d)}" rx="17" ry="9" fill="${r.pick(['#6f9a4a', '#8fb65a', '#4f7d3c', '#a9c56f'])}" transform="rotate(${r.int(180)} ${n1(x + cos(a) * d)} ${n1(y + sin(a) * d)})"/>`,
        )
      }
      for (let i = 0; i < 8; i++) {
        const a = r.f() * 6.28
        const d = q * 0.65 * r.f()
        f.add(
          circle(
            x + cos(a) * d,
            y + sin(a) * d,
            7,
            r.pick(['#d0432f', '#f0e2c0', '#e9b13a', '#7a3550']),
          ),
        )
      }
      break
    case 'fish':
      f.add(
        path(
          `M${n1(x - q * 0.85)} ${n1(y)}Q${n1(x - q * 0.2)} ${n1(y - q * 0.55)} ${n1(x + q * 0.5)} ${n1(y)}L${n1(x + q * 0.9)} ${n1(y - 17)}V${n1(y + 17)}L${n1(x + q * 0.5)} ${n1(y)}Q${n1(x - q * 0.2)} ${n1(y + q * 0.55)} ${n1(x - q * 0.85)} ${n1(y)}Z`,
          '#c99a63',
        ),
        line(
          `M${n1(x - q * 0.3)} ${n1(y - 16)}l12 32M${n1(x - 2)} ${n1(y - 16)}l10 30M${n1(x + 20)} ${n1(y - 10)}l6 20`,
          '#8f5f33',
          2.2,
        ),
        circle(x - q * 0.6, y - 5, 3, '#231a14'),
        circle(x + q * 0.1, y + q * 0.62, 13, '#f3d653'),
        circle(x + q * 0.1, y + q * 0.62, 10, '#fbeb96'),
      )
      herbs(8, q * 0.7)
      break
    case 'stack':
      for (let i = 4; i >= 0; i--)
        f.add(circle(x + (i - 2) * 2.5, y + i * 3, q * 0.82, i % 2 ? '#cf9145' : '#e2b26a'))
      f.add(
        circle(x - 4, y, q * 0.66, '#edc583'),
        rect(x - 12, y - 12, 20, 18, '#f9e39a', ' rx="3"'),
        line(`M${n1(x - 40)} ${n1(y + 14)}q30 16 70 -4`, '#a5642a', 5, fade(0.6)),
      )
      break
    case 'slice':
      f.add(
        path(
          `M${n1(x - q * 0.7)} ${n1(y + q * 0.4)}L${n1(x + q * 0.6)} ${n1(y - q * 0.5)}L${n1(x + q * 0.7)} ${n1(y + q * 0.45)}Z`,
          r.pick(['#8a4f2e', '#e8c07b', '#f1dcb8', '#b3543c']),
        ),
        line(
          `M${n1(x - q * 0.7)} ${n1(y + q * 0.4)}L${n1(x + q * 0.6)} ${n1(y - q * 0.5)}`,
          '#fbf3e4',
          9,
        ),
        circle(x + q * 0.35, y - q * 0.1, 9, '#c2313a'),
        circle(x + q * 0.12, y + q * 0.16, 6, '#c2313a'),
      )
      break
    case 'sandwich':
      f.add(
        rect(x - q * 0.75, y - q * 0.42, q * 1.5, q * 0.84, '#d79a52', ' rx="26"'),
        rect(x - q * 0.66, y - q * 0.12, q * 1.32, q * 0.2, '#7fa64c', ' rx="6"'),
        rect(x - q * 0.66, y + q * 0.02, q * 1.32, q * 0.14, '#8a452a', ' rx="6"'),
        rect(x - q * 0.66, y - q * 0.18, q * 1.32, q * 0.08, '#cf4a35', ' rx="4"'),
      )
      for (let i = 0; i < 12; i++)
        f.add(
          ellipse(
            x - q * 0.55 + q * 1.1 * r.f(),
            y - q * 0.34 + q * 0.12 * r.f(),
            2.6,
            1.6,
            '#f7e6c0',
          ),
        )
      break
    case 'egg':
      f.add(
        path(
          `M${n1(x - q * 0.7)} ${n1(y)}Q${n1(x)} ${n1(y - q * 0.9)} ${n1(x + q * 0.7)} ${n1(y)}Q${n1(x)} ${n1(y + q * 0.6)} ${n1(x - q * 0.7)} ${n1(y)}Z`,
          '#f2ca55',
        ),
        line(
          `M${n1(x - q * 0.6)} ${n1(y)}Q${n1(x)} ${n1(y + q * 0.36)} ${n1(x + q * 0.6)} ${n1(y)}`,
          '#d79f35',
          3,
        ),
      )
      herbs(10, q * 0.5)
      break
    default:
      f.add(
        ellipse(x - q * 0.2, y - 4, q * 0.46, q * 0.32, '#8c4e2c'),
        line(
          `M${n1(x - q * 0.5)} ${n1(y - 12)}l${n1(q * 0.5)} 14M${n1(x - q * 0.32)} ${n1(y - 20)}l${n1(q * 0.46)} 14`,
          '#5a2f1b',
          3,
        ),
      )
      for (let i = 0; i < 7; i++)
        f.add(
          circle(
            x + q * 0.42 + 14 * (r.f() - 0.5),
            y - q * 0.3 + i * 8,
            7,
            r.pick(['#6f9a4a', '#8fb65a']),
          ),
        )
      for (let i = 0; i < 6; i++)
        f.add(ellipse(x - q * 0.5 + i * 13, y + q * 0.48, 9, 6, '#ecc263'))
  }
}

/* ------------------------------------------------------------------ scenes */

type Paint = (f: Frame) => void
const SCENES: Record<string, Paint> = {
  plate(f) {
    f.table()
    const x = f.W / 2 + 40 * (f.r.f() - 0.5)
    dishOn(f, f.s.dish ?? '', x, 152, 112)
    const side = f.r.f()
    if (side < 0.4) f.add(f.mug(x + 158, 62, 0.95, f.r.pick(['#f3ede2', '#8c3344', '#2f5d63'])))
    else if (side < 0.7)
      f.add(
        circle(x - 156, 66, 27, '#dfeaec', fade(0.75)),
        circle(x - 156, 66, 22, '#bcd7db', fade(0.7)),
      )
    f.add(
      rect(x - 172, 112, 7, 128, '#d9d6cf', ' rx="3"'),
      rect(x - 178, 92, 19, 42, '#d9d6cf', ' rx="8"'),
    )
  },
  cake(f) {
    f.room(f.r.pick(['#e9d3cf', '#cfdcd9', '#e6dcc0']), '#b98a62', 225)
    const x = f.W / 2
    const c = f.r.pick(['#f2c6cc', '#f6ecd6', '#8b5a3c', '#cfe0d3'])
    for (let i = 0; i < 9; i++)
      f.add(
        path(
          `M${20 + i * 46} 12l18 0l-9 24Z`,
          f.r.pick(['#c9572f', '#e7b13c', '#24525a', '#8c3344']),
        ),
      )
    f.add(
      ellipse(x, 252, 122, 16, '#efe8da'),
      rect(x - 90, 170, 180, 80, c, ' rx="10"'),
      rect(x - 60, 116, 120, 62, light(c, 0.2), ' rx="10"'),
      path(`M${x - 90} 182q15 26 30 4t30 4t30 -2t30 4t30 -4t30 2V172H${x - 90}Z`, '#fffaf0'),
    )
    const n = 3 + f.r.int(4)
    for (let i = 0; i < n; i++) {
      const cx = x - 44 + (88 * i) / (n - 1)
      f.add(
        rect(cx - 2.5, 90, 5, 27, f.r.pick(['#c9572f', '#24525a', '#e7b13c'])),
        circle(cx, 82, 13, '#ffe7a3', fade(0.45)),
        path(`M${cx} 73q6 9 0 15q-6 -6 0 -15Z`, '#f49b3f'),
      )
    }
  },
  dog: (f) => pet(f, 'dog'),
  cat: (f) => pet(f, 'cat'),
  rabbit(f) {
    f.room('#d5dfd2', '#b28d66', 220)
    const x = f.W / 2
    const c = COATS[(f.s.coat ?? 3) % COATS.length][0]
    f.add(
      ellipse(x, 250, 110, 14, '#7d5c3d', fade(0.35)),
      ellipse(x + 30, 208, 70, 48, c),
      ellipse(x - 34, 162, 38, 34, c),
      `<ellipse cx="${x - 46}" cy="98" rx="11" ry="42" fill="${c}" transform="rotate(-10 ${x - 46} 98)"/><ellipse cx="${x - 20}" cy="98" rx="11" ry="42" fill="${dark(c, 0.1)}" transform="rotate(8 ${x - 20} 98)"/><ellipse cx="${x - 46}" cy="100" rx="5" ry="30" fill="#e2a79d" transform="rotate(-10 ${x - 46} 98)"/>`,
      circle(x - 46, 158, 4.4, '#241a16'),
      circle(x - 44.6, 156.6, 1.3, '#fff'),
      ellipse(x - 66, 169, 4, 3, '#c9736b'),
      circle(x + 98, 210, 16, light(c, 0.5)),
      ellipse(x - 20, 250, 26, 10, light(c, 0.3)),
    )
    f.add(path(`M${x - 118} 252q-20 -40 6 -30q10 -22 18 4q16 0 -4 26Z`, '#7ba25a'))
  },
  parrot(f) {
    f.add(rect(0, 0, f.W, 300, '#a9c9b2')).ridge(230, 20, 60, '#6d9a78')
    const x = f.W / 2
    const c = ['#3e9a5a', '#d2452f', '#2f78a8', '#e2b437'][(f.s.coat ?? 0) % 4]
    f.add(
      rect(x - 150, 226, 300, 11, '#7b5337', ' rx="5"'),
      path(`M${x + 6} 210L${x + 34} 290L${x + 50} 284L${x + 34} 200Z`, dark(c, 0.3)),
      ellipse(x, 160, 48, 70, c),
      path(`M${x + 14} 112q48 40 26 104q-34 -20 -40 -70Z`, dark(c, 0.22)),
      circle(x - 6, 88, 34, light(c, 0.12)),
      ellipse(x - 20, 92, 15, 14, '#f7f0df'),
      circle(x - 18, 84, 5, '#1c1714'),
      circle(x - 16.6, 82.4, 1.5, '#fff'),
      path(`M${x - 34} 88q-22 4 -14 32q8 -4 16 -14Z`, '#2d2825'),
      line(`M${x - 12} 226v-8M${x + 8} 226v-8`, '#5a4b42', 5),
    )
  },
  meme(f) {
    const { W } = f
    const [top, bottom] = f.s.text ?? ['', '']
    const bg = f.r.pick([
      ['#2f5d63', '#7fb0a5'],
      ['#c9572f', '#f0b45c'],
      ['#4d4a63', '#a08fb8'],
      ['#8c3344', '#e0918a'],
      ['#cfd8d3', '#8fa8a2'],
    ])
    f.defs.push(linear('bg', bg))
    f.add(rect(0, 0, W, 300, 'url(#bg)'))
    for (let i = 0; i < 10; i++)
      f.add(
        path(
          `M${W / 2} 160L${n1(W / 2 + 500 * cos(i * 0.628))} ${n1(160 + 500 * sin(i * 0.628))}L${n1(W / 2 + 500 * cos(i * 0.628 + 0.3))} ${n1(160 + 500 * sin(i * 0.628 + 0.3))}Z`,
          '#fff',
          fade(0.07),
        ),
      )
    if (f.s.coat === 2) goose(f, W / 2, 168)
    else
      f.add(
        `<g transform="translate(${W / 2 - 88} 66) scale(1.76)">${animalHead(f.s.coat === 1 ? 'dog' : 'cat', f.s.seed % 8, f.s.seed)}</g>`,
      )
    f.add(caption(top, W, 34), caption(bottom, W, 276, true))
  },
  sunset(f) {
    const g = new Frame({ ...f.s, hour: 18.6, sky: 'sunny' }, f.W)
    g.sky(205).clouds(3, 90)
    if (f.place.chance(0.5)) g.water(204, '#53688f')
    else g.ridge(208, 18, 90, '#5a4a63').ridge(238, 14, 60, '#3b3350').ridge(268, 8, 40, '#262339')
    if (g.r.chance(0.4)) g.add(g.skyline(210, 0.55, '#3b3350'))
    f.defs.push(...g.defs)
    f.out = g.out
  },
  snow(f) {
    f.sky().ridge(170, 36, 90, '#b9cbd6').ridge(208, 16, 80, '#dbe6ea')
    for (let i = 0; i < f.W / 34; i++) {
      const x = f.x()
      const h = 40 + 45 * f.r.f()
      f.add(
        f.pine(x, 236, h, '#4d6f68'),
        path(`M${n1(x)} ${n1(236 - h)}l${n1(h * 0.13)} ${n1(h * 0.24)}h${n1(-h * 0.26)}Z`, '#fff'),
      )
    }
    f.ridge(240, 8, 70, '#f3f7f8')
    if (f.r.chance(0.5))
      f.add(
        circle(f.W * 0.3, 246, 22, '#fff'),
        circle(f.W * 0.3, 216, 15, '#fff'),
        circle(f.W * 0.3 - 4, 213, 1.8, '#222'),
        circle(f.W * 0.3 + 5, 213, 1.8, '#222'),
        path(`M${f.W * 0.3} 217l13 3l-13 2Z`, '#e07b39'),
      )
    f.weather()
  },
  night(f) {
    const g = new Frame({ ...f.s, hour: 23, sky: f.s.sky === 'rain' ? 'rain' : 'sunny' }, f.W)
    g.sky()
    if (f.place.chance(0.55)) g.add(g.skyline(262, 1.05, '#56607c'))
    else {
      g.ridge(220, 40, 90, '#5a6a80').ridge(250, 12, 60, '#46566a')
      for (let i = 0; i < 12; i++) g.add(g.pine(g.x(), 274, 50 + 50 * g.r.f(), '#3d5a58'))
    }
    f.defs.push(...g.defs)
    f.out = g.out
  },
  landscape(f) {
    const c = f.place.pick([
      ['#9fb8b5', '#86a876', '#6c9560', '#8fae5f'],
      ['#c2a98f', '#cf9d62', '#b97f48', '#d8b06a'],
      ['#8fa8b8', '#5f8f7a', '#4b7a62', '#7fa36a'],
    ])
    f.sky()
      .clouds(3)
      .ridge(168, 34, 110, c[0], false, true)
      .ridge(200, 20, 100, c[1])
      .ridge(232, 14, 90, c[2])
    for (let i = 0; i < f.W / 60; i++)
      f.add(f.tree(f.x(), 238 + 12 * f.r.f(), 40 + 26 * f.r.f(), dark(c[2], 0.1)))
    f.ridge(262, 9, 70, c[3]).weather()
  },
  city(f) {
    f.sky()
      .clouds(2)
      .add(
        f.skyline(222, 0.75, '#a9b6bd'),
        f.skyline(262, 1.1, '#7f8f98'),
        rect(0, 262, f.W, 40, f.t('#4d5358')),
      )
    for (let x = 6; x < f.W; x += 46) f.add(rect(x, 281, 24, 3, '#e8d9a5', fade(0.8)))
    if (f.r.chance(0.6)) f.add(car(f, f.x(0.1, 0.7), 276, 0.7))
    f.weather()
  },
  sea(f) {
    f.sky(150).clouds(3, 60).water(150)
    if (f.r.chance(0.55)) {
      const x = f.x(0.15, 0.85)
      f.add(
        path(`M${n1(x)} 172V104l34 58Z`, f.t('#fbf4e6')),
        path(`M${n1(x - 4)} 168V118l-22 46Z`, f.t('#e9dcc3')),
        path(`M${n1(x - 30)} 172h70l-10 15h-48Z`, f.t('#8c3344')),
      )
    }
    f.weather()
  },
  beach(f) {
    f.sky(130)
      .clouds(2, 50)
      .water(130, '#3a9aa6')
      .add(
        path(`M0 236Q${f.W * 0.3} 206 ${f.W * 0.6} 226T${f.W} 214V300H0Z`, '#fff', fade(0.6)),
        path(`M0 244Q${f.W * 0.3} 214 ${f.W * 0.6} 234T${f.W} 222V300H0Z`, f.t('#ecd5a2')),
      )
    const x = f.x(0.2, 0.75)
    const c = f.r.pick(['#c9572f', '#e7b13c', '#24525a'])
    f.add(
      line(`M${n1(x)} 268L${n1(x + 16)} 176`, '#8a6a4a', 4),
      path(`M${n1(x - 42)} 190q14 -46 62 -36t54 58Z`, c),
      path(`M${n1(x - 10)} 184q12 -28 30 -30q10 12 12 40Z`, '#fbf4e6'),
      rect(
        x + 20,
        262,
        78,
        14,
        f.r.pick(['#7fb0a5', '#e0918a']),
        ' rx="3" transform="skewX(-12) translate(56 0)"',
      ),
    )
    if (f.place.chance(0.6)) {
      const p = f.W - 60
      f.add(path(`M${p} 260q-10 -70 8 -130l8 2q-14 60 -2 128Z`, f.t('#8a6a4a')))
      for (let i = 0; i < 7; i++)
        f.add(
          `<path d="M${p + 12} 132q30 -26 62 -4q-34 -6 -62 4Z" fill="${f.t(i % 2 ? '#4f8a56' : '#6aa565')}" transform="rotate(${i * 52} ${p + 12} 132)"/>`,
        )
    }
  },
  garden(f) {
    f.sky(170).add(rect(0, 120, f.W, 80, f.t('#b48d64')))
    for (let x = 0; x < f.W; x += 26) f.add(rect(x, 112, 22, 90, f.t('#c69f74'), ' rx="3"'))
    f.add(rect(0, 190, f.W, 110, f.t('#7ea35f')), rect(0, 236, f.W, 64, f.t('#6b4a35')))
    for (let i = 0; i < f.W / 16; i++) {
      const x = f.x()
      const y = 214 + 76 * f.r.f()
      const k = f.r.int(3)
      f.add(
        line(`M${n1(x)} ${n1(y)}v${n1(-18 - 14 * f.r.f())}`, f.t('#4f7d3c'), 2.4),
        ellipse(x - 6, y - 10, 7, 3, f.t('#5f8f45')),
        ellipse(x + 6, y - 14, 7, 3, f.t('#77a653')),
        k
          ? circle(
              x,
              y - 30,
              6 + 3 * f.r.f(),
              f.t(f.r.pick(['#d9536a', '#e8a13c', '#f3ede0', '#b57fc4', '#d2452f'])),
            )
          : '',
      )
    }
    f.weather()
  },
  abstract(f) {
    const p = f.r.pick([
      ['#24525a', '#e7b13c', '#f0e6d2', '#c9572f'],
      ['#2b2f45', '#d98f7a', '#a9b8c4', '#f3dfa3'],
      ['#8c3344', '#f2d8b8', '#5f7f56', '#39465e'],
      ['#e9e2d2', '#1f6f6b', '#d9536a', '#2b2b33'],
    ])
    f.add(rect(0, 0, f.W, 300, p[0]))
    const k = f.r.int(3)
    if (k === 0)
      for (let i = 0; i < 9; i++)
        f.add(circle(f.x(), 300 * f.r.f(), 20 + 90 * f.r.f(), f.r.pick(p), fade(0.75)))
    else if (k === 1) for (let i = 7; i > 0; i--) f.add(circle(f.W * 0.42, 170, i * 34, p[i % 4]))
    else
      for (let y = 0; y < 300; y += 50)
        for (let x = 0; x < f.W; x += 50) {
          const c = f.r.pick(p)
          const q = f.r.int(4)
          f.add(
            rect(x, y, 50, 50, f.r.pick(p)),
            path(
              [
                'M0 0h50a50 50 0 0 1 -50 50Z',
                'M50 0v50a50 50 0 0 1 -50 -50Z',
                'M0 0L50 50H0Z',
                'M25 0a25 25 0 0 1 0 50a25 25 0 0 1 0 -50Z',
              ][q],
              c,
              ` transform="translate(${x} ${y})"`,
            ),
          )
        }
  },
  mountain(f) {
    f.sky().clouds(2, 60)
    const y0 = 120
    let far = `M-20 300L-20 190`
    for (let x = 0; x <= f.W; x += 62) {
      const y = y0 - 50 * f.place.f() + 34 * f.place.f()
      far += `L${x + 10} ${n1(y + 60)}L${x + 36} ${n1(y)}`
      f.add('')
    }
    f.add(path(`${far}L${f.W + 40} 190V300Z`, f.t('#8fa5b4')))
    f.ridge(196, 44, 74, '#5f7c8a', true, true)
    const x = f.W * (0.3 + 0.4 * f.place.f())
    f.add(
      path(`M${n1(x - 170)} 270L${n1(x)} 62L${n1(x + 186)} 270Z`, f.t('#6d8592')),
      path(`M${n1(x)} 62L${n1(x + 186)} 270H${n1(x + 30)}L${n1(x + 16)} 150Z`, f.t('#4f6672')),
      path(
        `M${n1(x)} 62L${n1(x - 48)} 121L${n1(x - 26)} 112L${n1(x - 10)} 130L${n1(x + 8)} 112L${n1(x + 28)} 128L${n1(x + 52)} 120Z`,
        f.t('#ffffff'),
      ),
    )
    f.ridge(256, 12, 60, '#5b7f5c')
    for (let i = 0; i < f.W / 30; i++)
      f.add(f.pine(f.x(), 282 + 12 * f.r.f(), 34 + 34 * f.r.f(), '#3f6650'))
    f.weather()
  },
  window(f) {
    f.room(f.r.pick(['#e6dcc6', '#c9d6d3', '#e2c9b8', '#b8c4b1']), '#8a6242', 236).windowPane(
      f.W / 2 - 90,
      34,
      180,
      156,
    )
    const x = f.W / 2
    f.add(rect(x - 116, 198, 232, 14, '#f6efe2'), path(`M${x + 44} 198l5 -30h26l5 30Z`, '#b5593a'))
    for (let i = 0; i < 9; i++)
      f.add(
        `<ellipse cx="${x + 62}" cy="146" rx="6" ry="24" fill="${i % 2 ? '#5f8f56' : '#7fae6a'}" transform="rotate(${-64 + i * 16} ${x + 62} 170)"/>`,
      )
    f.add(
      f.r.chance(0.5)
        ? `<g transform="translate(${x - 92} 128) scale(0.72)">${ellipse(50, 92, 38, 24, COATS[f.s.seed % 8][0])}${animalHead('cat', f.s.seed % 8, f.s.seed)}</g>`
        : f.mug(x - 50, 184, 0.45),
    )
  },
  road(f) {
    f.sky(170)
      .clouds(3, 70)
      .ridge(170, 26, 90, '#8ea7a0', false, true)
      .add(rect(0, 186, f.W, 114, f.t(f.place.pick(['#a8ac6a', '#7ea35f', '#c9a25f']))))
    const x = f.W / 2
    f.add(
      path(`M${x - 9} 186h18L${x + 150} 300H${x - 150}Z`, f.t('#55595e')),
      path(
        `M${x - 1} 190h2l1 14h-4ZM${x - 3} 214h6l2 24h-10ZM${x - 7} 250h14l5 50h-24Z`,
        '#f0dfa8',
      ),
    )
    for (let i = 0; i < 5; i++) {
      const s = i % 2 ? 1 : -1
      const k = 0.3 + i * 0.2
      f.add(f.tree(x + s * (40 + 120 * k), 192 + 44 * k, 130 * k, '#5f8a4f'))
    }
    f.weather()
  },
  fireworks(f) {
    const g = new Frame({ ...f.s, hour: 22, sky: 'sunny' }, f.W)
    g.sky()
    for (let i = 0; i < 5; i++) {
      const x = g.x(0.1, 0.9)
      const y = 46 + 100 * g.r.f()
      const c = g.r.pick(['#ffd45e', '#ff7d6b', '#8fd9e0', '#f6a5d0', '#c7f08a'])
      const R = 26 + 40 * g.r.f()
      let d = ''
      for (let a = 0; a < 18; a++) {
        const t = (a / 18) * 6.283
        d += `M${n1(x + cos(t) * R * 0.3)} ${n1(y + sin(t) * R * 0.3)}L${n1(x + cos(t) * R)} ${n1(y + sin(t) * R + 4)}`
        g.add(circle(x + cos(t) * (R + 6), y + sin(t) * (R + 6) + 5, 1.8, c))
      }
      g.add(line(d, c, 2.2))
    }
    g.add(g.skyline(276, 0.8, '#4a5270'))
    for (let i = 0; i < f.W / 26; i++)
      g.add(
        circle(i * 27 + 8 * g.r.f(), 296, 11, '#0d1126'),
        rect(i * 27 - 12, 302, 26, 20, '#0d1126'),
      )
    f.defs.push(...g.defs)
    f.out = g.out
  },
  snowhouse(f) {
    const g = new Frame({ ...f.s, hour: 21, sky: 'snow' }, f.W)
    g.sky().ridge(206, 14, 80, '#e6eef2')
    const x = f.W / 2 - 20
    g.add(
      rect(x - 70, 140, 140, 92, '#7a4a38'),
      path(`M${x - 90} 146L${x} 78L${x + 90} 146Z`, '#f4f8fa'),
      rect(x - 48, 160, 34, 32, '#ffd98a'),
      rect(x + 16, 160, 34, 32, '#ffd98a'),
      rect(x - 13, 182, 26, 50, '#4a2c22'),
      circle(x, 198, 6, '#4f7d3c'),
    )
    g.add(g.pine(x + 128, 240, 120, '#3f7a5a'))
    for (let i = 0; i < 12; i++)
      g.add(
        circle(
          x + 128 + (g.r.f() - 0.5) * 50,
          160 + 64 * g.r.f(),
          3,
          g.r.pick(['#ffd45e', '#ff7d6b', '#8fd9e0']),
        ),
      )
    g.ridge(246, 8, 70, '#f8fbfc').weather()
    f.defs.push(...g.defs)
    f.out = g.out
  },
  storm(f) {
    const g = new Frame({ ...f.s, sky: 'storm' }, f.W)
    g.sky()
      .clouds(7, 70)
      .add(g.skyline(268, 0.85, '#66727b'))
    const x = g.x(0.25, 0.75)
    g.add(
      line(`M${n1(x)} 60l-18 44h20l-26 58`, '#fff2b8', 4),
      rect(0, 262, f.W, 40, '#454d55'),
    ).weather()
    f.defs.push(...g.defs)
    f.out = g.out
  },
  house(f) {
    const c = f.place.pick(['#e3cfa8', '#c98f6b', '#cfdcd9', '#e2b9a4', '#f0e9da'])
    f.sky(230)
      .clouds(2, 50)
      .add(rect(0, 226, f.W, 74, f.t('#86a865')))
    const x = f.W / 2
    f.add(
      f.tree(x - 140, 236, 120, '#5f8a4f'),
      rect(x - 84, 128, 168, 106, f.t(c)),
      path(
        `M${x - 104} 132L${x} 64L${x + 104} 132Z`,
        f.t(f.place.pick(['#8c3f33', '#39465e', '#5a4a40'])),
      ),
      rect(x + 40, 76, 18, 34, f.t('#8a5a48')),
    )
    for (const dx of [-62, 32])
      f.add(
        rect(x + dx, 150, 32, 34, f.night ? '#ffd98a' : '#dcecee'),
        rect(x + dx + 14.5, 150, 3, 34, '#fff'),
        rect(x + dx, 165, 32, 3, '#fff'),
      )
    f.add(
      rect(x - 14, 176, 28, 58, f.t(f.place.pick(['#24525a', '#c9572f', '#e7b13c']))),
      circle(x + 8, 206, 2.4, '#f0dfa8'),
      path(`M${x - 16} 234h32l24 66h-80Z`, f.t('#d9cdb4')),
    ).weather()
  },
  workshop(f) {
    f.room('#b7a78c', '#7d5a3d', 196)
    for (const [i, c] of ['#c9572f', '#4f5b66', '#e7b13c', '#24525a', '#8c3344'].entries())
      f.add(
        rect(40 + i * 62, 40, 7, 44, '#8a6242'),
        rect(30 + i * 62, 84, 27, 13 + (i % 3) * 8, c, ' rx="3"'),
      )
    f.add(
      rect(0, 186, f.W, 18, '#a9784e'),
      rect(60, 164, f.W - 180, 14, '#d3a56f'),
      rect(90, 150, f.W - 260, 14, '#c4935c'),
      path(`M${f.W - 110} 186l10 -52h34l-6 52Z`, '#6b7a80'),
      rect(f.W - 116, 130, 58, 11, '#c9572f', ' rx="4"'),
    )
    for (let i = 0; i < 16; i++)
      f.add(line(`M${n1(f.x())} ${n1(210 + 80 * f.r.f())}q5 -7 10 0t8 -2`, '#d9b483', 2.4))
  },
  bread(f) {
    f.table(0)
    const x = f.W / 2
    const c = f.r.pick(['#c07f3f', '#a5652e', '#cf9450'])
    f.add(
      f.shadow(x + 8, 176, 132, 78),
      ellipse(x, 164, 126, 74, c),
      ellipse(x, 154, 112, 58, light(c, 0.15)),
      line(
        `M${x - 70} 128q30 30 20 64M${x - 14} 112q26 34 16 90M${x + 42} 116q22 30 10 74`,
        '#f3e2bf',
        11,
      ),
      line(
        `M${x - 70} 128q30 30 20 64M${x - 14} 112q26 34 16 90M${x + 42} 116q22 30 10 74`,
        dark(c, 0.35),
        2,
      ),
    )
    for (let i = 0; i < 50; i++)
      f.add(circle(f.x(), 300 * f.r.f(), 1 + f.r.f(), '#f6ecd6', fade(0.7)))
  },
  trail(f) {
    f.sky(180)
      .clouds(2, 50)
      .ridge(160, 26, 90, '#8fae9a', false, true)
      .add(
        rect(0, 180, f.W, 120, f.t('#7ea35f')),
        path(`M${f.W * 0.52} 182q60 24 -30 50t-60 68h150q0 -40 30 -64t-60 -54Z`, f.t('#d8bd8c')),
      )
    for (let i = 0; i < 8; i++) {
      const s = i % 2 ? 0.02 + 0.28 * f.r.f() : 0.72 + 0.26 * f.r.f()
      f.add(f.tree(s * f.W, 204 + 50 * f.r.f(), 70 + 50 * f.r.f(), '#55834c'))
    }
    f.weather()
  },
  books(f) {
    f.add(rect(0, 0, f.W, 300, '#5f4433'))
    for (let y = 0; y < 3; y++) {
      let x = 10
      f.add(rect(0, y * 100 + 90, f.W, 10, '#8a6242'), rect(0, y * 100, f.W, 90, '#3f2d23'))
      while (x < f.W - 14) {
        const w = 9 + 15 * f.r.f()
        const h = 54 + 28 * f.r.f()
        const c = f.r.pick([
          '#24525a',
          '#c9572f',
          '#e7b13c',
          '#8c3344',
          '#f0e6d2',
          '#5f7f56',
          '#39465e',
          '#d98f7a',
        ])
        if (f.r.chance(0.07)) {
          x += 22
          continue
        }
        f.add(
          rect(x, y * 100 + 90 - h, w, h, c, ' rx="1"'),
          rect(x + 2, y * 100 + 98 - h, w - 4, 3, light(c, 0.5), fade(0.7)),
        )
        x += w + 1
      }
    }
  },
  yarn(f) {
    f.table(1)
    for (let i = 0; i < 4; i++) {
      const x = f.W * (0.18 + 0.22 * i)
      const y = 110 + 90 * f.r.f()
      const c = f.r.pick(['#c9572f', '#24525a', '#e7b13c', '#8c3344', '#b57fc4', '#5f7f56'])
      f.add(
        f.shadow(x + 6, y + 10, 50, 46),
        circle(x, y, 48, c),
        line(
          `M${n1(x - 40)} ${n1(y - 18)}q40 -30 80 6M${n1(x - 46)} ${n1(y)}q46 -34 92 8M${n1(x - 40)} ${n1(y + 22)}q40 -32 82 0M${n1(x - 16)} ${n1(y - 42)}q-26 44 6 88M${n1(x + 12)} ${n1(y - 44)}q-24 46 6 90`,
          light(c, 0.3),
          2.4,
        ),
      )
    }
    f.add(line(`M60 270L${f.W - 90} 40M90 280L${f.W - 50} 60`, '#e4c79a', 6))
  },
  pitch(f) {
    f.sky(110)
      .clouds(2, 30)
      .add(rect(0, 96, f.W, 40, f.t('#8a8f96')))
    for (let i = 0; i < f.W / 6; i++)
      f.add(
        circle(
          i * 6 + 3,
          102 + 28 * f.r.f(),
          3,
          f.t(f.r.pick(['#c9572f', '#e7b13c', '#f0e6d2', '#24525a', '#8c3344'])),
        ),
      )
    for (let i = 0; i < 6; i++)
      f.add(rect(0, 134 + i * 28, f.W, 28, f.t(i % 2 ? '#5f9a4f' : '#6cab59')))
    f.add(
      line(`M0 150H${f.W}M${f.W / 2 - 70} 150v-46h140v46`, '#fff', 3.4),
      line(`M${f.W / 2 - 110} 150v50h220v-50`, '#fff', 2.4),
    )
    for (let i = 0; i < 5; i++)
      f.add(
        f.person(
          f.x(0.06, 0.94),
          190 + 80 * f.r.f(),
          56 + 12 * f.r.f(),
          i % 2 ? '#c9572f' : '#f0e6d2',
        ),
      )
    f.add(circle(f.W * 0.46, 262, 7, '#fff'), circle(f.W * 0.46, 262, 2.6, '#222')).weather()
  },
  tennis(f) {
    const ground = f.r.pick(['#c4693f', '#4a7f95', '#5f9a4f'])
    f.sky(96).add(rect(0, 92, f.W, 30, f.t('#3f5f52')), rect(0, 118, f.W, 182, f.t(ground)))
    const x = f.W / 2
    f.add(
      line(
        `M${x - 112} 124L${x - 210} 300M${x + 112} 124L${x + 210} 300M${x - 130} 156H${x + 130}M${x} 156V232M${x - 172} 232H${x + 172}`,
        '#f6efe2',
        3,
      ),
    )
    f.add(
      rect(x - 176, 178, 352, 34, '#1f2a2c', fade(0.35)),
      rect(x - 176, 175, 352, 5, '#f6efe2'),
      rect(x - 180, 172, 6, 48, '#4a4a48'),
      rect(x + 174, 172, 6, 48, '#4a4a48'),
    )
    let strings = ''
    for (let i = -3; i <= 3; i++)
      strings += `M${x + 84 + i * 9} 214v76M${x + 54} ${252 + i * 10}h60`
    f.add(
      `<g transform="rotate(38 ${x + 84} 262)">${line(strings, '#f6efe2', 1.2)}<ellipse cx="${x + 84}" cy="252" rx="31" ry="39" fill="none" stroke="#8c3344" stroke-width="6"/>${rect(x + 79, 290, 10, 54, '#2d2825', ' rx="4"')}</g>`,
      circle(x - 66, 262, 13, '#d9e24a'),
      line(`M${x - 77} 256q11 7 22 0`, '#fff', 2),
    ).weather()
  },
  wicket(f) {
    f.sky(120).clouds(2, 40).ridge(122, 16, 80, '#5d7f5a')
    for (let i = 0; i < f.W / 26; i++)
      f.add(
        circle(i * 26 + 8, 116, 13 + 7 * f.r.f(), f.t(f.r.pick(['#4d7a4c', '#5b8a52', '#456f49']))),
      )
    f.add(
      rect(0, 124, f.W, 176, f.t('#6cab59')),
      ellipse(f.W / 2, 226, f.W * 0.62, 88, f.t('#7bb865')),
    )
    const x = f.W / 2
    f.add(
      path(`M${x - 34} 146h68l58 154h-184Z`, f.t('#dcc592')),
      line(`M${x - 64} 262h128`, '#fff', 3),
    )
    for (const k of [-1, 0, 1]) f.add(rect(x + k * 13 - 2.5, 178, 5, 74, f.t('#e9d9b0'), ' rx="2"'))
    f.add(rect(x - 16, 174, 15, 4, f.t('#c9572f')), rect(x + 1, 174, 15, 4, f.t('#c9572f')))
    f.add(
      f.person(x - 92, 262, 118, '#f3efe4'),
      f.person(x + 118, 196, 58, '#f3efe4'),
      f.person(x - 150, 178, 48, '#f3efe4'),
    )
    f.add(
      `<g transform="rotate(24 ${x - 62} 236)">${rect(x - 67, 204, 11, 56, f.t('#d9b071'), ' rx="4"')}${rect(x - 64, 184, 5, 24, '#2d2825')}</g>`,
      circle(x + 30, 280, 5.5, '#a3242f'),
    ).weather()
  },
  court(f) {
    f.add(
      rect(0, 0, f.W, 300, f.r.pick(['#c98f5f', '#4a7f95', '#c06a48'])),
      line(`M0 210H${f.W}M${f.W / 2 - 120} 210V300M${f.W / 2 + 120} 210V300`, '#f6efe2', 4),
    )
    const x = f.W / 2
    f.add(
      rect(0, 0, f.W, 130, '#3d4a55', fade(0.6)),
      rect(x - 62, 30, 124, 82, '#f6efe2'),
      rect(x - 24, 60, 48, 34, 'none', ' stroke="#c9572f" stroke-width="4"'),
      rect(x - 26, 106, 52, 6, '#c9572f'),
      line(
        `M${x - 24} 112l8 40M${x - 8} 112l3 42M${x + 8} 112l-3 42M${x + 24} 112l-8 40M${x - 20} 126h40M${x - 18} 140h36`,
        '#fff',
        1.8,
      ),
      circle(x + 70, 96, 22, '#dd7a35'),
      line(
        `M${x + 48} 96h44M${x + 70} 74v44M${x + 54} 81q16 15 0 30M${x + 86} 81q-16 15 0 30`,
        '#5a2c14',
        1.8,
      ),
    )
    f.add(f.person(x - 60, 288, 120), f.person(x + 40, 282, 112))
  },
  gym(f) {
    f.room('#4b545c', '#2f3338', 226)
    const x = f.W / 2
    f.add(rect(x - 150, 150, 300, 7, '#c4c9cb'))
    for (const s of [-1, 1])
      for (let i = 0; i < 3; i++)
        f.add(
          rect(
            x + s * (92 + i * 16) - 6,
            104 + i * 12,
            13,
            98 - i * 24,
            ['#c9572f', '#24525a', '#e7b13c'][i],
            ' rx="4"',
          ),
        )
    f.add(
      rect(x - 80, 206, 160, 14, '#8c3344', ' rx="6"'),
      rect(x - 60, 220, 8, 50, '#9aa3a8'),
      rect(x + 52, 220, 8, 50, '#9aa3a8'),
    )
  },
  studio(f) {
    f.room('#e4dccb', '#c49a6b', 212).windowPane(f.W * 0.62, 40, 110, 124)
    f.add(
      rect(60, 240, 190, 18, f.r.pick(['#7fa89a', '#c98f9b', '#6d5a8a']), ' rx="8"'),
      f.person(150, 244, 140, f.r.pick(['#c9572f', '#24525a', '#8c3344'])),
    )
  },
  forest(f) {
    f.sky().add(rect(0, 200, f.W, 100, f.t('#5b7a4b')))
    for (let k = 0; k < 3; k++)
      for (let i = 0; i < f.W / 32; i++)
        f.add(
          f.r.chance(0.7)
            ? f.pine(
                f.x(-0.02, 1.02),
                214 + k * 32,
                130 + 60 * f.r.f() - k * 14,
                ['#7f9f8a', '#5b8468', '#3b6650'][k],
              )
            : f.tree(f.x(), 214 + k * 32, 120, ['#8fae7c', '#6f9a5c', '#557f48'][k]),
        )
    if (f.r.chance(0.35))
      f.add(
        circle(f.W * 0.4, 250, 9, '#7a5a40'),
        path(`M${f.W * 0.4 - 5} 243l3 -9l3 7l4 -8l1 10Z`, '#7a5a40'),
      )
    f.weather()
  },
  lake(f) {
    f.sky(150)
      .clouds(2, 50)
      .ridge(136, 40, 100, '#7f9aa0', false, true)
      .ridge(152, 10, 60, '#4f7a62')
      .water(158, '#4f8a94')
    const x = f.x(0.25, 0.7)
    f.add(
      path(`M${n1(x - 60)} 222q60 26 124 -2l-14 22h-94Z`, f.t('#8a4f34')),
      f.person(x - 4, 226, 62),
    ).weather()
  },
  tent(f) {
    f.sky().ridge(190, 26, 80, '#5f7c70')
    for (let i = 0; i < 9; i++) f.add(f.pine(f.x(), 224, 90 + 50 * f.r.f(), '#3b6650'))
    f.add(rect(0, 220, f.W, 80, f.t('#6f8f56')))
    const x = f.W / 2 + 30
    const c = f.r.pick(['#d9722f', '#c9a33a', '#2f7a80'])
    f.add(
      path(`M${x - 92} 262L${x} 152L${x + 92} 262Z`, c),
      path(`M${x} 152L${x + 92} 262H${x + 26}Z`, dark(c, 0.2)),
      path(`M${x - 22} 262L${x} 178L${x + 22} 262Z`, f.night ? '#ffd98a' : '#3b2c26'),
    )
    const fx = x - 142
    f.add(
      circle(fx, 252, 44, '#ffb55c', fade(0.3)),
      path(`M${fx - 14} 262q-8 -24 12 -46q4 16 12 20q14 14 0 26Z`, '#f2823a'),
      path(`M${fx - 6} 262q-2 -14 6 -22q10 12 4 22Z`, '#ffd873'),
      line(`M${fx - 24} 266l48 -8M${fx - 24} 258l48 8`, '#5a3a28', 6),
    ).weather()
  },
  grill(f) {
    f.sky(200).add(rect(0, 196, f.W, 104, f.t('#86a865')), f.tree(70, 210, 130, '#5f8a4f'))
    const x = f.W / 2
    f.add(
      path(`M${x - 84} 160h168q-6 62 -84 62t-84 -62Z`, '#2d2f36'),
      line(`M${x - 40} 216l-24 74M${x + 40} 216l24 74`, '#2d2f36', 7),
      rect(x - 92, 150, 184, 11, '#8d949a', ' rx="4"'),
    )
    for (let i = 0; i < 5; i++)
      f.add(rect(x - 74 + i * 31, 138, 25, 14, i % 2 ? '#8a4528' : '#d29a4d', ' rx="6"'))
    f.add(
      line(
        `M${x - 30} 124q-14 -20 0 -38t0 -36M${x + 30} 120q-14 -20 0 -38t0 -34`,
        '#fff',
        7,
        fade(0.4),
      ),
    )
  },
  coffee(f) {
    f.table()
    const x = f.W / 2 - 20
    f.add(
      f.mug(x, 150, 2.5, f.r.pick(['#f3ede2', '#2f5d63', '#c9775a', '#e2c178'])),
      rect(
        x + 124,
        66,
        54,
        78,
        f.r.pick(['#8c3344', '#39465e', '#5f7f56']),
        ' rx="4" transform="rotate(12 340 100)"',
      ),
    )
    for (let i = 0; i < 8; i++)
      f.add(ellipse(x - 130 + 26 * f.r.f(), 236 + 40 * f.r.f(), 7, 5, '#4a2c1c'))
  },
  pottery(f) {
    f.room('#d9cdb8', '#8a6242', 200)
    for (let i = 0; i < 4; i++) {
      const x = f.W * (0.16 + 0.225 * i)
      const c = f.r.pick(['#c0764a', '#7fa89a', '#e9dcc3', '#39465e', '#b5593a'])
      const h = 60 + 60 * f.r.f()
      const w = 24 + 16 * f.r.f()
      f.add(
        f.shadow(x, 214, w + 8, 8),
        path(
          `M${n1(x - w * 0.6)} 214Q${n1(x - w * 1.6)} ${n1(214 - h * 0.5)} ${n1(x - w * 0.5)} ${n1(214 - h)}H${n1(x + w * 0.5)}Q${n1(x + w * 1.6)} ${n1(214 - h * 0.5)} ${n1(x + w * 0.6)} 214Z`,
          c,
        ),
        ellipse(x, 214 - h, w * 0.5, 4, dark(c, 0.35)),
        line(`M${n1(x - w * 1.02)} ${n1(214 - h * 0.5)}h${n1(w * 2.04)}`, light(c, 0.4), 3),
      )
    }
  },
  music(f) {
    f.room(f.r.pick(['#3f4a5c', '#8c5a48', '#4a5f52']), '#6a4a33', 236)
    const x = f.W / 2
    const c = f.r.pick(['#b5652e', '#d29a4d', '#7a3a28'])
    f.add(
      `<g transform="rotate(-24 ${x} 160)">${rect(x - 8, 14, 16, 130, '#4a2f20')}${rect(x - 12, 0, 24, 26, '#33201a', ' rx="4"')}${ellipse(x, 160, 38, 34, c)}${ellipse(x, 216, 54, 48, c)}${circle(x, 188, 17, '#2a1a14')}${rect(x - 20, 232, 40, 7, '#33201a')}${line(`M${x - 4} 20V234M${x} 20V234M${x + 4} 20V234`, '#f0e6d2', 0.9)}</g>`,
    )
    for (let i = 0; i < 4; i++) {
      const nx = f.x(0.08, 0.92)
      const ny = 40 + 90 * f.r.f()
      f.add(ellipse(nx, ny, 6, 4.6, '#f0dfa8'), rect(nx + 4, ny - 26, 2.6, 27, '#f0dfa8'))
    }
  },
  chess(f) {
    const [a, b] = f.r.pick([
      ['#ecd9b5', '#9a6a44'],
      ['#e6ece4', '#5f8a78'],
      ['#efe6da', '#7a4a4a'],
    ])
    for (let y = 0; y < 6; y++)
      for (let x = 0; x < f.W / 50; x++) f.add(rect(x * 50, y * 50, 50, 50, (x + y) % 2 ? a : b))
    for (let i = 0; i < 7; i++) {
      const x = f.r.int(f.W / 50) * 50 + 25
      const y = (1 + f.r.int(5)) * 50 + 40
      const c = i % 2 ? '#f6efe0' : '#2b2523'
      f.add(
        f.shadow(x + 3, y + 2, 17, 6),
        path(
          `M${x - 14} ${y}q2 -12 9 -18q-4 -16 5 -20q9 4 5 20q7 6 9 18Z`,
          c,
          ` stroke="${dark(c, 0.3)}" stroke-width="1"`,
        ),
        circle(x, y - 42, 8, c, ` stroke="${dark(c, 0.3)}" stroke-width="1"`),
      )
    }
  },
  gaming(f) {
    f.add(
      rect(0, 0, f.W, 300, '#1f2233'),
      circle(f.W * 0.3, 90, 130, '#6d3f8a', fade(0.4)),
      circle(f.W * 0.75, 120, 130, '#1f7f8c', fade(0.4)),
    )
    const x = f.W / 2
    f.add(
      rect(x - 110, 40, 220, 132, '#0f1119', ' rx="8"'),
      rect(x - 102, 48, 204, 116, '#2e6f7a'),
      path(`M${x - 102} 164v-34l40 -20l36 16l50 -30l42 26l36 -10v52Z`, '#3f9a6a'),
      circle(x + 60, 74, 11, '#ffd873'),
      rect(x - 30, 118, 13, 20, '#e2572f'),
      rect(x - 16, 172, 32, 24, '#0f1119'),
      rect(0, 212, f.W, 88, '#3a2f3a'),
    )
    f.add(
      path(
        `M${x - 58} 236q58 -22 116 0q22 44 2 52q-16 2 -30 -22h-60q-14 24 -30 22q-20 -8 2 -52Z`,
        '#e9e6e0',
      ),
      circle(x + 34, 248, 5, '#e2572f'),
      circle(x + 46, 240, 5, '#2f7a80'),
      rect(x - 48, 240, 20, 6, '#33363f'),
      rect(x - 41, 233, 6, 20, '#33363f'),
    )
  },
  desk(f) {
    f.room(f.r.pick(['#cfdcd9', '#e4d8c4', '#c5cbd8']), '#a9784e', 214).windowPane(40, 34, 90, 96)
    const x = f.W / 2 + 30
    f.add(
      rect(x - 82, 90, 164, 104, '#2d3038', ' rx="6"'),
      rect(x - 76, 96, 152, 88, '#e9eef0'),
      rect(x - 66, 106, 70, 6, '#8fa8b0'),
      rect(x - 66, 120, 120, 5, '#c5cfd3'),
      rect(x - 66, 131, 104, 5, '#c5cfd3'),
      rect(x - 66, 142, 124, 5, '#c5cfd3'),
      rect(x - 66, 156, 50, 16, '#24525a', ' rx="3"'),
      rect(x - 12, 194, 24, 18, '#2d3038'),
      rect(x - 34, 210, 68, 6, '#2d3038'),
      f.mug(x + 126, 236, 0.65),
      rect(x - 70, 236, 120, 26, '#f6efe2', ' rx="4" transform="skewX(-14) translate(58 0)"'),
    )
  },
  car(f) {
    f.sky(210)
      .clouds(2, 50)
      .ridge(190, 20, 90, '#8fae9a')
      .add(rect(0, 216, f.W, 84, f.t('#5a5e63')), rect(0, 210, f.W, 8, f.t('#c9c2b2')))
    f.add(car(f, f.W / 2 - 90, 250, 1.9)).weather()
  },
  train(f) {
    f.sky(230)
      .clouds(2, 50)
      .ridge(160, 26, 90, '#8fae9a', false, true)
      .add(
        rect(0, 236, f.W, 64, f.t('#8d857a')),
        rect(0, 246, f.W, 4, '#4a4744'),
        rect(0, 262, f.W, 4, '#4a4744'),
      )
    const c = f.r.pick(['#24525a', '#c9572f', '#8c3344', '#e7b13c'])
    f.add(
      path(`M30 236V130q0 -18 18 -18H${f.W}V236Z`, f.t('#f0ebe0')),
      rect(30, 196, f.W, 22, f.t(c)),
      path('M30 170q4 -44 30 -44h20v44Z', '#3d5560'),
    )
    for (let x = 104; x < f.W; x += 58)
      f.add(rect(x, 134, 42, 40, f.night ? '#ffd98a' : '#a9cbd4', ' rx="5"'))
    f.weather()
  },
  community(f) {
    f.sky(200).add(
      rect(0, 196, f.W, 104, f.t('#94b173')),
      f.tree(50, 210, 140, '#5f8a4f'),
      f.tree(f.W - 50, 214, 130, '#6f9a5c'),
    )
    const n = Math.floor(f.W / 52)
    for (let i = 0; i < n; i++)
      f.add(f.person(40 + ((f.W - 80) * (i + 0.5)) / n, 262 + 10 * f.r.f(), 108 + 26 * f.r.f()))
    f.weather()
  },
  cinema(f) {
    f.add(
      rect(0, 0, f.W, 300, '#1c1720'),
      rect(f.W * 0.12, 24, f.W * 0.76, 138, '#f0e9d8'),
      path(
        `M${f.W * 0.12} 162v-50l${f.W * 0.2} -30l${f.W * 0.2} 34l${f.W * 0.36} -46v92Z`,
        '#8fa8b0',
      ),
      circle(f.W * 0.7, 62, 14, '#e7b13c'),
      path(`M0 0H${f.W * 0.1}Q${f.W * 0.06} 100 ${f.W * 0.1} 190H0Z`, '#8c2f3a'),
      path(`M${f.W} 0H${f.W * 0.9}Q${f.W * 0.94} 100 ${f.W * 0.9} 190H${f.W}Z`, '#8c2f3a'),
    )
    for (let y = 0; y < 2; y++)
      for (let x = -20; x < f.W; x += 48)
        f.add(
          rect(x + y * 22, 214 + y * 38, 40, 60, y ? '#5a1f2a' : '#74283a', ' rx="9"'),
          f.r.chance(0.5) ? circle(x + 20 + y * 22, 208 + y * 38, 12, '#0f0c12') : '',
        )
  },
  family(f) {
    const people = (f.s.people ?? []).slice(0, 4)
    f.sky(200).add(
      rect(0, 186, f.W, 114, f.t('#8fae6c')),
      f.tree(46, 214, 150, '#5f8a4f'),
      f.tree(f.W - 46, 208, 130, '#6f9a5c'),
    )
    if (!people.length) {
      SCENES.community(f)
      return
    }
    // Everyone in the picture is wearing their real face.
    const size = Math.min(190, (f.W * 0.94) / (people.length * 0.72 + 0.28))
    const span = size * 0.72
    const x0 = (f.W - span * (people.length - 1)) / 2
    people.forEach((p, i) =>
      f.add(
        `<svg x="${n1(x0 + i * span - size / 2)}" y="${n1(300 - size + (i % 2) * 10)}" width="${n1(size)}" height="${n1(size)}" viewBox="0 0 100 100">${cutout(p, i)}</svg>`,
      ),
    )
  },
}

/** A portrait without its background, with ids made unique inside the picture. */
function cutout(p: AvatarSpec, i: number): string {
  const s = avatarSvg({ ...p, kind: 'face' })
  const body = s.slice(s.indexOf('<g transform'), s.lastIndexOf('</svg>'))
  const defs = /<defs>.*?<\/defs>/.exec(s)?.[0] ?? ''
  return (defs + body).replace(/id="(\w)"/g, `id="$1${i}"`).replace(/url\(#(\w)\)/g, `url(#$1${i})`)
}

function pet(f: Frame, kind: 'dog' | 'cat'): void {
  const coat = f.s.coat ?? 0
  const base = COATS[coat % COATS.length][0]
  const indoors = kind === 'cat' ? 0.85 : 0.5
  if (f.r.chance(indoors)) {
    f.room(
      f.r.pick(['#d9cdb8', '#c5d3cf', '#dcc3b4', '#b9c3b4']),
      f.r.pick(['#a9784e', '#8a6242', '#c5a27a']),
      206,
    )
    if (f.r.chance(0.6))
      f.add(
        rect(
          f.W * 0.1,
          122,
          f.W * 0.8,
          120,
          f.r.pick(['#5f7f8c', '#c98f6b', '#708b75', '#8c5a6b']),
          ' rx="24"',
        ),
        rect(f.W * 0.14, 168, f.W * 0.72, 80, '#ffffff', ` rx="18"${fade(0.14)}`),
      )
    else f.windowPane(f.W * 0.64, 36, 96, 100)
  } else f.sky(190).add(rect(0, 186, f.W, 114, f.t('#86a865')), f.tree(70, 204, 120, '#5f8a4f'))
  const x = f.W / 2 + 60 * (f.r.f() - 0.5)
  const k = 1.75 + 0.35 * f.r.f()
  const y = 262 - 100 * k * 0.92
  f.add(
    ellipse(x, 292, 86, 52, base),
    ellipse(x, 300, 50, 34, COATS[coat % COATS.length][1]),
    `<g transform="translate(${n1(x - 50 * k)} ${n1(y)}) scale(${n1(k)})">${animalHead(kind, coat, f.s.coat ?? 0)}</g>`,
  )
  if (kind === 'dog')
    f.add(
      rect(x - 36, 244, 72, 11, f.r.pick(['#c9572f', '#24525a', '#e7b13c']), ' rx="5"'),
      circle(x, 259, 7, '#e8c05a'),
    )
}

function goose(f: Frame, x: number, y: number): void {
  f.add(
    ellipse(x + 60, y + 96, 120, 66, '#f7f3ea'),
    path(
      `M${x - 34} ${y + 110}Q${x - 40} ${y - 10} ${x - 26} ${y - 40}Q${x + 6} ${y - 56} ${x + 14} ${y - 10}Q${x + 10} ${y + 60} ${x + 60} ${y + 90}Z`,
      '#f7f3ea',
    ),
    circle(x - 6, y - 38, 32, '#f7f3ea'),
    path(`M${x - 34} ${y - 44}q-52 2 -58 20q26 14 60 2Z`, '#ec8b2f'),
    line(`M${x - 88} ${y - 24}q30 2 54 -4`, '#a8581a', 2),
    circle(x - 12, y - 46, 5.4, '#1c1714'),
    circle(x - 10, y - 48, 1.6, '#fff'),
    line(`M${x - 24} ${y - 58}l18 5`, '#1c1714', 3),
    path(`M${x + 40} ${y + 70}q60 -30 110 10q-40 40 -110 -10Z`, '#e4ddcf'),
  )
}

function car(f: Frame, x: number, y: number, k: number): string {
  const c = f.t(f.r.pick(['#c9572f', '#24525a', '#e7b13c', '#a9b8c4', '#8c3344', '#f0e6d2']))
  return `<g transform="translate(${n1(x)} ${n1(y - 34 * k)}) scale(${n1(k)})">${path('M12 18Q22 0 40 0h22q14 2 24 18h8q6 2 6 12H0q0 -12 12 -12Z', c)}${path('M22 17Q28 5 40 5h6v12ZM50 5h12q9 1 15 12H50Z', f.night ? '#4a5a70' : '#cfe3e8')}${circle(22, 30, 9, '#23252b')}${circle(78, 30, 9, '#23252b')}${circle(22, 30, 4, '#b9bec2')}${circle(78, 30, 4, '#b9bec2')}</g>`
}

function caption(text: string, W: number, y: number, up = false): string {
  const max = Math.floor(W / 15.5)
  const lines: string[] = []
  for (const w of text.split(' ')) {
    const last = lines[lines.length - 1]
    if (last !== undefined && (last + ' ' + w).length <= max)
      lines[lines.length - 1] = `${last} ${w}`
    else lines.push(w)
  }
  const at = up ? y - (lines.length - 1) * 27 : y
  return lines
    .map(
      (l, i) =>
        `<text x="${W / 2}" y="${at + i * 27}" text-anchor="middle" font-family="Impact,'Arial Narrow Bold','Arial Black',sans-serif" font-size="25" font-weight="700" fill="#fff" stroke="#16141a" stroke-width="4.5" stroke-linejoin="round" paint-order="stroke">${esc(l)}</text>`,
    )
    .join('')
}

export const SCENE_NAMES = Object.keys(SCENES)

/** Render a scene as an SVG document, `width` × 300 units. */
export function sceneSvg(s: SceneSpec, width = 400): string {
  const f = new Frame(s, width)
  ;(SCENES[s.scene] ?? SCENES.landscape)(f)
  return f.svg()
}
