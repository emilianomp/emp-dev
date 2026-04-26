import { useState } from 'react'
import { AnimatePresence } from 'motion/react'
import { useLang } from '@/hooks/useLang.jsx'
import RevealBox from '@/components/RevealBox'
import SectionLabel from '@/components/SectionLabel'
import AnimatedTitle from '@/components/AnimatedTitle'
import TechTag from '@/components/TechTag'
import s from './Projects.module.css'

export default function Projects() {
  const { content } = useLang()
  const { projects, ui } = content
  const [showAll, setShowAll] = useState(false)

  const featured = projects.filter((p) => p.featured)
  const visible  = showAll ? projects : featured
  const hiddenCount = projects.length - featured.length

  const moreLabel = (ui?.projShowMore || 'Show {n} more project{s}')
    .replace('{n}', hiddenCount)
    .replace('{s}', hiddenCount > 1 ? 's' : '')

  return (
    <section id="projects" className={s.section} aria-label={ui?.projTitle}>
      <div className="section-inner">
        <RevealBox><SectionLabel>{ui?.projLabel || 'Portfolio'}</SectionLabel></RevealBox>
        <AnimatedTitle as="h2" lines={[ui?.projTitle || 'Featured projects']} className={s.heading} />

        <div className={s.grid}>
          <AnimatePresence>
            {visible.map((project, i) => (
              <RevealBox key={project.id} direction="scale" delay={(i % 3) * 0.09} amount={0.1}>
                <article className={s.card}>
                  <p className={s.type}>{project.type}</p>
                  <h3 className={s.title}>{project.title}</h3>
                  <p className={s.desc}>{project.description}</p>

                  {/* Tech stack */}
                  <div className={s.stack}>
                    {project.stack.map((t) => <TechTag key={t}>{t}</TechTag>)}
                  </div>

                  {/* Footer: ver proyecto + code */}
                  <div className={s.footer}>
                    <a
                      href={project.url || '#'}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={s.viewBtn}
                    >
                      <span>{ui?.projView || 'Ver proyecto'}</span>
                      <span className={s.viewArrow} aria-hidden="true">↗</span>
                    </a>

                    {project.repo && project.repo !== '#' && (
                      <a
                        href={project.repo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={s.linkGhost}
                      >
                        {ui?.projCode || 'Código'}
                      </a>
                    )}
                  </div>
                </article>
              </RevealBox>
            ))}
          </AnimatePresence>
        </div>

        {!showAll && hiddenCount > 0 && (
          <RevealBox>
            <div className={s.moreWrap}>
              <button className={s.moreBtn} onClick={() => setShowAll(true)}>
                {moreLabel}
              </button>
            </div>
          </RevealBox>
        )}
      </div>
    </section>
  )
}
