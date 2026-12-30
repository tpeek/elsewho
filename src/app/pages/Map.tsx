import { useEffect, useMemo, useRef, useState } from 'react'
import type { Facets } from '../../engine/api'
import type { PersonCard } from '../../engine/views'
import { call } from '../client'
import { clock, now, useClock, useNow } from '../clock'
import { useFacets, useQuery } from '../data'
import { compact, full, localTime } from '../format'
import { go, postHref } from '../router'
import { Bars } from '../ui/charts'
import { Card, Note, Skeleton } from '../ui/people'
import { Avatar } from '../ui/pictures'
import { PostCard } from '../ui/post'

type City = Facets['countries'][number]['cities'][number] & {
  country: string
  code: string
  countryIdx: number
}
const [NORTH, SOUTH] = [74, -56]
const RAD = Math.PI / 180

/** Where the sun is overhead, good to about a degree. */
function sun(time: number): { lat: number; lon: number } {
  const days = time / 86_400_000
  const year = ((days + 10) % 365.2425) / 365.2425
  return { lat: -23.44 * Math.cos(year * 2 * Math.PI), lon: 180 - (days % 1) * 360 }
}

/**
 * Every city in Elsewho, as bright as it is busy. Sparks are real posts: each
 * one is made at that moment in that city and can be opened.
 */
