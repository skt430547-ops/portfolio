import { useState } from 'react'
import { m, useReducedMotion } from 'motion/react'
import { Mail, ArrowUpRight, Send, AlertCircle } from 'lucide-react'
import { PROFILE } from '@/data/portfolio'
import { SectionHeader } from '@/components/ui/section-header'

const EASE = [0.16, 1, 0.3, 1] as const

function GithubMark({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden>
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
      />
    </svg>
  )
}

function LinkedinMark({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden>
      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
    </svg>
  )
}

export function ContactSection() {
  const reduceMotion = useReducedMotion()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [feedback, setFeedback] = useState<string | null>(null)

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    if (!name.trim() || !email.trim() || !message.trim()) {
      setFeedback('Please fill in your name, email, and message before continuing.')
      return
    }

    const subject = encodeURIComponent(`Portfolio Inquiry from ${name.trim()}`)
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\n\nMessage:\n${message.trim()}`
    )

    setFeedback(
      `Direct SMTP submission requires a backend mail integration. Opening your email client for ${PROFILE.email} — or email me directly anytime.`
    )
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`
  }

  return (
    <section id="contact" className="py-24 sm:py-28 px-4 sm:px-6 lg:px-10 max-w-[1440px] mx-auto">
      <SectionHeader
        index="06"
        eyebrow="Connect"
        title="Contact Me"
        description="Open to engineering discussions, collaborative prototypes, and technical opportunities."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Direct Channels */}
        <m.div
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={reduceMotion ? { duration: 0 } : { duration: 0.7, ease: EASE }}
          className="lg:col-span-5 space-y-4"
        >
          <a
            href={`mailto:${PROFILE.email}`}
            className="group flex items-center justify-between gap-4 rounded-2xl border border-white/[0.08] bg-[#131722] p-5 transition-colors hover:border-[#3b82f6]/50"
          >
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-xl border border-[#3b82f6]/30 bg-[#3b82f6]/10 text-[#3b82f6]">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <span className="block font-['IBM_Plex_Mono',monospace] text-[11px] uppercase tracking-wider text-[#94a3b8]">
                  Email
                </span>
                <span className="text-sm sm:text-base font-medium text-[#f4f4f7] group-hover:text-[#93c5fd] transition-colors">
                  {PROFILE.email}
                </span>
              </div>
            </div>
            <ArrowUpRight className="w-4 h-4 text-[#64748b] group-hover:text-[#3b82f6] transition-colors" />
          </a>

          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noreferrer"
            className="group flex items-center justify-between gap-4 rounded-2xl border border-white/[0.08] bg-[#131722] p-5 transition-colors hover:border-[#3b82f6]/50"
          >
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-xl border border-[#8b5cf6]/30 bg-[#8b5cf6]/10 text-[#a78bfa]">
                <LinkedinMark />
              </div>
              <div>
                <span className="block font-['IBM_Plex_Mono',monospace] text-[11px] uppercase tracking-wider text-[#94a3b8]">
                  LinkedIn
                </span>
                <span className="text-sm sm:text-base font-medium text-[#f4f4f7] group-hover:text-[#93c5fd] transition-colors">
                  in/sk-tamim-7697b142a
                </span>
              </div>
            </div>
            <ArrowUpRight className="w-4 h-4 text-[#64748b] group-hover:text-[#3b82f6] transition-colors" />
          </a>

          <a
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer"
            className="group flex items-center justify-between gap-4 rounded-2xl border border-white/[0.08] bg-[#131722] p-5 transition-colors hover:border-[#3b82f6]/50"
          >
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-xl border border-white/[0.12] bg-white/[0.05] text-[#f4f4f7]">
                <GithubMark />
              </div>
              <div>
                <span className="block font-['IBM_Plex_Mono',monospace] text-[11px] uppercase tracking-wider text-[#94a3b8]">
                  GitHub
                </span>
                <span className="text-sm sm:text-base font-medium text-[#f4f4f7] group-hover:text-[#93c5fd] transition-colors">
                  github.com/skt-tamim-ops
                </span>
              </div>
            </div>
            <ArrowUpRight className="w-4 h-4 text-[#64748b] group-hover:text-[#3b82f6] transition-colors" />
          </a>
        </m.div>

        {/* Honest Client-Side Draft Composer */}
        <m.div
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={reduceMotion ? { duration: 0 } : { duration: 0.7, delay: 0.1, ease: EASE }}
          className="lg:col-span-7 rounded-2xl border border-white/[0.08] bg-[#131722] p-6 sm:p-8"
        >
          <h3 className="font-['Inter',sans-serif] text-lg font-bold text-[#f4f4f7] mb-1.5">
            Draft a Direct Message
          </h3>
          <p className="text-xs text-[#94a3b8] mb-6">
            Compose your note below to prepare an email draft directly to {PROFILE.email}.
          </p>

          {feedback && (
            <div className="mb-5 flex items-start gap-3 rounded-xl border border-[#3b82f6]/35 bg-[#3b82f6]/10 p-4 text-xs leading-relaxed text-[#bfdbfe]">
              <AlertCircle className="w-4 h-4 text-[#3b82f6] shrink-0 mt-0.5" />
              <span>{feedback}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block font-['IBM_Plex_Mono',monospace] text-[11px] uppercase tracking-wider text-[#94a3b8] mb-1.5"
                >
                  Your Name *
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={e => setName(e.target.value)}
                  placeholder="Enter your name"
                  className="w-full rounded-xl border border-white/[0.1] bg-[#0d0f14] px-4 py-2.5 text-sm text-[#f4f4f7] placeholder-[#475569] focus:border-[#3b82f6] focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block font-['IBM_Plex_Mono',monospace] text-[11px] uppercase tracking-wider text-[#94a3b8] mb-1.5"
                >
                  Your Email *
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-white/[0.1] bg-[#0d0f14] px-4 py-2.5 text-sm text-[#f4f4f7] placeholder-[#475569] focus:border-[#3b82f6] focus:outline-none transition-colors"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block font-['IBM_Plex_Mono',monospace] text-[11px] uppercase tracking-wider text-[#94a3b8] mb-1.5"
              >
                Message *
              </label>
              <textarea
                id="contact-message"
                rows={4}
                required
                value={message}
                onChange={e => setMessage(e.target.value)}
                placeholder="Share details about your project, idea, or inquiry..."
                className="w-full rounded-xl border border-white/[0.1] bg-[#0d0f14] px-4 py-2.5 text-sm text-[#f4f4f7] placeholder-[#475569] focus:border-[#3b82f6] focus:outline-none transition-colors resize-none"
              />
            </div>

            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#3b82f6] hover:bg-[#2563eb] px-6 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#f4f4f7] transition-colors cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Open Email Draft</span>
            </button>
          </form>
        </m.div>
      </div>
    </section>
  )
}
