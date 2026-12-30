import { Fragment, memo } from 'react'
/** A ticking number or clock: figures keep one width, separators stay narrow. */
export const Digits = memo(function Digits({ text }: { text: string }) {
  return (
    <span className="digits">
      {text
        .split(/([,.:])/)
        .map((p, i) => (i % 2 ? <i key={i}>{p}</i> : <Fragment key={i}>{p}</Fragment>))}
    </span>
  )
})
