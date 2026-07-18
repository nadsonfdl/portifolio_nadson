import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { navLinks, profile } from '../data/portfolio'
import ThemeToggle from './ThemeToggle'

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const menuRef = useRef(null)
  const toggleRef = useRef(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Menu mobile: scroll-lock + Escape + foco + trap simples de Tab.
  useEffect(() => {
    if (!menuOpen) return

    const previouslyFocused = document.activeElement
    document.body.style.overflow = 'hidden'

    const focusables = () =>
      menuRef.current
        ? Array.from(
            menuRef.current.querySelectorAll(
              'a[href], button:not([disabled])',
            ),
          )
        : []

    focusables()[0]?.focus()

    const onKeyDown = event => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        return
      }
      if (event.key === 'Tab') {
        const items = focusables()
        if (items.length === 0) return
        const first = items[0]
        const last = items[items.length - 1]
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault()
          last.focus()
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault()
          first.focus()
        }
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = ''
      if (previouslyFocused instanceof HTMLElement) previouslyFocused.focus()
    }
  }, [menuOpen])

  const closeMenu = () => setMenuOpen(false)

  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-x-0 top-0 z-[100] transition-colors duration-500"
        style={{
          background: scrolled ? 'var(--header-bg)' : 'transparent',
          backdropFilter: scrolled ? 'blur(14px)' : 'none',
          borderBottom: scrolled ? '1px solid var(--line)' : '1px solid transparent',
        }}
      >
        <div className="mx-auto flex h-16 max-w-[1500px] items-center justify-between px-6 md:px-10">
          {/* Marca / monograma */}
          <a
            href="#home"
            onClick={closeMenu}
            aria-label="Nadson Fernandes — início"
            className="group flex items-center gap-3"
          >
            <svg width="31" height="31" viewBox="0 0 512 512" aria-hidden="true" className="flex-shrink-0">
              <defs>
                <linearGradient id="goldN" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="var(--gold-a)" />
                  <stop offset="45%" stopColor="var(--gold-c)" />
                  <stop offset="100%" stopColor="var(--gold-a)" />
                </linearGradient>
              </defs>
              <path
                d="M160 362 V150 L352 362 V150"
                fill="none"
                stroke="url(#goldN)"
                strokeWidth="76"
                strokeLinejoin="bevel"
              />
            </svg>
            <span className="font-display text-base font-semibold tracking-tight text-[var(--text)] transition-colors group-hover:text-[var(--accent)] md:text-[17px]">
              {profile.name}
            </span>
          </a>

          <div className="flex items-center gap-3 md:gap-5">
            {/* Navegação desktop */}
            <div className="hidden items-center gap-8 md:flex">
            <nav aria-label="Principal" className="flex items-center gap-8">
              {navLinks.map(link => (
                <a
                  key={link.href}
                  href={link.href}
                  className="group relative text-sm font-medium text-[var(--muted)] transition-colors duration-200 hover:text-[var(--text)]"
                >
                  {link.label}
                  <span className="absolute -bottom-1 left-0 h-px w-0 bg-[var(--accent)] transition-all duration-300 group-hover:w-full" />
                </a>
              ))}
            </nav>
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-[var(--accent)] shadow-[0_0_8px_var(--gold-glow)]"
            />
          </div>

            <ThemeToggle className="flex-shrink-0" />

            {/* Botão do menu mobile */}
          <button
            ref={toggleRef}
            onClick={() => setMenuOpen(value => !value)}
            className="flex flex-col gap-1.5 rounded-md border border-[var(--line)] p-2.5 md:hidden"
            aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
          >
            <motion.span
              animate={menuOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
              transition={{ duration: 0.25 }}
              className="block h-0.5 w-5 bg-[var(--text)]"
            />
            <motion.span
              animate={menuOpen ? { opacity: 0 } : { opacity: 1 }}
              transition={{ duration: 0.2 }}
              className="block h-0.5 w-5 bg-[var(--text)]"
            />
            <motion.span
              animate={menuOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
              transition={{ duration: 0.25 }}
              className="block h-0.5 w-5 bg-[var(--text)]"
            />
          </button>
          </div>
        </div>
      </motion.header>

      {/* Menu mobile em tela cheia */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            ref={menuRef}
            role="dialog"
            aria-modal="true"
            aria-label="Menu de navegação"
            key="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[99] flex flex-col justify-between bg-[var(--bg)] px-6 pb-10 pt-24 md:hidden"
          >
            <nav aria-label="Principal (mobile)" className="flex flex-col gap-2">
              {navLinks.map((link, index) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={closeMenu}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.06 + 0.05, duration: 0.35 }}
                  className="font-display text-4xl font-medium tracking-tight text-[var(--text)] transition-colors hover:text-[var(--accent)]"
                >
                  {link.label}
                </motion.a>
              ))}
            </nav>

            <div className="border-t border-[var(--line)] pt-6">
              <p className="text-[10px] font-mono-custom uppercase tracking-[0.22em] text-[var(--faint)]">
                Contato
              </p>
              <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-[var(--muted)]">
                <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-[var(--accent)]">
                  LinkedIn
                </a>
                <a href={profile.github} target="_blank" rel="noopener noreferrer" className="hover:text-[var(--accent)]">
                  GitHub
                </a>
                <a href={`mailto:${profile.email}`} className="hover:text-[var(--accent)]">
                  E-mail
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
