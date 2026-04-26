import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { useLang } from '@/hooks/useLang.jsx'
import { useScrollProgress } from '@/hooks/useScrollProgress'
import s from './Navbar.module.css'

export default function Navbar() {
  const { content, lang, setLang } = useLang()
  const { nav, person, ui } = content
  const progress = useScrollProgress()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 48)
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  const close = () => setMenuOpen(false)
  const toggleLang = () => setLang(lang === 'es' ? 'en' : 'es')
  const nextLang = lang === 'es' ? 'EN' : 'ES'

  return (
    <>
      <header className={[s.nav, scrolled ? s.scrolled : ''].join(' ')} role="banner">
        {/* Progress bar */}
        <motion.div
          className={s.progressBar}
          style={{ scaleX: progress, transformOrigin: 'left' }}
          role="progressbar"
          aria-valuenow={Math.round(progress * 100)}
          aria-valuemin={0}
          aria-valuemax={100}
        />

        <a href="#hero" className={s.logo} aria-label="Back to top">
          <span className={s.cursor} aria-hidden="true" />
          emp.dev
        </a>

        {/* Desktop nav */}
        <nav aria-label="Main navigation">
          <ul className={s.links} role="list">
            {nav.map(({ label, href }) => (
              <li key={href}>
                <a href={href} className={s.link}>{label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div className={s.actions}>
          {/* Language toggle */}
          <button
            className={s.langBtn}
            onClick={toggleLang}
            aria-label={`Switch to ${nextLang}`}
            title={`Switch to ${nextLang}`}
          >
            <span className={s.langIcon} aria-hidden="true">🌐</span>
            {nextLang}
          </button>

          <a href={`mailto:${person.email}`} className={s.cta}>
            {ui?.navCta || 'Contact'}
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          className={s.hamburger}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          onClick={() => setMenuOpen(v => !v)}
        >
          <motion.span className={s.bar}
            animate={menuOpen ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }}
            transition={{ duration: 0.3, ease: [0.22,1,0.36,1] }} />
          <motion.span className={s.bar}
            animate={menuOpen ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
            transition={{ duration: 0.2 }} />
          <motion.span className={s.bar}
            animate={menuOpen ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }}
            transition={{ duration: 0.3, ease: [0.22,1,0.36,1] }} />
        </button>
      </header>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            className={s.mobileMenu}
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: [0.22,1,0.36,1] }}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
          >
            <nav>
              <ul role="list">
                {nav.map(({ label, href }, i) => (
                  <motion.li key={href}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.07, duration: 0.4, ease: [0.22,1,0.36,1] }}
                  >
                    <a href={href} className={s.mobileLink} onClick={close}>{label}</a>
                  </motion.li>
                ))}
              </ul>
            </nav>
            <motion.div className={s.mobileBottom}
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.32 }}
            >
              <button className={s.mobileLangBtn} onClick={() => { toggleLang(); close() }}>
                🌐 {nextLang}
              </button>
              <a href={`mailto:${person.email}`} className={s.mobileCta} onClick={close}>
                {ui?.navCta || 'Contact'} →
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
