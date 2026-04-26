import { useLang } from '@/hooks/useLang.jsx'
import RevealBox from '@/components/RevealBox'
import SectionLabel from '@/components/SectionLabel'
import AnimatedTitle from '@/components/AnimatedTitle'
import TechTag from '@/components/TechTag'
import s from './Experience.module.css'

export default function Experience() {
  const { content } = useLang()
  const { experience, ui } = content

  return (
    <section id="experience" className={s.section} aria-label={ui?.expTitle}>
      <div className="section-inner">
        <RevealBox><SectionLabel>{ui?.expLabel || 'Career'}</SectionLabel></RevealBox>
        <AnimatedTitle as="h2" lines={[ui?.expTitle || 'Work experience']} className={s.heading} />
        <ol className={s.list}>
          {experience.map((job, i) => (
            <RevealBox key={job.id} delay={(i % 3) * 0.07}>
              <li className={s.item}>
                <div className={s.timelineDot} aria-hidden="true" />
                <div className={s.meta}>
                  <time className={s.period}>{job.period}</time>
                  <p className={s.company}>{job.company}</p>
                  <p className={s.location}>{job.location}</p>
                  {job.current && (
                    <span className={s.badge}>{ui?.currentBadge || 'Current'}</span>
                  )}
                </div>
                <div className={s.content}>
                  <h3 className={s.role}>{job.role}</h3>
                  <p className={s.desc}>{job.description}</p>
                  <div className={s.stack}>
                    {job.stack.map((t) => <TechTag key={t}>{t}</TechTag>)}
                  </div>
                </div>
              </li>
            </RevealBox>
          ))}
        </ol>
      </div>
    </section>
  )
}
