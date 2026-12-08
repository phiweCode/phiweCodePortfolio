import { Button, SectionHeader, Tag } from '../design-system'
import { FooterSplit, Layout } from '../layout/Layout.jsx'
import { caseStudy as cs, nav, routes } from '../content.js'

export default function CaseStudy() {
  return (
    <Layout navLinks={nav.other} current={nav.other[0].href} footer={<FooterSplit />}>
      <header className="section cs-header">
        <a href={`${routes.home}#work`} className="label back-link">
          ← All work
        </a>
        <p className="eyebrow">
          <span className="eyebrow-index">Case study</span> — {cs.eyebrow}
        </p>
        <h1 className="display-lg">{cs.title}</h1>
        <p className="lead muted measure">{cs.lead}</p>
        <dl className="facts">
          {cs.facts.map((f) => (
            <div key={f.k}>
              <dt className="meta">{f.k}</dt>
              <dd className="body">{f.v}</dd>
            </div>
          ))}
        </dl>
      </header>

      <div className="section">
        <figure className="shot" style={{ margin: 0 }}>
          {cs.screenshot ? (
            <img src={cs.screenshot} alt={cs.screenshotAlt} />
          ) : (
            <>
              <div className="shot-disc" aria-hidden="true" />
              <figcaption className="meta shot-label">Screenshot coming soon</figcaption>
            </>
          )}
        </figure>
      </div>

      <section className="section section--narrow stack-5">
        <SectionHeader index="01" eyebrow="Overview" title="What the platform does" />
        {cs.overview.map((p) => (
          <p key={p} className="body muted">
            {p}
          </p>
        ))}
      </section>

      <section className="section stack-6">
        <div className="narrow stack-5">
          <SectionHeader index="02" eyebrow="Architecture" title="Headless Wagtail, server-first Next.js" />
          <p className="body muted">{cs.architecture}</p>
        </div>
        <ol className="auto-grid pipeline">
          {cs.pipeline.map((s) => (
            <li key={s.n} className="panel">
              <span className="meta panel-index">{s.n}</span>
              <span className="label">{s.title}</span>
              <span className="body-sm muted">{s.text}</span>
            </li>
          ))}
        </ol>
        <p className="body-sm muted narrow">{cs.auth}</p>
      </section>

      <section className="section section--narrow stack-5">
        <SectionHeader index="03" eyebrow="Billing" title="Payments that can't fail silently" />
        <p className="body muted">{cs.billing}</p>
        <div className="panel callout">
          <div>
            <Tag tone="critical" dot>
              The bug
            </Tag>
          </div>
          <p className="body">
            PayFast&apos;s payment notifications were being rolled back with no error anywhere. I traced it to Django&apos;s{' '}
            <code className="code inline-code">@transaction.atomic</code> swallowing a savepoint error inside the handler.
          </p>
          <div>
            <Tag tone="positive" dot>
              Since then
            </Tag>
          </div>
          <p className="body">
            Sentry reports every unhandled exception from Django and Celery, and a{' '}
            <code className="code inline-code">before_send</code> hook scrubs sensitive PayFast fields before anything
            leaves the server.
          </p>
        </div>
      </section>

      <section className="section section--narrow stack-5">
        <SectionHeader index="04" eyebrow="Privacy" title="POPIA from the first form" />
        <p className="body muted">{cs.privacy}</p>
      </section>

      <section className="section stack-6">
        <div className="narrow">
          <SectionHeader index="05" eyebrow="Running it" title="Lessons from production" />
        </div>
        <div className="auto-grid lessons">
          {cs.lessons.map((l) => (
            <div key={l.title} className="panel callout">
              <h3 className="heading-3 panel-title">{l.title}</h3>
              <p className="body-sm muted">{l.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section section--narrow stack-5">
        <SectionHeader index="06" eyebrow="What's next" title="A redesign on a shared system" />
        <p className="body muted">{cs.next}</p>
        <div className="row-wrap">
          <Button variant="secondary" href={`${routes.home}#work`}>
            Back to all work
          </Button>
        </div>
      </section>
    </Layout>
  )
}
