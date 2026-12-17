import type { ReactNode } from 'react'
import { QuoteButton } from '@/components/CtaButtons'
import { Kicker, Rail } from '@/components/Section'

/** Top of every inner page: terracotta field, one H1, intro and the quote CTA. */
export function PageHero({
  num,
  kicker,
  title,
  children,
  quoteLabel = 'Get a quote',
  aside,
  breadcrumb,
}: {
  num: string
  kicker: string
  title: string
  children?: ReactNode
  quoteLabel?: string
  aside?: ReactNode
  /** Optional trail above the H1, e.g. on city pages. */
  breadcrumb?: ReactNode
}) {
  return (
    <section data-header-tone="light" className="pattern bg-terracotta-rich text-cream [--pattern-color:var(--cream)] [--pattern-opacity:0.06]">
      <div className="section-container grid gap-10 pb-16 pt-32 md:pb-24 md:pt-36 lg:grid-cols-[auto_1fr_auto] lg:gap-14">
        <Rail num={num} text={kicker} className="pt-2" />
        <div className="space-y-7">
          {breadcrumb}
          <Kicker num={num} className="lg:hidden">{kicker}</Kicker>
          <h1 className="display max-w-[14ch] text-5xl sm:text-6xl lg:text-7xl">{title}</h1>
          {children && <div className="max-w-xl space-y-3 text-lg">{children}</div>}
          <div className="pt-2">
            <QuoteButton>{quoteLabel}</QuoteButton>
          </div>
        </div>
        {aside && <div className="lg:w-[24rem]">{aside}</div>}
      </div>
    </section>
  )
}
