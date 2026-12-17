import type { Photo as PhotoData } from '@/lib/photos'
import { cn } from '@/lib/utils'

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
  )
}
