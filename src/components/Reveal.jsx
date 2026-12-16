import { useReveal } from '@/hooks/useReveal'

/**
 * Reveal — CSS-first one-shot viewport entrance (opacity + 14px translateY).
 */
export default function Reveal({ children, delayMs = 0, className = '', as: Tag = 'div' }) {
  const { ref, visible } = useReveal(0.12)

  return (
    <Tag
      ref={ref}
      className={['reveal', className].filter(Boolean).join(' ')}
      data-visible={visible ? 'true' : 'false'}
      style={delayMs ? { '--reveal-delay': `${delayMs}ms` } : undefined}
    >
      {children}
    </Tag>
  )
}
