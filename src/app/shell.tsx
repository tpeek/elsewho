import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { call } from './client'
import { clock, isPast, now, SPEEDS, useClock, useNow } from './clock'
import { capital, compact, full, PEOPLE, stamp } from './format'
import { POPULATION } from '../engine/config'
import { go, useRoute } from './router'
import { Digits } from './ui/digits'
import { Icon, Logo } from './ui/icons'
import { useTotals } from './world'

export const NAV: [path: string, label: string, icon: string][] = [
  ['', 'Home', 'home'],
  ['explore', 'Explore', 'explore'],
  ['people', 'People', 'people'],
  ['trending', 'Trending', 'trending'],
  ['map', 'World map', 'map'],
  ['stats', 'Statistics', 'stats'],
  ['time', 'Time machine', 'time'],
  ['saved', 'Saved people', 'saved'],
]

export async function randomPerson(): Promise<void> {
  go(`person/${await call('random', Math.floor(Math.random() * 2 ** 52), now())}`)
}

export function Search({ big = false }: { big?: boolean }) {
  const [q, setQ] = useState('')
  const submit = async (e: FormEvent) => {
    e.preventDefault()
    const s = q.trim()
    if (!s) return
    ;(document.activeElement as HTMLElement | null)?.blur()
    const digits = s.replace(/[\s,#]/g, '')
    if (/^\d+-\d+-\d+$/.test(digits)) go(`post/${digits}`)
    else if (/^\d+$/.test(digits)) {
      // Small numbers are people; anything past the population can only be a post.
      if (Number(digits) <= POPULATION) go(`person/${Number(digits)}`)
      else {
        const key = await call('bySerial', Number(digits))
        go(key ? `post/${key}` : `search/${encodeURIComponent(s)}`)
      }
    } else go(`search/${encodeURIComponent(s)}`)
  }
  return (
    <form className={big ? 'search big' : 'search'} role="search" onSubmit={submit}>
      <Icon name="search" size={18} />
      <input
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder={`Name, or any ID from 1 to ${full(POPULATION)}`}
        aria-label="Search by name or ID"
        enterKeyHint="search"
      />
    </form>
  )
}

function ClockStrip() {
  const c = useClock()
  const past = isPast(c)
  const t = useNow(c.speed > 1 ? 60 : 250)
  const totals = useTotals(c.speed > 1 ? 60 : 120)
  const [open, setOpen] = useState(false)
  const box = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!open) return
    const close = (e: Event) => {
      if (!box.current?.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('pointerdown', close)
    return () => document.removeEventListener('pointerdown', close)
  }, [open])
  return (
    <div className={`strip${past ? ' past' : ''}${c.paused ? ' paused' : ''}`} data-testid="clock">
      <div className="strip-in">
        <div className="strip-clock" ref={box}>
          <button
            className="round"
            onClick={() => clock.toggle()}
            aria-label={c.paused ? 'Resume the world' : 'Pause the world'}
          >
            <Icon name={c.paused ? 'play' : 'pause'} size={15} />
          </button>
          <a href="#/time" className="when" title="Open the time machine">
            <Digits text={stamp(t)} />
            <span className="utc"> UTC</span>
          </a>
          <button
            className="speed"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-label={`Speed ${c.speed} times. Change speed`}
          >
            {c.speed === 1 ? '1×' : `${full(c.speed)}×`}
          </button>
          {open && (
            <div className="menu">
              {SPEEDS.map((s) => (
                <button
                  key={s}
                  aria-pressed={c.speed === s}
                  onClick={() => {
                    clock.setSpeed(s)
                    setOpen(false)
                  }}
                >
                  {full(s)}×{' '}
                  {s === 1
                    ? 'real time'
                    : s === 10
                      ? 'ten seconds a second'
                      : s === 100
                        ? 'an hour every 36 s'
                        : 'a day every 86 s'}
                </button>
              ))}
            </div>
          )}
          {!c.live && (
            <button className="now" onClick={() => clock.present()}>
              Return to now
            </button>
          )}
        </div>
        <p className="strip-world">
          {totals ? (
            <>
              <b data-testid="total-posts">
                <Digits text={full(totals.posts)} />
              </b>{' '}
              posts
              <span className="wide">
                {' '}
                by{' '}
                <b>
                  <Digits text={full(totals.members)} />
                </b>{' '}
                people
              </span>
              <span className="wider">
                {' '}
                · <b>{compact(totals.pulse.postRate)}</b> new every second
              </span>
            </>
          ) : (
            'Counting the world…'
          )}
        </p>
        <a className="fiction" href="#/about">
          Everyone here is fictional
        </a>
      </div>
    </div>
  )
}

export function Shell({ children }: { children: ReactNode }) {
  const route = useRoute()
  const here = route.path[0] ?? ''
  const [menu, setMenu] = useState(false)
  useEffect(() => setMenu(false), [route])
  const item = ([path, label, icon]: (typeof NAV)[number]) => (
    <a key={path} href={`#/${path}`} aria-current={here === path ? 'page' : undefined}>
      <Icon name={icon} size={22} />
      <span>{label}</span>
    </a>
  )
  return (
    <>
      <a
        className="skip"
        href="#main"
        onClick={(e) => {
          e.preventDefault()
          document.getElementById('main')?.focus()
        }}
      >
        Skip to content
      </a>
      <div className="top">
        <div className="top-in">
          <a href="#/" className="logo" aria-label="Elsewho home">
            <Logo />
            <span>elsewho</span>
          </a>
          <Search />
          <button className="dice" onClick={() => void randomPerson()}>
            <Icon name="random" size={20} />
            <span>Random person</span>
          </button>
        </div>
        <ClockStrip />
      </div>
      <div className="frame">
        <nav className="side" aria-label="Main">
          {NAV.map(item)}
          <button onClick={() => void randomPerson()}>
            <Icon name="random" size={22} />
            <span>Random person</span>
          </button>
          <a href="#/about" aria-current={here === 'about' ? 'page' : undefined}>
            <Icon name="info" size={22} />
            <span>About this world</span>
          </a>
          <p>
            {capital(PEOPLE)} people who don’t exist. Every name, face and post is invented by your
            browser.
          </p>
        </nav>
        <main id="main" tabIndex={-1}>
          {children}
        </main>
      </div>
      <nav className="tabs" aria-label="Main">
        {NAV.filter(([p]) => ['', 'explore', 'trending', 'map'].includes(p)).map(([p, l, i]) =>
          item([p, l === 'World map' ? 'Map' : l, i]),
        )}
        <button aria-expanded={menu} onClick={() => setMenu(!menu)}>
          <Icon name="more" size={22} />
          <span>More</span>
        </button>
      </nav>
      {menu && (
        <div className="sheet" onClick={() => setMenu(false)}>
          <div role="dialog" aria-label="More">
            {NAV.filter(([p]) => !['', 'explore', 'trending', 'map'].includes(p)).map(item)}
            <button onClick={() => void randomPerson()}>
              <Icon name="random" size={22} />
              <span>Random person</span>
            </button>
            <a href="#/about">
              <Icon name="info" size={22} />
              <span>About this world</span>
            </a>
          </div>
        </div>
      )}
    </>
  )
}
