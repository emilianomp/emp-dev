import { useLang } from '@/hooks/useLang.jsx'
import RevealBox from '@/components/RevealBox'
import SectionLabel from '@/components/SectionLabel'
import AnimatedTitle from '@/components/AnimatedTitle'
import s from './Skills.module.css'

export default function Skills() {
  const { content } = useLang()
  const { skills, ui } = content

  return (
    <section id="skills" className={s.section} aria-label={ui?.skillsTitle}>
      <div className="section-inner">
        <RevealBox><SectionLabel light>{ui?.skillsLabel || 'Technical stack'}</SectionLabel></RevealBox>
        <AnimatedTitle as="h2" lines={[ui?.skillsTitle || 'Tools I master']} light className={s.heading} />
        <div className={s.grid} role="list">
          {skills.map((group, i) => (
            <RevealBox key={group.id} direction="scale" delay={i * 0.09} amount={0.1}>
              <article className={s.card} role="listitem">
                <h3 className={s.category}>{group.category}</h3>
                <ul className={s.items}>
                  {group.items.map((item) => (
                    <li key={item} className={s.item}>
                      <span className={s.dot} aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            </RevealBox>
          ))}
        </div>
      </div>
    </section>
  )
}
