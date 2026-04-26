import { useRef } from 'react'
import { motion, useInView } from 'motion/react'
import s from './AnimatedTitle.module.css'

/**
 * AnimatedTitle — each line slides up when entering the viewport.
 * @param {'h1'|'h2'|'h3'} as   — HTML heading tag
 * @param {string[]}        lines — array of strings, one per animated line
 * @param {boolean}         light — white text (for dark backgrounds)
 * @param {number}          delay — base delay in seconds
 */
export default function AnimatedTitle({
  as: Tag = 'h2',
  lines = [],
  light = false,
  delay = 0,
  className = '',
}) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.3 })

  return (
    <Tag ref={ref} className={[s.title, light ? s.light : '', className].join(' ')}>
      {lines.map((line, i) => (
        <span key={i} className={s.lineWrap}>
          <motion.span
            className={s.lineInner}
            initial={{ y: '105%', opacity: 0 }}
            animate={inView ? { y: '0%', opacity: 1 } : {}}
            transition={{
              duration: 0.72,
              delay: delay + i * 0.13,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </Tag>
  )
}
