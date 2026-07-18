import { useRef } from 'react'
import { motion } from 'framer-motion'
import { ArrowDown } from 'lucide-react'
import { profile } from '../../data/portfolio'
import HeroPortrait from './HeroPortrait'
import HeroParticles from './HeroParticles'
import HeroBottomRibbon from './HeroBottomRibbon'
import HeroActions from './HeroActions'
import LocationBadge from './LocationBadge'

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  show: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1], delay },
  }),
}

export default function Hero() {
  const sectionRef = useRef(null)

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative flex min-h-[100svh] flex-col overflow-hidden bg-[var(--bg)] pt-20 md:pt-20"
    >
      {/* Fundo: vinheta discreta, sem grid neon */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(120%_80%_at_72%_-5%,var(--hero-glow),transparent_58%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_60%,var(--hero-vignette))]" />
      </div>

      {/* Partículas douradas — camada de fundo, atrás do conteúdo */}
      <HeroParticles />

      {/* Composição principal */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1500px] flex-1 flex-col px-6 md:px-10">
        <div className="relative flex flex-1 flex-col lg:grid lg:grid-cols-[1.02fr_0.98fr] lg:items-stretch lg:gap-8">
          {/* Fotografia — mobile: em fluxo · desktop: coluna direita, colada à base */}
          <div className="order-2 flex min-h-[42vh] flex-1 items-end justify-center lg:order-2 lg:col-start-2 lg:min-h-0 lg:h-full lg:items-end lg:justify-end">
            <HeroPortrait scrollRef={sectionRef} />
          </div>

          {/* Bloco de texto — desktop: coluna esquerda, centralizado verticalmente */}
          <div className="order-1 flex flex-col lg:order-1 lg:col-start-1 lg:row-start-1 lg:justify-center lg:self-stretch lg:py-8">
            {/* Label FOCO + linha dourada */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={0.85}
              className="mb-5 flex items-center gap-4 lg:mb-6"
            >
              <span className="eyebrow">Foco</span>
              <span className="h-px w-12 bg-[var(--gold-line-strong)]" aria-hidden="true" />
            </motion.div>

            {/* Headline principal (h1) */}
            <motion.h1
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={0.95}
              className="max-w-[34rem] text-[2.1rem] font-medium leading-[1.08] tracking-tight text-[var(--text)] sm:text-5xl lg:text-[clamp(2.6rem,3.7vw,3.5rem)]"
            >
              {profile.heroSupport}
            </motion.h1>

            {/* Texto de apoio */}
            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={1.08}
              className="mt-5 max-w-md text-base leading-relaxed text-[var(--muted)] md:text-lg"
            >
              {profile.heroSecondary}
            </motion.p>

            <motion.div variants={fadeUp} initial="hidden" animate="show" custom={1.2}>
              <HeroActions className="mt-7" />
            </motion.div>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={1.32}
              className="mt-7 flex items-center gap-6 lg:mt-8"
            >
              <LocationBadge />

              {/* Indicador de continuidade — apenas desktop */}
              <a
                href="#about"
                aria-label="Ir para a seção Sobre"
                className="group hidden h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[var(--line)] text-[var(--muted)] transition-colors duration-300 hover:border-[var(--accent)] hover:text-[var(--accent)] lg:flex"
              >
                <motion.span
                  animate={{ y: [0, 4, 0] }}
                  transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
                >
                  <ArrowDown size={17} strokeWidth={1.75} aria-hidden="true" />
                </motion.span>
              </a>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Faixa institucional na base */}
      <motion.div
        variants={fadeUp}
        initial="hidden"
        animate="show"
        custom={0.6}
        className="relative z-10 mt-4"
      >
        <HeroBottomRibbon />
      </motion.div>
    </section>
  )
}
