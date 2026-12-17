import { m, useReducedMotion } from 'motion/react'
import { Cpu, Code2, Lightbulb } from 'lucide-react'
import { EXPERIENCE_ITEMS } from '@/data/portfolio'
import { Badge } from '@/components/ui/badge'
import { SectionHeader } from '@/components/ui/section-header'

const EASE = [0.16, 1, 0.3, 1] as const

const TYPE_ICON = {
  Hardware: Cpu,
  Software: Code2,
  Learning: Lightbulb,
} as const

export function ExperienceSection() {
  const reduceMotion = useReducedMotion()

  return (
    <section id="experience" className="py-24 sm:py-28 px-4 sm:px-6 lg:px-10 max-w-[1440px] mx-auto">
      <SectionHeader
        index="05"
        eyebrow="Practice & Milestones"
        title="Achievements and Experience"
        description="Practical laboratory prototyping, self-directed software builds, and ongoing engineering exploration."
      />

      <div className="relative border-l border-white/[0.1] ml-3 sm:ml-6 pl-7 sm:pl-10 space-y-8">
        {EXPERIENCE_ITEMS.map((item, idx) => {
          const Icon = TYPE_ICON[item.type]
          return (
            <m.article
              key={item.id}
              initial={reduceMotion ? false : { opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={
                reduceMotion ? { duration: 0 } : { duration: 0.65, delay: idx * 0.08, ease: EASE }
              }
              className="relative rounded-2xl border border-white/[0.08] bg-[#131722] p-6 sm:p-8 transition-colors hover:border-[#3b82f6]/40"
            >
              {/* Timeline marker */}
              <span
                aria-hidden
                className="absolute -left-[37px] sm:-left-[49px] top-8 flex h-4 w-4 items-center justify-center rounded-full border border-[#3b82f6] bg-[#0d0f14]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#3b82f6]" />
              </span>

              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <div className="flex items-center gap-3">
                  <span className="font-['IBM_Plex_Mono',monospace] text-xs font-semibold text-[#3b82f6]">
                    {item.index}
                  </span>
                  <span className="font-['IBM_Plex_Mono',monospace] text-xs uppercase tracking-wider text-[#94a3b8]">
                    {item.context}
                  </span>
                </div>
                <Badge variant={item.type === 'Learning' ? 'violet' : 'blue'}>
                  <Icon className="w-3 h-3" />
                  <span>{item.type}</span>
                </Badge>
              </div>

              <h3 className="font-['Inter',sans-serif] text-xl sm:text-2xl font-bold text-[#f4f4f7] mb-3">
                {item.title}
              </h3>

              <p className="text-sm text-[#94a3b8] leading-relaxed mb-5 max-w-3xl">
                {item.description}
              </p>

              <ul className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-4 border-t border-white/[0.06]">
                {item.highlights.map(highlight => (
                  <li
                    key={highlight}
                    className="rounded-lg bg-[#0d0f14] border border-white/[0.05] px-3.5 py-2.5 text-xs text-[#cbd5e1] flex items-start gap-2"
                  >
                    <span className="mt-1.5 h-1 w-1 rounded-full bg-[#8b5cf6] shrink-0" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </m.article>
          )
        })}
      </div>
    </section>
  )
}
