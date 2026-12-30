import { useEffect, useRef, useState, type PointerEvent, type ReactNode } from 'react'
import { compact } from '../format'

/** Width of an element, so charts are drawn at their real size. */
function useWidth(): [React.RefObject<HTMLDivElement | null>, number] {
  const ref = useRef<HTMLDivElement>(null)
  const [w, setW] = useState(0)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const ro = new ResizeObserver(() => setW(el.clientWidth))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])
  return [ref, w]
}
function ticks(max: number, n = 4): number[] {
  if (max <= 0) return [0]
  const raw = max / n
  const mag = 10 ** Math.floor(Math.log10(raw))
  const step = [1, 2, 2.5, 5, 10].find((k) => k * mag >= raw)! * mag
  return Array.from({ length: Math.floor(max / step + 1.0001) }, (_, i) => i * step)
}

export interface Pt {
  t: number
  v: number
}

/** One series over time, with a crosshair. Clicking picks a moment. */
export function LineChart({
  data,
  height = 190,
  label,
  unit,
  x,
  onPick,
  mark,
  zero = true,
}: {
  data: Pt[]
  height?: number
  label: string
  unit: string
  x(t: number): string
  onPick?(t: number): void
  mark?: number
  zero?: boolean
}) {
  const [ref, w] = useWidth()
  const [hover, setHover] = useState<number | null>(null)
  const [table, setTable] = useState(false)
  const L = 44
  const [R, T, B] = [14, 12, 24]
  const max = Math.max(1, ...data.map((d) => d.v)) * 1.05
  const lowest = Math.min(...data.map((d) => d.v))
  const min = zero ? 0 : Math.max(0, lowest - (max - lowest) * 0.35)
  const t0 = data[0]?.t ?? 0
  const t1 = data[data.length - 1]?.t ?? 1
  const X = (t: number) => L + ((t - t0) / Math.max(1, t1 - t0)) * (w - L - R)
  const Y = (v: number) => T + (1 - (v - min) / (max - min)) * (height - T - B)
  const d = data.map((p, i) => `${i ? 'L' : 'M'}${X(p.t).toFixed(1)} ${Y(p.v).toFixed(1)}`).join('')
  const nearest = (e: PointerEvent) => {
    const px = e.clientX - ref.current!.getBoundingClientRect().left
    let best = 0
    data.forEach((p, i) => {
      if (Math.abs(X(p.t) - px) < Math.abs(X(data[best].t) - px)) best = i
    })
    return best
  }
  const n = Math.max(2, Math.min(6, Math.floor(w / 110)))
  const at = hover === null ? null : data[hover]
  return (
    <figure className="chart">
      <figcaption>
        {label}
        <button className="text-button" onClick={() => setTable(!table)}>
          {table ? 'Chart' : 'Table'}
        </button>
      </figcaption>
      <div ref={ref} style={{ position: 'relative' }}>
        {table ? (
          <div className="table-scroll">
            <table>
              <tbody>
                {data.map((p) => (
                  <tr key={p.t}>
                    <td>{x(p.t)}</td>
                    <td>
                      {compact(p.v)} {unit}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          w > 0 &&
          data.length > 1 && (
            <svg
              width={w}
              height={height}
              role="img"
              aria-label={`${label}. Latest ${compact(data[data.length - 1].v)} ${unit}.`}
              style={{ cursor: onPick ? 'pointer' : 'default', touchAction: 'pan-y' }}
              onPointerMove={(e) => setHover(nearest(e))}
              onPointerLeave={() => setHover(null)}
              onClick={(e) => onPick?.(data[nearest(e as unknown as PointerEvent)].t)}
            >
              {ticks(max)
                .filter((v) => v >= min)
                .map((v) => (
                  <g key={v}>
                    <line x1={L} x2={w - R} y1={Y(v)} y2={Y(v)} className="grid" />
                    <text x={L - 8} y={Y(v) + 4} textAnchor="end">
                      {compact(v)}
                    </text>
                  </g>
                ))}
              {Array.from({ length: n }, (_, i) => t0 + ((t1 - t0) * i) / (n - 1)).map((t, i) => (
                <text
                  key={t}
                  x={X(t)}
                  y={height - 6}
                  textAnchor={i === 0 ? 'start' : i === n - 1 ? 'end' : 'middle'}
                >
                  {x(t)}
                </text>
              ))}
              <path
                d={`${d}L${X(t1).toFixed(1)} ${height - B}L${L} ${height - B}Z`}
                className="area"
              />
              <path d={d} className="line" />
              {mark !== undefined && mark >= t0 && mark <= t1 && (
                <line x1={X(mark)} x2={X(mark)} y1={T} y2={height - B} className="mark" />
              )}
              {at ? (
                <>
                  <line x1={X(at.t)} x2={X(at.t)} y1={T} y2={height - B} className="cross" />
                  <circle cx={X(at.t)} cy={Y(at.v)} r="5" className="dot" />
                </>
              ) : (
                <circle cx={X(t1)} cy={Y(data[data.length - 1].v)} r="4.5" className="dot" />
              )}
            </svg>
          )
        )}
        {at && !table && (
          <div
            className="tip"
            style={{
              left: Math.min(Math.max(X(at.t), 70), w - 80),
              top: Math.max(0, Y(at.v) - 52),
            }}
          >
            <b>
              {compact(at.v)} {unit}
            </b>
            <span>{x(at.t)}</span>
          </div>
        )}
      </div>
    </figure>
  )
}

export function Bars({
  rows,
  label,
  unit,
}: {
  rows: { key: string; label: ReactNode; value: number; title?: string; href?: string }[]
  label: string
  unit: string
}) {
  const max = Math.max(...rows.map((r) => r.value), 1e-9)
  return (
    <figure className="chart bars">
      <figcaption>{label}</figcaption>
      <ul>
        {rows.map((r) => (
          <li key={r.key} title={r.title ?? `${compact(r.value)} ${unit}`}>
            <span className="bar-label">{r.href ? <a href={r.href}>{r.label}</a> : r.label}</span>
            <span className="track">
              <i style={{ width: `${(100 * r.value) / max}%` }} />
            </span>
            <span className="bar-value">{compact(r.value)}</span>
          </li>
        ))}
      </ul>
    </figure>
  )
}

export function Spark({
  data,
  width = 64,
  height = 22,
}: {
  data: number[]
  width?: number
  height?: number
}) {
  const max = Math.max(...data, 0.0001)
  const pt = (v: number, i: number) =>
    `${((i / (data.length - 1)) * (width - 6) + 1).toFixed(1)} ${(height - 3 - (v / max) * (height - 6)).toFixed(1)}`
  return (
    <svg width={width} height={height} className="spark" aria-hidden="true">
      <path d={data.map((v, i) => `${i ? 'L' : 'M'}${pt(v, i)}`).join('')} className="line" />
      <circle
        cx={pt(data[data.length - 1], data.length - 1).split(' ')[0]}
        cy={pt(data[data.length - 1], data.length - 1).split(' ')[1]}
        r="2.6"
        className="dot"
      />
    </svg>
  )
}

export function Stat({
  label,
  value,
  note,
  kind,
}: {
  label: string
  value: ReactNode
  note?: ReactNode
  kind?: 'exact' | 'estimate' | 'measured'
}) {
  return (
    <div className="stat">
      <span>{label}</span>
      <b>{value}</b>
      <small>
        {kind && (
          <em className={kind}>
            {{ exact: 'Exact', estimate: 'Estimate', measured: 'Measured' }[kind]}
          </em>
        )}
        {note}
      </small>
    </div>
  )
}
