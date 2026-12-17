import { m, useReducedMotion } from 'motion/react'

interface SectionHeaderProps {
  index: string
  eyebrow: string
  title: string
  description?: string
}

const EASE = [0.16, 1, 0.3, 1] as const

export function SectionHeader({ index, eyebrow, title, description }: SectionHeaderProps) {
  const reduceMotion = useReducedMotion()

  return (
    <m.div
      initial={reduceMotion ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={reduceMotion ? { duration: 0 } : { duration: 0.7, ease: EASE }}
      className="mb-12 md:mb-16 border-b border-white/[0.08] pb-8"
    >
      <div className="flex items-center gap-3 mb-4 font-['IBM_Plex_Mono',monospace] text-xs tracking-[0.2em] uppercase text-[#94a3b8]">
        <span className="text-[#3b82f6] font-semibold">{index}</span>
        <span aria-hidden className="text-[#8b5cf6]">/</span>
        <span>{eyebrow}</span>
      </div>
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <h2 className="font-['Inter',sans-serif] text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-[#f4f4f7] uppercase">
          {title}
        </h2>
        {description && (
          <p className="max-w-md text-sm sm:text-base text-[#94a3b8] leading-relaxed font-light">
            {description}
          </p>
        )}
      </div>
    </m.div>
  )
}
