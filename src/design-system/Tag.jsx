import cx from './cx.js'

/** tone: neutral (tech stack), teal, coral, positive / critical (status, always with a word). */
export default function Tag({ tone = 'neutral', dot, live, className, children }) {
  return (
    <span className={cx('th-tag', `th-tag--${tone}`, live && 'th-tag--live', className)}>
      {(dot || live) && <span className="th-tag-dot" aria-hidden="true" />}
      {children}
    </span>
  )
}
