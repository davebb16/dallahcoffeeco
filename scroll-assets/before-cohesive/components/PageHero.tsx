import type { ReactNode } from 'react'
import { QuoteButton } from '@/components/CtaButtons'
import { Rail } from '@/components/Section'
import { cn } from '@/lib/utils'

/**
 * Hero colours: each inner page has its own (client, Dec 17). Dark tones take cream text and mark the section
 * `data-header-tone="light"`; latte takes espresso text. Every pairing passes AA.
 */
const tones = {
  terracotta: {
    section: 'bg-terracotta-rich text-cream [--pattern-color:var(--cream)] [--pattern-opacity:0.06]',
    eyebrow: 'text-amber-300',
    light: true,
  },
  deep: {
    section: 'bg-terracotta-deep text-cream [--pattern-color:var(--cream)] [--pattern-opacity:0.06]',
    eyebrow: 'text-amber-300',
    light: true,
  },
  espresso: {
    section: 'bg-espresso text-cream [--pattern-color:var(--cream)] [--pattern-opacity:0.05]',
    eyebrow: 'text-amber',
    light: true,
  },
  mocha: {
    section: 'bg-mocha text-cream [--pattern-color:var(--cream)] [--pattern-opacity:0.06]',
    eyebrow: 'text-amber-300',
    light: true,
  },
  teal: {
    section: 'bg-teal-deep text-cream [--pattern-color:var(--cream)] [--pattern-opacity:0.05]',
    eyebrow: 'text-amber-300',
    light: true,
  },
  latte: {
    section: 'bg-latte text-espresso [--pattern-color:var(--mocha)] [--pattern-opacity:0.08]',
    eyebrow: 'text-amber-ink',
    light: false,
  },
} as const

export type HeroTone = keyof typeof tones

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
}) {
  return (
    <section data-header-tone={tones[tone].light ? 'light' : undefined} className={cn('pattern', tones[tone].section)}>
      {/* Below lg the copy sits one side-padding under the header (5rem + px-5 / px-8), the gaps match the side padding,
          and an aside (the arch photo) runs to the bottom edge of the hero (client). */}
      <div
        className={cn(
          'section-container grid gap-5 pt-[6.25rem] sm:gap-8 sm:pt-28 md:pt-36 lg:grid-cols-[1fr_auto] lg:gap-14 lg:pb-24',
          aside ? 'pb-0' : 'pb-5 sm:pb-8',
        )}
      >
        {/* The rail runs the full height of the copy beside it (client). */}
        <div className="flex gap-14 lg:self-start">
          {kicker && <Rail text={kicker} className="py-2" />}
          <div className="space-y-7">
            {breadcrumb}
            <div>
              {eyebrow && <p className={cn('label mb-5', tones[tone].eyebrow)}>{eyebrow}</p>}
              <h1 className="display max-w-[15ch] text-[clamp(2.2rem,10vw,2.8rem)] leading-[1.3] sm:text-[3.4rem] md:leading-[0.92] lg:text-[4.1rem]">
                {title}
              </h1>
            </div>
            {children && <div className="max-w-xl space-y-3 text-lg">{children}</div>}
            {/* Phones: no button here, the floating quote button is always on screen instead (client). */}
            <div className="hidden pt-2 md:block">
              <QuoteButton>{quoteLabel}</QuoteButton>
            </div>
          </div>
        </div>
        {aside && <div className="max-lg:[&_img]:rounded-b-none lg:w-[24rem]">{aside}</div>}
      </div>
    </section>
  )
}
