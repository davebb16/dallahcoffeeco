import { useState } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import { CtaBand } from '@/components/CtaBand'
import { PageHero } from '@/components/PageHero'
import { InstagramIcon } from '@/components/SocialIcons'
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog'
import { gallery, galleryCategories, type GalleryCategory, type GalleryItem } from '@/lib/gallery'
import { seo } from '@/lib/seo'
import { site } from '@/lib/site'
import { cn } from '@/lib/utils'

export const Route = createFileRoute('/gallery')({
  head: () =>
    seo({
      title: 'Coffee Cart Event Photos, Kansas City | Dallah Coffee Co.',
      description:
        'Photos of our mobile espresso bar at weddings, office events, brand activations and parties around Kansas City. See the cart, the drinks and the team.',
      path: '/gallery',
    }),
  component: GalleryPage,
})

const shapeClass: Record<GalleryItem['shape'], string> = {
  tall: 'aspect-[3/4]',
  square: 'aspect-square',
  wide: 'aspect-[4/3]',
}

function GalleryPage() {
  const [filter, setFilter] = useState<GalleryCategory | 'all'>('all')
  const [open, setOpen] = useState<GalleryItem | null>(null)
  const items = filter === 'all' ? gallery : gallery.filter((g) => g.category === filter)
  const chips = [{ id: 'all', label: 'All' } as const, ...galleryCategories]

  return (
    <>
      <PageHero kicker="Gallery" title="Coffee Cart Photos from Kansas City Events">
        <p>The cart, the drinks and the people behind them, at weddings, offices and parties around Kansas City.</p>
      </PageHero>

      <section aria-labelledby="photos-heading" className="section pt-12 md:pt-16">
        <div className="section-container">
          <h2 id="photos-heading" className="sr-only">
            Photos
          </h2>

          <div
            role="group"
            aria-label="Filter photos"
            className="mb-12 flex flex-wrap gap-x-7 gap-y-3 border-b border-espresso/20 pb-6"
          >
            {chips.map((chip) => (
              <button
                key={chip.id}
                type="button"
                aria-pressed={filter === chip.id}
                onClick={() => setFilter(chip.id)}
                className={cn(
                  'label border-b pb-1 transition-colors hover:text-amber-ink',
                  filter === chip.id ? 'border-amber text-espresso' : 'border-transparent',
                )}
              >
                {chip.label}
              </button>
            ))}
          </div>

          <ul className="columns-1 gap-8 sm:columns-2 lg:columns-3">
            {items.map((item) => (
              <li key={item.id} className="mb-10 break-inside-avoid">
                <figure>
                  <button
                    type="button"
                    onClick={() => setOpen(item)}
                    className="block w-full overflow-hidden rounded-md"
                    aria-label={`View larger: ${item.photo.alt}`}
                  >
                    <img
                      src={item.photo.src}
                      srcSet={item.photo.srcSet}
                      sizes="(min-width: 1024px) 28vw, (min-width: 640px) 45vw, 90vw"
                      width={item.photo.width}
                      height={item.photo.height}
                      alt={item.photo.alt}
                      loading="lazy"
                      decoding="async"
                      className={cn(
                        'w-full object-cover transition-transform duration-500 hover:scale-[1.02]',
                        item.photo.position,
                        shapeClass[item.shape],
                      )}
                    />
                  </button>
                  <figcaption className="mt-3 flex items-baseline justify-between gap-4">
                    <span className="font-display text-lg italic">{item.caption}</span>
                    <span className="label shrink-0 text-[0.7rem] text-mocha">
                      {galleryCategories.find((c) => c.id === item.category)?.label}
                    </span>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-6 border-t border-espresso/20 pt-8">
            <p className="max-w-lg text-lg text-mocha">More from recent events goes up on Instagram first.</p>
            <a
              href={site.social.instagram}
              target="_blank"
              rel="noreferrer"
              className="label inline-flex items-center gap-3 border-b border-espresso pb-1 hover:text-amber-ink"
            >
              <InstagramIcon className="size-5" /> @dallahcoffeeco
            </a>
          </div>
        </div>
      </section>

      <Dialog open={open !== null} onOpenChange={(o) => !o && setOpen(null)}>
        <DialogContent className="max-w-4xl gap-4 rounded-none border-0 bg-espresso p-4 text-cream sm:p-6 [&>button]:text-cream [&>button]:opacity-100">
          {open && (
            <>
              <DialogTitle className="sr-only">{open.caption}</DialogTitle>
              <DialogDescription className="sr-only">{open.photo.alt}</DialogDescription>
              <img
                src={open.photo.src}
                width={open.photo.width}
                height={open.photo.height}
                alt={open.photo.alt}
                className="max-h-[80vh] w-full object-contain"
              />
              <p className="font-display text-lg italic">{open.caption}</p>
            </>
          )}
        </DialogContent>
      </Dialog>

      <CtaBand title="Picture the cart at your event." />
    </>
  )
}
