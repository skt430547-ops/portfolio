import { useState } from 'react'
import { AnimatePresence, m, useMotionValue, useReducedMotion, useSpring, useTransform } from 'motion/react'
import { ArrowUpRight, Layers, X } from 'lucide-react'
import { ENGINEERING_PROJECTS, type EngineeringProject } from '@/data/portfolio'
import { Badge } from '@/components/ui/badge'
import { SectionHeader } from '@/components/ui/section-header'

const EASE = [0.16, 1, 0.3, 1] as const
const TILT_SPRING = { stiffness: 180, damping: 22, mass: 0.6 }

function ProjectCard({
  project,
  index,
  onSelect,
}: {
  project: EngineeringProject
  index: number
  onSelect: (project: EngineeringProject) => void
}) {
  const reduceMotion = useReducedMotion()
  const pointerX = useMotionValue(0)
  const pointerY = useMotionValue(0)
  const springX = useSpring(pointerX, TILT_SPRING)
  const springY = useSpring(pointerY, TILT_SPRING)
  const rotateY = useTransform(springX, v => v * 5)
  const rotateX = useTransform(springY, v => -v * 5)

  const handleMove = (e: React.PointerEvent<HTMLElement>) => {
    if (reduceMotion) return
    const rect = e.currentTarget.getBoundingClientRect()
    pointerX.set(((e.clientX - rect.left) / rect.width) * 2 - 1)
    pointerY.set(((e.clientY - rect.top) / rect.height) * 2 - 1)
  }

  const handleLeave = () => {
    pointerX.set(0)
    pointerY.set(0)
  }

  const isConcept = project.status.includes('Concept') || project.status.includes('Exploration')

  return (
    <m.article
      initial={reduceMotion ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={reduceMotion ? { duration: 0 } : { duration: 0.65, delay: index * 0.08, ease: EASE }}
      style={reduceMotion ? undefined : { rotateX, rotateY, transformPerspective: 1000 }}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      className="group relative rounded-2xl border border-white/[0.08] bg-[#131722] overflow-hidden flex flex-col justify-between transition-colors hover:border-[#3b82f6]/45"
    >
      {/* Visual Preview Header */}
      <div className="relative h-52 w-full overflow-hidden bg-[#0f131d] border-b border-white/[0.06]">
        <img
          src={project.image}
          alt={project.title}
          loading="lazy"
          className="h-full w-full object-cover opacity-55 transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#131722] via-[#131722]/30 to-transparent" />
        <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
          <span className="font-['IBM_Plex_Mono',monospace] text-xs font-semibold text-[#f4f4f7] bg-[#0d0f14]/80 border border-white/[0.1] px-2.5 py-1 rounded-full">
            {project.index}
          </span>
          <Badge variant={isConcept ? 'violet' : 'blue'}>{project.status}</Badge>
        </div>
      </div>

      {/* Body */}
      <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
        <div>
          <p className="font-['IBM_Plex_Mono',monospace] text-[11px] uppercase tracking-[0.18em] text-[#94a3b8] mb-2">
            {project.category}
          </p>
          <h3 className="font-['Inter',sans-serif] text-xl sm:text-2xl font-bold text-[#f4f4f7] mb-3 group-hover:text-[#93c5fd] transition-colors">
            {project.title}
          </h3>
          <p className="text-sm text-[#94a3b8] leading-relaxed mb-6">
            {project.description}
          </p>
        </div>

        <div className="pt-4 border-t border-white/[0.06] flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1.5">
            {project.stack.map(tech => (
              <span
                key={tech}
                className="rounded-md bg-white/[0.04] border border-white/[0.07] px-2.5 py-1 font-['IBM_Plex_Mono',monospace] text-[11px] text-[#cbd5e1]"
              >
                {tech}
              </span>
            ))}
          </div>

          <button
            type="button"
            onClick={() => onSelect(project)}
            className="inline-flex items-center gap-1.5 font-['IBM_Plex_Mono',monospace] text-xs uppercase tracking-wider text-[#3b82f6] hover:text-[#93c5fd] transition-colors cursor-pointer"
          >
            <span>Inspect Scope</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </m.article>
  )
}

export function ProjectsSection() {
  const [selected, setSelected] = useState<EngineeringProject | null>(null)
  const reduceMotion = useReducedMotion()

  return (
    <section id="projects" className="py-24 sm:py-28 px-4 sm:px-6 lg:px-10 max-w-[1440px] mx-auto">
      <SectionHeader
        index="03"
        eyebrow="Hardware & Software Work"
        title="Engineering Projects"
        description="Hardware prototypes, microcontroller experiments, Python exercises, and early-stage concepts."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
        {ENGINEERING_PROJECTS.map((project, index) => (
          <ProjectCard
            key={project.id}
            project={project}
            index={index}
            onSelect={setSelected}
          />
        ))}
      </div>

      {/* Interactive Scope Modal */}
      <AnimatePresence>
        {selected && (
          <m.div
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
            onClick={() => setSelected(null)}
          >
            <m.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-modal-title"
              initial={reduceMotion ? false : { opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={reduceMotion ? { duration: 0 } : { duration: 0.35, ease: EASE }}
              className="w-full max-w-xl rounded-2xl border border-white/[0.12] bg-[#131722] p-6 sm:p-8 shadow-2xl"
              onClick={e => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-4 mb-5">
                <div>
                  <div className="flex items-center gap-2.5 mb-2">
                    <span className="font-['IBM_Plex_Mono',monospace] text-xs text-[#3b82f6] font-semibold">
                      PROJECT {selected.index}
                    </span>
                    <Badge variant={selected.status.includes('Concept') ? 'violet' : 'blue'}>
                      {selected.status}
                    </Badge>
                  </div>
                  <h3
                    id="project-modal-title"
                    className="font-['Inter',sans-serif] text-2xl font-bold text-[#f4f4f7]"
                  >
                    {selected.title}
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  aria-label="Close project details"
                  className="rounded-lg border border-white/[0.1] p-2 text-[#94a3b8] hover:text-[#f4f4f7] hover:border-white/25 transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <p className="text-sm text-[#cbd5e1] leading-relaxed mb-6">
                {selected.description}
              </p>

              <div className="rounded-xl border border-white/[0.08] bg-[#0d0f14] p-5 mb-6">
                <p className="font-['IBM_Plex_Mono',monospace] text-xs uppercase tracking-wider text-[#94a3b8] mb-3 flex items-center gap-2">
                  <Layers className="w-3.5 h-3.5 text-[#8b5cf6]" />
                  <span>Focus & Scope Notes</span>
                </p>
                <ul className="space-y-2 text-sm text-[#cbd5e1]">
                  {selected.scopeNotes.map(note => (
                    <li key={note} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#3b82f6] shrink-0" />
                      <span>{note}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-white/[0.08]">
                <div className="flex flex-wrap gap-1.5">
                  {selected.stack.map(tech => (
                    <span
                      key={tech}
                      className="rounded-md bg-white/[0.05] px-2.5 py-1 font-['IBM_Plex_Mono',monospace] text-xs text-[#93c5fd]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="rounded-full bg-[#3b82f6] px-4 py-1.5 text-xs font-semibold text-[#f4f4f7] hover:bg-[#2563eb] transition-colors cursor-pointer"
                >
                  Close
                </button>
              </div>
            </m.div>
          </m.div>
        )}
      </AnimatePresence>
    </section>
  )
}
