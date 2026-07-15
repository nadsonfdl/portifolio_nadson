import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import Section from './ui/Section'
import SectionHeading from './ui/SectionHeading'
import { experienceTimeline } from '../data/portfolio'

function Role({ item, index, inView }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="grid grid-cols-1 gap-4 border-t border-[var(--line)] py-9 lg:grid-cols-12 lg:gap-8 lg:py-11"
    >
      <div className="lg:col-span-3">
        <span className="numeral text-sm text-[var(--accent)]">{item.period}</span>
        {item.current && (
          <span className="ml-3 inline-flex items-center gap-1.5 text-xs text-[var(--muted)]">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" aria-hidden="true" />
            Atual
          </span>
        )}
      </div>

      <div className="lg:col-span-9">
        <h3 className="font-display text-xl font-semibold tracking-tight text-[var(--text)] md:text-2xl">
          {item.role}
          <span className="ml-2 font-normal text-[var(--muted)]">· {item.scope}</span>
        </h3>
        <p className="mt-1 text-sm text-[var(--faint)]">{item.org}</p>

        <ul className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {item.bullets.map(b => (
            <li key={b} className="flex gap-3 text-sm leading-relaxed text-[var(--muted)]">
              <span className="mt-2 h-1 w-1 flex-shrink-0 rounded-full bg-[var(--accent)]" aria-hidden="true" />
              <span>{b}</span>
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  )
}

export default function ExperienceSection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <Section id="experience" surface="graphite" bordered>
      <SectionHeading
        eyebrow="Experiência"
        title="Experiência conectando tecnologia e operação"
      />
      <div ref={ref} className="mt-14 border-b border-[var(--line)]">
        {experienceTimeline.map((item, index) => (
          <Role key={item.period} item={item} index={index} inView={inView} />
        ))}
      </div>
    </Section>
  )
}
