import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import Section from '../ui/Section'
import SectionHeading from '../ui/SectionHeading'
import { aboutContent, metrics, processSteps } from '../../data/portfolio'

function Metrics() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <div
      ref={ref}
      className="mt-16 grid grid-cols-1 divide-y divide-[var(--line)] border-y border-[var(--line)] sm:grid-cols-3 sm:divide-x sm:divide-y-0"
    >
      {metrics.map((m, i) => (
        <motion.div
          key={m.label}
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: i * 0.08 }}
          className="py-8 sm:px-8 sm:first:pl-0"
        >
          <p className="numeral font-display text-5xl font-semibold tracking-tight text-[var(--text)] md:text-6xl">
            {m.value}
          </p>
          <p className="mt-2 text-sm text-[var(--muted)]">{m.label}</p>
        </motion.div>
      ))}
    </div>
  )
}

function Process() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <div ref={ref} className="mt-20 md:mt-28">
      <p className="eyebrow">Como atuo</p>
      <h3 className="mt-4 font-display text-2xl font-semibold tracking-tight text-[var(--text)] md:text-3xl">
        De um problema a uma solução rastreável
      </h3>

      <ol className="mt-10 grid grid-cols-1 gap-x-8 gap-y-9 sm:grid-cols-2 lg:grid-cols-4">
        {processSteps.map((step, i) => (
          <motion.li
            key={step.n}
            initial={{ opacity: 0, y: 18 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.45, delay: 0.1 + i * 0.05 }}
            className="border-t border-[var(--line)] pt-5"
          >
            <span className="numeral text-sm text-[var(--accent)]">{step.n}</span>
            <h4 className="mt-3 font-medium text-[var(--text)]">{step.title}</h4>
            <p className="measure mt-2 text-sm leading-relaxed text-[var(--muted)]">{step.text}</p>
          </motion.li>
        ))}
      </ol>
    </div>
  )
}

export default function About() {
  return (
    <Section id="about" surface="graphite" bordered>
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-8">
        <SectionHeading
          eyebrow={aboutContent.eyebrow}
          title={aboutContent.title}
          className="lg:col-span-6"
        />
        <div className="lg:col-span-5 lg:col-start-8 lg:pt-14">
          <p className="measure text-lg leading-relaxed text-[var(--muted)]">
            {aboutContent.lead}
          </p>
        </div>
      </div>

      <Metrics />
      <Process />
    </Section>
  )
}
