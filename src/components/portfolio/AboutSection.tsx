import { m, useReducedMotion } from 'motion/react'
import { Cpu, Code2, Compass, MapPin } from 'lucide-react'
import { PROFILE } from '@/data/portfolio'
import { SectionHeader } from '@/components/ui/section-header'

const EASE = [0.16, 1, 0.3, 1] as const

const PILLARS = [
  {
    icon: Cpu,
    title: 'Electrical & Embedded Focus',
    detail: 'Bridging circuit fundamentals, microcontrollers, and physical sensors into practical hardware prototypes.',
    accent: 'text-[#3b82f6]',
  },
  {
    icon: Code2,
    title: 'Software Craft',
    detail: 'Writing clean, structured logic in C and Python while crafting responsive web experiences with TypeScript.',
    accent: 'text-[#8b5cf6]',
  },
  {
    icon: Compass,
    title: 'Continuous Inquiry',
    detail: 'Driven by curiosity across embedded automation, programming, and disciplined engineering design.',
    accent: 'text-[#38bdf8]',
  },
]

export function AboutSection() {
  const reduceMotion = useReducedMotion()

  return (
    <section id="about" className="py-24 sm:py-28 px-4 sm:px-6 lg:px-10 max-w-[1440px] mx-auto">
      <SectionHeader
        index="01"
        eyebrow="Profile & Identity"
        title="About Me"
        description={PROFILE.tagline}
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        {/* Editorial Framed Portrait */}
        <m.div
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={reduceMotion ? { duration: 0 } : { duration: 0.8, ease: EASE }}
          className="lg:col-span-5"
        >
          <div className="relative overflow-hidden rounded-2xl border border-white/[0.1] bg-gradient-to-b from-[#171c29] via-[#131722] to-[#0d0f14] aspect-[3/4] max-w-md mx-auto lg:mx-0">
            <div
              aria-hidden
              className="absolute inset-0 opacity-20"
              style={{
                backgroundImage:
                  'radial-gradient(circle at 50% 28%, rgba(59, 130, 246, 0.35), transparent 65%)',
              }}
            />
            <img
              src={PROFILE.cutout}
              alt={`${PROFILE.name} — ${PROFILE.role}`}
              loading="lazy"
              className="relative h-full w-full object-contain object-bottom scale-110"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0d0f14] via-[#0d0f14]/85 to-transparent p-6 pt-16">
              <p className="font-['IBM_Plex_Mono',monospace] text-[11px] uppercase tracking-[0.2em] text-[#3b82f6] mb-1">
                {PROFILE.role}
              </p>
              <p className="font-['Inter',sans-serif] text-xl font-bold text-[#f4f4f7]">
                {PROFILE.name}
              </p>
              <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs text-[#94a3b8]">
                <MapPin className="w-3.5 h-3.5 text-[#8b5cf6]" />
                <span>{PROFILE.location}</span>
              </p>
            </div>
          </div>
        </m.div>

        {/* Engineering Bio & Core Pillars */}
        <m.div
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={reduceMotion ? { duration: 0 } : { duration: 0.8, delay: 0.1, ease: EASE }}
          className="lg:col-span-7 space-y-8"
        >
          <div className="space-y-5 text-base sm:text-lg text-[#cbd5e1] leading-relaxed font-light">
            <p>
              I am <span className="font-semibold text-[#f4f4f7]">{PROFILE.name}</span>, an{' '}
              <span className="text-[#93c5fd] font-medium">{PROFILE.role}</span> passionate about
              technology, embedded systems, programming, and practical innovation.
            </p>
            <p>
              My academic foundation in Electrical Engineering gives me a grounded perspective on how hardware behaves
              at the circuit and signal level—while software engineering allows me to build structured logic,
              interfaces, and intelligent workflows on top of it.
            </p>
            <p className="text-[#94a3b8]">
              Whether prototyping an ultrasonic water-level monitor on Arduino, exploring robotics actuation,
              or writing modular Python and web code, my goal remains consistent: build meaningful products and
              solve real-world problems through disciplined engineering.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
            {PILLARS.map(pillar => {
              const Icon = pillar.icon
              return (
                <div
                  key={pillar.title}
                  className="rounded-xl border border-white/[0.08] bg-[#131722] p-5 transition-colors hover:border-[#3b82f6]/40"
                >
                  <Icon className={`w-5 h-5 mb-3 ${pillar.accent}`} />
                  <h3 className="text-sm font-semibold text-[#f4f4f7] mb-1.5">{pillar.title}</h3>
                  <p className="text-xs text-[#94a3b8] leading-relaxed">{pillar.detail}</p>
                </div>
              )
            })}
          </div>
        </m.div>
      </div>
    </section>
  )
}
