import Reveal from '@/components/Reveal'
import s from './SectionHeader.module.css'

/**
 * SectionHeader — Profound pattern: eyebrow + affirmative headline + 1 support line.
 */
export default function SectionHeader({ eyebrow, title, subtitle, align = 'left' }) {
  return (
    <Reveal className={[s.header, align === 'center' ? s.center : ''].filter(Boolean).join(' ')}>
      <p className={s.eyebrow}>
        <span className={s.dot} aria-hidden="true" />
        <span>{eyebrow}</span>
      </p>
      <h2 className={s.title}>{title}</h2>
      {subtitle && <p className={s.subtitle}>{subtitle}</p>}
    </Reveal>
  )
}
