/**
 * Bloco informativo discreto com o cargo/áreas.
 * Alinhado à direita no desktop; mantém aspecto editorial (sem card).
 */
const areas = ['Sistemas', 'Integrações', 'Automação', 'IA']

export default function RoleBadge({ className = '' }) {
  return (
    <div className={`leading-tight ${className}`}>
      <span className="block text-[10px] font-mono-custom uppercase tracking-[0.22em] text-[var(--faint)]">
        Foco
      </span>
      <p className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm font-medium text-[var(--text)]">
        {areas.map((area, i) => (
          <span key={area} className="inline-flex items-center gap-2">
            {i > 0 && <span className="h-1 w-1 rounded-full bg-[var(--accent)]" aria-hidden="true" />}
            {area}
          </span>
        ))}
      </p>
    </div>
  )
}
