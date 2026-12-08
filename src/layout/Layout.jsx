import { useState } from 'react'
import { Button, Icon, NavBar } from '../design-system'
import { nav, profile, routes } from '../content.js'

function currentTheme() {
  return document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light'
}

export function Layout({ navLinks = nav.other, current, children, footer }) {
  const [theme, setTheme] = useState(currentTheme)

  function toggleTheme(next) {
    document.documentElement.setAttribute('data-theme', next)
    try {
      localStorage.setItem('theme', next)
    } catch {
      // Storage can be unavailable (private mode); the toggle still works for this visit.
    }
    setTheme(next)
  }

  return (
    <div className="page">
      <a className="skip-link label" href="#main">
        Skip to content
      </a>
      <div className="nav-sticky">
        <NavBar
          brand={profile.wordmark}
          homeHref={routes.home}
          links={navLinks}
          current={current}
          cta={nav.cta}
          theme={theme}
          onThemeToggle={toggleTheme}
        />
      </div>
      <main id="main">{children}</main>
      {footer}
    </div>
  )
}

function Social({ className = 'body-sm' }) {
  return (
    <div className="social">
      {profile.social.map((s) => (
        <a key={s.label} href={s.href} className={className} target="_blank" rel="noreferrer">
          {s.label}
        </a>
      ))}
    </div>
  )
}

function Copyright() {
  return (
    <p className="body-sm band-muted">
      © {new Date().getFullYear()} {profile.name}
    </p>
  )
}

/** Home footer: the big centred call to action on the deep band. */
export function FooterCta() {
  return (
    <footer className="th-on-deep band">
      <div className="band-inner band-cta">
        <p className="eyebrow band-eyebrow">04 — Contact</p>
        <h2 className="display-lg">Have a platform to build? Let&apos;s talk.</h2>
        <p className="lead band-muted">
          Tell me what you&apos;re building and when you need it. I&apos;ll reply with questions, not a sales pitch.
        </p>
        <div className="band-actions">
          <Button variant="accent" size="lg" icon="arrow-right" href={routes.contact}>
            Get in touch
          </Button>
          <a href={`mailto:${profile.email}`} className="label band-link">
            <Icon name="mail" size={20} />
            {profile.email}
          </a>
        </div>
      </div>
      <div className="band-inner band-base">
        <Copyright />
        <Social />
      </div>
    </footer>
  )
}

/** Case-study footer: heading and button side by side. */
export function FooterSplit() {
  return (
    <footer className="th-on-deep band band--compact">
      <div className="band-inner band-split">
        <div className="stack-3" style={{ maxWidth: 640 }}>
          <p className="eyebrow band-eyebrow">Contact</p>
          <h2 className="heading-1">Building something like this?</h2>
          <p className="lead band-muted">Tell me what you&apos;re building and when you need it.</p>
        </div>
        <Button variant="accent" size="lg" icon="arrow-right" href={routes.contact}>
          Get in touch
        </Button>
      </div>
      <div className="band-inner band-base">
        <Copyright />
        <Social />
      </div>
    </footer>
  )
}

/** Contact footer: wordmark and copyright only. */
export function FooterSlim() {
  return (
    <footer className="th-on-deep band band--slim">
      <div className="band-inner band-base">
        <a href={routes.home} className="band-wordmark">
          {profile.wordmark}
        </a>
        <Copyright />
      </div>
    </footer>
  )
}
