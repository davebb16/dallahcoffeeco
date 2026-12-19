/**
 * AVIF copies of the photos (made by scroll-assets/make-avif.py, same name as the .webp, about 35% smaller). `avifSrcSet`
 * turns a webp srcSet into the matching AVIF one for a <picture> <source>, or undefined if any size has no AVIF.
 */
const files = import.meta.glob<string>('../assets/images/*.avif', { eager: true, query: '?url', import: 'default' })
const avifs = Object.entries(files).map(([path, url]) => ({
  name: path
    .split('/')
    .pop()!
    .replace(/\.avif$/, ''),
  url,
}))

/** The AVIF for a webp URL: same name (dev) or the same name plus Vite's "-" and 8-character hash (build). */
function avifFor(webpUrl: string) {
  const name = webpUrl
    .split('/')
    .pop()!
    .replace(/\.webp$/, '')
  return avifs.find((a) => name === a.name || (name.startsWith(`${a.name}-`) && name.length === a.name.length + 9))?.url
}

export function avifSrcSet(srcSet: string) {
  const parts = srcSet.split(',').map((part) => part.trim().split(/\s+/))
  const out: string[] = []
  for (const [url, size] of parts) {
    const avif = avifFor(url)
    if (!avif) return undefined
    out.push(size ? `${avif} ${size}` : avif)
  }
  return out.join(', ')
}
