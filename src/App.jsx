import Navbar    from '@/components/Navbar'
import Hero      from '@/sections/Hero'
import Skills    from '@/sections/Skills'
import Experience from '@/sections/Experience'
import Projects  from '@/sections/Projects'
import About     from '@/sections/About'
import Contact   from '@/sections/Contact'
import { useLang } from '@/hooks/useLang.jsx'
import s from './App.module.css'

export default function App() {
  const { content } = useLang()
  const { person, ui } = content
  const year = new Date().getFullYear()

  return (
    <>
      <a href="#main-content" className={s.skipLink}>
        {ui?.navCta || 'Skip to content'}
      </a>

      <Navbar />

      <main id="main-content">
        <Hero />
        <Skills />
        <Experience />
        <Projects />
        <About />
        <Contact />
      </main>

      <footer className={s.footer}>
        <span className={s.logo}>emp.dev</span>
        <p className={s.copy}>© {year} {person.name} · Buenos Aires, Argentina</p>
        <p className={s.stack}>{ui?.footerStack || 'React 19 · Vite · Motion'}</p>
      </footer>
    </>
  )
}
