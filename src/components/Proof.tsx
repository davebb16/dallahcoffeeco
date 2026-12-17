import { Fact, Fill } from '@/components/Fill'
import type { Review } from '@/lib/site'
import { site } from '@/lib/site'
import { cn } from '@/lib/utils'

/** A real review, or a marked placeholder slot when none is supplied yet. */
export function ReviewCard({
  review,
  placeholderEvent = 'EVENT TYPE',
  className,
}: {
  review?: Review | null
  placeholderEvent?: string
  className?: string
}) {
  return (
    <figure className={cn('flex h-full flex-col gap-5 border-t border-current/25 pt-6', className)}>
      <span aria-hidden className="font-display text-6xl leading-[0.5] text-amber">“</span>
      <blockquote className="flex-1 font-display text-2xl italic leading-snug">
        {review ? <p>{review.quote}</p> : <p><Fill>ADD REVIEW HERE</Fill></p>}
      </blockquote>
      <figcaption className="label text-[0.72rem]">
        {review ? review.name : <Fill>FIRST NAME</Fill>}
        <span aria-hidden> · </span>
        {review ? review.event : <Fill>{placeholderEvent}</Fill>}
      </figcaption>
    </figure>
  )
}

export function ReviewGrid({ reviews, slots = 3 }: { reviews: Review[]; slots?: number }) {
  const items: (Review | null)[] = reviews.length ? reviews : Array.from({ length: slots }, () => null)
  return (
    <div className="grid gap-12 md:grid-cols-3 md:gap-10">
      {items.map((r, i) => (
        <ReviewCard key={i} review={r} />
      ))}
    </div>
  )
}

/** Google rating / events served / family-owned, set as small caps. */
export function TrustLine({ className }: { className?: string }) {
  return (
    <ul className={cn('label flex flex-wrap items-center gap-x-4 gap-y-2 text-[0.72rem] tracking-[0.16em]', className)}>
      <li>
        <Fact value={site.googleRating} label="X.X" /> ★ Google (<Fact value={site.googleReviewCount} label="N" /> reviews)
      </li>
      <li aria-hidden className="h-3 w-px bg-current" />
      <li><Fact value={site.eventsServed} label="N" /> events served</li>
      <li aria-hidden className="h-3 w-px bg-current" />
      <li>Family-owned</li>
    </ul>
  )
}

/** Venues/clients strip. Lists names only with the venue's permission. */
export function VenueStrip({ venues, label = 'VENUE NAME, WITH PERMISSION', className }: { venues: string[]; label?: string; className?: string }) {
  const items = venues.length ? venues : Array.from({ length: 4 }, () => '')
  return (
    <ul className={cn('flex flex-wrap items-center gap-x-8 gap-y-4', className)}>
      {items.map((v, i) => (
        <li key={i} className="font-display text-2xl uppercase tracking-[0.04em]">
          {v || <Fill className="text-sm">{label}</Fill>}
        </li>
      ))}
    </ul>
  )
}
