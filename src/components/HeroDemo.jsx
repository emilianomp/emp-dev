import { useEffect, useState } from 'react'
import { useLang } from '@/hooks/useLang.jsx'
import s from './HeroDemo.module.css'

/**
 * HeroDemo — Purposeful Profound-style interactive engineering preview.
 * Explains tokens, accessibility, and SSG/performance with keyboard & Escape pause controls.
 */
export default function HeroDemo() {
  const { content } = useLang()
  const { demo } = content
  const tabs = demo.tabs

  const [activeIndex, setActiveIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(false)

  useEffect(() => {
    if (typeof window === 'undefined') return undefined
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => {
      setReducedMotion(mq.matches)
      if (mq.matches) setPaused(true)
    }
    sync()
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [])

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setPaused((prev) => !prev)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  useEffect(() => {
    if (paused || reducedMotion) return undefined
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % tabs.length)
    }, 4800)
    return () => window.clearInterval(timer)
  }, [paused, reducedMotion, tabs.length])

  const active = tabs[activeIndex] ?? tabs[0]
  const liveMessage = demo.liveAnnouncement
    .replace('{title}', active.title)
    .replace('{caption}', active.caption)

  const handleTabKeyDown = (e, idx) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault()
      setPaused(true)
      setActiveIndex((idx + 1) % tabs.length)
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault()
      setPaused(true)
      setActiveIndex((idx - 1 + tabs.length) % tabs.length)
    }
  }

  return (
    <div className={s.panel} aria-label={demo.eyebrow}>
      <div className={s.topBar}>
        <span className={s.eyebrow}>{demo.eyebrow}</span>
        <button
          type="button"
          className={s.pauseBtn}
          aria-pressed={paused}
          onClick={() => setPaused((p) => !p)}
          title={demo.pausedHint}
        >
          <span
            className={[s.statusDot, paused ? s.statusPaused : ''].filter(Boolean).join(' ')}
            aria-hidden="true"
          />
          <span>{paused ? demo.playLabel : demo.pauseLabel}</span>
        </button>
      </div>

      <div className={s.tabs} role="tablist" aria-label={demo.eyebrow}>
        {tabs.map((tab, i) => {
          const isSelected = i === activeIndex
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              id={`demo-tab-${tab.id}`}
              aria-selected={isSelected}
              aria-controls={`demo-panel-${tab.id}`}
              tabIndex={isSelected ? 0 : -1}
              className={[s.tab, isSelected ? s.tabActive : ''].filter(Boolean).join(' ')}
              onClick={() => {
                setActiveIndex(i)
                setPaused(true)
              }}
              onKeyDown={(e) => handleTabKeyDown(e, i)}
            >
              <span className={s.tabCode}>{tab.code}</span>
              <span>{tab.label}</span>
            </button>
          )
        })}
      </div>

      <div
        role="tabpanel"
        id={`demo-panel-${active.id}`}
        aria-labelledby={`demo-tab-${active.id}`}
        className={s.stage}
      >
        <div key={active.id} className={s.stageContent}>
          <h2 className={s.stageTitle}>{active.title}</h2>
          <p className={s.stageCaption}>{active.caption}</p>

          <dl className={s.metricsRow}>
            {active.metrics.map((m) => (
              <div key={m.k} className={s.metricBox}>
                <dt className={s.metricKey}>{m.k}</dt>
                <dd className={s.metricVal}>{m.v}</dd>
              </div>
            ))}
          </dl>

          <pre className={s.codeBlock}>
            <code>{active.snippet}</code>
          </pre>
        </div>
      </div>

      <p className={s.hint}>{demo.pausedHint}</p>
      <p className="sr-only" aria-live="polite">
        {liveMessage}
      </p>
    </div>
  )
}
