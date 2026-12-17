import barista600 from '@/assets/images/barista-at-work-600.webp'
import barista1000 from '@/assets/images/barista-at-work-1000.webp'
import cartHoliday600 from '@/assets/images/cart-holiday-600.webp'
import cartHoliday1000 from '@/assets/images/cart-holiday-1000.webp'
import cartIndoors600 from '@/assets/images/cart-indoors-600.webp'
import cartIndoors1000 from '@/assets/images/cart-indoors-1000.webp'
import cartBarista600 from '@/assets/images/cart-with-barista-600.webp'
import cartBarista1000 from '@/assets/images/cart-with-barista-1000.webp'
import cupRender600 from '@/assets/images/cup-render-600.webp'
import cupRender1000 from '@/assets/images/cup-render-1000.webp'
import icedDrinks600 from '@/assets/images/iced-drinks-600.webp'
import icedDrinks1000 from '@/assets/images/iced-drinks-1000.webp'
import team600 from '@/assets/images/team-600.webp'
import team1000 from '@/assets/images/team-1000.webp'

/**
 * Every photo the owners supplied (Dec 2026), in one place. Alt text describes only what is visible: no event names,
 * cities, venues or people's names (none were confirmed). `position` is the Tailwind object-position class used when a frame crops.
 */
export type Photo = { src: string; srcSet: string; width: number; height: number; alt: string; position?: string }

const pair = (a: string, b: string) => `${a} 600w, ${b} 1000w`

export const photos = {
  team: {
    src: team1000,
    srcSet: pair(team600, team1000),
    width: 1000,
    height: 1333,
    alt: 'Dallah Coffee Co. baristas pulling espresso shots and pouring drinks at an indoor event',
  },
  baristaAtWork: {
    src: barista1000,
    srcSet: pair(barista600, barista1000),
    width: 1000,
    height: 1333,
    alt: 'A smiling Dallah Coffee Co. barista making a drink at the espresso machine on the cart',
  },
  cartHoliday: {
    src: cartHoliday1000,
    srcSet: pair(cartHoliday600, cartHoliday1000),
    width: 1000,
    height: 1333,
    alt: 'The Dallah Coffee Co. cart set up indoors for a holiday gathering, behind a table dressed with greenery',
    position: 'object-[50%_45%]',
  },
  cartIndoors: {
    src: cartIndoors1000,
    srcSet: pair(cartIndoors600, cartIndoors1000),
    width: 1000,
    height: 1778,
    alt: 'The Dallah Coffee Co. cart with its espresso machine and grinder, set up indoors under pendant lights',
    position: 'object-[50%_52%]',
  },
  cartWithBarista: {
    src: cartBarista1000,
    srcSet: pair(cartBarista600, cartBarista1000),
    width: 1000,
    height: 1333,
    alt: 'A Dallah Coffee Co. barista standing beside the cart, set up in a hallway',
    position: 'object-[50%_35%]',
  },
  icedDrinks: {
    src: icedDrinks1000,
    srcSet: pair(icedDrinks600, icedDrinks1000),
    width: 1000,
    height: 1333,
    alt: 'Three iced coffee drinks with the Dallah Coffee Co. logo, lined up on the cart',
    position: 'object-[50%_40%]',
  },
  /** A render (client decision: renders are allowed), not a photo. Never in the gallery. */
  cupRender: {
    src: cupRender1000,
    srcSet: pair(cupRender600, cupRender1000),
    width: 1000,
    height: 1333,
    alt: 'A Dallah Coffee Co. hot coffee cup with the gold logo, in warm light',
  },
} satisfies Record<string, Photo>
