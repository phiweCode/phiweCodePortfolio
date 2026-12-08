import { useState } from 'react'
import { Button, Icon, TextField } from '../design-system'
import { FooterSlim, Layout } from '../layout/Layout.jsx'
import { contact, nav, profile } from '../content.js'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validate(values) {
  const errors = {}
  if (!values.name.trim()) errors.name = 'Enter your name.'
  if (!EMAIL_RE.test(values.email.trim())) errors.email = 'Enter an email address like name@example.com.'
  if (!values.message.trim()) errors.message = "Tell me a little about what you're building."
  return errors
}

// GitHub Pages can't run a server, so the form hands a ready-written email to the visitor's mail app.
function mailtoFor(values) {
  const subject = `Project enquiry from ${values.name.trim()}`
  const lines = [values.message.trim(), '', `Name: ${values.name.trim()}`, `Email: ${values.email.trim()}`]
  if (values.budget.trim()) lines.push(`Budget range: ${values.budget.trim()}`)
  return `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\n'))}`
}

const EMPTY = { name: '', email: '', message: '', budget: '' }

export default function Contact() {
  const [values, setValues] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  const field = (key) => ({
    name: key,
    value: values[key],
    error: errors[key],
    onChange: (e) => {
      setValues((v) => ({ ...v, [key]: e.target.value }))
      if (errors[key]) setErrors((er) => ({ ...er, [key]: undefined }))
    },
  })

  function onSubmit(e) {
    e.preventDefault()
    const found = validate(values)
    setErrors(found)
    const firstInvalid = Object.keys(found)[0]
    if (firstInvalid) {
      e.currentTarget.elements.namedItem(firstInvalid)?.focus()
      return
    }
    window.location.href = mailtoFor(values)
    setSent(true)
  }

  return (
    <Layout navLinks={nav.other} current={nav.cta.href} footer={<FooterSlim />}>
      <div className="section contact">
        <div className="contact-copy">
          <div className="stack-4">
            <p className="eyebrow">
              <span className="eyebrow-index">04</span> — Contact
            </p>
            <h1 className="display-lg">Tell me about your project</h1>
            <p className="lead muted">
              A few lines on what you&apos;re building and when you need it is plenty. I&apos;ll reply with questions,
              not a sales pitch.
            </p>
          </div>

          <div className="stack-3">
            <a href={`mailto:${profile.email}`} className="label contact-line">
              <Icon name="mail" size={20} />
              {profile.email}
            </a>
            <p className="body contact-line contact-line--plain">
              <Icon name="map-pin" size={20} />
              {profile.location} · working remotely
            </p>
            <div className="social">
              {profile.social.map((s) => (
                <a key={s.label} href={s.href} className="label" target="_blank" rel="noreferrer">
                  {s.label}
                </a>
              ))}
            </div>
          </div>

          <div className="steps">
            <h2 className="meta muted">What happens next</h2>
            {contact.steps.map((s) => (
              <div key={s.n} className="step">
                <span className="meta step-n">{s.n}</span>
                <span className="stack-1">
                  <span className="label step-title">{s.title}</span>
                  <span className="body-sm muted">{s.text}</span>
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="form-card">
          {sent ? (
            <div className="sent" role="status">
              <div className="sent-badge">
                <Icon name="check" size={28} />
              </div>
              <h2 className="heading-2">Your message is ready</h2>
              <p className="body muted">
                Your email app should have opened with the message written. Press send there and I&apos;ll reply by
                email with my first questions. If nothing opened, write to{' '}
                <a href={`mailto:${profile.email}`}>{profile.email}</a>.
              </p>
              <Button
                variant="ghost"
                onClick={() => {
                  setValues(EMPTY)
                  setSent(false)
                }}
              >
                Write another message
              </Button>
            </div>
          ) : (
            <form className="form" noValidate onSubmit={onSubmit}>
              <TextField label="Your name" autoComplete="name" placeholder="Jane Dlamini" {...field('name')} />
              <TextField
                label="Your email"
                type="email"
                autoComplete="email"
                placeholder="name@example.com"
                {...field('email')}
              />
              <TextField
                label="What are you building?"
                multiline
                hint="What it should do, who it's for, and when you need it."
                {...field('message')}
              />
              <TextField label="Budget range" optional placeholder="A rough range is fine" {...field('budget')} />
              <div className="form-foot">
                <Button type="submit" variant="primary" size="lg" icon="arrow-right" fullWidth>
                  Send message
                </Button>
                <p className="body-sm muted">
                  This opens your email app with the message ready. I&apos;ll only use your details to reply to you.
                </p>
              </div>
            </form>
          )}
        </div>
      </div>
    </Layout>
  )
}
