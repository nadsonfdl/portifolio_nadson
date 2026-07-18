import { useCallback, useState } from 'react'

const KEY = 'nadson-portfolio-theme'
const META = { dark: '#080806', light: '#f5f2eb' }

// O tema inicial já foi aplicado no <html data-theme> pelo script inline do
// index.html (antes do primeiro paint). Aqui só lemos esse valor.
function readTheme() {
  if (typeof document === 'undefined') return 'dark'
  const t = document.documentElement.getAttribute('data-theme')
  return t === 'light' ? 'light' : 'dark'
}

export function useTheme() {
  const [theme, setTheme] = useState(readTheme)

  const apply = useCallback(next => {
    const root = document.documentElement
    const reduce =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    // Transição suave só durante a troca (e só sem reduced-motion).
    if (!reduce) {
      root.classList.add('theme-transition')
      window.setTimeout(() => root.classList.remove('theme-transition'), 320)
    }

    root.setAttribute('data-theme', next)
    try {
      localStorage.setItem(KEY, next)
    } catch {
      /* localStorage indisponível — ignora */
    }
    const meta = document.querySelector('meta[name="theme-color"]')
    if (meta) meta.setAttribute('content', META[next])
    setTheme(next)
  }, [])

  const toggle = useCallback(() => {
    apply(readTheme() === 'dark' ? 'light' : 'dark')
  }, [apply])

  return { theme, toggle }
}
