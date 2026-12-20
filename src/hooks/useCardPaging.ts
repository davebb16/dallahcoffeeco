import { useEffect, type RefObject } from 'react'

/** PHONE PAGING over the Why Dallah film (client, Dec 20: "each time they swipe, it switches cards"). The snap points
 *  are the `.why-snaps` spans (App.css): the film's start, each card in place, the mug gap, the logo card, and an exit
 *  point after it. While the page RESTS between the two outer points, `html.why-paging` turns on mandatory snap with
 *  `scroll-snap-stop: always`, so every swipe moves exactly one card. Resting on an outer point (or outside them)
 *  turns it off, so the swipe out of the film, and the rest of the page, scroll freely. Before turning it on, a page
 *  left between two points eases to the nearer one itself, so the snap never jumps. Touch + portrait only, never
 *  under reduced motion (the CSS only applies there too). */
export function useCardPaging(sectionRef: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const section = sectionRef.current
    if (!section) return
    const media = window.matchMedia(
      '(max-aspect-ratio: 1/1) and (pointer: coarse) and (prefers-reduced-motion: no-preference)',
    )
    const root = document.documentElement
    let timer = 0
    let touching = false
    let lastY = window.scrollY
    let dir = 1

    const points = () =>
      Array.from(section.querySelectorAll<HTMLElement>('.why-snaps > span')).map(
        (el) => el.getBoundingClientRect().top + window.scrollY,
      )

    const check = () => {
      if (touching) return
      if (!media.matches) {
        root.classList.remove('why-paging')
        return
      }
      const p = points()
      if (p.length < 2) return
      const y = window.scrollY
      const first = p[0]
      const last = p[p.length - 1]
      const inside = y > first + 4 && y < last - 4
      if (!inside) {
        root.classList.remove('why-paging')
        return
      }
      if (root.classList.contains('why-paging')) return
      const nearest = p.reduce((a, b) => (Math.abs(b - y) < Math.abs(a - y) ? b : a))
      if (Math.abs(nearest - y) > 2) {
        // Entering the film between two points: ease on to the next one IN THE DIRECTION OF TRAVEL (a short swipe up
        // from below the film lands on the last card, never back out); the next rest, on the point, turns paging on.
        const next = dir > 0 ? p.find((v) => v > y) : [...p].reverse().find((v) => v < y)
        window.scrollTo({ top: next ?? nearest, behavior: 'smooth' })
        return
      }
      root.classList.add('why-paging')
    }
    const onScroll = () => {
      const y = window.scrollY
      if (Math.abs(y - lastY) > 1) dir = y > lastY ? 1 : -1
      lastY = y
      schedule()
    }
    const schedule = () => {
      window.clearTimeout(timer)
      timer = window.setTimeout(check, 140)
    }
    const down = () => {
      touching = true
      window.clearTimeout(timer)
    }
    const up = () => {
      touching = false
      schedule()
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('touchstart', down, { passive: true })
    window.addEventListener('touchend', up, { passive: true })
    window.addEventListener('touchcancel', up, { passive: true })
    window.addEventListener('resize', schedule)
    schedule()
    return () => {
      window.clearTimeout(timer)
      root.classList.remove('why-paging')
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('touchstart', down)
      window.removeEventListener('touchend', up)
      window.removeEventListener('touchcancel', up)
      window.removeEventListener('resize', schedule)
    }
  }, [sectionRef])
}
