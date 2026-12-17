import { cn } from '@/lib/utils'

/**
 * Labelled placeholder for a real photo the owners still need to supply.
 * Replace with an <img> (imported from @/assets/images) once the photo exists.
 */
export function PhotoSlot({
  shot,
  className,
  arch = false,
  tone = 'light',
}: {
  /** What the photo should show, e.g. "cart set up at an outdoor wedding". */
  shot: string
  className?: string
  arch?: boolean
  /** light = on cream sections, dark = on terracotta sections */
  tone?: 'light' | 'dark'
}) {
  return (
    <div
      role="img"
      aria-label={`Photo coming soon: ${shot}`}
      className={cn(
        'flex flex-col items-center justify-end gap-2 p-8 text-center',
        tone === 'light' ? 'bg-latte text-espresso' : 'bg-terracotta-deep text-cream',
        arch ? 'arch rounded-b-md' : 'rounded-md',
        className,
      )}
    >
      <p className="label">Photo needed</p>
      <p className="max-w-[26ch] font-display text-lg italic leading-snug">{shot}</p>
    </div>
  )
}
