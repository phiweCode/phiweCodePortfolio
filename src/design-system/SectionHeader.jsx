import Icon from './Icon.jsx'
import cx from './cx.js'

export default function SectionHeader({ index, eyebrow, title, lead, action, align, as: Heading = 'h2', className }) {
  return (
    <div className={cx('th-sh', align === 'center' && 'th-sh--center', className)}>
      {(index || eyebrow) && (
        <p className="th-sh-eyebrow">
          {index && <span className="th-sh-index">{index}</span>}
          {index && eyebrow && (
            <span className="th-sh-sep" aria-hidden="true">
              —
            </span>
          )}
          {eyebrow && <span>{eyebrow}</span>}
        </p>
      )}
      <div className="th-sh-row">
        <Heading className="th-sh-title">{title}</Heading>
        {action && (
          <a className="th-link" href={action.href}>
            {action.label}
            <Icon name="arrow-right" size={16} />
          </a>
        )}
      </div>
      {lead && <p className="th-sh-lead">{lead}</p>}
    </div>
  )
}
