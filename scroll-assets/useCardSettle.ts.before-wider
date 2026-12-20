import { useEffect, type RefObject } from 'react'
import { getLenis } from '@/lib/lenis'

/** A hand-off window, in svh of the film's run (`--film` × `--why-run`): if the scroll stops inside it, the page
 *  eases to `back` (before the midpoint) or `on` (after it), where a card is fully readable or the mug gap shows. */
type Zone = { from: number; to: number; back: number; on: number }

/** GENTLE SETTLE on the phone cards over the Why Dallah film (client, Dec 20: no hard snap): when the scroll comes to
 *  rest in the MIDDLE of a hand-off (two cards half crossed, their words faded), the page eases the last few steps to
 *  the nearest readable card. Anywhere else it stays where the visitor left it. Only on portrait screens (where the
 *  cards are), never while a finger is down, only after ~350ms of stillness, never under reduced motion.
 *  The zones follow the phone card places in App.css (`.why-band .why-r1` … `.why-pricing`, `--logo-at`): a card's
 *  words fade out from 14 to 6svh before the next card settles while the next card's words come in. KEEP IN STEP. */
const zones: Zone[] = [
  // quality → family (family settles at 82)
  { from: 67, to: 77, back: 66, on: 82 },
  // family → Highly rated (128)
  { from: 113, to: 123, back: 112, on: 128 },
  // Highly rated → premium service (212)
  { from: 197, to: 207, back: 196, on: 212 },
  // premium service leaving (`--exit` 231) → the mug gap
  { from: 224, to: 231, back: 222, on: 236 },
  // the mug gap → "Marketing guests will remember" (fades in over 20svh from 262)
  { from: 264, to: 280, back: 258, on: 284 },
]

export function useCardSettle(sectionRef: RefObject<HTMLElement | null>, run = 410) {
  useEffect(() => {
    const section = sectionRef.current
    const track = section?.querySelector<HTMLElement>('[data-film-track], [class*="h-[510svh]"]')
    if (!section || !track) return
    const portrait = window.matchMedia('(max-aspect-ratio: 1/1)')
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')

    let timer = 0
    let touching = false
    let settling = false

    const settle = () => {
      if (touching || settling || !portrait.matches || reduced.matches) return
      const r = track.getBoundingClientRect()
      const span = r.height - window.innerHeight
      if (span <= 0) return
      const v = (-r.top / span) * run
      const zone = zones.find((z) => v > z.from && v < z.to)
      if (!zone) return
      const target = window.scrollY + r.top + ((v < (zone.from + zone.to) / 2 ? zone.back : zone.on) / run) * span
      const lenis = getLenis()
      settling = true
      const done = () => {
        settling = false
      }
      if (lenis) {
        lenis.scrollTo(target, { duration: 0.7, easing: (t) => 1 - Math.pow(1 - t, 3), onComplete: done })
      } else {
        window.scrollTo({ top: target, behavior: 'smooth' })
        window.setTimeout(done, 700)
      }
    }
    const schedule = () => {
      window.clearTimeout(timer)
      if (!settling) timer = window.setTimeout(settle, 350)
    }
    const down = () => {
      touching = true
      window.clearTimeout(timer)
    }
    const up = () => {
      touching = false
      schedule()
    }

    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('touchstart', down, { passive: true })
    window.addEventListener('touchend', up, { passive: true })
    window.addEventListener('touchcancel', up, { passive: true })
    return () => {
      window.clearTimeout(timer)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('touchstart', down)
      window.removeEventListener('touchend', up)
      window.removeEventListener('touchcancel', up)
    }
  }, [sectionRef, run])
}
