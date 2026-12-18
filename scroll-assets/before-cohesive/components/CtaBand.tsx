import { QuoteButton } from '@/components/CtaButtons'
import { Photo } from '@/components/Photo'
import type { Photo as PhotoData } from '@/lib/photos'

const defaults = {
  title: 'Level Up Your Event',
  text: 'Get your custom quote, at an unbeatable price. We reply within an hour.',
}

/**
 * Closing quote call-to-action used at the bottom of every page. With `photo`, it becomes a split band: the copy on
 * terracotta on the left, the photo edge to edge on the right (on phones, under the copy).
 */
export function CtaBand({
  title = defaults.title,
  text = defaults.text,
  photo,
  centered = false,
}: {
  title?: string
  text?: string
  photo?: PhotoData
  /** Headline, text and button stacked and centred (client: on /gallery). */
  centered?: boolean
}) {
  if (photo) {
    return (
      <section
        data-header-tone="light"
        aria-labelledby="cta-heading"
        className="pattern bg-terracotta-rich text-cream [--pattern-color:var(--cream)] [--pattern-opacity:0.06] [container-type:inline-size] lg:grid lg:grid-cols-[1fr_minmax(0,44cqw)]"
      >
        <div className="space-y-7 px-5 py-20 sm:px-8 md:py-28 lg:self-center lg:py-32 lg:pl-[max(3rem,calc((100cqw-84rem)/2+3rem))] lg:pr-16">
          <h2 id="cta-heading" className="display text-5xl sm:text-6xl xl:text-[5.5rem]">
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

  if (centered) {
    return (
      <section
        data-header-tone="light"
        aria-labelledby="cta-heading"
        className="pattern bg-terracotta-rich text-cream [--pattern-color:var(--cream)] [--pattern-opacity:0.06]"
      >
        <div className="section-container flex flex-col items-center gap-7 py-20 text-center md:py-28">
          <h2 id="cta-heading" className="display max-w-[11ch] text-5xl text-balance sm:text-6xl lg:text-[5.5rem]">
            {title}
          </h2>
          <p className="max-w-md text-lg text-balance">{text}</p>
          <div className="pt-1">
            <QuoteButton />
          </div>
        </div>
      </section>
    )
  }

  return (
    <section
      data-header-tone="light"
      aria-labelledby="cta-heading"
      className="pattern bg-terracotta-rich text-cream [--pattern-color:var(--cream)] [--pattern-opacity:0.06]"
    >
      <div className="section-container grid gap-10 py-20 md:py-28 lg:grid-cols-[1.4fr_1fr] lg:items-end">
        <h2 id="cta-heading" className="display text-5xl sm:text-6xl lg:text-[5.5rem]">
          {title}
        </h2>
        <div className="space-y-6">
          <p className="text-lg">{text}</p>
          <QuoteButton />
        </div>
      </div>
    </section>
  )
}
