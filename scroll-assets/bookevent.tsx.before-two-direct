import { Link, createFileRoute } from '@tanstack/react-router'
import { PageHero } from '@/components/PageHero'
import { photos } from '@/lib/photos'
import { PhoneLink } from '@/components/CtaButtons'
import { QuoteForm } from '@/components/QuoteForm'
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
      <PageHero
        kicker="Get Started"
        eyebrow="Get your quote"
        tone="terracotta"
        title="Tell us More About Your Event"
        quote={false}
        photo={photos.icedDrinks}
      >
        <p>Let’s create a coffee experience your guests will remember. Fill out the form to get started. </p>
      </PageHero>

      {/* Layout idea from a competitor's quote page (price statement, framed form, direct-contact row), redrawn in
          the Dallah style: hairline rules, Didone figures, a latte panel; filled only with Dallah's own facts. */}
      <section aria-labelledby="next-heading" className="section">
        <div className="section-container space-y-10 md:space-y-14">
          {/* Two blocks side by side above the form, split by a hairline (client: like a competitor's quote page).
              Left, what happens next: every line is a Dallah fact (reply time and custom quote from the old site;
              barista service, setup, cleanup, cups and ingredients from Dallah's own Flashquotes service description).
              Right, the starting price. */}
          {/* Glass card (client: "hyper realistic"; no photo behind it): frosted WHITE glass (client), below the hero (client: no longer
              overlapping it). `.glass` in App.css. */}
          <div className="mx-auto max-w-4xl">
            <div className="glass grid md:grid-cols-[1.3fr_1fr]">
              <div className="px-6 py-5 sm:px-8 md:border-r md:border-espresso/15 md:py-6">
                <h2 id="next-heading" className="mb-4 font-display text-xl leading-tight md:text-2xl">
                  How it works
                </h2>
                <ul className="space-y-2.5">
                  {[
                    'Your custom quote is sent within 1 hour',
                    'We plan for your event & handle every detail',
                    'Everything is set up before your guests arrive',
                    'You bring the people. We’ll make the moments memorable',
                  ].map((line) => (
                    <li key={line} className="flex items-baseline gap-4 text-sm">
                      <span aria-hidden className="h-0.5 w-4 shrink-0 translate-y-[-0.3em] bg-amber" />
                      {line}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Same structure as the left half (client: both halves consistent, left-aligned): heading, then content. */}
              <div className="border-t border-espresso/15 px-6 py-5 sm:px-8 md:border-t-0 md:py-6">
                <h2 id="price-heading" className="mb-4 font-display text-xl leading-tight md:text-2xl">
                  Investment
                </h2>
                <p className="text-sm">Packages from</p>
                <p className="mt-1 font-display text-5xl leading-none md:text-6xl">{startingPriceLabel}</p>
                <p className="mt-3 max-w-xs text-sm">
                  All coffee is covered in your quote, so guests never pay during the event. Also includes planning,
                  setup, and cleanup.
                </p>
              </div>
            </div>
          </div>

          {/* FORM on the same white glass as the card above, at the same width (max-w-4xl) on every screen (client). */}
          <div className="glass mx-auto max-w-4xl px-2 py-8 sm:px-8 md:py-14">
            <QuoteForm />
          </div>

          {/* DIRECT: three columns split by hairlines (no icons). */}
          <div>
            <h2 id="direct-heading" className="mb-8 text-[clamp(2rem,8vw,3.25rem)] leading-tight">
              Or reach us <span className="text-amber-ink">directly</span>
            </h2>
            <dl className="grid border-t border-espresso/20 md:grid-cols-3">
              {site.phone && (
                <div className="border-b border-espresso/20 py-6 md:border-b-0 md:border-r md:pr-8">
                  <dt className="label mb-3 text-mocha">Call or text</dt>
                  <dd className="font-display text-2xl">
                    <PhoneLink />
                  </dd>
                </div>
              )}
              <div className="border-b border-espresso/20 py-6 md:border-b-0 md:border-r md:px-8">
                <dt className="label mb-3 text-mocha">Email</dt>
                <dd className="font-display text-2xl">
                  <a href={`mailto:${site.email}`} className="break-all underline-offset-4 hover:underline">
                    {site.email}
                  </a>
                </dd>
              </div>
              <div className="py-6 md:pl-8">
                <dt className="label mb-3 text-mocha">Where we serve</dt>
                <dd className="font-display text-2xl">
                  <Link to="/locations-we-serve" className="underline-offset-4 hover:underline">
                    Kansas City, Missouri &amp; Kansas
                  </Link>
                </dd>
              </div>
            </dl>
            {site.hours && <p className="mt-4 text-mocha">{site.hours}</p>}
          </div>
        </div>
      </section>
    </>
  )
}
