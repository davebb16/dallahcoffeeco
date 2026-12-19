import type { ReactElement } from 'react'
import type { Photo as PhotoData } from '@/lib/photos'
import { cn } from '@/lib/utils'
import { avifSrcSet } from '@/lib/avif'

/** A supplied photo, cropped to its frame (set the aspect ratio in className). `arch` gives the arched top. */
export function Photo({
  photo,
  sizes,
  className,
  arch = false,
  eager = false,
}: {
  photo: PhotoData
  sizes: string
  className?: string
  arch?: boolean
  eager?: boolean
}) {
  return (
    <WithAvif srcSet={photo.srcSet} sizes={sizes}>
      <img
        src={photo.src}
        srcSet={photo.srcSet}
        sizes={sizes}
        width={photo.width}
        height={photo.height}
        alt={photo.alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        className={cn('object-cover', photo.position, arch ? 'arch rounded-b-md' : 'rounded-md', className)}
      />
    </WithAvif>
  )
}

/**
 * Wraps an <img> in a <picture> with its AVIF copy as the first source when every size has one (lib/avif.ts), so
 * browsers that take AVIF load the smaller file. `contents` keeps the <picture> out of the layout: the img's own
 * classes still size it.
 */
export function WithAvif({ srcSet, sizes, children }: { srcSet: string; sizes: string; children: ReactElement }) {
  const avif = avifSrcSet(srcSet)
  if (!avif) return children
  return (
    <picture className="contents">
      <source type="image/avif" srcSet={avif} sizes={sizes} />
      {children}
    </picture>
  )
}
