// Stroke icon set from the Thabo Portfolio design system:
// 24px grid, 1.75 stroke, round caps and joins, drawn in currentColor.
const ICONS = {
  'arrow-right': [['path', { d: 'M5 12h14' }], ['path', { d: 'M13 6l6 6-6 6' }]],
  'arrow-up-right': [['path', { d: 'M7 17L17 7' }], ['path', { d: 'M8 7h9v9' }]],
  mail: [
    ['rect', { x: '3', y: '5', width: '18', height: '14', rx: '2.5' }],
    ['path', { d: 'M3.5 7.5l8.5 6 8.5-6' }],
  ],
  sun: [
    ['circle', { cx: '12', cy: '12', r: '4' }],
    ['path', { d: 'M12 2.5v2M12 19.5v2M4.6 4.6l1.4 1.4M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4L6 18M18 6l1.4-1.4' }],
  ],
  moon: [['path', { d: 'M19.5 14.5A8 8 0 1 1 9.5 4.5a6.5 6.5 0 0 0 10 10z' }]],
  check: [['path', { d: 'M5 12.5l4.5 4.5L19 7.5' }]],
  alert: [
    ['circle', { cx: '12', cy: '12', r: '9' }],
    ['path', { d: 'M12 7.5v5.5' }],
    ['path', { d: 'M12 16.5v.01' }],
  ],
  menu: [['path', { d: 'M4 7h16M4 12h16M4 17h16' }]],
  download: [['path', { d: 'M12 4v11' }], ['path', { d: 'M7 10l5 5 5-5' }], ['path', { d: 'M5 20h14' }]],
  'map-pin': [
    ['path', { d: 'M12 21s-7-6.1-7-11a7 7 0 0 1 14 0c0 4.9-7 11-7 11z' }],
    ['circle', { cx: '12', cy: '10', r: '2.5' }],
  ],
}

export default function Icon({ name, size = 20, label, className }) {
  const parts = ICONS[name]
  if (!parts) return null
  const a11y = label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': 'true', focusable: 'false' }
  return (
    <svg
      className={['th-icon', className].filter(Boolean).join(' ')}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...a11y}
    >
      {parts.map(([Tag, attrs], i) => (
        <Tag key={i} {...attrs} />
      ))}
    </svg>
  )
}
