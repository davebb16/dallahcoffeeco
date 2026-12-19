import type { ReactNode } from 'react'
import { QuoteButton } from '@/components/CtaButtons'
import { Rail } from '@/components/Section'
import { tones, type HeroTone } from '@/lib/tones'
import { cn } from '@/lib/utils'

export type { HeroTone }

/** Top of every inner page: terracotta field, one H1, intro and the quote CTA. */
export function PageHero({
  kicker,
  title,
  children,
  quoteLabel = 'Get a quote',
  aside,
  breadcrumb,
  eyebrow,
  tone = 'terracotta',
  quote = true,
  centered = false,
  overlap = false,
}: {
  /** Text of the vertical side rail (desktop). Omit for no rail. */
  kicker?: string
  title: string
  children?: ReactNode
  quoteLabel?: string
  aside?: ReactNode
  /** Optional trail above the H1, e.g. on city pages. */
  breadcrumb?: ReactNode
  /** Small amber label above the H1 (client asked for one on /gallery). */
  eyebrow?: string
  /** Background colour of the hero (each page has its own). */
  tone?: HeroTone
  /** Show the quote button (off on /bookevent, which is the quote form). */
  quote?: boolean
  /** Everything centred, no side rail (the location pages, client: so they feel different). Use without `aside`. */
  centered?: boolean
  /** Extra room at the bottom for a card from the next section to overlap the hero (/bookevent). */
  overlap?: boolean
}) {
  return (
    <section data-header-tone={tones[tone].light ? 'light' : undefined} className={cn('pattern', tones[tone].section)}>
      {/* Below lg the copy sits one side-padding under the header (5rem + px-5 / px-8), the gaps match the side padding,
          and an aside (the arch photo) runs to the bottom edge of the hero (client). */}
      <div
        className={cn(
          'section-container grid gap-5 pt-[6.25rem] sm:gap-8 sm:pt-28 md:pt-36 lg:gap-14 lg:pb-24',
          aside ? 'pb-0' : 'pb-5 sm:pb-8',
          !centered && 'lg:grid-cols-[1fr_auto]',
          overlap && 'pb-8 sm:pb-10 lg:pb-24',
        )}
      >
        {/* The rail runs the full height of the copy beside it (client). */}
        <div className={cn('flex gap-14', centered ? 'justify-center text-center' : 'lg:self-start')}>
          {kicker && !centered && <Rail text={kicker} className="py-2" />}
          <div
            className={cn(
              'space-y-7',
              centered && 'flex max-w-5xl flex-col items-center [&_ol]:justify-center min-[100rem]:max-w-6xl',
            )}
          >
            {breadcrumb}
            <div>
              {eyebrow && <p className={cn('label mb-5', tones[tone].eyebrow)}>{eyebrow}</p>}
              <h1
                className={cn(
                  'display max-w-[15ch] text-[clamp(2.2rem,10vw,2.8rem)] leading-[1.3] sm:text-[3.4rem] md:leading-[0.92] lg:max-w-[18ch] lg:text-[clamp(3rem,4.6vw,4.1rem)] min-[100rem]:max-w-[20ch] min-[100rem]:text-[4.75rem]',
                  centered && 'mx-auto max-w-[18ch] text-balance lg:max-w-[22ch] min-[100rem]:max-w-[24ch]',
                )}
              >
                {title}
              </h1>
            </div>
            {children && (
              <div className={cn('max-w-xl space-y-3 text-lg lg:max-w-2xl', centered && 'mx-auto')}>{children}</div>
            )}
            {/* Phones: no button here, the floating quote button is always on screen instead (client). */}
            {quote && (
              <div className="hidden pt-2 md:block">
                <QuoteButton>{quoteLabel}</QuoteButton>
              </div>
            )}
          </div>
        </div>
        {aside && (
          <div className="max-lg:[&_img]:rounded-b-none lg:w-[19rem] xl:w-[24rem] min-[100rem]:w-[28rem] min-[120rem]:w-[30rem]">
            {aside}
          </div>
        )}
      </div>
    </section>
  )
}
