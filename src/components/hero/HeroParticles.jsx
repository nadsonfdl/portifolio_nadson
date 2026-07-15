import { useEffect, useMemo, useState } from 'react'

/**
 * Partículas douradas sutis — SOMENTE no Hero.
 *
 * - CSS puro (animação por transform/opacity), sem rAF nem biblioteca.
 * - Densidade por breakpoint (desktop 30 / tablet 18 / mobile 9).
 * - Camada de fundo (z-0), atrás da foto e dos textos, sem capturar cliques.
 * - Respeita prefers-reduced-motion: a regra global em index.css congela a
 *   animação, deixando apenas pontos estáticos discretos.
 */
function useParticleCount() {
  const [count, setCount] = useState(0)
  useEffect(() => {
    const compute = () => {
      const w = window.innerWidth
      setCount(w < 640 ? 16 : w < 1024 ? 30 : 48)
    }
    compute()
    window.addEventListener('resize', compute)
    return () => window.removeEventListener('resize', compute)
  }, [])
  return count
}

// Pseudo-aleatório determinístico (Math.sin é puro) — evita impureza na
// renderização e mantém as posições estáveis entre renders.
const rng = (i, salt) => {
  const x = Math.sin((i + 1) * 12.9898 + salt * 78.233) * 43758.5453
  return x - Math.floor(x)
}

export default function HeroParticles() {
  const count = useParticleCount()

  const particles = useMemo(
    () =>
      Array.from({ length: count }).map((_, i) => ({
        left: rng(i, 1) * 100,
        top: rng(i, 2) * 100,
        size: rng(i, 3) < 0.14 ? 3 + rng(i, 4) : 1 + rng(i, 5) * 1.6,
        opacity: 0.14 + rng(i, 6) * 0.26,
        duration: 13 + rng(i, 7) * 12,
        delay: -14 * rng(i, 8),
        dx: (rng(i, 9) - 0.5) * 44,
        dy: -14 - rng(i, 10) * 26,
      })),
    [count],
  )

  if (particles.length === 0) return null

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
      {particles.map((p, i) => (
        <span
          key={i}
          className="hero-particle absolute rounded-full"
          style={{
            left: `${p.left}%`,
            top: `${p.top}%`,
            width: `${p.size}px`,
            height: `${p.size}px`,
            background: 'rgba(217, 164, 65, 0.9)',
            boxShadow: '0 0 6px rgba(217, 164, 65, 0.35)',
            '--po': p.opacity,
            '--px': `${p.dx}px`,
            '--py': `${p.dy}px`,
            '--pd': `${p.duration}s`,
            animationDelay: `${p.delay}s`,
            opacity: p.opacity,
          }}
        />
      ))}
    </div>
  )
}
