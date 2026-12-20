import { Link, createFileRoute } from '@tanstack/react-router'
import { ArrowRight } from 'lucide-react'
import { seo } from '@/lib/seo'

/** /thank-you: where the quote form (Flashquotes) sends people after they send it. The old site had this URL, so it
 *  is kept for the form's redirect (audit, Dec 20). Not indexed and not in the sitemap. Copy: confirmed facts only. */
export const Route = createFileRoute('/thank-you')({
  head: () =>
    seo({
      title: 'Thank You | Dallah Coffee Co.',
      description: 'Thank you for your quote request. We reply within one hour, seven days a week.',
      path: '/thank-you',
      noindex: true,
    }),
  component: ThankYouPage,
})

function ThankYouPage() {
  return (
    <section className="section bg-cream pt-32 md:pt-40">
      <div className="section-container max-w-3xl space-y-6">
        <h1 className="display text-[clamp(2.2rem,10vw,2.8rem)] leading-[1.3] sm:text-6xl md:leading-[1.05]">
          Thank you
        </h1>
        <p className="text-lg">We have your event details. We reply within one hour, seven days a week.</p>
        <Link
          to="/"
          className="label inline-flex items-center gap-2 border-b border-espresso pb-1 transition-colors hover:text-amber-ink"
        >
          Back to home <ArrowRight aria-hidden className="size-4" />
        </Link>
      </div>
    </section>
  )
}
