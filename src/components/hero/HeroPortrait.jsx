import { useState } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'

/**
 * Retrato principal do Hero (meio-corpo, editorial).
 *
 * Enquadramento: o asset deve ser um retrato com fundo transparente já
 * "aproveitado" (sem muita margem transparente). A geração via
 * scripts/optimize-images.mjs aplica trim() para remover o vazio ao redor,
 * então aqui basta exibir a figura inteira ancorada na base — sem crop de CSS
 * e sem distorção (object-contain).
 *
 * Assets esperados (gere com `npm run images` a partir de
 * design-assets/nadson-hero.png):
 *   /images/nadson-hero.webp  (principal)
 *   /images/nadson-hero.png   (fallback)
 * Enquanto o arquivo novo não existir, cai no retrato atual automaticamente.
 */
// Cadeia de fallback: novo WebP → novo PNG → retrato atual (enquanto o novo
// arquivo não for adicionado). onError avança para o próximo candidato.
const SOURCES = ['/images/nadson-hero.webp', '/images/nadson-hero.png', '/images/nadson-hero-768.png']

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
      {/* Sombra de chão — aterra a figura sem glow */}
      <div
        aria-hidden="true"
        className="absolute bottom-[4%] left-1/2 h-[10%] w-[62%] -translate-x-1/2 rounded-[999px] bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.55),transparent_70%)] blur-xl lg:left-auto lg:right-[6%] lg:translate-x-0"
      />

      <img
        src={SOURCES[idx]}
        onError={() => setIdx(i => Math.min(i + 1, SOURCES.length - 1))}
        width="760"
        height="1040"
        alt="Nadson Fernandes, Analista de Sistemas e Integrações"
        fetchPriority="high"
        decoding="async"
        className="relative z-10 h-auto w-auto max-w-full object-contain object-bottom drop-shadow-[0_22px_38px_rgba(0,0,0,0.45)] max-h-[64vh] sm:max-h-[70vh] lg:max-h-[76vh]"
      />

      {/* Feather inferior: integra a base ao fundo do Hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-20 bg-gradient-to-t from-[var(--bg)] to-transparent"
      />
    </motion.div>
  )
}
