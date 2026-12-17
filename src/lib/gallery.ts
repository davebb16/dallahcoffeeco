import team600 from '@/assets/images/team-600.webp'
import team1000 from '@/assets/images/team-1000.webp'

/**
 * Gallery photos. RULE: real photos from the owners only. An item without
 * `image` renders as a labelled placeholder describing the shot we need.
 * To add a photo: drop a webp in src/assets/images, import it here and set
 * `image` on the matching item (or add a new item).
 */

export const galleryCategories = [
  { id: 'weddings', label: 'Weddings' },
  { id: 'corporate', label: 'Corporate' },
  { id: 'brand', label: 'Brand activations' },
  { id: 'private', label: 'Private events' },
  { id: 'drinks', label: 'The drinks' },
  { id: 'team', label: 'Our team' },
] as const

export type GalleryCategory = (typeof galleryCategories)[number]['id']

export type GalleryItem = {
  id: string
  category: GalleryCategory
  /** Short caption shown under the photo. */
  caption: string
  /** Alt text for a real photo; for placeholders, the shot we still need. */
  alt: string
  /** Tile shape in the grid. */
  shape: 'tall' | 'square' | 'wide'
  image?: { src: string; srcSet?: string; width: number; height: number }
}

export const gallery: GalleryItem[] = [
  {
    id: 'team-indoor',
    category: 'team',
    caption: 'Our baristas at work',
    alt: 'Dallah Coffee Co. baristas pulling espresso shots and pouring drinks at an indoor event',
    shape: 'tall',
    image: { src: team1000, srcSet: `${team600} 600w, ${team1000} 1000w`, width: 1000, height: 1333 },
  },
  { id: 'wedding-cart', category: 'weddings', caption: '[WEDDING, VENUE]', alt: 'the cart set up at a wedding reception', shape: 'square' },
  { id: 'brand-cups', category: 'brand', caption: '[CLIENT, WITH PERMISSION]', alt: 'branded cups with a client logo', shape: 'square' },
  { id: 'drinks-row', category: 'drinks', caption: '[DRINK NAMES]', alt: 'a row of finished lattes on the cart', shape: 'wide' },
  { id: 'corporate-office', category: 'corporate', caption: '[COMPANY OR EVENT]', alt: 'the cart set up inside an office', shape: 'tall' },
  { id: 'wedding-latte-art', category: 'weddings', caption: '[WEDDING, VENUE]', alt: 'latte art served at a cocktail hour', shape: 'square' },
  { id: 'private-party', category: 'private', caption: '[EVENT TYPE, CITY]', alt: 'the cart at a birthday or graduation party', shape: 'tall' },
  { id: 'brand-foam', category: 'brand', caption: '[CLIENT, WITH PERMISSION]', alt: 'a logo printed on latte foam', shape: 'square' },
  { id: 'corporate-line', category: 'corporate', caption: '[COMPANY OR EVENT]', alt: 'guests lining up at a corporate event', shape: 'wide' },
  { id: 'drinks-matcha', category: 'drinks', caption: '[DRINK NAME]', alt: 'a matcha latte, close up', shape: 'square' },
  { id: 'private-community', category: 'private', caption: '[EVENT, CITY]', alt: 'the cart at a church, school or community event', shape: 'square' },
  { id: 'brand-wrap', category: 'brand', caption: '[CLIENT, WITH PERMISSION]', alt: 'the cart with a custom vinyl wrap', shape: 'tall' },
  { id: 'team-founders', category: 'team', caption: 'Ahmad & Hajar', alt: 'Ahmad and Hajar behind the cart', shape: 'square' },
]
