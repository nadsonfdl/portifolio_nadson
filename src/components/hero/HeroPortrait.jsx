import { useState } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'

/**
 * Retrato principal do Hero (meio-corpo, editorial).
 *
 * Asset gerado por scripts/optimize-images.mjs (trim + otimização) a partir de
 * design-assets/nadson-hero.png → /images/nadson-hero.{webp,png} (535x1100).
 * Exibido inteiro, ancorado à base, sem crop de CSS e sem distorção.
 *
 * Profundidade: halo dourado radial + anel fino atrás da figura (sutil, sem
 * neon) e sombra de chão. Sempre atrás da imagem (z-10).
 */
const SOURCES = ['/images/nadson-hero.webp', '/images/nadson-hero.png']

export default function HeroPortrait({ scrollRef }) {
  const reduce = useReducedMotion()
  const [idx, setIdx] = useState(0)
  const { scrollYProgress } = useScroll({
    target: scrollRef,
    offset: ['start start', 'end start'],
  })
  const y = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -40])

  return (
    <motion.div
      style={{ y }}
      initial={{ opacity: 0, scale: 1.02 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
      className="relative flex h-full w-full items-end justify-center lg:justify-end"
    >
      {/* Halo radial dourado — profundidade, sem neon */}
      <div
        aria-hidden="true"
        className="absolute bottom-[22%] left-1/2 h-[58%] w-[88%] -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_center,rgba(217,164,65,0.16),transparent_62%)] blur-3xl lg:left-auto lg:right-[2%] lg:w-[74%] lg:translate-x-0"
      />

      {/* Anel fino atrás da figura */}
      <div
        aria-hidden="true"
        className="absolute bottom-[24%] left-1/2 aspect-square w-[82%] max-w-[440px] -translate-x-1/2 rounded-full border border-[rgba(217,164,65,0.15)] lg:left-auto lg:right-[5%] lg:w-[68%] lg:translate-x-0"
      />

      {/* Sombra de chão — aterra a figura */}
      <div
        aria-hidden="true"
        className="absolute bottom-[3%] left-1/2 h-[9%] w-[60%] -translate-x-1/2 rounded-[999px] bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.6),transparent_70%)] blur-xl lg:left-auto lg:right-[8%] lg:translate-x-0"
      />

      <img
        src={SOURCES[idx]}
        onError={() => setIdx(i => Math.min(i + 1, SOURCES.length - 1))}
        width="535"
        height="1100"
        alt="Nadson Fernandes, Analista de Sistemas e Integrações"
        fetchPriority="high"
        decoding="async"
        className="relative z-10 h-auto w-auto max-w-full object-contain object-bottom drop-shadow-[0_22px_40px_rgba(0,0,0,0.5)] max-h-[62vh] sm:max-h-[70vh] lg:max-h-[78vh]"
      />

      {/* Feather inferior: integra a base ao fundo do Hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-20 bg-gradient-to-t from-[var(--bg)] to-transparent"
      />
    </motion.div>
  )
}
