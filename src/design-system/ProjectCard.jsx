import Icon from './Icon.jsx'
import Tag from './Tag.jsx'
import cx from './cx.js'

export default function ProjectCard({
  title,
  summary,
  role,
  year,
  tags = [],
  href,
  cta = 'View case study',
  image,
  imageAlt = '',
  tone = 'teal',
  coverTitle,
  featured,
  className,
}) {
  const media = image ? (
    <div className="th-card-media">
      <img src={image} alt={imageAlt} loading="lazy" />
    </div>
  ) : (
    <div className={cx('th-card-media', 'th-card-cover', `th-card-cover--${tone}`)} aria-hidden="true">
      <span className="th-card-cover-title">{coverTitle || title}</span>
    </div>
  )
  const meta = [role, year].filter(Boolean).join(' · ')
  const body = (
    <div className="th-card-body">
      {meta && <p className="th-card-meta">{meta}</p>}
      <h3 className="th-card-title">{title}</h3>
      {summary && <p className="th-card-summary">{summary}</p>}
      {tags.length > 0 && (
        <div className="th-card-tags">
          {tags.map((t) => (
            <Tag key={t}>{t}</Tag>
          ))}
        </div>
      )}
      {href && (
        <span className="th-card-cta">
          {cta}
          <Icon name="arrow-up-right" size={16} />
        </span>
      )}
    </div>
  )
  const classes = cx('th-card', featured && 'th-card--featured', href && 'th-card--link', className)
  if (href) {
    return (
      <a className={classes} href={href}>
        {media}
        {body}
      </a>
    )
  }
  return (
    <article className={classes}>
      {media}
      {body}
    </article>
  )
}
