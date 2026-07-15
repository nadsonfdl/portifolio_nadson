import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useInView } from 'framer-motion'
import {
  ArrowUpRight,
  Bot,
  CalendarCheck,
  Dumbbell,
  FileCode2,
  GraduationCap,
  MessagesSquare,
  X,
} from 'lucide-react'
import { projects } from '../data/portfolio'

const projectIcons = {
  'igut-academy': GraduationCap,
  'guta-ia': Bot,
  'bot-ferinha': CalendarCheck,
  'nosdan-fit': Dumbbell,
  'italk-chatwoot': MessagesSquare,
  'tiss-xml-operadoras': FileCode2,
}

function ProjectModal({ project, onClose }) {
  const Icon = projectIcons[project.id] || FileCode2

  useEffect(() => {
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = ''
    }
  }, [])

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[120] flex items-center justify-center p-4 md:p-6 bg-black/70 backdrop-blur-xl"
      onClick={onClose}
    >
      <motion.article
        initial={{ opacity: 0, y: 24, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 24, scale: 0.98 }}
        transition={{ type: 'spring', stiffness: 260, damping: 28 }}
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-lg border border-white/10 bg-[#05090d] shadow-2xl"
        onClick={event => event.stopPropagation()}
      >
        <button
          onClick={onClose}
          aria-label="Fechar detalhes"
          className="absolute right-4 top-4 z-20 rounded-full border border-white/10 bg-black/50 p-2 text-white/60 hover:text-white hover:border-[#D9A441]/50 transition-colors"
        >
          <X size={20} />
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-[0.75fr_1.25fr]">
          <div
            className="min-h-[240px] lg:min-h-full p-8 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-white/10"
            style={{
              background: `linear-gradient(145deg, ${project.accent}1F, rgba(255,255,255,0.025) 55%, rgba(124,58,237,0.08))`,
            }}
          >
            <div className="w-16 h-16 rounded-lg border border-white/12 bg-black/35 flex items-center justify-center text-white">
              <Icon size={32} style={{ color: project.accent }} />
            </div>
            <div className="mt-12">
              <span className="text-xs font-mono-custom tracking-widest uppercase" style={{ color: project.accent }}>
                {project.category}
              </span>
              <h3 className="mt-3 text-3xl md:text-4xl font-black tracking-normal text-white">
                {project.title}
              </h3>
            </div>
          </div>

          <div className="p-6 md:p-8 lg:p-10">
            <p className="text-lg md:text-xl leading-relaxed text-white/78 font-medium">
              {project.description}
            </p>

            <div className="mt-8">
              <h4 className="text-xs font-mono-custom tracking-widest uppercase text-white/40">
                Contexto de atuação
              </h4>
              <p className="mt-3 text-sm md:text-base leading-relaxed text-white/62">
                {project.details}
              </p>
            </div>

            <div className="mt-8">
              <h4 className="text-xs font-mono-custom tracking-widest uppercase text-white/40">
                Tecnologias e domínio
              </h4>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.tags.map(tag => (
                  <span
                    key={tag}
                    className="rounded-full border border-white/10 bg-white/[0.035] px-3 py-1.5 text-xs font-semibold text-white/70"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </motion.article>
    </motion.div>
  )
}

function ProjectCard({ project, index, onClick }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const Icon = projectIcons[project.id] || FileCode2

  return (
    <motion.article
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.07, duration: 0.58, ease: [0.76, 0, 0.24, 1] }}
      className="group relative flex min-h-[360px] flex-col rounded-lg border border-white/10 bg-white/[0.025] p-5 md:p-6 overflow-hidden hover:border-[#D9A441]/45 hover:bg-[#D9A441]/[0.035] transition-colors duration-300"
      data-project-id={project.id}
    >
      <div
        className="absolute inset-x-0 top-0 h-px opacity-70"
        style={{
          background: `linear-gradient(90deg, transparent, ${project.accent}, transparent)`,
        }}
      />

      <div className="relative z-10 flex items-start justify-between gap-4">
        <div className="w-12 h-12 rounded-lg border border-white/10 bg-black/35 flex items-center justify-center">
          <Icon size={24} style={{ color: project.accent }} />
        </div>
        <span className="text-[10px] font-mono-custom tracking-widest uppercase text-white/35">
          0{index + 1}
        </span>
      </div>

      <div className="relative z-10 mt-8">
        <span className="text-xs font-mono-custom tracking-widest uppercase" style={{ color: project.accent }}>
          {project.category}
        </span>
        <h3 className="mt-3 text-2xl md:text-3xl font-black tracking-normal text-white leading-tight">
          {project.title}
        </h3>
        <p className="mt-4 text-sm md:text-base leading-relaxed text-white/62">
          {project.description}
        </p>
      </div>

      <div className="relative z-10 mt-6 flex flex-wrap gap-2">
        {project.tags.slice(0, 4).map(tag => (
          <span
            key={tag}
            className="rounded-full border border-white/10 bg-black/25 px-3 py-1.5 text-[11px] font-semibold text-white/58"
          >
            {tag}
          </span>
        ))}
      </div>

      <button
        onClick={onClick}
        aria-label={`Ver detalhes de ${project.title}`}
        className="relative z-10 mt-auto pt-8 inline-flex items-center justify-between gap-3 text-left text-sm font-black uppercase tracking-widest text-white group-hover:text-[#D9A441] transition-colors"
      >
        Ver detalhes
        <span className="rounded-full border border-white/10 p-2 group-hover:border-[#D9A441]/45 transition-colors">
          <ArrowUpRight size={16} strokeWidth={2.5} />
        </span>
      </button>
    </motion.article>
  )
}

export default function ProjectsSection() {
  const titleRef = useRef(null)
  const inView = useInView(titleRef, { once: true, margin: '-80px' })
  const [selectedProject, setSelectedProject] = useState(null)

  return (
    <section id="projects" className="relative bg-[#000000]">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 py-20 md:py-28">
        <div ref={titleRef} className="mb-12 md:mb-16">
          <motion.span
            initial={{ opacity: 0, x: -16 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="text-xs font-mono-custom tracking-widest uppercase text-[#D9A441]"
          >
            Projetos
          </motion.span>

          <div className="mt-4 flex flex-col lg:flex-row lg:items-end gap-5 lg:gap-10 border-b border-white/10 pb-7">
            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.08, duration: 0.65 }}
              className="text-4xl md:text-6xl font-black uppercase tracking-normal leading-none text-white"
            >
              Portfólio
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#D9A441] to-[#8A6A20]">
                aplicado
              </span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.18, duration: 0.6 }}
              className="max-w-xl text-sm md:text-base text-white/55 leading-relaxed"
            >
              Projetos e frentes conectados a educação de clientes, IA no suporte,
              automações, atendimento conversacional, saúde suplementar e experiência mobile.
            </motion.p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 lg:gap-5">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              onClick={() => setSelectedProject(project)}
            />
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedProject && (
          <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
        )}
      </AnimatePresence>
    </section>
  )
}
