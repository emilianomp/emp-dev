import s from './TechTag.module.css'

/**
 * TechTag — pill badge for technology names.
 * @param {boolean} light — sky-on-navy variant for dark backgrounds
 */
export default function TechTag({ children, light = false }) {
  return (
    <span className={[s.tag, light ? s.light : ''].join(' ')}>
      {children}
    </span>
  )
}
