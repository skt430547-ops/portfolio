import { ArrowUp } from 'lucide-react'
import { PROFILE } from '@/data/portfolio'

export function Footer() {
  return (
    <footer className="border-t border-white/[0.08] py-10 px-4 sm:px-6 lg:px-10 max-w-[1440px] mx-auto">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#94a3b8]">
        <div className="text-center sm:text-left">
          <p className="font-['Inter',sans-serif] font-semibold text-[#f4f4f7]">
            {PROFILE.name} — {PROFILE.role}
          </p>
          <p className="mt-1 font-['IBM_Plex_Mono',monospace] text-[11px] text-[#64748b]">
            {PROFILE.tagline}
          </p>
        </div>

        <div className="flex items-center gap-6 font-['IBM_Plex_Mono',monospace] text-[11px] uppercase tracking-wider">
          <a href={PROFILE.github} target="_blank" rel="noreferrer" className="hover:text-[#3b82f6] transition-colors">
            GitHub
          </a>
          <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="hover:text-[#3b82f6] transition-colors">
            LinkedIn
          </a>
          <a href={`mailto:${PROFILE.email}`} className="hover:text-[#3b82f6] transition-colors">
            Email
          </a>
          <a
            href="#top"
            aria-label="Back to top"
            className="inline-flex items-center gap-1 rounded-full border border-white/[0.1] px-3 py-1.5 text-[#f4f4f7] hover:border-[#3b82f6] transition-colors"
          >
            <ArrowUp className="w-3 h-3" />
            <span>Top</span>
          </a>
        </div>
      </div>
    </footer>
  )
}
