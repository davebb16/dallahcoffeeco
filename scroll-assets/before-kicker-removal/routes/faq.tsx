import { Link, createFileRoute } from '@tanstack/react-router'
import { CtaBand } from '@/components/CtaBand'
import { FaqAccordion } from '@/components/FaqAccordion'
import { PageHero } from '@/components/PageHero'
import { allFaqs, faqGroups } from '@/lib/faqs'
import { faqSchema, seo } from '@/lib/seo'

export const Route = createFileRoute('/faq')({
  head: () =>
    seo(
      {
        title: 'Coffee Cart Catering FAQ Kansas City | Dallah Coffee Co.',
        description:
          "Answers about coffee cart catering in Kansas City: pricing from $850, what's included, setup, space, power, booking and custom branding.",
        path: '/faq',
      },
      [faqSchema(allFaqs)],
    ),
  component: FaqPage,
})

function FaqPage() {
  return (
    <>
      <PageHero num="01" kicker="FAQ" title="Coffee Cart Catering FAQ for Kansas City Events">
        <p>
          Pricing, setup and booking, answered plainly. Can’t find yours? Ask us. We reply within one
          hour, 7 days a week.
        </p>
      </PageHero>

      <section className="section">
        <div className="section-container grid gap-14 lg:grid-cols-[15rem_1fr] lg:gap-24">
          <nav aria-label="FAQ topics" className="lg:sticky lg:top-32 lg:self-start">
            <p className="label mb-4 text-espresso">Topics</p>
            <ul className="rule-list">
              {faqGroups.map((g) => (
                <li key={g.id}>
                  <a href={`#${g.id}`} className="font-display text-xl hover:text-amber-ink">{g.heading}</a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="space-y-20">
            {faqGroups.map((g, i) => (
              <section key={g.id} id={g.id} aria-labelledby={`${g.id}-heading`}>
                <p className="label mb-4 text-espresso">0{i + 1}</p>
                <h2 id={`${g.id}-heading`} className="mb-8 text-4xl">{g.heading}</h2>
                <FaqAccordion items={g.items} />
              </section>
            ))}
            <p className="text-lg">
              Want the full drink list? See the{' '}
              <Link to="/services" hash="menu" className="text-espresso underline underline-offset-4 hover:text-espresso">
                menu and add-ons
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      <CtaBand title="Still have a question?" text="Send your event details and ask away. We reply within one hour, 7 days a week." />
    </>
  )
}
