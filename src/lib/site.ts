/**
 * Single source of truth for Dallah Coffee Co. business facts.
 *
 * RULE: never invent facts. Any value left as an empty string renders on the
 * site as a clearly marked placeholder (see <Fill />). Fill these in as the
 * owners confirm them and every page updates automatically.
 */

export const site = {
  name: 'Dallah Coffee Co.',
  url: 'https://www.dallahcoffeeco.com',
  tagline: 'Crafted with care. Served with hospitality. Built with family in mind.',
  email: 'Contact@dallahcoffeeco.com',
  /** Display format, e.g. "(816) 555-0100". Leave empty until confirmed. */
  phone: '(816) 616-2375', // client, Dec 17 2026 (also on the Facebook page)
  /** e.g. "Mon–Sun, 8am–8pm". Leave empty until confirmed. */
  hours: '',
  responseTime: 'within one hour, seven days a week',
  startingPrice: 850,
  quoteFormId: 'cmuvwmgt3000el204lponswk0', // Flashquotes form, embedded with their embed.js (as on the old site)
  quoteFormUrl: 'https://app.flashquotes.com/forms/public/quote/cmuvwmgt3000el204lponswk0',
  social: {
    instagram: 'https://www.instagram.com/dallahcoffeeco',
    tiktok: 'https://www.tiktok.com/@dallahcoffeeco',
    facebook: 'https://www.facebook.com/p/Dallah-Coffee-Co-61596949566780/', // client
  },

  // ---- Trust facts (leave empty until real) ----
  googleRating: '5.0', // client, Dec 17 2026: "we have a 5 star google rating"
  googleReviewCount: '3', // Google Business Profile, Dec 17 2026
  /** The Google Business Profile reviews link ("Read all reviews" on the home page). Leave empty until supplied. */
  googleReviewsUrl: 'https://share.google/2zdAZfFjH03vHaFxK', // client
  eventsServed: '', // e.g. "150+"

  // ---- Logistics (leave empty until confirmed) ----
  insured: '', // e.g. "Yes, fully insured. Certificates of insurance on request."
  espressoMachine: '', // model name
  spaceNeeded: '', // e.g. "about 6 ft x 4 ft"
  powerNeeded: '', // e.g. "one standard 20-amp outlet within 25 ft"
  drinksPerHour: '', // e.g. "80–100"
  leadTime: '', // e.g. "4–8 weeks ahead; sooner if we're free"
  depositTerms: '', // e.g. "a 50% deposit reserves your date"
  cancellationPolicy: '',
  travelPolicy: '',
  packageIncludes: '', // what the $850 package covers (hours, guests, drinks)
  priceFactors: '', // what raises the price
  invoicing: '', // e.g. "We invoice companies directly. Net 30 available."
  brandedLeadTime: '', // lead time for wraps / cups / printing
} as const

export const startingPriceLabel = `$${site.startingPrice}`

export function phoneHref(kind: 'tel' | 'sms' = 'tel') {
  const digits = site.phone.replace(/[^\d+]/g, '')
  return digits ? `${kind}:${digits}` : undefined
}

export const navLinks = [
  // Header and footer both use it. (Services, About, FAQ, Gallery, Locations was tried Dec 20 and reverted.)
  { to: '/services', label: 'Services' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/about', label: 'About' },
  { to: '/locations-we-serve', label: 'Locations' },
  { to: '/faq', label: 'FAQ' },
  { to: '/bookevent', label: 'Contact' },
] as const

export const serviceAreas = {
  missouri: [
    'Kansas City',
    "Lee's Summit",
    'Blue Springs',
    'Independence',
    'North Kansas City',
    'Liberty',
    'Gladstone',
    'Raytown',
  ],
  kansas: ['Overland Park', 'Olathe', 'Leawood', 'Shawnee', 'Lenexa', 'Prairie Village', 'Mission', 'Roeland Park'],
} as const

export const menu = {
  espresso: ['Latte', 'Cappuccino', 'Espresso', 'Mocha', 'Americano'],
  specialty: ['Matcha latte', 'Specialty lattes', 'Seasonal flavors'], // old site: "Seasonal flavors"
  milks: ['Whole milk', 'Oat milk'],
  syrups: [
    'Vanilla',
    'Caramel',
    'Salted caramel',
    'Banana',
    'Cardamom',
    'Brown sugar',
    'Cinnamon',
    'Biscoff',
    'Dates',
    'Chocolate',
    'White chocolate',
  ],
  seasonalSyrups: ['Pumpkin pie'],
} as const

/** "Personalize your experience", from the owners' old site (services page). */
export const addOns = [
  { name: 'Custom cup branding', description: 'Add your logo, monogram or event design to the cups.' },
  { name: 'Custom cart branding', description: 'A custom vinyl wrap for the cart with your logo, colors or artwork.' },
  {
    name: 'Latte art printing',
    description: 'Logos, photos or artwork printed right onto the latte foam with a Ripple Maker.',
  },
  { name: 'Custom menu display', description: 'A branded menu board for your event.' },
] as const

/**
 * Real reviews only, copied word for word from Google. Each entry renders as a placeholder until filled.
 * `event` may be empty for Google reviews; `rating` (1–5) shows stars when set.
 */
export type Review = { quote: string; name: string; event: string; rating?: number }
export const reviews: { home: Review[]; wedding: Review | null; corporate: Review | null } = {
  // Copied word for word from the Google Business Profile, Dec 17 2026 (all five stars). Names as Google shows them,
  // shortened to first name + initial.
  home: [
    {
      quote: 'One of the best coffees I’ve had!! Their Dallah Latte is really good! Highly recommend',
      name: 'Hashem H.',
      event: '',
      rating: 5,
    },
    { quote: 'Amazing coffee, highly recommended', name: 'Lina M.', event: '', rating: 5 },
    { quote: 'They came to my apartments it was amazing', name: 'FA3D', event: '', rating: 5 },
  ],
  wedding: null,
  corporate: null,
}

/** Venues and clients served, listed only with permission. */
export const venuesServed: string[] = []
export const weddingVenuesServed: string[] = []