export function WorldMap() {
  const f = useFacets()
  const c = useClock()
  const t = Math.floor(useNow(1000) / 60_000) * 60_000
  const { data } = useQuery('map', 'breakdown', [t])
  const cities = useMemo(
    (): City[] =>
      f?.countries.flatMap((x) =>
        x.cities.map((y) => ({ ...y, country: x.name, code: x.code, countryIdx: x.idx })),
      ) ?? [],
    [f],
  )
  const [pick, setPick] = useState<City | null>(null)
  const [hover, setHover] = useState<{ city: City; x: number; y: number } | null>(null)
  const box = useRef<HTMLDivElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const share = useMemo(() => {
    const zone = new Map<number, number>()
    cities.forEach((x) => zone.set(x.zone, (zone.get(x.zone) ?? 0) + x.people))
    return new Map(cities.map((x) => [x.idx, x.people / zone.get(x.zone)!]))
  }, [cities])
  const rate = (x: City): number => (data?.perZone[x.zone].rate ?? 0) * (share.get(x.idx) ?? 0)
  const busiest = useMemo(
    () => (data && cities.length ? cities.reduce((a, b) => (rate(b) > rate(a) ? b : a)) : null),
    [cities, data !== undefined],
  ) // eslint-disable-line react-hooks/exhaustive-deps
  const shown = pick ?? busiest
  const latest = useRef({ cities, rate, pick: shown })
  latest.current = { cities, rate, pick: shown }

  useEffect(() => {
    const cv = canvas.current!
    const g = cv.getContext('2d')!
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    let frame = 0
    let sparks: { city: number; born: number }[] = []
    let asked = now()
    let base: { key: string; image: HTMLCanvasElement } | null = null
    const byIdx = new Map(cities.map((x) => [x.idx, x]))
    const ground = (w: number, h: number, dpr: number, time: number): HTMLCanvasElement => {
      const { cities: list, rate: of } = latest.current
      const key = `${w}.${h}.${Math.floor(time / 60_000)}.${data ? data.perZone[0].day : 0}`
      if (base?.key === key) return base.image
      const image = document.createElement('canvas')
      image.width = w * dpr
      image.height = h * dpr
      const p = image.getContext('2d')!
      p.scale(dpr, dpr)
      p.fillStyle = '#0d2a2b'
      p.fillRect(0, 0, w, h)
      const X = (lon: number) => ((lon + 180) / 360) * w
      const Y = (lat: number) => ((NORTH - lat) / (NORTH - SOUTH)) * h
      // Daylight, as columns between the terminator and the lit pole.
      const s = sun(time)
      for (let x = 0; x < w; x += 2) {
        const lon = (x / w) * 360 - 180
        const edge =
          Math.atan(-Math.cos((lon - s.lon) * RAD) / Math.tan(s.lat * RAD || 0.001)) / RAD
        const [top, bottom] = s.lat > 0 ? [0, Y(edge)] : [Y(edge), h]
        p.fillStyle = '#17484a'
        p.fillRect(x, Math.max(0, top), 2, Math.min(h, bottom) - Math.max(0, top))
      }
      p.strokeStyle = 'rgba(255,255,255,.07)'
      p.lineWidth = 1
      for (let lon = -150; lon < 180; lon += 30) {
        p.beginPath()
        p.moveTo(X(lon), 0)
        p.lineTo(X(lon), h)
        p.stroke()
      }
      for (let lat = -30; lat <= 60; lat += 30) {
        p.beginPath()
        p.moveTo(0, Y(lat))
        p.lineTo(w, Y(lat))
        p.stroke()
      }
      const k = Math.max(0.55, w / 1100)
      p.globalCompositeOperation = 'lighter'
      for (const x of list) {
        const r = Math.sqrt(x.people / 1e6) * 1.9 * k + 2 * k
        const busy = Math.min(1, of(x) / (x.people / 1e6) / 55)
        const halo = p.createRadialGradient(X(x.lon), Y(x.lat), 0, X(x.lon), Y(x.lat), r * 3)
        halo.addColorStop(0, `rgba(214,128,34,${0.1 + busy * 0.24})`)
        halo.addColorStop(1, 'rgba(214,128,34,0)')
        p.fillStyle = halo
        p.fillRect(X(x.lon) - r * 3, Y(x.lat) - r * 3, r * 6, r * 6)
      }
      p.globalCompositeOperation = 'source-over'
      for (const x of list) {
        p.fillStyle = '#ffe2a3'
        p.beginPath()
        p.arc(X(x.lon), Y(x.lat), Math.max(0.9, Math.sqrt(x.people / 1e6) * 0.42 * k), 0, 7)
        p.fill()
      }
      base = { key, image }
      return image
    }
    const draw = () => {
      frame = requestAnimationFrame(draw)
      const w = box.current?.clientWidth ?? 0
      if (!w) return
      const h = Math.round(w * ((NORTH - SOUTH) / 360) * 1.12)
      const dpr = Math.min(2, devicePixelRatio || 1)
      if (cv.width !== Math.round(w * dpr)) {
        cv.width = Math.round(w * dpr)
        cv.height = Math.round(h * dpr)
        cv.style.height = `${h}px`
      }
      const time = now()
      if (Math.abs(time - asked) > 700 * Math.max(1, clock.get().speed) && !document.hidden) {
        const from = Math.max(asked, time - 1500 * clock.get().speed)
        asked = time
        if (time > from)
          void call('flashes', from, time, still ? 4 : 26).then((list) => {
            sparks = [
              ...sparks,
              ...list.map((x, i) => ({ city: x.city, born: performance.now() + i * 27 })),
            ].slice(-90)
          })
      }
      g.setTransform(1, 0, 0, 1, 0, 0)
      g.drawImage(ground(w, h, dpr, time), 0, 0)
      g.scale(dpr, dpr)
      const X = (lon: number) => ((lon + 180) / 360) * w
      const Y = (lat: number) => ((NORTH - lat) / (NORTH - SOUTH)) * h
      const clockMs = performance.now()
      sparks = sparks.filter((s) => clockMs - s.born < 1400)
      for (const s of sparks) {
        const x = byIdx.get(s.city)
        const a = (clockMs - s.born) / 1400
        if (!x || a < 0) continue
        g.strokeStyle = `rgba(255,255,255,${0.9 * (1 - a)})`
        g.lineWidth = 1.4
        g.beginPath()
        g.arc(X(x.lon), Y(x.lat), 1.5 + a * 11, 0, 7)
        g.stroke()
      }
      const on = latest.current.pick
      if (on) {
        g.strokeStyle = '#fff'
        g.lineWidth = 2
        g.beginPath()
        g.arc(X(on.lon), Y(on.lat), 9, 0, 7)
        g.stroke()
      }
    }
    draw()
    return () => cancelAnimationFrame(frame)
  }, [cities, data])

  const near = (
    e: { clientX: number; clientY: number },
    reach: number,
  ): { city: City; x: number; y: number } | null => {
    const r = canvas.current!.getBoundingClientRect()
    const [px, py] = [e.clientX - r.left, e.clientY - r.top]
    let best: City | null = null
    let d = reach
    for (const x of cities) {
      const q =
        Math.hypot(
          ((x.lon + 180) / 360) * r.width - px,
          ((NORTH - x.lat) / (NORTH - SOUTH)) * r.height - py,
        ) -
        Math.sqrt(x.people / 1e6) * 0.3
      if (q < d) {
        d = q
        best = x
      }
    }
    return (
      best && {
        city: best,
        x: ((best.lon + 180) / 360) * r.width,
        y: ((NORTH - best.lat) / (NORTH - SOUTH)) * r.height,
      }
    )
  }
  const top = data?.countries.slice(0, 12)
  return (
    <div>
      <h1 className="page-title">World map</h1>
      <div className="map" ref={box}>
        <canvas
          ref={canvas}
          role="img"
          aria-label="Map of every city, brighter where people are posting more. The list below has the same information."
          onPointerMove={(e) => e.pointerType === 'mouse' && setHover(near(e, 14))}
          onPointerLeave={() => setHover(null)}
          onClick={(e) => setPick(near(e, 26)?.city ?? null)}
          style={{ cursor: hover ? 'pointer' : 'default' }}
        />
        {hover && (
          <div
            className="tip"
            style={{
              left: Math.min(Math.max(hover.x, 80), (box.current?.clientWidth ?? 0) - 80),
              top: Math.max(4, hover.y - 62),
            }}
          >
            <b>{hover.city.name}</b>
            <span>{compact(rate(hover.city))} posts a second</span>
          </div>
        )}
        <p className="map-note">
          Each ring is a real post, sampled from{' '}
          {data ? compact(data.countries.reduce((a, r) => a + r.rate, 0)) : '…'} a second. The
          lighter band is daylight. Pick any light to see who lives there.
        </p>
      </div>
      <div className="columns wide-rail">
        <div className="feed">
          {shown ? (
            <CityPanel
              key={shown.idx}
              city={shown}
              t={t}
              rate={rate(shown)}
              label={pick ? undefined : 'The busiest city right now'}
            />
          ) : (
            <Card>
              <Skeleton rows={5} />
            </Card>
          )}
        </div>
        <aside className="rail">
          <Card>
            {top ? (
              <Bars
                label="Busiest countries right now"
                unit="posts a second"
                rows={top.map((r) => ({
                  key: r.key,
                  label: r.label,
                  value: r.rate,
                  href: `#/country/${r.key}`,
                }))}
              />
            ) : (
              <Skeleton rows={8} />
            )}
          </Card>
          {f && (
            <Card title="All countries">
              <select
                className="block"
                aria-label="Go to country"
                value=""
                onChange={(e) => go(`country/${e.target.value}`)}
              >
                <option value="">Choose a country</option>
                {[...f.countries]
                  .sort((a, b) => a.name.localeCompare(b.name))
                  .map((x) => (
                    <option key={x.code} value={x.code}>
                      {x.name}
                    </option>
                  ))}
              </select>
            </Card>
          )}
        </aside>
      </div>
      {c.paused && <Note>The world is paused, so nothing new is being posted.</Note>}
    </div>
  )
}

