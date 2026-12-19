import { useState } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import { CtaBand } from '@/components/CtaBand'
import { PageHero } from '@/components/PageHero'
import { Photo, WithAvif } from '@/components/Photo'
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog'
import { gallery, type GalleryItem } from '@/lib/gallery'
import { photos } from '@/lib/photos'
import { seo } from '@/lib/seo'

export const Route = createFileRoute('/gallery')({
  head: () =>
    seo({
      title: 'Coffee Cart Event Photos, Kansas City | Dallah Coffee Co.',
      description:
        'Photos of the Dallah Coffee Co. coffee cart, our espresso drinks and our baristas. Mobile espresso bar catering in Kansas City.',
      path: '/gallery',
    }),
  component: GalleryPage,
})

/** Images only (client): a photo in an arch in the hero (no side rail), then a masonry grid of every photo at its own
 * shape, no categories or captions. Click a photo for a larger view. */
function GalleryPage() {
  const [open, setOpen] = useState<GalleryItem | null>(null)

  return (
    <>
      <PageHero
        kicker="Gallery"
        eyebrow="Our work"
        title="Kansas City Coffee Catering in Action"
        aside={
          <Photo
            arch
            eager
            photo={photos.cartIndoors}
            sizes="(min-width: 1024px) 24rem, 90vw"
            className="aspect-[5/6] w-full"
          />
        }
      >
        <p>
          We bring premium coffee to all sizes of events across the Kansas City area. From weddings and anniversaries to
          corporate gatherings and private parties, we’ve got you covered.
        </p>
      </PageHero>

      <section aria-labelledby="photos-heading" className="py-5 sm:py-8 lg:py-12">
        <div className="section-container">
          <h2 id="photos-heading" className="sr-only">
            Photos
          </h2>
          <ul className="-mb-5 columns-1 gap-5 sm:columns-2 md:-mb-6 md:gap-6 lg:columns-3">
            {gallery.map((item) => (
              <li key={item.id} className="mb-5 break-inside-avoid md:mb-6">
                <button
                  type="button"
                  onClick={() => setOpen(item)}
                  className="block w-full overflow-hidden"
                  aria-label={`View larger: ${item.photo.alt}`}
                >
                  <WithAvif srcSet={item.photo.srcSet} sizes="(min-width: 1024px) 28vw, (min-width: 640px) 45vw, 90vw">
                    <img
                      src={item.photo.src}
                      srcSet={item.photo.srcSet}
                      sizes="(min-width: 1024px) 28vw, (min-width: 640px) 45vw, 90vw"
                      width={item.photo.width}
                      height={item.photo.height}
                      alt={item.photo.alt}
                      loading="lazy"
                      decoding="async"
                      className="h-auto w-full transition-transform duration-700 ease-[var(--ease-out)] hover:scale-[1.03]"
                    />
                  </WithAvif>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Dialog open={open !== null} onOpenChange={(o) => !o && setOpen(null)}>
        <DialogContent className="max-w-4xl gap-4 rounded-none border-0 bg-espresso p-4 text-cream sm:p-6 [&>button]:text-cream [&>button]:opacity-100">
          {open && (
            <>
              <DialogTitle className="sr-only">Photo</DialogTitle>
              <DialogDescription className="sr-only">{open.photo.alt}</DialogDescription>
              <img
                src={open.photo.src}
                width={open.photo.width}
                height={open.photo.height}
                alt={open.photo.alt}
                className="max-h-[80vh] w-full object-contain"
              />
            </>
          )}
        </DialogContent>
      </Dialog>

      <CtaBand />
    </>
  )
}
