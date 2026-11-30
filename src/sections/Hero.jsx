import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { useLang } from '@/hooks/useLang.jsx'
import StatCounter from '@/components/StatCounter'
import TechTag from '@/components/TechTag'
import s from './Hero.module.css'

const fade = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] },
})

export default function Hero() {
  const { content } = useLang()
  const { person, stats, featuredTags, ui } = content
  const phrases = person.heroLines?.length ? person.heroLines : [person.tagline]
  const [phraseIndex, setPhraseIndex] = useState(0)

  useEffect(() => {
    if (phrases.length < 2) return
    const id = setInterval(() => {
      setPhraseIndex((i) => (i + 1) % phrases.length)
    }, 5500)
    return () => clearInterval(id)
  }, [phrases.length])

  return (
    <section id="hero" className={s.hero} aria-label={person.title}>

      {/* ── Left panel ── */}
      <div className={s.left}>
        <motion.p className={s.eyebrow}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.22,1,0.36,1] }}
        >
          <span className={s.eyebrowLine} aria-hidden="true" />
          {person.title}
        </motion.p>

        <h1 className={s.heading}>
          <span className={s.phraseWrap} aria-live="polite">
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={phraseIndex}
                className={s.phrase}
                initial={{ x: -16, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: 16, opacity: 0 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              >
                {phrases[phraseIndex]}
              </motion.span>
            </AnimatePresence>
          </span>
        </h1>

        <motion.p className={s.bio} {...fade(0.55)}>{person.bio}</motion.p>

        <motion.div className={s.actions} {...fade(0.68)}>
          <a href="#projects" className={s.btnPrimary}>{ui?.heroBtn1 || 'View projects →'}</a>
          <a href={`mailto:${person.email}`} className={s.btnGhost}>{ui?.heroBtn2 || 'Contact me'}</a>
        </motion.div>

        <motion.p className={s.meta} {...fade(0.78)}>
          📍 {person.location}
          <span className={s.sep}>·</span>
          {person.availability}
        </motion.p>
      </div>

      {/* ── Right panel ── */}
      <div className={s.right} aria-hidden="true">
        <div className={s.gridBg} />
        <motion.div className={s.orb}
          animate={{ x: [0, 28, -18, 0], y: [0, -18, 14, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        />

        <motion.div className={s.card}
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.3, ease: [0.22,1,0.36,1] }}
        >
          <div className={s.avatar}>{person.initials}</div>
          <h2 className={s.cardName}>{person.name}</h2>
          <p className={s.cardRole}>React · Next.js · UX/UI · Buenos Aires</p>

          <div className={s.statsGrid}>
            {stats.map((st) => (
              <StatCounter key={st.id} value={st.value} suffix={st.suffix} label={st.label} />
            ))}
          </div>

          <div className={s.tagCloud}>
            {featuredTags.map((t, i) => (
              <motion.span key={t}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.6 + i * 0.05, duration: 0.35, ease: [0.22,1,0.36,1] }}
              >
                <TechTag light>{t}</TechTag>
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
