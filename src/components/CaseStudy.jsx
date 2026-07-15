import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { ArrowRight, Check, ShieldCheck } from 'lucide-react'
import Section from './ui/Section'
import SectionHeading from './ui/SectionHeading'
import { caseStudies } from '../data/portfolio'

function FlowDiagram({ flow }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <div
      ref={ref}
      className="flex flex-col items-stretch gap-3 lg:flex-row lg:flex-wrap lg:items-stretch"
      role="list"
      aria-label="Fluxo da solução"
    >
      {flow.map((node, i) => (
        <div key={node.label} className="flex flex-col items-stretch lg:flex-row lg:items-center">
          <motion.div
            role="listitem"
            initial={{ opacity: 0, y: 12 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.4, delay: i * 0.07 }}
            className="flex min-w-[9.5rem] flex-1 flex-col justify-center rounded-[var(--radius-md)] border border-[var(--line)] bg-[var(--surface-base)] px-4 py-3"
          >
            <span className="text-sm font-semibold text-[var(--text)]">{node.label}</span>
            <span className="mt-0.5 text-xs text-[var(--faint)]">{node.sub}</span>
          </motion.div>

          {i < flow.length - 1 && (
            <span className="flex items-center justify-center py-1 text-[var(--accent)] lg:px-2 lg:py-0">
              <ArrowRight size={16} strokeWidth={2} className="rotate-90 lg:rotate-0" aria-hidden="true" />
            </span>
          )}
        </div>
      ))}
    </div>
  )
}

function Meta({ study }) {
  const rows = [
    ['Cliente', study.client],
    ['Período', study.period],
    ['Atuação', study.role],
  ]
  return (
    <dl className="space-y-4">
      {rows.map(([k, v]) => (
        <div key={k}>
          <dt className="eyebrow">{k}</dt>
          <dd className="mt-1.5 text-sm text-[var(--muted)]">{v}</dd>
        </div>
      ))}
      <div>
        <dt className="eyebrow">Tecnologias</dt>
        <dd className="mt-2.5 flex flex-wrap gap-2">
          {study.tech.map(t => (
            <span
              key={t}
              className="rounded-full border border-[var(--line)] px-3 py-1 text-xs text-[var(--muted)]"
            >
              {t}
            </span>
          ))}
        </dd>
      </div>
    </dl>
  )
}

export default function CaseStudy() {
  const study = caseStudies['guta-ia']
  if (!study) return null

  return (
    <Section id="case-guta-ia" surface="graphite" bordered>
      <SectionHeading eyebrow="Estudo de caso" title={study.title} lead={study.summary} />

      <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
        {/* Meta + resultados */}
        <div className="lg:col-span-4">
          <Meta study={study} />

          <div className="mt-10">
            <p className="eyebrow">Resultados</p>
            <ul className="mt-4 space-y-2.5">
              {study.results.map(r => (
                <li key={r} className="flex gap-3 text-sm leading-relaxed text-[var(--muted)]">
                  <Check size={16} className="mt-0.5 flex-shrink-0 text-[var(--accent)]" aria-hidden="true" />
                  <span>{r}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Fluxo da solução */}
        <div className="lg:col-span-8">
          <p className="eyebrow">Fluxo da solução</p>
          <div className="mt-5">
            <FlowDiagram flow={study.flow} />
          </div>

          <p className="mt-8 flex items-start gap-2.5 rounded-[var(--radius-md)] border border-[var(--line)] bg-[var(--surface-base)] p-4 text-xs leading-relaxed text-[var(--faint)]">
            <ShieldCheck size={16} className="mt-0.5 flex-shrink-0 text-[var(--accent)]" aria-hidden="true" />
            {study.confidentiality}
          </p>
        </div>
      </div>
    </Section>
  )
}
