import { Globe } from 'lucide-react'
import { profile } from '../../data/portfolio'

/**
 * Bloco informativo discreto (não-card) com a localização.
 * Estética editorial: linha vertical dourada + rótulo pequeno + valor forte.
 */
export default function LocationBadge({ className = '' }) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--line)] text-[var(--accent)]">
        <Globe size={16} strokeWidth={1.75} aria-hidden="true" />
      </span>
      <span className="border-l border-[var(--line)] pl-3 leading-tight">
        <span className="block text-[10px] font-mono-custom uppercase tracking-[0.22em] text-[var(--faint)]">
          Localização
        </span>
        <span className="mt-1 block text-sm font-medium text-[var(--text)]">
          {profile.location}
        </span>
      </span>
    </div>
  )
}
