import { heroSpecialties } from '../../data/portfolio'

/**
 * Faixa institucional na base do Hero.
 *
 * Substitui o antigo letreiro em loop. Aqui NÃO há marquee/ticker: a sequência
 * de especialidades é curta e estática (aparece uma única vez), separando a
 * Hero do restante da página com uma linha dourada fina e brilho central sutil.
 */
export default function HeroBottomRibbon() {
  return (
    <div className="relative w-full">
      {/* Linha dourada fina com brilho central */}
      <div
        aria-hidden="true"
        className="h-px w-full bg-[linear-gradient(90deg,transparent,rgba(217,164,65,0.45),transparent)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-8 mx-auto h-16 w-2/3 bg-[radial-gradient(ellipse_at_center,rgba(217,164,65,0.10),transparent_70%)] blur-lg"
      />

      <div className="mx-auto flex max-w-[1500px] flex-col items-center justify-center gap-3 px-6 py-4 md:flex-row md:gap-7 md:px-10">
        {/* Label */}
        <div className="flex flex-shrink-0 items-center gap-2.5">
          <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" aria-hidden="true" />
          <span className="text-[11px] font-mono-custom uppercase tracking-[0.24em] text-[var(--faint)]">
            Áreas de atuação
          </span>
        </div>

        {/* Divisor sutil (desktop) */}
        <span className="hidden h-4 w-px bg-[var(--line)] md:block" aria-hidden="true" />

        {/* Sequência de especialidades — estática, sem repetição, centralizada */}
        <ul className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 md:gap-x-7">
          {heroSpecialties.map((item, i) => (
            <li key={item} className="flex items-center gap-x-5 md:gap-x-7">
              {i > 0 && (
                <span className="h-1 w-1 rounded-full bg-[rgba(217,164,65,0.55)]" aria-hidden="true" />
              )}
              <span className="text-sm font-medium tracking-wide text-[var(--muted)]">
                {item}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
