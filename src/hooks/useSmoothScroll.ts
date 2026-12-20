import { useEffect } from 'react'
import { useRouter } from '@tanstack/react-router'
import Lenis from 'lenis'
import { getLenis, setLenis } from '@/lib/lenis'

/**
 * Smooth (eased) page scrolling with Lenis. The page still scrolls natively underneath, so CSS scroll-driven
 * animations, sticky elements and the router's scroll restoration keep working. Off under reduced motion.
 * Pauses while a Radix dialog or sheet locks the page (it marks <body data-scroll-locked>).
 */
export function useSmoothScroll() {
  const router = useRouter()

  // NEW PAGES OPEN AT THE TOP (client, Dec 20: "Get my custom quote" in the home film opened /bookevent near the
  // bottom): Lenis kept the old page's scroll position and eased back up from it (on iPhones it could stay there).
  // On a link click (PUSH/REPLACE) without a #hash, jump to the top at once, Lenis included; on back/forward, keep
  // the position the router restored and only resync Lenis to it. Backup scroll-assets/useSmoothScroll.ts.before-top.
  useEffect(() => {
    let action = 'PUSH'
    const offHistory = router.history.subscribe(({ action: a }) => {
      action = a.type
    })
    const offResolved = router.subscribe('onResolved', ({ pathChanged, toLocation }) => {
      if (!pathChanged) return
      const lenis = getLenis()
      if ((action === 'PUSH' || action === 'REPLACE') && !toLocation.hash) {
        window.scrollTo(0, 0)
        lenis?.scrollTo(0, { immediate: true, force: true })
      } else {
        lenis?.scrollTo(window.scrollY, { immediate: true, force: true })
      }
    })
    return () => {
      offHistory()
      offResolved()
    }
  }, [router])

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
