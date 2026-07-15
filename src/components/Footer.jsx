import { createElement } from 'react'
import { ArrowUpRight, Download, Mail, MapPin } from 'lucide-react'
import { FaGithub, FaLinkedin, FaWhatsapp } from 'react-icons/fa'
import SectionHeading from './ui/SectionHeading'
import { contactContent, profile } from '../data/portfolio'

const primaryLinks = [
  { label: 'LinkedIn', value: 'in/nadson-fernandes', href: profile.linkedin, icon: FaLinkedin, external: true },
  { label: 'E-mail', value: profile.email, href: `mailto:${profile.email}`, icon: Mail },
  { label: 'GitHub', value: 'github.com/nadsonfdl', href: profile.github, icon: FaGithub, external: true },
]

export default function Footer() {
  return (
    <footer id="contact" className="relative border-t border-[var(--line)] bg-[var(--surface-base)]">
      <div className="mx-auto w-full max-w-[1400px] px-6 py-20 md:px-10 md:py-28">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Chamada */}
          <div className="lg:col-span-7">
            <SectionHeading
              eyebrow={contactContent.eyebrow}
              title={contactContent.title}
              lead={contactContent.lead}
            />

            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
              <a
                href={profile.resume}
                download
                className="group inline-flex items-center gap-2.5 rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-[var(--ink)] transition-colors duration-300 hover:bg-[var(--accent-soft)]"
              >
                <Download size={17} strokeWidth={1.75} aria-hidden="true" />
                Baixar currículo
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="link-underline inline-flex items-center gap-2 text-sm font-semibold text-[var(--text)] hover:text-[var(--accent)]"
              >
                LinkedIn
                <ArrowUpRight size={15} strokeWidth={2} aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Detalhes de contato */}
          <div className="lg:col-span-4 lg:col-start-9">
            <ul className="divide-y divide-[var(--line)] border-y border-[var(--line)]">
              {primaryLinks.map(({ label, value, href, icon, external }) => (
                <li key={label}>
                  <a
                    href={href}
                    target={external ? '_blank' : undefined}
                    rel={external ? 'noopener noreferrer' : undefined}
                    className="group flex items-center justify-between gap-4 py-4 transition-colors hover:text-[var(--accent)]"
                  >
                    <span className="flex items-center gap-3">
                      {createElement(icon, { size: 16, className: 'text-[var(--faint)] group-hover:text-[var(--accent)]', 'aria-hidden': 'true' })}
                      <span className="text-xs font-mono-custom uppercase tracking-[0.16em] text-[var(--faint)]">
                        {label}
                      </span>
                    </span>
                    <span className="truncate text-sm text-[var(--muted)] group-hover:text-[var(--text)]">
                      {value}
                    </span>
                  </a>
                </li>
              ))}
            </ul>

            {/* WhatsApp e localização — menor destaque */}
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[var(--faint)]">
              <a
                href={profile.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:text-[var(--accent)]"
              >
                <FaWhatsapp size={14} aria-hidden="true" />
                WhatsApp
              </a>
              <span className="inline-flex items-center gap-2">
                <MapPin size={14} aria-hidden="true" />
                {profile.location}
              </span>
            </div>
          </div>
        </div>

        {/* Rodapé */}
        <div className="mt-16 flex flex-col items-start justify-between gap-3 border-t border-[var(--line)] pt-7 sm:flex-row sm:items-center">
          <span className="text-sm text-[var(--faint)]">© 2026 {profile.name}</span>
          <span className="font-mono-custom text-xs text-[var(--faint)]">
            Analista de Sistemas e Integrações
          </span>
        </div>
      </div>
    </footer>
  )
}
