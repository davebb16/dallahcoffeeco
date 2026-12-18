import { photos, type Photo } from '@/lib/photos'

/**
 * Gallery photos: images only (client, Dec 17 2026: no categories, no captions, "just hella images"). Real photos from
 * the owners; each shows at its own shape in a masonry grid. To add one: add it to src/lib/photos.ts and list it here.
 */
export type GalleryItem = { id: string; photo: Photo }

export const gallery: GalleryItem[] = [
  { id: 'cart-venue', photo: photos.cartVenue },
  { id: 'team-indoor', photo: photos.team },
  { id: 'cart-holiday', photo: photos.cartHoliday },
  { id: 'iced-drinks', photo: photos.icedDrinks },
  { id: 'barista', photo: photos.baristaAtWork },
  { id: 'cart-indoors', photo: photos.cartIndoors },
  { id: 'cart-barista', photo: photos.cartWithBarista },
  { id: 'officers', photo: photos.officers },
  { id: 'iced-tray', photo: photos.icedTray },
]
