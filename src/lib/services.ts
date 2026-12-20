import { photos, type Photo } from '@/lib/photos'
import type { HeroTone } from '@/lib/tones'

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

export const services: Service[] = [
  {
    slug: 'weddings',
    path: '/services/weddings',
    name: 'Weddings & Celebrations',
    h1: 'Wedding Coffee Bar & Cart Catering in Kansas City',
    seoTitle: 'Wedding Coffee Bar Kansas City | Dallah Coffee Co.',
    seoDescription:
      'A mobile espresso bar for wedding receptions, bridal showers, rehearsal dinners and engagement parties in Kansas City. Packages from $850.',
    intro:
      'Give your guests a memorable coffee experience on your special day. Make the coffee moment one guests actually remember: elegant setup, handcrafted drinks, zero stress for you.',
    card: 'Make the coffee moment one guests actually remember. Elegant setup, handcrafted drinks, zero stress for you.',
    perfectFor: ['Wedding receptions', 'Bridal showers', 'Rehearsal dinners', 'Engagement parties'],
    heroPhoto: photos.cartVenue,
    photo: photos.cartHoliday,
    tone: 'terracotta',
    cta: 'Get a wedding quote',
  },
  {
    slug: 'corporate-events',
    path: '/services/corporate-events',
    name: 'Corporate Events',
    h1: 'Corporate Coffee Catering in Kansas City',
    seoTitle: 'Corporate Coffee Catering Kansas City | Dallah Coffee Co.',
    seoDescription:
      'Espresso bar catering for meetings, conferences, trade shows and brand activations in Kansas City: custom cart wraps, branded cups, latte art logos.',
    intro:
      'Make your next company gathering something your team will look forward to. Meetings, conferences, client days and office activations: we bring the energy and the espresso.',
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
    slug: 'private-events',
    path: '/services/private-events',
    name: 'Private Events',
    h1: 'Private & Community Event Coffee Cart in Kansas City',
    seoTitle: 'Private Event Coffee Cart Kansas City | Dallah Coffee Co.',
    seoDescription:
      'A coffee cart for birthdays, baby showers, family gatherings, school events, fundraisers and festivals in Kansas City. Packages from $850.',
    intro:
      'Celebrate birthdays, graduations and special moments with Dallah. A premium coffee experience for the people who matter most.',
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

export const serviceBySlug = (slug: Service['slug']) => services.find((s) => s.slug === slug)!
