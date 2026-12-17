import { useEffect, useState } from 'react'
import { QuoteButton } from '@/components/CtaButtons'
import { cn } from '@/lib/utils'

/**
 * Floating quote button at the bottom of the screen, phones only (no bar behind it, client). On the home page it
 * appears only once the hero photo has scrolled off the screen; elsewhere once the visitor starts scrolling. Hidden at the top of the page (the hero has its own buttons there); it slides
 * up once the visitor starts scrolling (client) and slides away again back at the top.
 */
export function MobileCtaBar() {
  const [shown, setShown] = useState(false)
  useEffect(() => {
    const onScroll = () => {
      // Home: only once the hero photo has scrolled fully off the screen (client). Other pages: as soon as they scroll.
      const heroPhoto = document.querySelector('.hero-arch-frame')
      setShown(heroPhoto ? heroPhoto.getBoundingClientRect().bottom <= 0 : window.scrollY > 40)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return (
    <div
      aria-hidden={!shown}
      inert={!shown}
      className={cn(
        'pointer-events-none fixed inset-x-0 bottom-0 z-40 px-4 pb-[max(1rem,env(safe-area-inset-bottom))] transition-[transform,opacity] duration-500 ease-[var(--ease-out)] md:hidden motion-reduce:transition-none',
        shown ? 'translate-y-0 opacity-100' : 'translate-y-[150%] opacity-0',
      )}
    >
      <QuoteButton size="default" className="pointer-events-auto w-full" />
    </div>
  )
}
