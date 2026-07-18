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
      {/* Halo radial dourado difuso — profundidade orgânica, sem neon */}
      <div
        aria-hidden="true"
        className="absolute bottom-[20%] left-1/2 h-[66%] w-[96%] -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_center,var(--halo),transparent_60%)] blur-[80px] lg:left-auto lg:right-[-8%] lg:w-[64%] lg:translate-x-0"
      />

      {/* Anel fino — muito sutil e com bordas suavizadas (sem "círculo artificial") */}
      <div
        aria-hidden="true"
        className="absolute bottom-[26%] left-1/2 aspect-square w-[90%] max-w-[560px] -translate-x-1/2 rounded-full border border-[var(--ring)] [mask-image:linear-gradient(to_bottom,transparent,#000_32%,#000_70%,transparent)] lg:left-auto lg:right-[-7%] lg:w-[62%] lg:translate-x-0"
      />

      {/* Sombra de chão — aterra a figura */}
      <div
        aria-hidden="true"
        className="absolute bottom-[2%] left-1/2 h-[8%] w-[58%] -translate-x-1/2 rounded-[999px] bg-[radial-gradient(ellipse_at_center,var(--portrait-shadow),transparent_72%)] blur-xl lg:left-auto lg:right-[-2%] lg:w-[52%] lg:translate-x-0"
      />

      {/* drop-shadow no WRAPPER e mask na IMG (elementos distintos) — evita o
          bug de mask + drop-shadow no mesmo elemento, que renderiza um retângulo. */}
      <div className="relative z-10 flex drop-shadow-[0_24px_40px_var(--portrait-drop)]">
        <img
          src={SOURCES[idx]}
          onError={() => setIdx(i => Math.min(i + 1, SOURCES.length - 1))}
          width="535"
          height="1100"
          alt="Nadson Fernandes, Analista de Sistemas e Integrações"
          fetchPriority="high"
          decoding="async"
          className="hero-portrait-mask block h-auto w-auto max-w-full object-contain object-bottom max-h-[58vh] sm:max-h-[64vh] lg:max-h-[72vh]"
        />
      </div>
    </motion.div>
  )
}
