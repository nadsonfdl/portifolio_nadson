import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'

/**
 * Fotografia dominante do Hero.
 *
 * - <picture> com AVIF/WebP e fallback PNG (srcset responsivo).
 * - width/height explícitos para evitar layout shift (CLS).
 * - Parallax MUITO leve baseado no scroll, desativado em prefers-reduced-motion.
 * - Imagem sem distorção (object-contain) e integrada ao fundo (feather inferior).
 *
 * Para trocar a foto: substitua public/nadson-source.png por um retrato
 * vertical em alta resolução e rode `npm run images` (ver scripts/optimize-images.mjs).
 */
export default function HeroPhoto({ scrollRef }) {
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: scrollRef,
    offset: ['start start', 'end start'],
  })
  const y = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -48])

  return (
    <motion.div
      style={{ y }}
      initial={{ opacity: 0, scale: 1.03 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
      className="relative flex h-full w-full items-end justify-center"
    >
      {/* Halo de profundidade discreto */}
      <div
        aria-hidden="true"
        className="absolute bottom-[8%] left-1/2 h-[62%] w-[78%] -translate-x-1/2 rounded-[999px] bg-[radial-gradient(ellipse_at_center,rgba(217,164,65,0.14),transparent_68%)] blur-2xl"
      />

      <picture>
        <source type="image/webp" srcSet="/images/nadson-hero-768.webp" />
        <img
          src="/images/nadson-hero-768.png"
          width="768"
          height="768"
          alt="Nadson Fernandes, Analista de Sistemas e Integrações"
          fetchPriority="high"
          decoding="async"
          className="relative z-10 h-auto max-h-[70vh] w-auto max-w-full object-contain drop-shadow-[0_28px_50px_rgba(0,0,0,0.55)] lg:max-h-[62vh]"
        />
      </picture>

      {/* Feather inferior: integra a base da foto ao fundo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-24 bg-gradient-to-t from-[var(--bg)] to-transparent"
      />
    </motion.div>
  )
}
