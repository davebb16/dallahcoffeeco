import { photos, type Photo } from '@/lib/photos'

/**
 * Gallery photos. RULE: real photos from the owners only (no renders). Captions describe only what is in the
 * photo: no event names, venues, cities or people's names unless the owners confirm them.
 * To add a photo: add it to src/lib/photos.ts and list it here.
 */

export const galleryCategories = [
  { id: 'cart', label: 'The cart' },
  { id: 'drinks', label: 'The drinks' },
  { id: 'team', label: 'Our team' },
] as const

export type GalleryCategory = (typeof galleryCategories)[number]['id']

export type GalleryItem = {
  id: string
  category: GalleryCategory
  /** Short caption shown under the photo. */
  caption: string
  /** Tile shape in the grid. */
  shape: 'tall' | 'square' | 'wide'
  photo: Photo
}

export const gallery: GalleryItem[] = [
  { id: 'team-indoor', category: 'team', caption: 'Our baristas at work', shape: 'tall', photo: photos.team },
  {
    id: 'cart-holiday',
    category: 'cart',
    caption: 'Set up for the holidays',
    shape: 'tall',
    photo: photos.cartHoliday,
  },
  { id: 'iced-drinks', category: 'drinks', caption: 'Iced and ready', shape: 'square', photo: photos.icedDrinks },
  { id: 'barista', category: 'team', caption: 'Behind the machine', shape: 'tall', photo: photos.baristaAtWork },
  { id: 'cart-indoors', category: 'cart', caption: 'The full bar', shape: 'tall', photo: photos.cartIndoors },
  { id: 'cart-barista', category: 'team', caption: 'Ready to pour', shape: 'tall', photo: photos.cartWithBarista },
]
