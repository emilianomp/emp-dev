import { useState, useEffect } from 'react'

/**
 * useScrollProgress
 * Returns 0–1 representing how far the user has scrolled the full page.
 * Throttled with requestAnimationFrame for performance.
 */
export function useScrollProgress() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    let rafId = null

    const update = () => {
      const { scrollTop, scrollHeight, clientHeight } = document.documentElement
      const total = scrollHeight - clientHeight
      setProgress(total > 0 ? Math.min(scrollTop / total, 1) : 0)
      rafId = null
    }

    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(update)
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    update()
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (rafId) cancelAnimationFrame(rafId)
    }
  }, [])

  return progress
}

export default useScrollProgress
