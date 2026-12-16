import Navbar from '@/components/Navbar'
import Hero from '@/sections/Hero'
import Metrics from '@/sections/Metrics'
import Projects from '@/sections/Projects'
import Experience from '@/sections/Experience'
import Skills from '@/sections/Skills'
import About from '@/sections/About'
import Contact from '@/sections/Contact'
import { useLang } from '@/hooks/useLang.jsx'
import s from './App.module.css'

export default function App() {
  const { content } = useLang()
  const { person, ui } = content
  const year = 2026

  return (
    <>
      <a href="#main-content" className={s.skipLink}>
        {ui.skipToContent}
      </a>

      <Navbar />

      <main id="main-content" tabIndex={-1}>
        <Hero />
        <Metrics />
        <Projects />
        <Experience />
        <Skills />
        <About />
        <Contact />
      </main>

      <footer className={s.footer}>
        <div className={s.footerInner}>
          <span className={s.logo}>emp.dev</span>
          <p className={s.copy}>
            © {year} {person.name} · {ui.footerCopy}
          </p>
          <p className={s.stack}>{ui.footerTech}</p>
        </div>
      </footer>
    </>
  )
}
