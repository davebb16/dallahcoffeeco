import { createFileRoute } from '@tanstack/react-router'
import { CtaBand } from '@/components/CtaBand'
import { PageHero } from '@/components/PageHero'
import { Photo } from '@/components/Photo'
import { photos } from '@/lib/photos'
import { seo } from '@/lib/seo'
import team600 from '@/assets/images/team-600.webp'
import team1000 from '@/assets/images/team-1000.webp'

export const Route = createFileRoute('/about')({
  head: () =>
    seo({
      title: 'About Our Family Coffee Cart in Kansas City | Dallah',
      description:
        'Meet Ahmad and Hajar, the husband-and-wife team behind Dallah Coffee Co., a luxury mobile coffee cart serving Kansas and Missouri.',
      path: '/about',
    }),
  component: AboutPage,
})

function AboutPage() {
  return (
    <>
      <PageHero
        kicker="About"
        tone="latte"
        title="A Family-Owned Coffee Cart in Kansas City"
        aside={
          <Photo
            arch
            eager
            photo={photos.baristaAtWork}
            sizes="(min-width: 1024px) 30vw, 90vw"
            className="aspect-[3/4] w-full"
          />
        }
      >
        <p>
          Dallah Coffee Co. is a luxury mobile coffee cart serving handcrafted coffee experiences throughout Kansas and
          Missouri.
        </p>
      </PageHero>

      {/* STORY: the owners' old About page, word for word (client: match the original site, only minor tweaks). */}
      <section aria-labelledby="story-heading" className="section">
        <div className="section-container grid gap-14 lg:grid-cols-[1.3fr_1fr] lg:gap-24">
          <div>
            <h2 id="story-heading" className="mb-10 text-4xl md:text-5xl">
              Our Story
            </h2>
            <div className="prose-copy text-lg">
              <p className="dropcap">
                Founded by husband-and-wife team Ahmad and Hajar, Dallah Coffee Co. was created during one of the most
                exciting chapters of our lives, while preparing to welcome our first child.
              </p>
              <p>
                As we looked ahead to the future, we wanted to build something of our own: a business centered around
                quality, hospitality, and creating meaningful experiences for others. With a shared love for coffee and
                a passion for serving people, Dallah Coffee Co. was born.
              </p>
              <p>
                Today, we bring specialty coffee, premium ingredients, and professional barista service directly to
                weddings, corporate events, galas, fundraisers, private celebrations, and community gatherings. Every
                drink is crafted with care, and every event is treated as an opportunity to create lasting memories.
              </p>
              <p>
                For us, Dallah Coffee Co. is more than a coffee business. It’s a family dream built one cup at a time.
                We’re proud to serve our community throughout Kansas and Missouri while creating a future for our
                growing family.
              </p>
            </div>
          </div>
          <img
            src={team600}
            srcSet={`${team600} 600w, ${team1000} 1000w`}
            sizes="(min-width: 1024px) 35vw, 90vw"
            width={1000}
            height={1333}
            loading="lazy"
            decoding="async"
            alt="The Dallah Coffee Co. team making espresso drinks behind the bar at an indoor event"
            className="arch aspect-[3/4] w-full max-w-md self-end rounded-b-md object-cover"
          />
        </div>
      </section>

      {/* MEANING: the word دلة (dallah) set large in the Arabic calligraphy face (client: instead of the logo), then the
          old site's closing paragraphs and tagline. */}
      <section data-header-tone="light" aria-labelledby="meaning-heading" className="section bg-espresso text-cream">
        <div className="section-container grid items-center gap-10 lg:grid-cols-[auto_1fr] lg:gap-24">
          <p
            lang="ar"
            dir="rtl"
            aria-hidden
            className="justify-self-center font-arabic text-[11rem] leading-none text-amber md:text-[16rem]"
          >
            دلة
          </p>
          <div className="max-w-2xl space-y-6">
            <h2 id="meaning-heading" className="display text-5xl md:text-7xl">
              Behind the Name
            </h2>
            <p className="text-lg text-cream/85">
            Dallah is the traditional Arabic coffee pot, a symbol of hospitality and welcoming others; values that guide everything we
              do. Whether we’re serving a small gathering or a large celebration, our goal remains the same: deliver
              exceptional coffee and an experience your guests will remember.
            </p>
            <p className="text-lg text-cream/85">We look forward to being part of your next event.</p>
            <p className="font-display text-2xl italic md:text-3xl">
              Crafted with care. Served with hospitality. Built with family in mind.
            </p>
          </div>
        </div>
      </section>

      <CtaBand title="Let’s make your event unforgettable." />
    </>
  )
}
