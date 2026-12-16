import { useEffect, useState } from 'react'
import { useLang } from '@/hooks/useLang.jsx'
import { useScrollProgress } from '@/hooks/useScrollProgress'
import s from './Navbar.module.css'

export default function Navbar() {
  const { content, lang, setLang } = useLang()
  const { nav, ui } = content
  const progress = useScrollProgress()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!menuOpen) return undefined
    document.body.style.overflow = 'hidden'
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [menuOpen])

  const toggleLang = () => setLang(lang === 'es' ? 'en' : 'es')
  const closeMenu = () => setMenuOpen(false)

  return (
    <>
      <header className={[s.header, scrolled ? s.scrolled : ''].filter(Boolean).join(' ')}>
        <div
          className={s.progress}
          style={{ transform: `scaleX(${progress})` }}
          aria-hidden="true"
        />

        <div className={s.inner}>
          <a href="#hero" className={s.brand} aria-label={ui.backToTop}>
            <span className={s.brandMark} aria-hidden="true" />
            <span>emp.dev</span>
          </a>

          <nav className={s.nav} aria-label="Navegación principal">
            <ul className={s.links}>
              {nav.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className={s.link}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className={s.actions}>
            <button
              type="button"
              className={s.langBtn}
              onClick={toggleLang}
              aria-label={ui.langToggleLabel}
            >
              {ui.langToggleShort}
            </button>

            <a href="#contact" className={s.cta}>
              {ui.navCta}
            </a>

            <button
              type="button"
              className={s.menuBtn}
              aria-label={menuOpen ? ui.closeMenu : ui.openMenu}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              <span className={[s.bar, menuOpen ? s.barTopOpen : ''].filter(Boolean).join(' ')} />
              <span className={[s.bar, menuOpen ? s.barBottomOpen : ''].filter(Boolean).join(' ')} />
            </button>
          </div>
        </div>
      </header>

      <div
        id="mobile-nav-drawer"
        className={[s.drawer, menuOpen ? s.drawerOpen : ''].filter(Boolean).join(' ')}
        aria-hidden={!menuOpen}
      >
        <nav aria-label="Navegación móvil">
          <ul className={s.drawerLinks}>
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className={s.drawerLink}
                  tabIndex={menuOpen ? 0 : -1}
                  onClick={closeMenu}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className={s.drawerFooter}>
          <button
            type="button"
            className={s.drawerLang}
            tabIndex={menuOpen ? 0 : -1}
            onClick={() => {
              toggleLang()
              closeMenu()
            }}
          >
            {ui.langToggleShort}
          </button>
          <a
            href="#contact"
            className={s.drawerCta}
            tabIndex={menuOpen ? 0 : -1}
            onClick={closeMenu}
          >
            {ui.navCta}
          </a>
        </div>
      </div>
    </>
  )
}
