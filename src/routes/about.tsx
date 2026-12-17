import { createFileRoute } from '@tanstack/react-router'
import { CtaBand } from '@/components/CtaBand'
import { LogoFull } from '@/components/Logo'
import { PageHero } from '@/components/PageHero'
import { PhotoSlot } from '@/components/PhotoSlot'
import { Kicker } from '@/components/Section'
import { seo } from '@/lib/seo'
import team600 from '@/assets/images/team-600.webp'
import team1000 from '@/assets/images/team-1000.webp'

export const Route = createFileRoute('/about')({
  head: () =>
    seo({
      title: 'About Our Family Coffee Cart in Kansas City | Dallah',
      description:
        'Meet Ahmad and Hajar, the husband-and-wife team behind Dallah Coffee Co., a family-owned mobile coffee cart serving Kansas City.',
      path: '/about',
    }),
  component: AboutPage,
})

const values = [
  {
    title: 'Crafted with care',
    text: 'Every drink is made to order by a professional barista, even when the line is long.',
  },
  {
    title: 'Served with hospitality',
    text: 'We treat your guests the way we’d treat guests in our own home.',
  },
  {
    title: 'Built with family in mind',
    text: 'We’re a husband and wife with a growing family. Booking us supports that.',
  },
]

function AboutPage() {
  return (
    <>
      <PageHero
        num="01"
        kicker="About"
        title="A Family-Owned Coffee Cart in Kansas City"
        aside={<PhotoSlot arch tone="dark" shot="Ahmad and Hajar together beside the Dallah cart" className="aspect-[3/4] w-full" />}
      >
        <p>
          Dallah Coffee Co. is a husband-and-wife business serving handcrafted coffee at events
          across Kansas City, in Missouri and Kansas.
        </p>
      </PageHero>

      {/* STORY */}
      <section aria-labelledby="story-heading" className="section">
        <div className="section-container grid gap-14 lg:grid-cols-[1.3fr_1fr] lg:gap-24">
          <div>
            <Kicker num="02" className="mb-6 text-espresso">Our story</Kicker>
            <h2 id="story-heading" className="mb-10 text-4xl md:text-5xl">It started at home</h2>
            <div className="prose-copy text-lg">
              <p className="dropcap">
                Dallah Coffee Co. began with Ahmad and Hajar, a husband and wife getting ready to
                welcome their first child. With a new chapter coming, they wanted to build something
                of their own: something that brought people together, and something their family
                could grow with.
              </p>
              <p>
                They chose coffee, and they chose to serve it the way you welcome someone into your
                home. Today we bring a fully staffed espresso bar to weddings, corporate events,
                galas, fundraisers, private celebrations and community gatherings across the Kansas
                City area.
              </p>
              <p>
                Quality, hospitality and time well spent together guide what we do. From your first
                message to the last cup, we want you and your guests to feel looked after.
              </p>
            </div>
            <p className="mt-10 font-display text-3xl italic text-espresso">
              A family dream, built one cup at a time.
            </p>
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

      {/* MEANING */}
      <section data-header-tone="light" aria-labelledby="meaning-heading" className="section bg-espresso text-cream">
        <div className="section-container grid items-center gap-14 lg:grid-cols-[auto_1fr] lg:gap-24">
          <LogoFull className="h-56 justify-self-center md:h-72" />
          <div className="max-w-2xl space-y-6">
            <Kicker num="03" className="text-amber">The name</Kicker>
            <h2 id="meaning-heading" className="display text-5xl md:text-7xl">What “Dallah” means</h2>
            <p className="text-lg text-cream/85">
              A dallah is the traditional Arabic coffee pot. For generations it has stood for
              hospitality and for welcoming guests. Pouring from the dallah says one simple thing:
              you are welcome here.
            </p>
            <p className="text-lg text-cream/85">
              That’s the promise behind our name and our logo, and the way we try to treat every
              guest at every event.
            </p>
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section aria-labelledby="values-heading" className="section">
        <div className="section-container">
          <Kicker num="04" className="mb-6 text-espresso">What we stand for</Kicker>
          <h2 id="values-heading" className="mb-14 text-4xl md:text-5xl">Our values</h2>
          <ol className="grid gap-12 md:grid-cols-3 md:gap-10">
            {values.map((v, i) => (
              <li key={v.title} className="border-t border-espresso pt-6">
                <span aria-hidden className="font-display text-6xl italic leading-none text-espresso">{i + 1}</span>
                <h3 className="mb-3 mt-6 text-2xl">{v.title}</h3>
                <p className="text-mocha">{v.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* PHOTOS */}
      <section aria-labelledby="photos-heading" className="section bg-latte-soft">
        <div className="section-container">
          <Kicker num="05" className="mb-6 text-espresso">Behind the cart</Kicker>
          <h2 id="photos-heading" className="mb-14 text-4xl md:text-5xl">The people behind your coffee</h2>
          <div className="grid gap-6 sm:grid-cols-3">
            <PhotoSlot shot="Ahmad pulling an espresso shot at the cart" className="aspect-[4/5] bg-cream" />
            <PhotoSlot arch shot="Hajar greeting guests at an event" className="aspect-[4/5] bg-cream sm:-mt-10" />
            <PhotoSlot shot="close-up of the dallah pot or cart details" className="aspect-[4/5] bg-cream" />
          </div>
        </div>
      </section>

      <CtaBand title="We’d love to pour for your guests." />
    </>
  )
}
