import type { ReactNode } from 'react'

const P: Record<string, ReactNode> = {
  home: <path d="M3.5 10.5 12 3.5l8.5 7V20a.8.8 0 0 1-.8.8H15v-6H9v6H4.3a.8.8 0 0 1-.8-.8Z" />,
  explore: (
    <>
      <circle cx="12" cy="12" r="8.8" />
      <path d="m15.6 8.4-2 5.2-5.2 2 2-5.2Z" />
    </>
  ),
  people: (
    <>
      <circle cx="9" cy="8.2" r="3.6" />
      <path d="M2.6 20c.4-4 3-6 6.4-6s6 2 6.4 6M15.6 4.9a3.6 3.6 0 0 1 0 6.6M17.6 14.4c2.3.7 3.6 2.6 3.9 5.6" />
    </>
  ),
  trending: (
    <path d="M12 3c.6 3.6 5.8 5.6 5.8 11A5.8 5.8 0 0 1 12 20.8 5.8 5.8 0 0 1 6.2 15c0-2.4 1.2-4 2.4-5.2.2 1.6 1 2.4 1.8 2.6C10 9 10.200 5.400 12 3Z" />
  ),
  map: (
    <>
      <circle cx="12" cy="12" r="8.8" />
      <path d="M3.200 12h17.600M12 3.200c3 3 3 14.600 0 17.600M12 3.200c-3 3-3 14.600 0 17.600" />
    </>
  ),
  stats: <path d="M4 20.500V11M10 20.500V4M16 20.500v-7M21 20.500H3" />,
  time: (
    <>
      <circle cx="12" cy="12" r="8.800" />
      <path d="M12 7v5.300l3.500 2" />
    </>
  ),
  saved: <path d="M6 3.500h12v17l-6-4.300-6 4.300Z" />,
  random: (
    <>
      <rect x="4" y="4" width="16" height="16" rx="3.500" />
      <path
        d="M8.500 8.500h.01M15.500 8.500h.01M12 12h.01M8.500 15.500h.01M15.500 15.500h.01"
        strokeWidth="2.600"
      />
    </>
  ),
  search: (
    <>
      <circle cx="10.800" cy="10.800" r="6.300" />
      <path d="m15.600 15.600 5 5" />
    </>
  ),
  play: <path d="M7 4.500v15l12.500-7.500Z" fill="currentColor" />,
  pause: <path d="M8 5v14M16 5v14" strokeWidth="3.200" />,
  share: <path d="M12 15V3.800M7.800 7.600 12 3.500l4.200 4.100M5 12.500V20h14v-7.500" />,
  comment: (
    <path d="M20.500 11.500c0 4.400-3.800 7.500-8.500 7.500-1 0-2-.2-2.900-.4L4.500 20.500l1-3.900c-1.300-1.300-2-3-2-5.100C3.500 7.100 7.300 4 12 4s8.500 3.100 8.500 7.500Z" />
  ),
  pin: (
    <>
      <path d="M12 21c4.500-4.700 6.700-8 6.700-11A6.700 6.700 0 0 0 5.300 10c0 3 2.200 6.300 6.700 11Z" />
      <circle cx="12" cy="10" r="2.300" />
    </>
  ),
  work: <path d="M3.500 8h17v11.500h-17ZM9 8V5h6v3M3.500 13h17" />,
  study: (
    <path d="M12 5 2.500 9.500 12 14l9.500-4.500ZM6.500 11.800V17c3 2.300 8 2.300 11 0v-5.200" />
  ),
  heart: (
    <path d="M12 20C6 15.700 3.500 12.600 3.500 9.200A4.600 4.600 0 0 1 12 6.800a4.600 4.600 0 0 1 8.500 2.400c0 3.400-2.500 6.500-8.500 10.800Z" />
  ),
  cake: (
    <path d="M4 20.500v-7.300h16v7.300ZM4 16.500c2.700 2 5.300-2 8 0s5.300-2 8 0M8 13V9.500M12 13V9.500M16 13V9.500M8 6.500v.01M12 6.500v.01M16 6.500v.01M2.500 20.500h19" />
  ),
  close: <path d="m6 6 12 12M18 6 6 18" />,
  more: <path d="M5 12h.01M12 12h.01M19 12h.01" strokeWidth="3" />,
  left: <path d="m14.500 5-7 7 7 7" />,
  right: <path d="m9.500 5 7 7-7 7" />,
  photo: (
    <>
      <rect x="3.500" y="5" width="17" height="14" rx="2" />
      <path d="m4 16.500 5-5 4 4 2.500-2.500 4.500 4.500" />
      <circle cx="15.500" cy="9.300" r="1.300" />
    </>
  ),
  info: (
    <>
      <circle cx="12" cy="12" r="8.800" />
      <path d="M12 11v5.500M12 7.700v.01" />
    </>
  ),
  star: (
    <path d="m12 3.500 2.600 5.400 5.900.8-4.300 4.100 1 5.900-5.200-2.800-5.200 2.800 1-5.900L3.500 9.700l5.900-.8Z" />
  ),
  paw: (
    <path d="M12 12.500c2.600 0 5 2.800 5 5 0 1.700-1.300 2.500-2.700 2.500-1 0-1.500-.4-2.300-.4s-1.300.4-2.300.4C8.300 20 7 19.200 7 17.500c0-2.200 2.400-5 5-5ZM5 11v.01M9 6.500v.01M15 6.500v.01M19 11v.01" />
  ),
  flag: <path d="M5.500 21V4M5.500 4.500h12l-2.500 4 2.500 4h-12" />,
  check: <path d="m4.500 12.500 5 5 10-11" />,
}

