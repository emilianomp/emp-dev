import { useLang } from '@/hooks/useLang.jsx'
import SectionHeader from '@/components/SectionHeader'
import Reveal from '@/components/Reveal'
import s from './About.module.css'

export default function About() {
  const { content } = useLang()
  const { aboutSection } = content

  return (
    <section
      id="about"
      className={['section-pad', s.section].join(' ')}
      aria-label={aboutSection.eyebrow}
    >
      <div className="section-inner">
        <SectionHeader
          eyebrow={aboutSection.eyebrow}
          title={aboutSection.title}
          subtitle={aboutSection.subtitle}
        />

        <div className="grid-12">
          <Reveal className={s.approachCol}>
            <p className={s.body}>{aboutSection.body}</p>
            <blockquote className={s.quote}>“{aboutSection.quote}”</blockquote>
          </Reveal>

          <Reveal delayMs={70} className={s.credentialsCol}>
            <div className={s.block}>
              <h3 className={s.blockTitle}>{aboutSection.educationTitle}</h3>
              <ul className={s.eduList}>
                {aboutSection.education.map((edu) => (
                  <li key={edu.degree} className={s.eduItem}>
                    <div>
                      <p className={s.eduDegree}>{edu.degree}</p>
                      <p className={s.eduInst}>{edu.institution}</p>
                    </div>
                    <span className={s.eduYear}>{edu.year}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className={s.block}>
              <h3 className={s.blockTitle}>{aboutSection.languagesTitle}</h3>
              <ul className={s.langList}>
                {aboutSection.languages.map((l) => (
                  <li key={l.name} className={s.langItem}>
                    <span className={s.langName}>{l.name}</span>
                    <span className={s.langLevel}>{l.level}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
