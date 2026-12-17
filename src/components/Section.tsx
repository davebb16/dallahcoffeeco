import { cn } from '@/lib/utils'

/**
 * Vertical side rail from the hero: a line and rotated text. No numbers (client). Decorative, desktop only.
 */
export function Rail({ text, className }: { text: string; className?: string }) {
  return (
    <div aria-hidden className={cn('hidden flex-col items-center gap-4 lg:flex', className)}>
      <span className="h-24 w-px bg-current" />
      <span className="label whitespace-nowrap [writing-mode:vertical-rl] rotate-180">{text}</span>
      <span className="h-24 w-px bg-current" />
    </div>
  )
}
