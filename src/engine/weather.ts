import { cos } from './exact'
import { civil, dayNumber } from './calendar'
import { hash3, namespace, unit2, unit3 } from './hash'
import type { City } from './partition'

const NS = namespace('weather')

export type Sky = 'sunny' | 'cloudy' | 'rain' | 'storm' | 'snow' | 'fog' | 'windy'
export type Season = 'winter' | 'spring' | 'summer' | 'autumn' | 'dry' | 'wet'
export interface Weather {
  sky: Sky
  /** Daytime temperature, degrees Celsius. */
  temp: number
  season: Season
}

const arid = (c: City): boolean =>
  (c.lat > 14 && c.lat < 34 && c.lon > -14 && c.lon < 62) ||
  (c.lat > 31 && c.lat < 37 && c.lon > -118 && c.lon < -105) ||
  (c.lat < -20 && c.lat > -32 && c.lon > 115 && c.lon < 140) ||
  (c.lat < 0 && c.lat > -25 && c.lon < -69 && c.lon > -78)

/** Weather is shared by everyone in a five-degree cell, so neighbours agree about the rain. */
export function weatherOn(city: City, day: number): Weather {
  const d = Math.floor(day)
  const { y, m } = civil(d)
  const cell = Math.round(city.lat / 5) * 100 + Math.round(city.lon / 5)
  const abs = Math.abs(city.lat)
  const doy = d - dayNumber(y, 1, 1)
  const wave = cos((2 * Math.PI * (doy - 201)) / 365.25) * (city.lat < 0 ? -1 : 1)
  const mild = unit2(NS, cell, -1)
  const mean = 27.5 - 0.0062 * abs * abs + (arid(city) ? 2.5 : 0)
  const swing = abs * 0.17 + mild * abs * 0.11
  const drift =
    (unit3(NS, cell, Math.floor(d / 4), 1) - 0.5) * 7 + (unit3(NS, cell, d, 2) - 0.5) * 4
  const temp = Math.round(mean + swing * wave + drift * (abs < 15 ? 0.45 : 1))

  const tropical = abs < 20 && !arid(city)
  const wetMonths = city.lat >= 0 ? m >= 5 && m <= 10 : m >= 11 || m <= 4
  const season: Season = tropical
    ? wetMonths
      ? 'wet'
      : 'dry'
    : wave > 0.55
      ? 'summer'
      : wave < -0.55
        ? 'winter'
        : doy < 200 === city.lat >= 0
          ? 'spring'
          : 'autumn'

  const wet = arid(city) ? 0.03 : tropical ? (wetMonths ? 0.5 : 0.1) : 0.2 + 0.16 * mild
  const u = 0.6 * unit3(NS, cell, d, 3) + 0.4 * unit3(NS, cell, d - 1, 3)
  const v = hash3(NS, cell, d, 4) % 100
  let sky: Sky
  if (u < wet * 0.92 + 0.08) sky = temp <= 1 ? 'snow' : u < wet * 0.3 + 0.06 ? 'storm' : 'rain'
  else if (v < 8 && !arid(city) && !tropical) sky = 'fog'
  else if (v < 18) sky = 'windy'
  else if (v < 48) sky = 'cloudy'
  else sky = 'sunny'
  return { sky, temp, season }
}

export const SKY_WORD: Record<Sky, string> = {
  sunny: 'Clear',
  cloudy: 'Cloudy',
  rain: 'Rain',
  storm: 'Storms',
  snow: 'Snow',
  fog: 'Fog',
  windy: 'Windy',
}
