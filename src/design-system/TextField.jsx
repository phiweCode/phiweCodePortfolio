import { useId } from 'react'
import Icon from './Icon.jsx'
import cx from './cx.js'

export default function TextField({ label, hint, error, multiline, optional, className, id, ...rest }) {
  const autoId = useId()
  const fieldId = id || autoId
  const hintId = `${fieldId}-hint`
  const errId = `${fieldId}-error`
  const describedBy = [hint && !error ? hintId : null, error ? errId : null].filter(Boolean).join(' ') || undefined
  const Control = multiline ? 'textarea' : 'input'

  return (
    <div className={cx('th-field', error && 'th-field--error', className)}>
      <label className="th-field-label" htmlFor={fieldId}>
        {label}
        {optional && <span className="th-field-optional">Optional</span>}
      </label>
      <Control
        id={fieldId}
        className={cx('th-input', multiline && 'th-input--multi')}
        aria-invalid={error ? 'true' : undefined}
        aria-describedby={describedBy}
        {...(multiline ? {} : { type: 'text' })}
        {...rest}
      />
      {hint && !error && (
        <p id={hintId} className="th-field-hint">
          {hint}
        </p>
      )}
      {error && (
        <p id={errId} className="th-field-error">
          <Icon name="alert" size={16} />
          <span>{error}</span>
        </p>
      )}
    </div>
  )
}
