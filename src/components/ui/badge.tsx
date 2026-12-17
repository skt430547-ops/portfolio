import * as React from 'react'
import { cn } from '@/lib/utils'

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'default' | 'blue' | 'violet' | 'outline'
}

const VARIANT_CLASSES: Record<NonNullable<BadgeProps['variant']>, string> = {
  default: 'bg-white/[0.06] text-[#e2e8f0] border-white/[0.1]',
  blue: 'bg-[#3b82f6]/12 text-[#93c5fd] border-[#3b82f6]/30',
  violet: 'bg-[#8b5cf6]/12 text-[#c4b5fd] border-[#8b5cf6]/30',
  outline: 'bg-transparent text-[#94a3b8] border-white/[0.14]',
}

export function Badge({ className, variant = 'default', ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-["IBM_Plex_Mono",monospace] text-[11px] font-medium tracking-wider uppercase',
        VARIANT_CLASSES[variant],
        className
      )}
      {...props}
    />
  )
}
