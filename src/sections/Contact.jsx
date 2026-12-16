import { useLang } from '@/hooks/useLang.jsx'
import SectionHeader from '@/components/SectionHeader'
import Reveal from '@/components/Reveal'
import s from './Contact.module.css'

export default function Contact() {
  const { content } = useLang()
  const { person, contactSection } = content

  return (
    <section
      id="contact"
      className={['section-pad', s.section].join(' ')}
      aria-label={contactSection.eyebrow}
    >
      <div className="section-inner">
        <div className={s.inner}>
          <SectionHeader
            eyebrow={contactSection.eyebrow}
            title={contactSection.title}
            subtitle={contactSection.subtitle}
            align="center"
          />

          <Reveal className={s.actions}>
            <a href={`mailto:${person.email}`} className={s.primaryBtn}>
              <span>{contactSection.emailLabel}</span>
              <span aria-hidden="true">→</span>
            </a>

            <a
              href={person.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className={s.secondaryBtn}
            >
              {contactSection.linkedinLabel} ↗
            </a>

            <a
              href={person.github}
              target="_blank"
              rel="noopener noreferrer"
              className={s.secondaryBtn}
            >
              {contactSection.githubLabel} ↗
            </a>
          </Reveal>

          <p className={s.emailMeta}>{person.email}</p>
        </div>
      </div>
    </section>
  )
}
