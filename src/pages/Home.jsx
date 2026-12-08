import { Button, ExperienceItem, Icon, ProjectCard, SectionHeader, Tag } from '../design-system'
import { FooterCta, Layout } from '../layout/Layout.jsx'
import { home, nav, profile } from '../content.js'

const DOTS = Array.from({ length: 15 }, (_, i) => i)

export default function Home() {
  const { featured, more } = home.projects
  return (
    <Layout navLinks={nav.home} footer={<FooterCta />}>
      <section className="section hero">
        <div className="hero-copy">
          <p className="eyebrow">
            <span className="eyebrow-index">{home.eyebrow}</span> — {home.eyebrowPlace}
          </p>
          <h1 className="display-xl">{home.title}</h1>
          <p className="lead muted measure">{home.lead}</p>
          <div className="row-wrap hero-actions">
            <Button variant="primary" size="lg" icon="arrow-right" href="#work">
              View my work
            </Button>
            {profile.cvUrl && (
              <Button variant="secondary" size="lg" iconStart="download" href={profile.cvUrl} download>
                Download CV
              </Button>
            )}
          </div>
        </div>

        <aside className="now-card" aria-labelledby="now-title">
          <div className="now-art" aria-hidden="true">
            <div className="now-disc" />
            <div className="now-dots">
              {DOTS.map((d) => (
                <span key={d} />
              ))}
            </div>
          </div>
          <div className="now-body">
            <h2 id="now-title" className="eyebrow">
              Now
            </h2>
            {home.now.map((text) => (
              <div key={text} className="now-item">
                <Icon name="arrow-right" size={16} />
                <p className="body-sm">{text}</p>
              </div>
            ))}
          </div>
        </aside>
      </section>

      <section className="section" aria-label="Tools I work with">
        <div className="stack-strip">
          <p className="meta muted">Tools I work with</p>
          <div className="stack-tags">
            {home.stack.map((t) => (
              <Tag key={t}>{t}</Tag>
            ))}
          </div>
        </div>
      </section>

      <section id="work" className="section stack-6">
        <SectionHeader
          index="01"
          eyebrow="Selected work"
          title="Projects I've built"
          lead="What each one does for the people who use it, what I did on it, and how it was put together."
        />
        <ProjectCard featured {...featured} />
        {/* A lone card uses the side-by-side layout rather than stretching a 16:10 cover across the page. */}
        {more.length === 1 ? (
          <ProjectCard featured {...more[0]} />
        ) : (
          <div className="project-grid">
            {more.map((p) => (
              <ProjectCard key={p.title} {...p} />
            ))}
          </div>
        )}
      </section>

      <section id="about" className="section about">
        <div className="about-copy stack-5">
          <SectionHeader index="02" eyebrow="About" title="From database to deploy" />
          {home.about.map((p) => (
            <p key={p} className="body muted measure">
              {p}
            </p>
          ))}
        </div>
        <div className="about-grid auto-grid">
          {home.principles.map((p) => (
            <div key={p.n} className="panel">
              <p className="meta panel-index">{p.n}</p>
              <h3 className="heading-3 panel-title">{p.title}</h3>
              <p className="body-sm muted">{p.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="experience" className="section stack-6">
        <SectionHeader index="03" eyebrow="Experience" title="Where I've been working" />
        <div className="exp-list">
          {home.experience.map((e) => (
            <ExperienceItem key={`${e.org}-${e.role}`} {...e} />
          ))}
        </div>
      </section>
    </Layout>
  )
}
