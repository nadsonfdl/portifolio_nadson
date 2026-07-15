import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { BriefcaseBusiness, CheckCircle2 } from 'lucide-react'
import { experience } from '../data/portfolio'

export default function ExperienceSection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="experience" ref={ref} className="relative overflow-hidden bg-[#050505]">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 py-20 md:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-[0.8fr_1.2fr] gap-10 lg:gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <span className="text-xs font-mono-custom tracking-widest uppercase text-[#00e5ff]">
              Experiência
            </span>
            <h2 className="mt-4 text-4xl md:text-6xl font-black uppercase leading-none tracking-normal text-white">
              Operação real,
              <span className="block text-white/45">produto e suporte</span>
            </h2>
            <p className="mt-6 text-base md:text-lg leading-relaxed text-white/60 max-w-xl">
              Atuação no ponto onde tecnologia, atendimento e rotina clínica precisam funcionar
              juntos: diagnóstico técnico, banco de dados, integrações e melhoria contínua.
            </p>
          </motion.div>

          <motion.article
            initial={{ opacity: 0, y: 28 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.12, duration: 0.7 }}
            className="relative border border-white/10 bg-white/[0.025] p-6 md:p-8 rounded-lg overflow-hidden"
          >
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#00e5ff] to-transparent opacity-80" />

            <div className="flex flex-col sm:flex-row sm:items-start gap-5 sm:gap-6 pb-7 border-b border-white/10">
              <div className="w-12 h-12 rounded-xl bg-[#00e5ff]/10 border border-[#00e5ff]/25 flex items-center justify-center text-[#00e5ff]">
                <BriefcaseBusiness size={24} />
              </div>
              <div>
                <h3 className="text-2xl md:text-3xl font-black tracking-normal text-white">
                  {experience.role}
                </h3>
                <p className="mt-2 text-sm md:text-base text-[#00e5ff] font-mono-custom">
                  {experience.company}
                </p>
              </div>
            </div>

            <ul className="mt-7 grid grid-cols-1 gap-4">
              {experience.activities.map((activity, index) => (
                <motion.li
                  key={activity}
                  initial={{ opacity: 0, x: 18 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.22 + index * 0.06, duration: 0.5 }}
                  className="flex gap-3 text-sm md:text-base leading-relaxed text-white/70"
                >
                  <CheckCircle2 size={18} className="mt-1 flex-shrink-0 text-[#00e5ff]" />
                  <span>{activity}</span>
                </motion.li>
              ))}
            </ul>
          </motion.article>
        </div>
      </div>
    </section>
  )
}
