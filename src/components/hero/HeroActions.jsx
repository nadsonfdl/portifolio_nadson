import { createElement } from 'react'
import { ArrowRight, Download } from 'lucide-react'
import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { profile } from '../../data/portfolio'

const socials = [
  { label: 'LinkedIn', href: profile.linkedin, icon: FaLinkedin },
  { label: 'GitHub', href: profile.github, icon: FaGithub },
]

/**
 * Ações principais do Hero: Ver projetos + Baixar currículo,
 * com LinkedIn/GitHub como ações secundárias (ícones).
 */
export default function HeroActions({ className = '' }) {
  return (
    <div className={`flex flex-wrap items-center gap-x-6 gap-y-4 ${className}`}>
      <a
        href="#projects"
        className="group inline-flex items-center gap-3 rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-[var(--ink)] transition-colors duration-300 hover:bg-[var(--accent-soft)]"
      >
        Ver projetos
        <ArrowRight
          size={17}
          strokeWidth={2}
          className="transition-transform duration-300 group-hover:translate-x-1"
          aria-hidden="true"
        />
      </a>

      <a
        href={profile.resume}
        download
        className="group inline-flex items-center gap-2.5 text-sm font-semibold text-[var(--text)] transition-colors duration-300 hover:text-[var(--accent)]"
      >
        <Download size={17} strokeWidth={1.75} aria-hidden="true" />
        <span className="relative">
          Baixar currículo
          <span className="absolute -bottom-1 left-0 h-px w-0 bg-[var(--accent)] transition-all duration-300 group-hover:w-full" />
        </span>
      </a>

      <span className="hidden h-5 w-px bg-[var(--line)] sm:block" aria-hidden="true" />

      <div className="flex items-center gap-2">
        {socials.map(({ label, href, icon }) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--line)] text-[var(--muted)] transition-colors duration-300 hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            {createElement(icon, { size: 17, 'aria-hidden': 'true' })}
          </a>
        ))}
      </div>
    </div>
  )
}
