import { menu, serviceAreas, startingPriceLabel } from '@/lib/site'

/**
 * FAQ content (client, Dec 17 2026): every QUESTION is one the Kansas City competitors answer on their own sites
 * (Phase 2 Coffee Co., Goodhart Coffee Catering), and every ANSWER uses only facts from the owners' old site
 * (dallahcoffeeco.com). A question with no confirmed Dallah answer is left out, not left as a placeholder. Questions
 * held back until the owners answer them: what a package includes, price factors, lead time, deposit, cancellation,
 * drinks per hour, space and power, indoor/outdoor, insurance, travel fees, lead time for branded items.
 */
export type Faq = { id: string; q: string; a: string }

const properNouns = new Set(['Biscoff'])
const lower = (s: string) => (properNouns.has(s) ? s : s.toLowerCase())
const list = (items: readonly string[]) => {
  const words = items.map(lower)
  return words.length > 1 ? `${words.slice(0, -1).join(', ')} and ${words.at(-1)}` : (words[0] ?? '')
}
const names = (items: readonly string[]) =>
  items.length > 1 ? `${items.slice(0, -1).join(', ')} and ${items.at(-1)}` : (items[0] ?? '')

const faq = {
  cost: {
    id: 'cost',
    q: 'How much does a coffee cart cost in Kansas City?',
    a: `Our coffee cart packages start at ${startingPriceLabel}. Send us your event details and we'll reply with a custom quote within one hour, seven days a week.`,
  },
  book: {
    id: 'book',
    q: 'How do I book?',
    a: 'Fill out the quote form on our contact page with your event details. We reply with a custom quote within one hour, seven days a week.',
  },
  events: {
    id: 'events',
    q: 'What kinds of events do you cater?',
    a: 'We cater a wide variety of events, including corporate events, weddings and private events, community and special events such as school events, festivals, religious gatherings, farmers markets, fundraisers, and more.',
  },
  menu: {
    id: 'menu',
    q: 'What drinks do you serve?',
    a: `Our espresso bar serves ${list(menu.espresso)}, plus ${list(menu.specialty)}. Flavors include ${list(menu.syrups)}, with pumpkin pie in season.`,
  },
  dairy: {
    id: 'dairy-free',
    q: 'Do you have dairy-free options?',
    a: 'Yes. Choose whole milk or oat milk.',
  },
  area: {
    id: 'service-area',
    q: 'What areas do you serve?',
    a: `Kansas City and the surrounding areas. In Missouri: ${names(serviceAreas.missouri)}. In Kansas: ${names(serviceAreas.kansas)}. Travel is available for cities not listed.`,
  },
  wrap: {
    id: 'cart-wrap',
    q: 'Can you wrap the cart in our branding?',
    a: 'Yes. We offer a custom vinyl wrap for the cart with your logo, colors or artwork.',
  },
  cups: {
    id: 'branded-cups',
    q: 'Can you put our logo on the cups?',
    a: 'Yes. Custom cup branding adds your logo, monogram or event design to the cups.',
  },
  latteArt: {
    id: 'latte-art-printing',
    q: 'Can you print our logo on the lattes?',
    a: 'Yes. With a Ripple Maker we print logos, photos or artwork right onto the latte foam.',
  },
  menuBoard: {
    id: 'menu-board',
    q: 'Can we have a custom menu board?',
    a: 'Yes. A custom menu display gives your event a branded menu board.',
  },
} satisfies Record<string, Faq>

export const faqGroups: { heading: string; id: string; items: Faq[] }[] = [
  { heading: 'Pricing & booking', id: 'pricing-booking', items: [faq.cost, faq.book] },
  { heading: 'Events & service area', id: 'events-area', items: [faq.events, faq.area] },
  { heading: 'Drinks', id: 'drinks', items: [faq.menu, faq.dairy] },
  { heading: 'Customization', id: 'customization-faq', items: [faq.wrap, faq.cups, faq.latteArt, faq.menuBoard] },
]

export const allFaqs = faqGroups.flatMap((g) => g.items)
