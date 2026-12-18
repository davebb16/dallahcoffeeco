import { useEffect, useState } from 'react'
import { useLocation } from '@tanstack/react-router'
import { QuoteButton } from '@/components/CtaButtons'
import { cn } from '@/lib/utils'

/**
 * Floating quote button at the bottom of the screen, phones only (no bar behind it, client). On the home page it
 * appears only once the hero photo has scrolled off the screen (the home hero has its own button). On every other page
 * it is ALWAYS there: the inner-page heroes have no quote button on phones (client, Dec 17).
 */
export function MobileCtaBar() {
  const { pathname } = useLocation()
  const [shown, setShown] = useState(pathname !== '/')
  useEffect(() => {
    const onScroll = () => {
      // Home: only once the hero photo has scrolled fully off the screen (client). Other pages: always.
      const heroPhoto = document.querySelector('.hero-arch-frame')
      setShown(heroPhoto ? heroPhoto.getBoundingClientRect().bottom <= 0 : true)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [pathname])
  // Not on the quote page itself: the button would only cover the form there.
  if (pathname === '/bookevent') return null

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
