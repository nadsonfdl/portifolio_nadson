import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import Section from '../ui/Section'
import SectionHeading from '../ui/SectionHeading'
import { actuationMap, devStack, tools } from '../../data/portfolio'

function Chip({ children }) {
  return (
    <li className="rounded-full border border-[var(--line)] px-3 py-1 text-xs text-[var(--muted)]">
      {children}
    </li>
  )
}

function Row({ area, index, inView }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.07, ease: [0.22, 1, 0.36, 1] }}
      className="group grid grid-cols-1 gap-4 border-b border-[var(--line)] py-8 lg:grid-cols-12 lg:items-start lg:gap-8 lg:py-10"
    >
      <div className="flex items-baseline gap-4 lg:col-span-4">
        <span className="numeral text-sm text-[var(--accent)]">{area.n}</span>
        <h3 className="font-display text-2xl font-semibold tracking-tight text-[var(--text)] transition-colors duration-300 group-hover:text-[var(--accent)] md:text-3xl">
          {area.title}
        </h3>
      </div>
      <p className="measure text-[var(--muted)] lg:col-span-4">{area.text}</p>
      <ul className="flex flex-wrap gap-2 lg:col-span-4 lg:justify-end">
        {area.tech.map(t => (
          <Chip key={t}>{t}</Chip>
        ))}
      </ul>
    </motion.div>
  )
}

export default function ActuationMap() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <Section id="actuation" surface="base">
      <SectionHeading eyebrow="Atuação" title="Onde eu atuo, na prática" />

      <div ref={ref} className="mt-14 border-t border-[var(--line)]">
        {actuationMap.map((area, index) => (
          <Row key={area.n} area={area} index={index} inView={inView} />
        ))}
      </div>

      <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2">
        <div>
          <p className="eyebrow">Desenvolvimento</p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {devStack.map(t => (
              <Chip key={t}>{t}</Chip>
            ))}
          </ul>
        </div>
        <div>
          <p className="eyebrow">Ferramentas</p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {tools.map(t => (
              <Chip key={t}>{t}</Chip>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  )
}
