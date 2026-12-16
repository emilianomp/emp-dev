import { useLang } from '@/hooks/useLang.jsx'
import SectionHeader from '@/components/SectionHeader'
import Reveal from '@/components/Reveal'
import TechTag from '@/components/TechTag'
import s from './Experience.module.css'

export default function Experience() {
  const { content } = useLang()
  const { experienceSection } = content

  return (
    <section
      id="experience"
      className={['section-pad', s.section].join(' ')}
      aria-label={experienceSection.eyebrow}
    >
      <div className="section-inner grid-12">
        <div className={s.headerCol}>
          <div className={s.sticky}>
            <SectionHeader
              eyebrow={experienceSection.eyebrow}
              title={experienceSection.title}
              subtitle={experienceSection.subtitle}
            />
          </div>
        </div>

        <ol className={s.listCol}>
          {experienceSection.items.map((job, idx) => (
            <Reveal key={job.id} as="li" delayMs={(idx % 3) * 70} className={s.item}>
              <div className={s.metaRow}>
                <time className={s.period}>{job.period}</time>
                <span className={s.location}>{job.location}</span>
                {job.current && (
                  <span className={s.badge}>{experienceSection.currentBadge}</span>
                )}
              </div>

              <div className={s.titleRow}>
                <h3 className={s.role}>{job.role}</h3>
                <span className={s.company}>{job.company}</span>
              </div>

              <p className={s.summary}>{job.summary}</p>

              <div className={s.stack}>
                {job.stack.map((tech) => (
                  <TechTag key={tech}>{tech}</TechTag>
                ))}
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
