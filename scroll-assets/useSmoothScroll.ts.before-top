import { useEffect } from 'react'
import Lenis from 'lenis'
import { setLenis } from '@/lib/lenis'

/**
 * Smooth (eased) page scrolling with Lenis. The page still scrolls natively underneath, so CSS scroll-driven
 * animations, sticky elements and the router's scroll restoration keep working. Off under reduced motion.
 * Pauses while a Radix dialog or sheet locks the page (it marks <body data-scroll-locked>).
 */
export function useSmoothScroll() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const lenis = new Lenis({
      autoRaf: true,
      anchors: true,
      allowNestedScroll: true,
      stopInertiaOnNavigate: true,
      lerp: 0.09,
      prevent: (node) => node.closest('[role="dialog"], iframe') !== null,
    })
    setLenis(lenis)

    const body = document.body
    const sync = () => (body.hasAttribute('data-scroll-locked') ? lenis.stop() : lenis.start())
    const observer = new MutationObserver(sync)
    observer.observe(body, { attributes: true, attributeFilter: ['data-scroll-locked'] })

    return () => {
      observer.disconnect()
      setLenis(null)
      lenis.destroy()
    }
  }, [])
}
