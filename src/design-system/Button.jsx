import Icon from './Icon.jsx'
import cx from './cx.js'

/**
 * variant: primary (teal), accent (coral, once per viewport), secondary (outlined), ghost (teal text).
 * size: sm 36px, md 44px, lg 52px. Pass href to render a link.
 */
export default function Button({
  variant = 'primary',
  size = 'md',
  icon,
  iconStart,
  fullWidth,
  className,
  children,
  href,
  ...rest
}) {
  const classes = cx('th-btn', `th-btn--${variant}`, `th-btn--${size}`, fullWidth && 'th-btn--full', className)
  const iconSize = size === 'sm' ? 16 : 20
  const content = (
    <>
      {iconStart && <Icon name={iconStart} size={iconSize} className="th-btn-icon th-btn-icon--start" />}
      <span className="th-btn-label">{children}</span>
      {icon && <Icon name={icon} size={iconSize} className={`th-btn-icon th-btn-icon--${icon}`} />}
    </>
  )
  if (href) {
    return (
      <a href={href} className={classes} {...rest}>
        {content}
      </a>
    )
  }
  return (
    <button type="button" className={classes} {...rest}>
      {content}
    </button>
  )
}
