import { createElement, useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { FaGithub, FaLinkedin, FaWhatsapp } from 'react-icons/fa'
import { navLinks, profile } from '../data/portfolio'

const socials = [
  { label: 'GitHub', href: profile.github, icon: FaGithub },
  { label: 'LinkedIn', href: profile.linkedin, icon: FaLinkedin },
  { label: 'WhatsApp', href: profile.whatsapp, icon: FaWhatsapp },
]

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const closeMenu = () => setMenuOpen(false)

  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: -18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7, duration: 0.55, ease: [0.76, 0, 0.24, 1] }}
        className="fixed top-0 left-0 right-0 z-[100]"
      >
        <div
          className="transition-all duration-500"
          style={{
            background: scrolled ? 'rgba(5,10,14,0.86)' : 'rgba(5,5,5,0.18)',
            backdropFilter: scrolled ? 'blur(18px)' : 'blur(8px)',
            borderBottom: scrolled
              ? '1px solid var(--color-border)'
              : '1px solid rgba(255,255,255,0.03)',
          }}
        >
          <div className="max-w-[1400px] mx-auto px-5 md:px-10 h-16 flex items-center justify-between gap-5">
            <a href="#home" className="flex flex-col leading-none select-none" onClick={closeMenu}>
              <span className="text-[10px] tracking-widest uppercase font-mono-custom text-white/40">
                HealthTech + IA
              </span>
              <span className="text-base font-bold tracking-normal leading-tight text-white">
                Nadson <span className="text-[#00e5ff]">Fernandes</span>
              </span>
            </a>

            <nav className="hidden lg:flex items-center gap-7">
              {navLinks.map(link => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-sm font-medium text-white/50 hover:text-white transition-colors duration-200 relative group"
                >
                  {link.label}
                  <span className="absolute -bottom-1 left-0 w-0 h-px bg-[#00e5ff] group-hover:w-full transition-all duration-300" />
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-4">
              <div className="hidden md:flex items-center gap-3">
                {socials.map(({ label, href, icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="w-9 h-9 rounded-full border border-white/10 bg-white/[0.03] text-white/60 hover:text-[#00e5ff] hover:border-[#00e5ff]/40 transition-colors duration-300 flex items-center justify-center"
                  >
                    {createElement(icon, { size: 18 })}
                  </a>
                ))}
              </div>

              <a
                href={`mailto:${profile.email}`}
                className="hidden sm:inline-flex text-sm font-semibold px-4 py-2 rounded-full border border-[#00e5ff]/25 text-white hover:bg-[#00e5ff]/10 hover:border-[#00e5ff]/60 transition-all duration-300"
              >
                Conversar
              </a>

              <button
                onClick={() => setMenuOpen(value => !value)}
                className="lg:hidden flex flex-col gap-1.5 p-2 rounded-lg border border-white/10 bg-white/[0.03]"
                aria-label="Abrir menu"
                aria-expanded={menuOpen}
              >
                <motion.span
                  animate={menuOpen ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }}
                  transition={{ duration: 0.25 }}
                  className="block w-6 h-0.5 bg-white"
                />
                <motion.span
                  animate={menuOpen ? { opacity: 0 } : { opacity: 1 }}
                  transition={{ duration: 0.2 }}
                  className="block w-6 h-0.5 bg-white"
                />
                <motion.span
                  animate={menuOpen ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }}
                  transition={{ duration: 0.25 }}
                  className="block w-6 h-0.5 bg-white"
                />
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="mobile-nav"
            initial={{ opacity: 0, y: '-100%' }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: '-100%' }}
            transition={{ duration: 0.42, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[99] flex flex-col justify-between px-6 pt-24 pb-8 bg-[#05080b]"
          >
            <nav className="flex flex-col gap-3">
              {navLinks.map((link, index) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={closeMenu}
                  initial={{ opacity: 0, x: -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -24 }}
                  transition={{ delay: index * 0.06 + 0.08, duration: 0.35 }}
                  className="text-4xl sm:text-5xl font-black uppercase tracking-normal text-white hover:text-[#00e5ff] transition-colors"
                >
                  {link.label}
                </motion.a>
              ))}
            </nav>

            <div className="border-t border-white/10 pt-6">
              <p className="text-xs mb-4 text-white/45 font-mono-custom uppercase tracking-widest">
                Contato rápido
              </p>
              <div className="flex flex-wrap gap-3">
                {socials.map(({ label, href, icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-3 text-sm font-semibold text-white/75 hover:text-[#00e5ff] hover:border-[#00e5ff]/40 transition-colors"
                    aria-label={label}
                  >
                    {createElement(icon, { size: 18 })}
                    {label}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
