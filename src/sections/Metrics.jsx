import { useLang } from '@/hooks/useLang.jsx'
import SectionHeader from '@/components/SectionHeader'
import Reveal from '@/components/Reveal'
import s from './Metrics.module.css'

export default function Metrics() {
  const { content } = useLang()
  const { metricsSection } = content

  return (
    <section id="metrics" className={['section-pad', s.section].join(' ')} aria-labelledby="metrics-title">
      <div className="section-inner">
        <div id="metrics-title">
          <SectionHeader
            eyebrow={metricsSection.eyebrow}
            title={metricsSection.title}
            subtitle={metricsSection.subtitle}
          />
        </div>

        <ul className="grid-12">
          {metricsSection.items.map((item, idx) => (
            <Reveal
              key={item.id}
              as="li"
              delayMs={idx * 70}
              className={s.card}
            >
              <p className={s.value}>{item.value}</p>
              <h3 className={s.label}>{item.label}</h3>
              <p className={s.attribution}>{item.attribution}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
