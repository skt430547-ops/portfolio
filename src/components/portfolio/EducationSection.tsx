import { m, useReducedMotion } from 'motion/react'
import { GraduationCap, BookOpen, MapPin } from 'lucide-react'
import { EDUCATION_HISTORY } from '@/data/portfolio'
import { Badge } from '@/components/ui/badge'
import { SectionHeader } from '@/components/ui/section-header'

const EASE = [0.16, 1, 0.3, 1] as const

export function EducationSection() {
  const reduceMotion = useReducedMotion()

  return (
    <section id="education" className="py-24 sm:py-28 px-4 sm:px-6 lg:px-10 max-w-[1440px] mx-auto">
      <SectionHeader
        index="04"
        eyebrow="Academic Foundation"
        title="Education"
        description="Formal engineering training grounding software and embedded systems work in electrical theory."
      />

      <div className="space-y-6">
        {EDUCATION_HISTORY.map((edu, idx) => (
          <m.div
            key={edu.institution}
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={reduceMotion ? { duration: 0 } : { duration: 0.7, delay: idx * 0.08, ease: EASE }}
            className="rounded-2xl border border-white/[0.08] bg-[#131722] p-7 sm:p-10"
          >
            <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6 pb-8 border-b border-white/[0.08]">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-xl border border-[#3b82f6]/30 bg-[#3b82f6]/10 text-[#3b82f6] shrink-0">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2.5 mb-2">
                    <Badge variant="blue">{edu.status}</Badge>
                    <span className="inline-flex items-center gap-1 text-xs text-[#94a3b8] font-['IBM_Plex_Mono',monospace]">
                      <MapPin className="w-3.5 h-3.5 text-[#8b5cf6]" />
                      {edu.location}
                    </span>
                  </div>
                  <h3 className="font-['Inter',sans-serif] text-2xl sm:text-3xl font-bold text-[#f4f4f7]">
                    {edu.degree} in {edu.field}
                  </h3>
                  <p className="mt-1.5 text-sm sm:text-base text-[#cbd5e1]">{edu.institution}</p>
                </div>
              </div>
            </div>

            <div className="pt-7">
              <p className="font-['IBM_Plex_Mono',monospace] text-xs uppercase tracking-[0.18em] text-[#94a3b8] mb-4 flex items-center gap-2">
                <BookOpen className="w-3.5 h-3.5 text-[#3b82f6]" />
                <span>Core Coursework &amp; Study Focus</span>
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {edu.focusAreas.map(area => (
                  <div
                    key={area}
                    className="rounded-xl border border-white/[0.06] bg-[#0d0f14] px-4 py-3 text-xs sm:text-sm text-[#cbd5e1] flex items-center gap-2.5"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[#8b5cf6] shrink-0" />
                    <span>{area}</span>
                  </div>
                ))}
              </div>
            </div>
          </m.div>
        ))}
      </div>
    </section>
  )
}
