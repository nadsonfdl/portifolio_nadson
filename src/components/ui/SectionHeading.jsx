import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

/**
 * Cabeçalho editorial de seção: eyebrow (rótulo técnico) + título em sentence
 * case + texto de apoio opcional. Anima na entrada (respeita reduced-motion
 * via configuração global do framer-motion).
 */
export default function SectionHeading({ eyebrow, title, lead, id, className = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <div ref={ref} className={className}>
      {eyebrow && (
        <motion.p
          initial={{ opacity: 0, x: -12 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="eyebrow"
        >
          {eyebrow}
        </motion.p>
      )}
      <motion.h2
        id={id}
        initial={{ opacity: 0, y: 18 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
        className="mt-4 font-display text-3xl font-semibold leading-[1.05] tracking-tight text-[var(--text)] md:text-5xl lg:text-[3.4rem]"
      >
        {title}
      </motion.h2>
      {lead && (
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.12 }}
          className="measure mt-6 text-base leading-relaxed text-[var(--muted)] md:text-lg"
        >
          {lead}
        </motion.p>
      )}
    </div>
  )
}
