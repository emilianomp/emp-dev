import { useRef, useEffect, useState } from 'react'
import { useInView } from 'motion/react'
import s from './StatCounter.module.css'

/**
 * StatCounter — animates from 0 to `value` when it enters the viewport.
 */
export default function StatCounter({ value, suffix = '', label, duration = 1400 }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.5 })
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    if (!inView) return
    let start = null
    const raf = requestAnimationFrame(function step(ts) {
      if (!start) start = ts
      const progress = Math.min((ts - start) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setCurrent(Math.floor(eased * value))
      if (progress < 1) requestAnimationFrame(step)
    })
    return () => cancelAnimationFrame(raf)
  }, [inView, value, duration])

  return (
    <div ref={ref} className={s.stat}>
      <span className={s.number} aria-label={`${value}${suffix}`}>
        {current}{suffix}
      </span>
      <span className={s.label}>{label}</span>
    </div>
  )
}
