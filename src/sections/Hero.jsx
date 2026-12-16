import { useLang } from '@/hooks/useLang.jsx'
import HeroDemo from '@/components/HeroDemo'
import s from './Hero.module.css'

export default function Hero() {
  const { content } = useLang()
  const { hero, person } = content

  return (
    <section id="hero" className={s.section} aria-label={person.name}>
      <div className="section-inner grid-12">
        <div className={s.copyCol}>
          <p className={s.eyebrow}>
            <span className={s.dot} aria-hidden="true" />
            <span>{hero.eyebrow}</span>
          </p>

          <h1 className={s.headline}>{hero.headline}</h1>
          <p className={s.support}>{hero.support}</p>

          <div className={s.actions}>
            <a href="#projects" className={s.primaryBtn}>
              <span>{hero.primaryCta}</span>
              <span aria-hidden="true">→</span>
            </a>
            <a href="#contact" className={s.secondaryBtn}>
              {hero.secondaryCta}
            </a>
          </div>

          <p className={s.meta}>
            <span>{hero.meta}</span>
            <span className={s.sep} aria-hidden="true">·</span>
            <span>{person.availability}</span>
          </p>
        </div>

        <div className={s.demoCol}>
          <HeroDemo />
        </div>
      </div>
    </section>
  )
}
