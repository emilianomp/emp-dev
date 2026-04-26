import { motion } from 'motion/react'
import { useLang } from '@/hooks/useLang.jsx'
import RevealBox from '@/components/RevealBox'
import SectionLabel from '@/components/SectionLabel'
import AnimatedTitle from '@/components/AnimatedTitle'
import s from './Contact.module.css'

export default function Contact() {
  const { content } = useLang()
  const { person, ui } = content

  const links = [
    { id: 'email',    label: ui?.contactEmail || 'Send email', icon: '✉', variant: 'primary',   href: `mailto:${person.email}`, external: false },
    { id: 'linkedin', label: ui?.contactLI    || 'LinkedIn',   icon: 'in', variant: 'secondary', href: person.linkedin, external: true },
    { id: 'github',   label: ui?.contactGH    || 'GitHub',     icon: '⌥', variant: 'secondary', href: person.github,   external: true },
  ]

  return (
    <section id="contact" className={s.section} aria-label={ui?.contactLabel}>
      <div className={s.inner}>
        <RevealBox>
          <SectionLabel light centered>{ui?.contactLabel || 'Contact'}</SectionLabel>
        </RevealBox>

        <AnimatedTitle
          as="h2"
          lines={[ui?.contactTitle1 || "Let's work", ui?.contactTitle2 || 'together.']}
          light
          className={s.heading}
        />

        <RevealBox delay={0.15}>
          <p className={s.desc}>{ui?.contactDesc}</p>
        </RevealBox>

        <RevealBox delay={0.25}>
          <div className={s.linkRow}>
            {links.map(({ id, label, icon, variant, href, external }) => (
              <a key={id} href={href} className={[s.btn, s[variant]].join(' ')}
                {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              >
                <span className={s.btnIcon} aria-hidden="true">{icon}</span>
                {label}
              </a>
            ))}
          </div>
        </RevealBox>

        <div className={s.gridBg} aria-hidden="true" />
        <motion.div className={s.orb}
          animate={{ x: [0, 40, -30, 0], y: [0, -30, 20, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
          aria-hidden="true"
        />
      </div>
    </section>
  )
}
