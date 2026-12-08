import { useState } from 'react'
import Button from './Button.jsx'
import Icon from './Icon.jsx'
import cx from './cx.js'

export default function NavBar({ brand = 'Thabo', homeHref = '/', links = [], current, cta, theme, onThemeToggle, className }) {
  const [open, setOpen] = useState(false)
  const isDark = theme === 'dark'

  return (
    <header className={cx('th-nav', open && 'th-nav--open', className)}>
      <div className="th-nav-inner">
        <a className="th-nav-brand" href={homeHref}>
          {brand}
        </a>
        <nav className="th-nav-links" aria-label="Main">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="th-nav-link" aria-current={l.href === current ? 'page' : undefined}>
              {l.label}
            </a>
          ))}
        </nav>
        <div className="th-nav-actions">
          <button
            type="button"
            className="th-icon-btn"
            onClick={() => onThemeToggle?.(isDark ? 'light' : 'dark')}
            aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
          >
            <Icon name={isDark ? 'sun' : 'moon'} size={20} />
          </button>
          {cta && (
            <Button variant="accent" size="sm" href={cta.href} className="th-nav-cta">
              {cta.label}
            </Button>
          )}
          <button
            type="button"
            className="th-icon-btn th-nav-menu"
            aria-expanded={open ? 'true' : 'false'}
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen(!open)}
          >
            <Icon name="menu" size={20} />
          </button>
        </div>
      </div>
      {open && (
        <nav className="th-nav-sheet" aria-label="Main">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="th-nav-sheet-link"
              aria-current={l.href === current ? 'page' : undefined}
              onClick={() => setOpen(false)}
            >
              {l.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  )
}
