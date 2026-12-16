import { useLang } from '@/hooks/useLang.jsx'
import SectionHeader from '@/components/SectionHeader'
import Reveal from '@/components/Reveal'
import TechTag from '@/components/TechTag'
import s from './Projects.module.css'

export default function Projects() {
  const { content } = useLang()
  const { projectsSection } = content
  const { labels, items } = projectsSection

  return (
    <section id="projects" className={['section-pad', s.section].join(' ')} aria-label={projectsSection.eyebrow}>
      <div className="section-inner">
        <SectionHeader
          eyebrow={projectsSection.eyebrow}
          title={projectsSection.title}
          subtitle={projectsSection.subtitle}
        />

        <div className={s.list}>
          {items.map((project, idx) => (
            <Reveal key={project.id} delayMs={idx * 70}>
              <article className={[s.card, 'grid-12'].join(' ')}>
                <div className={s.metaCol}>
                  <div>
                    <p className={s.type}>{project.type}</p>
                    <h3 className={s.title}>{project.title}</h3>
                  </div>

                  <div className={s.metricBlock}>
                    <p className={s.metricValue}>{project.metricValue}</p>
                    <p className={s.metricLabel}>{project.metricLabel}</p>
                  </div>

                  <div className={s.stack}>
                    {project.stack.map((tech) => (
                      <TechTag key={tech}>{tech}</TechTag>
                    ))}
                  </div>
                </div>

                <div className={s.detailCol}>
                  <dl className={s.caseGrid}>
                    <div className={s.caseItem}>
                      <dt className={s.caseLabel}>{labels.problem}</dt>
                      <dd className={s.caseText}>{project.problem}</dd>
                    </div>
                    <div className={s.caseItem}>
                      <dt className={s.caseLabel}>{labels.role}</dt>
                      <dd className={s.caseText}>{project.role}</dd>
                    </div>
                    <div className={s.caseItem}>
                      <dt className={s.caseLabel}>{labels.decisions}</dt>
                      <dd className={s.caseText}>{project.decisions}</dd>
                    </div>
                    <div className={s.caseItem}>
                      <dt className={s.caseLabel}>{labels.result}</dt>
                      <dd className={s.caseText}>{project.result}</dd>
                    </div>
                  </dl>

                  <div className={s.footer}>
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={s.liveLink}
                    >
                      <span>{labels.live}</span>
                      <span className={s.arrow} aria-hidden="true">↗</span>
                    </a>
                    <span className={s.hoverCue} aria-hidden="true">
                      {project.url.replace(/^https?:\/\//, '').replace(/\/$/, '')}
                    </span>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