export function Icon({ name, size = 20 }: { name: string; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {P[name] ?? P.info}
    </svg>
  )
}

export const REACTION_NAMES = ['Like', 'Love', 'Laughter', 'Surprise', 'Sadness', 'Anger']
const FACE = ['#1d7a73', '#c93f4d', '#f2b233', '#f2b233', '#6d93b8', '#d9682f']
/** Six small faces, drawn rather than borrowed from an emoji font. */
export function ReactionIcon({ type, size = 18 }: { type: number; size?: number }) {
  const ink = type < 2 ? '#fff' : '#3a2412'
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 20 20"
      role="img"
      aria-label={REACTION_NAMES[type]}
    >
      <circle cx="10" cy="10" r="10" fill={FACE[type]} />
      {type === 0 && (
        <path
          d="M5.300 9.300h1.900v5.400H5.300ZM8 9.300l2.300-4.300c1.200 0 1.600.9 1.300 2l-.4 1.600h2.700c.9 0 1.400.7 1.200 1.500l-.9 3.600c-.2.700-.7 1.100-1.400 1.100H8Z"
          fill={ink}
        />
      )}
      {type === 1 && (
        <path
          d="M10 15.200C6.400 12.600 5 10.900 5 8.900A2.600 2.600 0 0 1 10 7.600a2.600 2.600 0 0 1 5 1.300c0 2-1.400 3.700-5 6.300Z"
          fill={ink}
        />
      )}
      {type === 2 && (
        <>
          <path
            d="M5 7.800q1.300-1.700 2.700 0M12.300 7.800q1.300-1.700 2.700 0"
            stroke={ink}
            strokeWidth="1.300"
            fill="none"
            strokeLinecap="round"
          />
          <path d="M5.300 10.300h9.400a4.700 4.700 0 0 1-9.400 0Z" fill={ink} />
        </>
      )}
      {type === 3 && (
        <>
          <circle cx="6.900" cy="7.700" r="1.200" fill={ink} />
          <circle cx="13.100" cy="7.700" r="1.200" fill={ink} />
          <ellipse cx="10" cy="13" rx="2.200" ry="2.900" fill={ink} />
        </>
      )}
      {type === 4 && (
        <>
          <circle cx="6.900" cy="8.500" r="1.100" fill={ink} />
          <circle cx="13.100" cy="8.500" r="1.100" fill={ink} />
          <path
            d="M6.600 14.300q3.400-2.600 6.800 0"
            stroke={ink}
            strokeWidth="1.300"
            fill="none"
            strokeLinecap="round"
          />
          <path d="M14 10.300q1.700 2.200 0 3-1.700-.8 0-3Z" fill="#fff" />
        </>
      )}
      {type === 5 && (
        <>
          <path
            d="m5.200 6.700 3 1.300M14.800 6.700l-3 1.300"
            stroke={ink}
            strokeWidth="1.300"
            strokeLinecap="round"
          />
          <circle cx="7.200" cy="9.300" r="1" fill={ink} />
          <circle cx="12.800" cy="9.300" r="1" fill={ink} />
          <path
            d="M7 14q3-2.200 6 0"
            stroke={ink}
            strokeWidth="1.300"
            fill="none"
            strokeLinecap="round"
          />
        </>
      )}
    </svg>
  )
}

export function Logo({ size = 30 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="4 4 24 24" aria-hidden="true">
      <circle
        cx="16"
        cy="16"
        r="9.500"
        fill="none"
        stroke="#fff"
        strokeWidth="2.600"
        strokeDasharray="44 16"
        strokeLinecap="round"
        transform="rotate(28 16 16)"
      />
      <circle cx="16" cy="13.600" r="3.400" fill="#f2b233" />
      <path
        d="M9.800 21.500a6.600 6.600 0 0 1 12.400 0"
        fill="none"
        stroke="#f2b233"
        strokeWidth="2.600"
        strokeLinecap="round"
      />
    </svg>
  )
}
