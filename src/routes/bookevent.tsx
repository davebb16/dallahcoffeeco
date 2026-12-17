import { createFileRoute } from '@tanstack/react-router'
import { PhoneLink } from '@/components/CtaButtons'
import { seo } from '@/lib/seo'
import { site, startingPriceLabel } from '@/lib/site'

export const Route = createFileRoute('/bookevent')({
  head: () =>
    seo({
      title: 'Get a Coffee Cart Quote in Kansas City | Dallah Coffee Co.',
      description:
        'Request a mobile espresso bar quote for your Kansas City event. We reply within one hour, Monday to Sunday. Packages start at $850.',
      path: '/bookevent',
    }),
  component: BookEventPage,
})

function BookEventPage() {
  return (
    <>
      <section
        data-header-tone="light"
        className="pattern bg-terracotta-rich text-cream [--pattern-color:var(--cream)] [--pattern-opacity:0.06]"
      >
        <div className="section-container grid gap-8 pb-14 pt-32 md:pt-36 lg:grid-cols-[1.4fr_1fr] lg:items-end">
          <div className="space-y-6">
            <h1 className="display text-5xl sm:text-6xl lg:text-7xl">Get a Coffee Cart Quote in Kansas City</h1>
          </div>
          <p className="text-lg">Tell us about your event below. We reply within one hour, Monday to Sunday.</p>
        </div>
      </section>

      <section className="pb-20 md:pb-28">
        <div className="section-container grid gap-10 lg:grid-cols-[1.6fr_1fr] lg:items-start">
          <div className="-mt-6 overflow-hidden rounded-md bg-white shadow-[0_1px_0_rgba(42,26,18,0.08)] ring-1 ring-espresso/10">
            <iframe
              src={site.quoteFormUrl}
              title="Dallah Coffee Co. quote request form"
              className="block h-[1000px] w-full border-0"
            />
          </div>

          <aside aria-labelledby="contact-heading" className="space-y-12 pt-10 lg:sticky lg:top-28">
            <div className="space-y-5">
              <h2 id="contact-heading" className="text-3xl">
                Reply within one hour, Monday to Sunday
              </h2>
              <dl className="rule-list">
                {site.phone && (
                  <div className="flex justify-between gap-4">
                    <dt className="label text-[0.72rem]">Call / text</dt>
                    <dd>
                      <PhoneLink />
                    </dd>
                  </div>
                )}
                <div className="flex justify-between gap-4">
                  <dt className="label text-[0.72rem]">Email</dt>
                  <dd>
                    <a
                      href={`mailto:${site.email}`}
                      className="break-all underline underline-offset-4 hover:text-amber-ink"
                    >
                      {site.email}
                    </a>
                  </dd>
                </div>
                {site.hours && (
                  <div className="flex justify-between gap-4">
                    <dt className="label text-[0.72rem]">Hours</dt>
                    <dd>{site.hours}</dd>
                  </div>
                )}
              </dl>
              <p className="font-display text-3xl">
                Packages from <span className="italic text-espresso">{startingPriceLabel}</span>
              </p>
            </div>

            <div>
              <h2 className="mb-6 text-3xl">What happens next</h2>
              <ol className="space-y-6">
                {[
                  ['Send the form', 'Tell us about your event.'],
                  ['Get your custom quote', 'Within one hour, Monday to Sunday.'],
                  ['Book your event', 'Approve your quote to lock in your date.'],
                ].map(([title, text], i) => (
                  <li key={i} className="grid grid-cols-[2.5rem_1fr] border-t border-espresso/20 pt-4">
                    <span aria-hidden className="font-display text-3xl italic leading-none text-espresso">
                      {i + 1}
                    </span>
                    <div>
                      <p className="font-medium">{title}</p>
                      <p className="text-mocha">{text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </aside>
        </div>
      </section>
    </>
  )
}
