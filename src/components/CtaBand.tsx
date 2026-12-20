import type { ReactNode } from 'react'
import { QuoteButton } from '@/components/CtaButtons'
import { tones, type HeroTone } from '@/lib/tones'
import { cn } from '@/lib/utils'
import { Photo } from '@/components/Photo'
import type { Photo as PhotoData } from '@/lib/photos'

const defaults = {
  text: 'Get your custom quote, at an unbeatable price. We reply within an hour.',
}

/**
 * Closing quote call-to-action used at the bottom of every page: the headline (about two lines) on the left, the text
 * and quote button on the right; stacked on phones. With `photo`, it becomes a split band: the copy on
 * terracotta on the left, the photo edge to edge on the right (on phones, under the copy).
 */
export function CtaBand({
  title,
  text = defaults.text,
  photo,
  tone = 'terracotta',
}: {
  /** Defaults to "Make your event unforgettable." with "unforgettable" in the brand amber accent (client). */
  title?: ReactNode
  text?: string
  photo?: PhotoData
  /** Match the page's hero colour (pass the same tone as its PageHero). */
  tone?: HeroTone
}) {
  if (photo) {
    return (
      <section
        data-header-tone="light"
        aria-labelledby="cta-heading"
        className="pattern bg-terracotta-rich text-cream [--pattern-color:var(--cream)] [--pattern-opacity:0.06] [container-type:inline-size] lg:grid lg:grid-cols-[1fr_minmax(0,44cqw)]"
      >
        <div className="space-y-7 px-5 py-20 sm:px-8 md:py-28 lg:self-center lg:py-32 lg:pl-[max(3rem,calc((100cqw-84rem)/2+3rem))] lg:pr-16">
          <h2 id="cta-heading" className="display max-w-[13ch] text-[clamp(1.7rem,7.5vw,2.1rem)] leading-[1.2] text-balance sm:text-4xl lg:text-[3rem]">
            {title}
          </h2>
          <p className="max-w-md text-lg">{text}</p>
          <div className="pt-1">
            <QuoteButton />
          </div>
        </div>
        <Photo
          photo={photo}
          sizes="(min-width: 1024px) 44vw, 100vw"
          className="aspect-[4/3] w-full rounded-none sm:aspect-[16/9] lg:aspect-auto lg:h-full"
        />
      </section>
    )
  }

  return (
    <section
      data-header-tone={tones[tone].light ? 'light' : undefined}
      aria-labelledby="cta-heading"
      // On espresso a hairline keeps the band apart from the espresso footer under it.
      className={cn('pattern', tones[tone].section, tone === 'espresso' && 'border-b border-cream/15')}
    >
      {/* Headline on the left, left-aligned; the text and button on the right (client, Dec 17; stacked on phones). */}
      <div className="section-container grid gap-7 py-20 md:py-28 lg:grid-cols-[1.2fr_1fr] lg:items-end lg:gap-16">
        <h2
          id="cta-heading"
          className="display max-w-[13ch] text-[clamp(1.7rem,7.5vw,2.1rem)] leading-[1.2] text-balance sm:text-4xl lg:text-[3rem]"
        >
          {title ?? (
            <>
              Make your event <span className="text-amber">unforgettable.</span>
            </>
          )}
        </h2>
        <div className="space-y-7">
          <p className="max-w-md text-lg">{text}</p>
          <QuoteButton />
        </div>
      </div>
    </section>
  )
}
