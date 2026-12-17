import { useState } from 'react'
import { m, useReducedMotion } from 'motion/react'
import { CheckCircle2, Sparkles } from 'lucide-react'
import { TECHNICAL_SKILLS } from '@/data/portfolio'
import { Badge } from '@/components/ui/badge'
import { SectionHeader } from '@/components/ui/section-header'

type FilterStage = 'all' | 'completed' | 'learning'

const EASE = [0.16, 1, 0.3, 1] as const

export function SkillsSection() {
  const [filter, setFilter] = useState<FilterStage>('all')
  const reduceMotion = useReducedMotion()

  const completedCount = TECHNICAL_SKILLS.filter(s => s.stage === 'completed').length
  const learningCount = TECHNICAL_SKILLS.filter(s => s.stage === 'learning').length

  const visibleSkills =
    filter === 'all' ? TECHNICAL_SKILLS : TECHNICAL_SKILLS.filter(s => s.stage === filter)

  return (
    <section id="skills" className="py-24 sm:py-28 px-4 sm:px-6 lg:px-10 max-w-[1440px] mx-auto">
      <SectionHeader
        index="02"
        eyebrow="Capabilities & Progression"
        title="Technical Skills"
        description="Clear separation between established engineering foundations and technologies I am actively deepening."
      />

      {/* Filter Bar & Distinction Legend */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10">
        <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-white/[0.08] bg-[#131722] p-1.5">
          {[
            { id: 'all', label: `All (${TECHNICAL_SKILLS.length})` },
            { id: 'completed', label: `Completed Core (${completedCount})` },
            { id: 'learning', label: `Currently Learning (${learningCount})` },
          ].map(tab => {
            const active = filter === tab.id
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id as FilterStage)}
                className={`rounded-full px-4 py-1.5 font-['IBM_Plex_Mono',monospace] text-xs uppercase tracking-wider transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#3b82f6] text-[#f4f4f7] font-semibold'
                    : 'text-[#94a3b8] hover:text-[#f4f4f7]'
                }`}
              >
                {tab.label}
              </button>
            )
          })}
        </div>

        <div className="flex items-center gap-5 text-xs text-[#94a3b8] font-['IBM_Plex_Mono',monospace]">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#3b82f6]" />
            <span>Completed Foundation</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#8b5cf6]" />
            <span>Currently Learning</span>
          </span>
        </div>
      </div>

      {/* Skills Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {visibleSkills.map((skill, idx) => {
          const isCompleted = skill.stage === 'completed'
          return (
            <m.article
              key={skill.name}
              layout={!reduceMotion}
              initial={reduceMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={
                reduceMotion ? { duration: 0 } : { duration: 0.5, delay: idx * 0.04, ease: EASE }
              }
              className={`group rounded-2xl border bg-[#131722] p-6 flex flex-col justify-between transition-colors ${
                isCompleted
                  ? 'border-white/[0.08] hover:border-[#3b82f6]/50'
                  : 'border-[#8b5cf6]/25 hover:border-[#8b5cf6]/60'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-5">
                  <span className="font-['IBM_Plex_Mono',monospace] text-[11px] uppercase tracking-widest text-[#64748b]">
                    {skill.category}
                  </span>
                  <Badge variant={isCompleted ? 'blue' : 'violet'}>
                    {isCompleted ? (
                      <CheckCircle2 className="w-3 h-3" />
                    ) : (
                      <Sparkles className="w-3 h-3" />
                    )}
                    <span>{skill.stageLabel}</span>
                  </Badge>
                </div>

                <h3 className="font-['Inter',sans-serif] text-xl font-bold text-[#f4f4f7] mb-2.5 group-hover:text-[#93c5fd] transition-colors">
                  {skill.name}
                </h3>

                <p className="text-xs sm:text-sm text-[#94a3b8] leading-relaxed">
                  {skill.summary}
                </p>
              </div>

              <div className="mt-6 pt-3 border-t border-white/[0.06] flex items-center justify-between font-['IBM_Plex_Mono',monospace] text-[11px] text-[#64748b]">
                <span>{isCompleted ? 'Foundational Proficiency' : 'Active Study Track'}</span>
                <span className={isCompleted ? 'text-[#3b82f6]' : 'text-[#8b5cf6]'}>
                  {isCompleted ? 'CORE' : 'LEARNING'}
                </span>
              </div>
            </m.article>
          )
        })}
      </div>
    </section>
  )
}
