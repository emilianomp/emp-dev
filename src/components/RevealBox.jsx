import { useRef } from 'react'
import { motion, useInView } from 'motion/react'

/**
 * RevealBox — scroll-triggered reveal using Motion.
 * @param {'up'|'left'|'right'|'scale'} direction
 * @param {number} delay   — seconds
 * @param {number} amount  — IntersectionObserver threshold (0–1)
 */
const VARIANTS = {
  up:    { hidden: { opacity: 0, y: 36 },      visible: { opacity: 1, y: 0 } },
  left:  { hidden: { opacity: 0, x: -36 },     visible: { opacity: 1, x: 0 } },
  right: { hidden: { opacity: 0, x: 36 },      visible: { opacity: 1, x: 0 } },
  scale: { hidden: { opacity: 0, scale: 0.93 }, visible: { opacity: 1, scale: 1 } },
}

export default function RevealBox({
  children,
  direction = 'up',
  delay = 0,
  amount = 0.15,
  className = '',
}) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount })

  return (
    <motion.div
      ref={ref}
      className={className}
      variants={VARIANTS[direction]}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      transition={{
        duration: 0.7,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  )
}
