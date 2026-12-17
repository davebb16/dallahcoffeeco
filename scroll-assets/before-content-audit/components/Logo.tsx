import { cn } from '@/lib/utils'
import mark96 from '@/assets/images/mark-cream-96.webp'
import mark200 from '@/assets/images/mark-cream-200.webp'
import markAmber96 from '@/assets/images/mark-amber-96.webp'
import markAmber200 from '@/assets/images/mark-amber-200.webp'
import full240 from '@/assets/images/logo-cream-240.webp'
import full480 from '@/assets/images/logo-cream-480.webp'

/** Dallah-pot mark. `cream` for terracotta/espresso backgrounds, `amber` (the accent colour) for cream. */
export function LogoMark({ className, tone = 'cream' }: { className?: string; tone?: 'cream' | 'amber' }) {
  const [small, large] = tone === 'cream' ? [mark96, mark200] : [markAmber96, markAmber200]
  return (
    <img
      src={small}
      srcSet={`${small} 96w, ${large} 200w`}
      sizes="48px"
      width={673}
      height={757}
      alt=""
      aria-hidden
      className={cn('h-11 w-auto', className)}
      decoding="async"
    />
  )
}

/** Full cream logo (mark + wordmark), for dark backgrounds. */
export function LogoFull({ className }: { className?: string }) {
  return (
    <img
      src={full240}
      srcSet={`${full240} 240w, ${full480} 480w`}
      sizes="160px"
      width={681}
      height={886}
      loading="lazy"
      decoding="async"
      alt="Dallah Coffee Co. logo: a dallah coffee pot pouring into a cup"
      className={cn('h-40 w-auto', className)}
    />
  )
}

/** Typeset wordmark: "DALLAH" over an italic "coffee co." */
export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={cn('flex flex-col leading-none', className)}>
      <span className="font-display text-[1.7rem] font-semibold uppercase tracking-[0.04em]">Dallah</span>
      <span className="mt-1 pl-0.5 font-display text-[0.72rem] font-medium uppercase tracking-[0.32em]">Coffee Co.</span>
    </span>
  )
}
