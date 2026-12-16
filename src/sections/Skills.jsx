import { useLang } from '@/hooks/useLang.jsx'
import SectionHeader from '@/components/SectionHeader'
import Reveal from '@/components/Reveal'
import s from './Skills.module.css'

export default function Skills() {
  const { content } = useLang()
  const { skillsSection } = content

  return (
    <section
      id="skills"
      className={['section-pad', s.section].join(' ')}
      aria-label={skillsSection.eyebrow}
    >
      <div className="section-inner">
        <SectionHeader
          eyebrow={skillsSection.eyebrow}
          title={skillsSection.title}
          subtitle={skillsSection.subtitle}
        />

        <div className="grid-12">
          {skillsSection.groups.map((group, idx) => (
            <Reveal key={group.id} delayMs={idx * 70} className={s.card}>
              <h3 className={s.category}>{group.category}</h3>
              <ul className={s.list}>
                {group.items.map((item) => (
                  <li key={item} className={s.item}>
                    <span className={s.bullet} aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
