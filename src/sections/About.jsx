import { useLang } from '@/hooks/useLang.jsx'
import RevealBox from '@/components/RevealBox'
import SectionLabel from '@/components/SectionLabel'
import AnimatedTitle from '@/components/AnimatedTitle'
import s from './About.module.css'

export default function About() {
  const { content } = useLang()
  const { person, education, languages, interests, ui } = content

  const facts = [
    { icon: '🎓', title: education[0].degree, sub: `${education[0].institution} · ${education[0].year}` },
    { icon: '🌍', title: ui?.aboutLabel === 'Sobre mí' ? 'Experiencia internacional' : 'International experience',
      sub: 'Argentina · España · Proyectos globales' },
    { icon: '🏆', title: education[2].degree, sub: `${education[2].institution} · ${education[2].year}` },
    { icon: '🚀', title: ui?.aboutLabel === 'Sobre mí' ? 'Disponible para proyectos' : 'Available for projects',
      sub: person.availability },
    { icon: '⚡', title: ui?.aboutLabel === 'Sobre mí' ? 'Siempre aprendiendo' : 'Always learning',
      sub: `${ui?.aboutLabel === 'Sobre mí' ? 'Autodidacta' : 'Self-taught'} · ${education[3].institution} ${education[3].year}` },
  ]

  return (
    <section id="about" className={s.section} aria-label={ui?.aboutLabel}>
      <div className="section-inner">
        <div className={s.grid}>
          <div className={s.textCol}>
            <RevealBox><SectionLabel>{ui?.aboutLabel || 'About me'}</SectionLabel></RevealBox>
            <AnimatedTitle
              as="h2"
              lines={[ui?.aboutTitle1 || 'Designer who codes.', ui?.aboutTitle2 || 'Developer who designs.']}
              className={s.heading}
            />
            <RevealBox delay={0.1}><p className={s.body}>{ui?.aboutBody1}</p></RevealBox>
            <RevealBox delay={0.2}>
              <blockquote className={s.quote}>
                <span className={s.quoteBar} aria-hidden="true" />
                "{person.quote}"
              </blockquote>
            </RevealBox>
            <RevealBox delay={0.3}><p className={s.body}>{ui?.aboutBody2}</p></RevealBox>
            <RevealBox delay={0.4}>
              <div className={s.extras}>
                <div className={s.extraGroup}>
                  <h3 className={s.extraTitle}>{ui?.aboutLabel === 'Sobre mí' ? 'Idiomas' : 'Languages'}</h3>
                  {languages.map((l) => (
                    <p key={l.name} className={s.extraItem}><strong>{l.name}</strong> — {l.level}</p>
                  ))}
                </div>
                <div className={s.extraGroup}>
                  <h3 className={s.extraTitle}>{ui?.aboutLabel === 'Sobre mí' ? 'Intereses' : 'Interests'}</h3>
                  {interests.map((it) => <p key={it} className={s.extraItem}>{it}</p>)}
                </div>
              </div>
            </RevealBox>
          </div>

          <div className={s.factsCol} role="list">
            {facts.map((fact, i) => (
              <RevealBox key={fact.title} direction="right" delay={i * 0.08}>
                <div className={s.fact} role="listitem">
                  <div className={s.factIcon} aria-hidden="true">{fact.icon}</div>
                  <div>
                    <strong className={s.factTitle}>{fact.title}</strong>
                    <span className={s.factSub}>{fact.sub}</span>
                  </div>
                </div>
              </RevealBox>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
