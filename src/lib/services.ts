import { photos, type Photo } from '@/lib/photos'
import type { HeroTone } from '@/lib/tones'
import type { Faq } from '@/lib/faqs'
import { addOns, menu, serviceAreas } from '@/lib/site'

/**
 * The three service pages (client, Dec 20: "a separate page for each of those three things we do"; brand activations
 * live on the corporate page). Copy = the old site's services page (card lines, "Perfect for" lists) and the client's
 * event-type lines, as on /services before the split (backup scroll-assets/services.tsx.before-split). URLs carry no
 * city names (client); "Kansas City" goes in titles and H1s.
 */
export type Service = {
  slug: 'weddings' | 'corporate-events' | 'private-events'
  path: '/services/weddings' | '/services/corporate-events' | '/services/private-events'
  /** Short name (cards, breadcrumb, eyebrow). */
  name: string
  /** H1 (keyword pattern, docs/seo-keywords.md). */
  h1: string
  /** H2 over the "Perfect for" list (keyworded, docs/seo-keywords.md). */
  perfectHeading: string
  /** The page's main term, for headings (pricing, FAQ) and FAQ questions, e.g. "wedding coffee cart". */
  keyword: string
  /** The event word for the FAQ answers, e.g. "wedding". */
  eventWord: string
  /** schema.org Service `serviceType`. */
  serviceType: string
  seoTitle: string
  seoDescription: string
  intro: string
  /** One line for cards (home, /services). */
  card: string
  perfectFor: string[]
  heroPhoto: Photo
  photo: Photo
  tone: HeroTone
  cta: string
}

/** Corporate FIRST wherever services are listed (client, Dec 20: "that's the most of what they do"). */
export const services: Service[] = [
  {
    slug: 'corporate-events',
    path: '/services/corporate-events',
    name: 'Corporate Events',
    h1: 'Corporate Coffee Catering in Kansas City',
    perfectHeading: 'Corporate coffee catering for every company event',
    keyword: 'corporate coffee catering',
    eventWord: 'company event',
    serviceType: 'Corporate coffee catering',
    seoTitle: 'Corporate Coffee Catering Kansas City | Dallah Coffee Co.',
    seoDescription:
      'Corporate coffee catering in Kansas City: a mobile espresso bar for meetings, conferences, trade shows and brand activations, with logo cups and lattes.',
    intro:
      'Make your next company gathering something your team will look forward to. Our mobile espresso bar comes to Kansas City meetings, conferences, client days and office activations: we bring the energy and the espresso.',
    card: 'Meetings, conferences, client days, and office activations. We bring the energy and the espresso.',
    perfectFor: [
      'Branded corporate experiences',
      'Company meetings',
      'Conferences',
      'Employee appreciation',
      'Grand openings',
      'Networking events',
      'Trade shows',
      'Holiday parties',
    ],
    heroPhoto: photos.cartIndoors,
    photo: photos.team,
    tone: 'espresso',
    cta: 'Get a corporate quote',
  },
  {
    slug: 'weddings',
    path: '/services/weddings',
    name: 'Weddings & Celebrations',
    h1: 'Wedding Coffee Bar & Cart Catering in Kansas City',
    perfectHeading: 'A wedding coffee bar, from the shower to the reception',
    keyword: 'wedding coffee cart',
    eventWord: 'wedding',
    serviceType: 'Wedding coffee bar catering',
    seoTitle: 'Wedding Coffee Bar & Cart Kansas City | Dallah Coffee Co.',
    seoDescription:
      'Wedding coffee bar and coffee cart catering in Kansas City: a mobile espresso bar for receptions, bridal showers and rehearsal dinners. Quotes in an hour.',
    intro:
      'Give your guests a memorable coffee experience on your special day. A mobile espresso bar at your Kansas City wedding makes the coffee moment one guests actually remember: elegant setup, handcrafted drinks, zero stress for you.',
    card: 'Make the coffee moment one guests actually remember. Elegant setup, handcrafted drinks, zero stress for you.',
    perfectFor: ['Wedding receptions', 'Bridal showers', 'Rehearsal dinners', 'Engagement parties'],
    heroPhoto: photos.cartVenue,
    photo: photos.cartHoliday,
    tone: 'terracotta',
    cta: 'Get a wedding quote',
  },
  {
    slug: 'private-events',
    path: '/services/private-events',
    name: 'Private Events',
    h1: 'Party & Private Event Coffee Cart in Kansas City',
    perfectHeading: 'A coffee cart for parties and community events',
    keyword: 'party coffee cart',
    eventWord: 'party or event',
    serviceType: 'Coffee cart rental for parties and events',
    seoTitle: 'Party Coffee Cart Rental Kansas City | Dallah Coffee Co.',
    seoDescription:
      'Coffee cart rental in Kansas City for birthday parties, baby showers, graduations, school events, fundraisers and festivals. Quotes within one hour.',
    intro:
      'Celebrate birthdays, graduations and special moments with Dallah. Our mobile coffee bar brings a premium coffee experience to Kansas City parties, for the people who matter most.',
    card: 'Birthdays, graduations, religious events, and everything in between. A premium coffee experience for the people who matter most.',
    perfectFor: [
      'Birthday celebrations',
      'Baby showers',
      'Anniversary parties',
      'Family gatherings',
      'School events',
      'Religious gatherings',
      'Fundraisers',
      'Festivals',
      'Farmers markets',
      'Community celebrations',
    ],
    heroPhoto: photos.cartWithBarista,
    photo: photos.icedTray,
    tone: 'mocha',
    cta: 'Get a private event quote',
  },
]

/** The questions the competitors answer on their event pages, answered from confirmed facts only (old site: price,
 *  menu, add-ons, service area; client: reply time). Feeds the page's FAQ section and its FAQPage JSON-LD. */
export function serviceFaqs(service: Service): Faq[] {
  const { keyword, eventWord } = service
  const faqs: Faq[] = [
    {
      id: 'cost',
      q: `How much does a ${keyword} cost in Kansas City?`,
      // No number here (client, Dec 20, "option A": the price shows only on /bookevent and /faq).
      a: `Every quote is custom to your ${eventWord}. Send us your details and we'll reply with your price within one hour, seven days a week.`,
    },
    {
      id: 'drinks',
      q: `What drinks does the mobile espresso bar serve?`,
      a: `Handcrafted drinks made fresh at your ${eventWord}: ${list(menu.espresso)}, plus ${list(menu.specialty)}, with ${list(menu.milks)} and flavors such as ${list(menu.syrups.slice(0, 5))}.`,
    },
    {
      id: 'personalize',
      q: `Can the coffee cart be personalized for our ${eventWord}?`,
      a: `Yes: ${list(addOns.map((a) => a.name.toLowerCase()))}. ${addOns[0].description}`,
    },
    {
      id: 'area',
      q: `Which areas do you serve?`,
      a: `Kansas City and the surrounding areas in Missouri and Kansas, including ${list([...serviceAreas.missouri.slice(1, 4), ...serviceAreas.kansas.slice(0, 4)])}.`,
    },
  ]
  return faqs
}

const list = (items: readonly string[]) =>
  items.length < 2 ? items.join('') : `${items.slice(0, -1).join(', ')} and ${items[items.length - 1]}`

export const serviceBySlug = (slug: Service['slug']) => services.find((s) => s.slug === slug)!
