import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import Section from './ui/Section'
import SectionHeading from './ui/SectionHeading'
import { selectedTestimonials } from '../data/portfolio'

function Quote({ item, featured }) {
  return (
    <figure
      className={`flex h-full flex-col justify-between rounded-[var(--radius-md)] border border-[var(--line)] p-6 md:p-8 ${
        featured ? 'bg-[var(--surface-base)]' : 'bg-transparent'
      }`}
    >
      <blockquote
        className={`font-display font-medium tracking-tight text-[var(--text)] ${
          featured ? 'text-2xl leading-snug md:text-[2rem]' : 'text-lg leading-snug'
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
        lead="Depoimentos anonimizados para preservar a privacidade dos clientes."
      />

      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 22 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="mt-14 grid grid-cols-1 gap-5 lg:grid-cols-12"
      >
        <div className="lg:col-span-7">
          <Quote item={featured} featured />
        </div>
        <div className="grid grid-cols-1 gap-5 lg:col-span-5">
          {rest.map(item => (
            <Quote key={item.quote} item={item} />
          ))}
        </div>
      </motion.div>
    </Section>
  )
}
