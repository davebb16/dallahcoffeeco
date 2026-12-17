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
  phone: '',
  /** e.g. "Mon–Sun, 8am–8pm". Leave empty until confirmed. */
  hours: '',
  responseTime: 'within one hour, Monday to Sunday',
  startingPrice: 850,
  quoteFormUrl:
    'https://app.flashquotes.com/forms/public/quote/cmuvwmgt3000el204lponswk0',
  social: {
    instagram: 'https://www.instagram.com/dallahcoffeeco',
    tiktok: 'https://www.tiktok.com/@dallahcoffeeco',
  },

  // ---- Trust facts (leave empty until real) ----
  googleRating: '5.0', // client, Dec 17 2026: "we have a 5 star google rating"
  googleReviewCount: '', // e.g. "42"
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
  kansas: [
    'Overland Park',
    'Olathe',
    'Leawood',
    'Shawnee',
    'Lenexa',
    'Prairie Village',
    'Mission',
    'Roeland Park',
  ],
} as const

export const menu = {
  espresso: ['Latte', 'Cappuccino', 'Espresso', 'Mocha', 'Americano'],
  specialty: ['Matcha latte', 'Specialty lattes', 'Seasonal lattes'],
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

/** Add-on prices: leave `price` empty until confirmed. */
export const addOns = [
  {
    name: 'Custom branded cups & sleeves',
    description: 'Your logo, monogram or names on every cup your guests carry.',
    price: '',
  },
  {
    name: 'Custom cart vinyl wrap',
    description: 'Wrap the front of the cart in your branding or event design.',
    price: '',
  },
  {
    name: 'Personalized latte-art printing',
    description:
      'Logos, monograms or photos printed right on the foam of each drink.',
    price: '',
  },
  {
    name: 'Custom menu boards',
    description:
      'A menu in your colors, with drink names that fit your event.',
    price: '',
  },
] as const

/** Real reviews only. Each entry renders as a placeholder until filled. */
export type Review = { quote: string; name: string; event: string }
export const reviews: { home: Review[]; wedding: Review | null; corporate: Review | null } = {
  home: [],
  wedding: null,
  corporate: null,
}

/** Venues and clients served, listed only with permission. */
export const venuesServed: string[] = []
export const weddingVenuesServed: string[] = []
