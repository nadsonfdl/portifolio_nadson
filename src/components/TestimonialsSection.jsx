import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { MessageSquare, Star } from 'lucide-react'
import Section from './ui/Section'
import SectionHeading from './ui/SectionHeading'
import { selectedTestimonials, testimonialsMeta } from '../data/portfolio'

function Quote({ item, featured }) {
  return (
    <figure
      className={`flex h-full flex-col justify-between rounded-[var(--radius-md)] border border-[var(--line)] p-6 md:p-7 ${
        featured ? 'bg-[var(--surface-base)]' : 'bg-transparent'
      }`}
    >
      <blockquote
        className={`font-display font-medium tracking-tight text-[var(--text)] ${
          featured ? 'text-2xl leading-snug md:text-[1.9rem]' : 'text-base leading-snug md:text-lg'
        }`}
      >
        <span className="text-[var(--accent)]">“</span>
        {item.quote}
        <span className="text-[var(--accent)]">”</span>
      </blockquote>
      <figcaption className="mt-6 flex items-center gap-2 text-xs text-[var(--faint)]">
        <span className="h-px w-6 bg-[var(--accent)]" aria-hidden="true" />
        {item.author} · {item.context}
      </figcaption>
    </figure>
  )
}

export default function TestimonialsSection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const [featured, ...rest] = selectedTestimonials

  return (
    <Section id="testimonials" surface="warm">
      <SectionHeading
        eyebrow="Depoimentos"
        title="Confiança construída na operação"
        lead="Avaliações reais de clientes, anonimizadas para preservar a privacidade."
      />

      {/* Origem / nota */}
      <div className="mt-7 flex flex-wrap items-center gap-3">
        <span className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--surface-base)] px-4 py-2 text-sm text-[var(--muted)]">
          <MessageSquare size={15} className="text-[var(--accent)]" aria-hidden="true" />
          {testimonialsMeta.source}
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--line)] px-4 py-2 text-sm text-[var(--muted)]">
          <Star size={14} className="text-[var(--accent)]" fill="currentColor" aria-hidden="true" />
          {testimonialsMeta.rating}
        </span>
        <span className="rounded-full border border-[var(--line)] px-4 py-2 text-sm text-[var(--muted)]">
          {testimonialsMeta.total}
        </span>
      </div>

      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 22 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="mt-12"
      >
        {/* Destaque */}
        <Quote item={featured} featured />

        {/* Demais avaliações */}
        <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map(item => (
            <Quote key={item.quote} item={item} />
          ))}
        </div>
      </motion.div>
    </Section>
  )
}
