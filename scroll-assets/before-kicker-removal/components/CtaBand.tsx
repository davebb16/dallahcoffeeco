import { QuoteButton } from '@/components/CtaButtons'
import { startingPriceLabel } from '@/lib/site'

/** Closing quote call-to-action used at the bottom of every page. */
export function CtaBand({
  title = 'Let’s pour for your guests.',
  text = 'Send your date, venue and guest count. We reply with a quote within one hour, any day of the week.',
}: {
  title?: string
  text?: string
}) {
  return (
    <section data-header-tone="light" aria-labelledby="cta-heading" className="pattern bg-terracotta-rich text-cream [--pattern-color:var(--cream)] [--pattern-opacity:0.06]">
      <div className="section-container grid gap-10 py-20 md:py-28 lg:grid-cols-[1.4fr_1fr] lg:items-end">
        <h2 id="cta-heading" className="display text-5xl sm:text-6xl lg:text-[5.5rem]">{title}</h2>
        <div className="space-y-6">
          <p className="text-lg">{text}</p>
          <p className="label">Packages from {startingPriceLabel}</p>
          <QuoteButton />
        </div>
      </div>
    </section>
  )
}
