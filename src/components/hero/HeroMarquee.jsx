/**
 * Faixa tipográfica gigante na base do Hero.
 *
 * - Marquee horizontal lento e contínuo, cortado pelas bordas.
 * - Duas metades idênticas para loop perfeito (translateX -50%).
 * - Decorativo: marcado com aria-hidden (o h1 real vive em Hero.jsx).
 * - A animação é desativada via CSS em prefers-reduced-motion
 *   (regra .hero-marquee-track em index.css).
 */
const WORDS = ['Nadson Fernandes', 'Analista de Sistemas e Integrações']

function Group() {
  // Repete a sequência algumas vezes para garantir largura > viewport.
  return (
    <div className="flex shrink-0 items-center">
      {Array.from({ length: 3 }).flatMap((_, r) =>
        WORDS.map((word, i) => (
          <span key={`${r}-${i}`} className="flex items-center">
            <span className="px-6">{word}</span>
            <span className="text-[var(--accent)]" aria-hidden="true">—</span>
          </span>
        )),
      )}
    </div>
  )
}

export default function HeroMarquee() {
  return (
    <div
      aria-hidden="true"
      className="w-full select-none overflow-hidden border-t border-[var(--line)] py-4 md:py-6"
    >
      <div className="hero-marquee-track flex w-max whitespace-nowrap font-display font-medium leading-none tracking-tight text-[var(--text)] [font-size:clamp(2.25rem,7vw,6.5rem)]">
        <Group />
        <Group />
      </div>
    </div>
  )
}
