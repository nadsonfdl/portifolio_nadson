import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import Section from './ui/Section'
import SectionHeading from './ui/SectionHeading'
import { featuredProjects, secondaryProjects } from '../data/portfolio'

/**
 * Slot de imagem/mockup do projeto.
 * Procura /images/projects/{id}.webp; enquanto não existir, mostra um
 * placeholder editorial (documentado no README) sem parecer quebrado.
 */
function ProjectVisual({ project }) {
  const [broken, setBroken] = useState(false)
  const showImg = !broken

  return (
    <div className="relative aspect-[16/10] overflow-hidden rounded-[var(--radius-md)] border border-[var(--line)] bg-[var(--surface-graphite)]">
      <div className="absolute inset-0 bg-[radial-gradient(120%_120%_at_15%_0%,var(--gold-line-glow),transparent_55%)]" />
      {showImg && (
        <img
          src={`/images/projects/${project.id}.webp`}
          alt={`Prévia do projeto ${project.title}`}
          loading="lazy"
          decoding="async"
          onError={() => setBroken(true)}
          className="relative z-10 h-full w-full object-cover"
        />
      )}
      {broken && (
        <div className="absolute inset-0 z-10 flex flex-col items-start justify-end p-6">
          <span className="font-display text-6xl font-semibold text-[var(--line-strong)]">
            {project.title.charAt(0)}
          </span>
          <span className="mt-2 text-xs text-[var(--faint)]">Prévia em breve</span>
        </div>
      )}
    </div>
  )
}

function FeaturedProject({ project, index }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const reversed = index % 2 === 1

  return (
    <motion.article
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-14"
    >
      <div className={reversed ? 'lg:order-2' : ''}>
        <ProjectVisual project={project} />
      </div>

      <div className={reversed ? 'lg:order-1' : ''}>
        <div className="flex items-center gap-3">
          <span className="eyebrow">{project.category}</span>
          <span className="numeral text-xs text-[var(--faint)]">
            {String(index + 1).padStart(2, '0')} / {String(featuredProjects.length).padStart(2, '0')}
          </span>
        </div>

        <h3 className="mt-4 font-display text-3xl font-semibold tracking-tight text-[var(--text)] md:text-4xl">
          {project.title}
        </h3>
        <p className="measure mt-4 text-base leading-relaxed text-[var(--muted)]">
          {project.summary}
        </p>

        <dl className="mt-6 space-y-3 text-sm">
          <div className="flex gap-3">
            <dt className="w-24 flex-shrink-0 text-[var(--faint)]">Atuação</dt>
            <dd className="text-[var(--muted)]">{project.role}</dd>
          </div>
          <div className="flex gap-3">
            <dt className="w-24 flex-shrink-0 text-[var(--faint)]">Stack</dt>
            <dd className="flex flex-wrap gap-2">
              {project.tech.map(t => (
                <span
                  key={t}
                  className="rounded-full border border-[var(--line)] px-3 py-1 text-xs text-[var(--muted)]"
                >
                  {t}
                </span>
              ))}
            </dd>
          </div>
        </dl>

        {project.caseStudy ? (
          <a
            href={`#case-${project.caseStudy}`}
            className="link-underline mt-7 inline-flex items-center gap-2 text-sm font-semibold text-[var(--text)] hover:text-[var(--accent)]"
          >
            Ver estudo de caso
            <ArrowUpRight size={16} strokeWidth={2} aria-hidden="true" />
          </a>
        ) : (
          <span className="mt-7 inline-flex items-center gap-2 text-sm text-[var(--faint)]">
            Estudo de caso em breve
          </span>
        )}
      </div>
    </motion.article>
  )
}

export default function ProjectsSection() {
  return (
    <Section id="projects" surface="base">
      <SectionHeading
        eyebrow="Projetos"
        title="Projetos selecionados"
        lead="Frentes reais em IA aplicada ao suporte, automação de atendimento, educação de clientes e produto."
      />

      <div className="mt-16 space-y-20 md:space-y-28">
        {featuredProjects.map((project, index) => (
          <FeaturedProject key={project.id} project={project} index={index} />
        ))}
      </div>

      <div className="mt-20 border-t border-[var(--line)] pt-8">
        <p className="eyebrow">Outras frentes</p>
        <ul className="mt-6 grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2">
          {secondaryProjects.map(p => (
            <li key={p.id} className="flex gap-4">
              <span className="mt-1.5 h-1 w-1 flex-shrink-0 rounded-full bg-[var(--accent)]" aria-hidden="true" />
              <div>
                <p className="font-medium text-[var(--text)]">{p.title}</p>
                <p className="mt-1 text-sm text-[var(--muted)]">{p.summary}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  )
}
