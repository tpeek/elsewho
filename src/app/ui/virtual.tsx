import { useCallback, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react'

/** How many posts are in the document right now, for the engine page. */
export const rendered = { posts: 0, most: 0 }

/**
 * A list that scrolls with the window and keeps only the rows near the
 * viewport in the document. Row heights are measured, not assumed.
 */
export function VirtualList<T>({
  items,
  keyOf,
  estimate,
  gap,
  render,
  onEnd,
}: {
  items: readonly T[]
  keyOf(x: T): string
  estimate: number
  gap: number
  render(x: T): ReactNode
  onEnd?(): void
}) {
  const box = useRef<HTMLDivElement>(null)
  const heights = useRef(new Map<string, number>())
  const [range, setRange] = useState({ from: 0, to: 12 })
  const [, bump] = useState(0)
  const observer = useRef<ResizeObserver | null>(null)

  const measure = useCallback(() => {
    const el = box.current
    if (!el) return
    const top = -el.getBoundingClientRect().top
    const [lo, hi] = [top - 900, top + innerHeight + 1100]
    let y = 0
    let from = items.length
    let to = items.length
    for (let i = 0; i < items.length; i++) {
      const h = (heights.current.get(keyOf(items[i])) ?? estimate) + gap
      if (from === items.length && y + h > lo) from = i
      if (y > hi) {
        to = i
        break
      }
      y += h
    }
    from = Math.min(from, to)
    setRange((r) => (r.from === from && r.to === to ? r : { from, to }))
    if (to >= items.length - 1) onEnd?.()
  }, [items, keyOf, estimate, gap, onEnd])

  useLayoutEffect(measure, [measure])
  useEffect(() => {
    let frame = 0
    const on = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(measure)
    }
    window.addEventListener('scroll', on, { passive: true })
    window.addEventListener('resize', on)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', on)
      window.removeEventListener('resize', on)
    }
  }, [measure])

  const watch = useCallback((el: HTMLDivElement | null) => {
    if (!el) return
    observer.current ??= new ResizeObserver((entries) => {
      let changed = false
      for (const e of entries) {
        const key = (e.target as HTMLElement).dataset.key!
        const h = (e.target as HTMLElement).offsetHeight
        if (h && Math.abs((heights.current.get(key) ?? 0) - h) > 0.5) {
          heights.current.set(key, h)
          changed = true
        }
      }
      if (changed) bump((x) => x + 1)
    })
    observer.current.observe(el)
    const o = observer.current
    return () => o.unobserve(el)
  }, [])
  useEffect(() => () => observer.current?.disconnect(), [])

  let before = 0
  let after = 0
  items.forEach((x, i) => {
    const h = (heights.current.get(keyOf(x)) ?? estimate) + gap
    if (i < range.from) before += h
    else if (i >= range.to) after += h
  })
  const shown = items.slice(range.from, range.to)
  useEffect(() => {
    rendered.posts = shown.length
    rendered.most = Math.max(rendered.most, shown.length)
    return () => {
      rendered.posts = 0
    }
  })
  return (
    <div ref={box} style={{ paddingTop: before, paddingBottom: after, overflowAnchor: 'none' }}>
      {shown.map((x) => (
        <div key={keyOf(x)} data-key={keyOf(x)} ref={watch} style={{ marginBottom: gap }}>
          {render(x)}
        </div>
      ))}
    </div>
  )
}
