import { createElement, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Mail, MapPin, MessageCircle } from 'lucide-react'
import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { profile } from '../data/portfolio'

const contactLinks = [
  { label: 'WhatsApp', value: profile.whatsappLabel, href: profile.whatsapp, icon: MessageCircle },
  { label: 'E-mail', value: profile.email, href: `mailto:${profile.email}`, icon: Mail },
  { label: 'GitHub', value: 'github.com/nadsonfdl', href: profile.github, icon: FaGithub },
  { label: 'LinkedIn', value: 'linkedin.com/in/nadson-fernandes', href: profile.linkedin, icon: FaLinkedin },
]

export default function Footer() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-50px' })

  return (
    <footer
      id="contact"
      ref={ref}
      className="relative overflow-hidden bg-[#050505]"
      style={{ borderTop: '1px solid var(--color-border)' }}
    >
      <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(180deg,rgba(0,229,255,0.06),transparent_45%)]" />

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-12 pt-20 pb-10">
        <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-12 lg:gap-16 mb-14">
          <div>
            <motion.span
              initial={{ opacity: 0, x: -16 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5 }}
              className="text-xs font-mono-custom tracking-widest uppercase text-[#D9A441]"
            >
              Contato
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.08, duration: 0.65 }}
              className="mt-4 text-4xl md:text-6xl font-black uppercase leading-none tracking-normal text-white"
            >
              Vamos falar
              <span className="block text-white/45">sobre tecnologia?</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.16, duration: 0.6 }}
              className="mt-6 max-w-2xl text-base md:text-lg leading-relaxed text-white/62"
            >
              Aberto a conversas sobre suporte avançado, automações, IA aplicada,
              integrações e sistemas para clínicas.
            </motion.p>
            <motion.a
              initial={{ opacity: 0, y: 18 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.24, duration: 0.6 }}
              href={profile.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#D9A441] px-6 py-3 text-sm font-black uppercase tracking-widest text-black hover:bg-white transition-colors"
            >
              <MessageCircle size={18} />
              Chamar no WhatsApp
            </motion.a>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 26 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.18, duration: 0.65 }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            {contactLinks.map(({ label, value, href, icon }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith('mailto:') ? undefined : '_blank'}
                rel={href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                className="rounded-lg border border-white/10 bg-white/[0.025] p-5 hover:border-[#D9A441]/40 hover:bg-[#D9A441]/[0.035] transition-colors"
              >
                <div className="w-10 h-10 rounded-lg border border-[#D9A441]/25 bg-[#D9A441]/10 flex items-center justify-center text-[#D9A441]">
                  {createElement(icon, { size: 20 })}
                </div>
                <p className="mt-5 text-xs font-mono-custom tracking-widest uppercase text-white/40">
                  {label}
                </p>
                <p className="mt-2 text-sm font-semibold text-white/75 break-words">{value}</p>
              </a>
            ))}

            <div className="rounded-lg border border-white/10 bg-white/[0.025] p-5 sm:col-span-2">
              <div className="w-10 h-10 rounded-lg border border-[#D9A441]/25 bg-[#D9A441]/10 flex items-center justify-center text-[#D9A441]">
                <MapPin size={20} />
              </div>
              <p className="mt-5 text-xs font-mono-custom tracking-widest uppercase text-white/40">
                Localização
              </p>
              <p className="mt-2 text-sm font-semibold text-white/75">{profile.location}</p>
            </div>
          </motion.div>
        </div>

        <div className="h-px mb-7 bg-white/10" />

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <span className="text-sm font-mono-custom text-white/28">
            © 2026 {profile.name}
          </span>
          <span className="text-xs font-mono-custom text-white/28">
            React + Vite + Framer Motion
          </span>
        </div>
      </div>
    </footer>
  )
}
