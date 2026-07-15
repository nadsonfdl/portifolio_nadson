import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { aboutHighlights, focusAreas, skillGroups, supportMetrics } from '../data/portfolio'

function FocusCard({ area, index }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <motion.article
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.08, duration: 0.55 }}
      className="border border-white/10 bg-white/[0.025] p-5 rounded-lg hover:border-[#D9A441]/40 hover:bg-[#D9A441]/[0.04] transition-colors duration-300"
    >
      <span className="text-xs font-mono-custom text-[#D9A441]">0{index + 1}</span>
      <h3 className="mt-4 text-lg font-bold tracking-normal text-white">{area.title}</h3>
      <p className="mt-3 text-sm leading-relaxed text-white/60">{area.text}</p>
    </motion.article>
  )
}

function SkillGroup({ group, index }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <motion.article
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.04, duration: 0.5 }}
      className="rounded-lg border border-white/10 bg-[#0a0f13] p-5 hover:border-[#D9A441]/35 transition-colors duration-300"
    >
      <h3 className="text-xs font-mono-custom tracking-widest uppercase text-[#D9A441]">
        {group.category}
      </h3>
      <div className="mt-4 flex flex-wrap gap-2">
        {group.items.map(item => (
          <span
            key={item}
            className="rounded-full border border-white/10 bg-white/[0.035] px-3 py-1.5 text-xs font-semibold text-white/68"
          >
            {item}
          </span>
        ))}
      </div>
    </motion.article>
  )
}

function SupportMetric({ metric, index }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <motion.article
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.06, duration: 0.5 }}
      className="relative overflow-hidden rounded-lg border border-[#D9A441]/20 bg-[#D9A441]/[0.045] p-5"
    >
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#D9A441] to-transparent opacity-70" />
      <p className="text-3xl md:text-4xl font-black text-white tracking-normal">{metric.value}</p>
      <p className="mt-3 text-xs md:text-sm leading-relaxed text-white/55">{metric.label}</p>
    </motion.article>
  )
}

export default function IntroSection() {
  const headerRef = useRef(null)
  const inView = useInView(headerRef, { once: true, margin: '-80px' })

  return (
    <section id="about" className="relative overflow-hidden border-y border-white/10 bg-[#050505]">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 py-20 md:py-28">
        <div ref={headerRef} className="grid grid-cols-1 lg:grid-cols-[0.95fr_1.05fr] gap-10 lg:gap-16 items-start">
          <div>
            <motion.span
              initial={{ opacity: 0, x: -16 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5 }}
              className="text-xs font-mono-custom tracking-widest uppercase text-[#D9A441]"
            >
              Sobre
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.08, duration: 0.65 }}
              className="mt-4 text-4xl md:text-6xl font-black uppercase leading-none tracking-normal text-white"
            >
              Tecnologia para
              <span className="block text-white/45">rotina clínica</span>
            </motion.h2>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.16, duration: 0.65 }}
            className="text-base md:text-lg leading-relaxed text-white/65"
          >
            <p>
              Nadson atua entre suporte técnico avançado, sistemas de saúde,
              integrações, banco de dados e automações com IA. A força do perfil está
              em entender a operação da clínica e transformar problemas recorrentes em
              soluções práticas, rastreáveis e úteis para o time.
            </p>
            <ul className="mt-7 grid grid-cols-1 gap-3">
              {aboutHighlights.map(item => (
                <li key={item} className="flex gap-3 text-sm md:text-base text-white/70">
                  <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[#D9A441]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mt-14">
          {supportMetrics.map((metric, index) => (
            <SupportMetric key={metric.label} metric={metric} index={index} />
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 mt-5">
          {focusAreas.map((area, index) => (
            <FocusCard key={area.title} area={area} index={index} />
          ))}
        </div>

        <div className="mt-20">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 border-b border-white/10 pb-6 mb-8">
            <div>
              <span className="text-xs font-mono-custom tracking-widest uppercase text-[#D9A441]">
                Habilidades
              </span>
              <h2 className="mt-3 text-3xl md:text-5xl font-black uppercase leading-none tracking-normal text-white">
                Stack e ferramentas
              </h2>
            </div>
            <p className="max-w-xl text-sm md:text-base text-white/55 leading-relaxed">
              Organização por domínio de atuação, cobrindo desenvolvimento, integrações,
              saúde suplementar, automação e atendimento.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {skillGroups.map((group, index) => (
              <SkillGroup key={group.category} group={group} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
