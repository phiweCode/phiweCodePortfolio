import Tag from './Tag.jsx'
import cx from './cx.js'

export default function ExperienceItem({ role, org, period, current, summary, tags = [], className }) {
  return (
    <article className={cx('th-exp', className)}>
      <div className="th-exp-period">
        {period && <span>{period}</span>}
        {current && (
          <Tag tone="positive" dot>
            Current
          </Tag>
        )}
      </div>
      <div className="th-exp-main">
        <h3 className="th-exp-role">{role}</h3>
        {org && <p className="th-exp-org">{org}</p>}
        {summary && <p className="th-exp-summary">{summary}</p>}
        {tags.length > 0 && (
          <div className="th-exp-tags">
            {tags.map((t) => (
              <Tag key={t}>{t}</Tag>
            ))}
          </div>
        )}
      </div>
    </article>
  )
}
