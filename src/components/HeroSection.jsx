import { motion } from 'framer-motion'
import { ArrowUpRight, MessageCircle } from 'lucide-react'
import { profile } from '../data/portfolio'

const heroTags = [
  'iGUT Clínicas',
  'IA aplicada',
  'SQL',
  'APIs',
  'Chatwoot/iTALK',
  'TISS/XML',
]

function HeroBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,5,5,0)_0%,#050505_95%)]" />
      <div className="absolute inset-0 opacity-25 bg-[linear-gradient(rgba(0,229,255,0.045)_1px,transparent_1px),linear-gradient(90deg,rgba(0,229,255,0.045)_1px,transparent_1px)] bg-[size:88px_88px]" />
      <div className="absolute inset-0 bg-[linear-gradient(120deg,rgba(0,229,255,0.08),transparent_34%,rgba(56,189,248,0.04))]" />
    </div>
  )
}

export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden flex items-center pt-24 pb-14 md:pt-24 md:pb-16"
    >
      <HeroBackground />

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-12 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-[1.02fr_0.98fr] gap-10 lg:gap-14 xl:gap-20 items-center">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.55 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#00e5ff]/25 bg-[#00e5ff]/5 mb-7"
            >
              <span className="w-2 h-2 rounded-full bg-[#00e5ff] animate-pulse" />
              <span className="text-xs font-mono-custom tracking-widest uppercase text-white/60">
                {profile.position}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.95, duration: 0.65, ease: [0.76, 0, 0.24, 1] }}
              className="text-5xl sm:text-6xl lg:text-7xl xl:text-[5.25rem] font-black uppercase leading-[0.95] tracking-normal text-white"
            >
              Nadson
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#00e5ff] via-[#38bdf8] to-[#7c3aed]">
                Fernandes
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.08, duration: 0.6 }}
              className="mt-7 max-w-2xl text-xl md:text-2xl lg:text-[1.7rem] font-semibold leading-snug text-white"
            >
              {profile.headline}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.18, duration: 0.6 }}
              className="mt-5 max-w-2xl text-base md:text-lg leading-relaxed text-white/64"
            >
              {profile.description}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.28, duration: 0.6 }}
              className="mt-8 flex flex-col sm:flex-row gap-3 sm:items-center"
            >
              <a
                href="#projects"
                className="inline-flex items-center justify-center gap-3 rounded-full bg-[#00e5ff] px-6 py-3 text-sm font-black uppercase tracking-widest text-black hover:bg-white transition-colors duration-300"
              >
                Ver projetos
                <ArrowUpRight size={17} strokeWidth={2.5} />
              </a>
              <a
                href={profile.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 rounded-full border border-white/10 bg-white/[0.03] px-6 py-3 text-sm font-semibold text-white hover:border-[#00e5ff]/50 hover:text-[#00e5ff] transition-colors duration-300"
              >
                <MessageCircle size={17} />
                Falar no WhatsApp
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.42, duration: 0.6 }}
              className="flex flex-wrap gap-2.5 mt-9"
            >
              {heroTags.map(tag => (
                <span
                  key={tag}
                  className="px-3 py-1.5 text-xs font-mono-custom rounded-full border border-white/10 bg-white/[0.025] text-white/55"
                >
                  {tag}
                </span>
              ))}
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.05, duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
            className="relative flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-[350px] sm:max-w-[390px] lg:max-w-[400px] xl:max-w-[410px]">
              <div className="absolute -inset-4 rounded-lg bg-[#00e5ff]/10 blur-2xl opacity-45" />
              <div className="relative aspect-[4/5] overflow-hidden rounded-lg border border-white/10 bg-[linear-gradient(160deg,rgba(255,255,255,0.055),rgba(0,229,255,0.055))] shadow-[0_24px_70px_rgba(0,0,0,0.45)]">
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,229,255,0.10),transparent_35%,rgba(0,0,0,0.24))]" />
                <img
                  src="/nadson_recorte.png"
                  alt="Nadson Fernandes"
                  className="relative z-10 h-full w-full object-contain object-bottom"
                  style={{ filter: 'contrast(1.04) drop-shadow(0 18px 28px rgba(0,0,0,0.78))' }}
                  onError={event => {
                    event.currentTarget.src = '/nadson.jpg'
                  }}
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
