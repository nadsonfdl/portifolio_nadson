/**
 * Wrapper de seção com ritmo vertical e largura de conteúdo consistentes.
 * `surface` controla a alternância editorial de fundo (não deixar tudo preto).
 */
const surfaces = {
  base: 'bg-[var(--surface-base)]',
  graphite: 'bg-[var(--surface-graphite)]',
  warm: 'bg-[var(--surface-warm)] grain-soft',
}

export default function Section({
  id,
  surface = 'base',
  bordered = false,
  className = '',
  containerClassName = '',
  children,
}) {
  return (
    <section
      id={id}
      className={`relative ${surfaces[surface] || surfaces.base} ${
        bordered ? 'border-y border-[var(--line)]' : ''
      } ${className}`}
    >
      <div
        className={`mx-auto w-full max-w-[1400px] px-6 py-20 md:px-10 md:py-28 lg:py-32 ${containerClassName}`}
      >
        {children}
      </div>
    </section>
  )
}