function CityPanel({
  city,
  t,
  rate,
  label,
}: {
  city: City
  t: number
  rate: number
  label?: string
}) {
  const info = useQuery(`mc${city.code}`, 'country', [city.countryIdx, t])
  const people = useQuery(`mp${city.idx}`, 'explore', [
    { country: city.countryIdx, city: city.idx },
    Math.floor(t / 600_000) * 600_000,
    0,
    6,
  ])
  const feed = useQuery(`mf${city.idx}`, 'feed', [t, t, 4, city.countryIdx])
  const x = info.data?.cities.find((y) => y.idx === city.idx)
  return (
    <>
      <Card className="topic-head">
        <p className="quiet">
          {label && `${label} · `}
          <a href={`#/country/${city.code}`}>{city.country}</a>
        </p>
        <h1>{city.name}</h1>
        <p>
          Home to {full(city.people)} people, counting those yet to join. They post about{' '}
          {compact(rate)} times a second right now.
          {x && ` It’s ${localTime(t, x.offset)} and ${x.temp}°.`}
        </p>
        <a className="button" href={`#/explore?country=${city.countryIdx}&city=${city.idx}`}>
          Browse people here
        </a>
      </Card>
      {people.data && (
        <Card title="Some people here">
          <div className="mini-faces">
            {people.data.people.map((p) => (
              <a key={p.id} href={`#/person/${p.id}`}>
                <FaceName card={p} />
              </a>
            ))}
          </div>
        </Card>
      )}
      {feed.data && (
        <>
          <h2 className="section">Lately in {city.country}</h2>
          {feed.data.posts.map((p) => (
            <PostCard key={postHref(p.key)} post={p} />
          ))}
        </>
      )}
    </>
  )
}
const FaceName = ({ card }: { card: PersonCard }) => (
  <>
    <Avatar spec={card.avatar} size={56} online={card.online} />
    <span>{card.first}</span>
  </>
)
