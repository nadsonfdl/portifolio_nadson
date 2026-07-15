import { useMemo, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { testimonials } from '../data/portfolio'

function MarqueeRow({ items, direction = 'left', duration = '70s' }) {
  const rowItems = [...items, ...items]

  return (
    <div className="w-full overflow-hidden mask-blur-edges">
      <div
        className="flex min-w-max gap-5 hover:[animation-play-state:paused]"
        style={{ animation: `support-scroll-${direction} ${duration} linear infinite` }}
      >
        {rowItems.map((content, index) => (
          <article
            key={`${content}-${index}`}
            className="w-[300px] sm:w-[360px] md:w-[410px] flex-shrink-0 rounded-lg border border-white/10 bg-white/[0.025] p-5 md:p-6"
          >
            <p className="text-sm md:text-[15px] leading-relaxed text-white/68">"{content}"</p>
            <div className="mt-6 flex items-center gap-3 border-t border-white/10 pt-4">
              <div className="h-9 w-9 rounded-full border border-[#00e5ff]/30 bg-[#00e5ff]/10 flex items-center justify-center text-sm font-black text-[#00e5ff]">
                ★
              </div>
              <div>
                <p className="text-xs font-mono-custom uppercase tracking-widest text-white/70">
                  Cliente atendido
                </p>
                <p className="mt-1 text-[11px] text-white/35">Feedback real de suporte</p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}

export default function TestimonialsSection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  const { row1, row2 } = useMemo(() => {
    const half = Math.ceil(testimonials.length / 2)
    return {
      row1: testimonials.slice(0, half),
      row2: testimonials.slice(half),
    }
  }, [])

  return (
    <section
      id="testimonials"
      ref={ref}
      className="relative overflow-hidden bg-[#050505] py-20 md:py-28 border-y border-white/10"
    >
      <style>{`
        @keyframes support-scroll-left {
          from { transform: translateX(0); }
          to { transform: translateX(calc(-50% - 10px)); }
        }
        @keyframes support-scroll-right {
          from { transform: translateX(calc(-50% - 10px)); }
          to { transform: translateX(0); }
        }
        .mask-blur-edges {
          mask-image: linear-gradient(to right, transparent, black 8%, black 92%, transparent);
          -webkit-mask-image: linear-gradient(to right, transparent, black 8%, black 92%, transparent);
        }
      `}</style>

      <div className="max-w-[1400px] mx-auto px-6 md:px-12 mb-12 md:mb-16">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-3 rounded-full border border-[#00e5ff]/25 bg-[#00e5ff]/[0.055] px-4 py-2 mb-7"
        >
          <span className="h-2 w-2 rounded-full bg-[#00e5ff] animate-pulse" />
          <span className="text-xs font-mono-custom uppercase tracking-widest text-white/72">
            Média de satisfação: 4.66 / 5.0
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.1, duration: 0.65 }}
          className="grid grid-cols-1 lg:grid-cols-[0.95fr_1.05fr] gap-6 lg:gap-12 items-end"
        >
          <h2 className="text-4xl md:text-6xl font-black uppercase leading-none tracking-normal text-white">
            O suporte
            <span className="block text-[#00e5ff]">que o cliente lembra</span>
          </h2>
          <p className="text-base md:text-lg leading-relaxed text-white/62 max-w-2xl">
            Antes de qualquer automação, existe atendimento bem feito: escuta, diagnóstico,
            paciência e solução. Esses comentários eram parte importante do portfólio porque
            mostram a confiança construída na operação.
          </p>
        </motion.div>
      </div>

      <div className="flex flex-col gap-5 select-none">
        <MarqueeRow items={row1} direction="left" duration="78s" />
        <MarqueeRow items={row2} direction="right" duration="68s" />
      </div>
    </section>
  )
}
