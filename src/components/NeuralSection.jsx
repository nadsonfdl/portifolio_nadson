import { createElement, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Bot, Database, MessageSquareText, Workflow } from 'lucide-react'

const operatingModes = [
  {
    title: 'Triagem com IA',
    text: 'Apoio na classificação de demandas, respostas assistidas e organização do conhecimento do suporte.',
    icon: Bot,
  },
  {
    title: 'Diagnóstico em dados',
    text: 'Análise de inconsistências em SQL, leitura de regras e investigação de impacto na operação.',
    icon: Database,
  },
  {
    title: 'Fluxos de atendimento',
    text: 'Conexão entre WhatsApp, Chatwoot/iTALK, Typebot, APIs e rotinas internas.',
    icon: MessageSquareText,
  },
  {
    title: 'Automação operacional',
    text: 'Redução de trabalho manual com webhooks, integrações e processos mais previsíveis.',
    icon: Workflow,
  },
]

export default function NeuralSection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section ref={ref} className="relative overflow-hidden bg-[#030607] border-y border-white/5">
      <div className="absolute inset-0 pointer-events-none opacity-35">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(0,229,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(0,229,255,0.04)_1px,transparent_1px)] bg-[size:72px_72px]" />
        <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(0,229,255,0.06),transparent_42%)]" />
      </div>

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-12 py-20 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-[0.85fr_1.15fr] gap-10 lg:gap-14 items-start">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <span className="text-xs font-mono-custom tracking-widest uppercase text-[#D9A441]">
              Modo de atuação
            </span>
            <h2 className="mt-4 text-3xl md:text-5xl font-black uppercase leading-none tracking-normal text-white">
              Do chamado
              <span className="block text-[#D9A441]">à solução</span>
            </h2>
            <p className="mt-6 text-base md:text-lg leading-relaxed text-white/60 max-w-xl">
              Um fluxo mais direto: entender o problema, rastrear evidências, consultar dados,
              conectar ferramentas e entregar uma resposta que faça sentido para a clínica.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {operatingModes.map(({ title, text, icon }, index) => (
              <motion.article
                key={title}
                initial={{ opacity: 0, y: 18 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.12 + index * 0.06, duration: 0.5 }}
                className="rounded-lg border border-white/10 bg-white/[0.025] p-5 hover:border-[#D9A441]/35 transition-colors"
              >
                <div className="w-10 h-10 rounded-lg border border-[#D9A441]/20 bg-[#D9A441]/10 flex items-center justify-center text-[#D9A441]">
                  {createElement(icon, { size: 20 })}
                </div>
                <h3 className="mt-5 text-lg font-bold text-white tracking-normal">{title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/58">{text}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
