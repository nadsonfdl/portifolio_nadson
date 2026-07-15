import { useRef } from 'react'
import { motion } from 'framer-motion'
import { ArrowDown } from 'lucide-react'
import { profile } from '../../data/portfolio'
import HeroPortrait from './HeroPortrait'
import HeroParticles from './HeroParticles'
import HeroBottomRibbon from './HeroBottomRibbon'
import HeroActions from './HeroActions'
import LocationBadge from './LocationBadge'
import RoleBadge from './RoleBadge'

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
      className="relative flex min-h-[100svh] flex-col overflow-hidden bg-[var(--bg)] pt-20 md:pt-24"
    >
      {/* Fundo: vinheta discreta, sem grid neon */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(120%_80%_at_70%_-5%,rgba(217,164,65,0.07),transparent_60%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_62%,rgba(0,0,0,0.45))]" />
      </div>

      {/* Partículas douradas — camada de fundo, atrás do conteúdo */}
      <HeroParticles />

      {/* Título semântico para leitores de tela e SEO (o visual é o marquee) */}
      <h1 className="sr-only">
        {profile.name} — {profile.roleShort}
      </h1>

      {/* Composição principal */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1500px] flex-1 flex-col px-6 md:px-10">
        <div className="relative flex flex-1 flex-col lg:grid lg:grid-cols-2 lg:items-center lg:gap-10">
          {/* Cargo/áreas — mobile: topo · desktop: sobreposto no canto sup. direito */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={0.9}
            className="order-1 mb-6 lg:absolute lg:right-0 lg:top-4 lg:z-20 lg:mb-0"
          >
            <RoleBadge className="lg:items-end lg:text-right" />
          </motion.div>

          {/* Fotografia dominante — mobile: em fluxo · desktop: coluna direita */}
          <div className="order-2 flex min-h-[44vh] flex-1 items-end justify-center lg:order-2 lg:col-start-2 lg:min-h-0 lg:h-full">
            <HeroPortrait scrollRef={sectionRef} />
          </div>

          {/* Texto: frase de apoio + ações + localização — desktop: coluna esquerda */}
          <div className="order-3 mt-8 flex flex-col lg:order-1 lg:col-start-1 lg:row-start-1 lg:mt-0 lg:justify-center lg:self-stretch lg:py-10">
            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={1.05}
              className="max-w-xl text-lg font-medium leading-snug text-[var(--text)] md:text-xl lg:max-w-[26rem] lg:text-[1.4rem]"
            >
              {profile.heroSupport}
            </motion.p>

            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={1.12}
              className="measure mt-4 text-sm leading-relaxed text-[var(--muted)] md:text-base"
            >
              {profile.heroSecondary}
            </motion.p>

            <motion.div variants={fadeUp} initial="hidden" animate="show" custom={1.18}>
              <HeroActions className="mt-7" />
            </motion.div>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={1.3}
              className="mt-8 flex items-center gap-6 lg:mt-12"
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
        className="relative z-10 mt-6"
      >
        <HeroBottomRibbon />
      </motion.div>
    </section>
  )
}
