import s from './SectionLabel.module.css'

/**
 * SectionLabel — eyebrow text with decorative line.
 * @param {boolean} light    — white/sky variant for dark backgrounds
 * @param {boolean} centered — center-aligned (hides the line)
 */
export default function SectionLabel({ children, light = false, centered = false }) {
  return (
    <p className={[s.label, light ? s.light : '', centered ? s.centered : ''].join(' ')}>
      {!centered && <span className={s.line} aria-hidden="true" />}
      {children}
    </p>
  )
}
