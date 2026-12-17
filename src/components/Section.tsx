import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

/** Small numbered kicker, e.g. "01 — Weddings". Sits above a heading. */
export function Kicker({ num, children, className }: { num?: string; children: ReactNode; className?: string }) {
  return (
    <p className={cn('label flex items-center gap-3', className)}>
      {num && <span>{num}</span>}
      {num && <span aria-hidden className="h-px w-8 bg-current" />}
      <span>{children}</span>
    </p>
  )
}

/**
 * Vertical side rail from the hero: a number, a line and rotated text.
 * Decorative, desktop only.
 */
export function Rail({ num, text, className }: { num: string; text: string; className?: string }) {
  return (
    <div aria-hidden className={cn('hidden flex-col items-center gap-4 lg:flex', className)}>
      <span className="label tracking-[0.1em]">{num}</span>
      <span className="h-24 w-px bg-current" />
      <span className="label whitespace-nowrap [writing-mode:vertical-rl] rotate-180">{text}</span>
      <span className="h-24 w-px bg-current" />
    </div>
  )
}
