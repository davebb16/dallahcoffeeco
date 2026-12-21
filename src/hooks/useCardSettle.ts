import { useEffect, type RefObject } from 'react'
import { getLenis } from '@/lib/lenis'

/** A card's slide-in, in svh of the film's run (`--film` × `--why-run`): if the scroll stops inside it, the page
 *  eases to `back` (in its first third) or `on` (after that), where a card is fully readable or the mug gap shows. */
type Zone = { from: number; to: number; back: number; on: number }

/** GENTLE SETTLE on the phone cards over the Why Dallah film (client, Dec 20: no hard snap): when the scroll comes to
 *  rest while a card is still sliding in, the page eases on to that card (or back to the one before). Anywhere else it stays where the visitor left it. Only on portrait screens (where the
 *  cards are), never while a finger is down, only after ~250ms of stillness, never under reduced motion.
 *  The zones follow the phone card places in App.css (`.why-band .why-r1` … `.why-pricing`, `--logo-at`): a card's
 *  words fade out from 14 to 6svh before the next card settles while the next card's words come in. KEEP IN STEP. */
const zones: Zone[] = [
  // The WHOLE slide-in of each card (client, Dec 20: "what happened to the cards snapping?": the first version only
  // reacted inside the 10svh where the words swap, so on a phone it rarely fired). A card shows from 22svh before its
  // place; stopping anywhere in that slide goes on to the card (past a third of it) or back to the card before.
  // first card (quality settles at 40): back to the film alone, or on to the card
  { from: 18, to: 40, back: 12, on: 40 },
  // quality → family (82)
  { from: 60, to: 82, back: 58, on: 82 },
  // family → Highly rated (128)
  { from: 106, to: 128, back: 104, on: 128 },
  // Highly rated → premium service (212)
  { from: 190, to: 212, back: 188, on: 212 },
  // premium service leaving (`--exit` 231) → the mug gap
  { from: 224, to: 231, back: 220, on: 240 },
  // the mug gap → "Marketing guests will remember" (fades in over 20svh from 262)
  { from: 262, to: 282, back: 256, on: 284 },
]

export function useCardSettle(sectionRef: RefObject<HTMLElement | null>, run = 355) {
  useEffect(() => {
    const section = sectionRef.current
    const track = section?.querySelector<HTMLElement>('[data-film-track], [class*="h-[455svh]"]')
    if (!section || !track) return
    const portrait = window.matchMedia('(max-aspect-ratio: 1/1)')
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    const coarse = window.matchMedia('(pointer: coarse)')

    let timer = 0
    let touching = false
    let settling = false

    const settle = () => {
      // Touch screens use native CSS scroll snap instead (`.why-snaps` in App.css; client, Dec 20: this script did
      // not work on iPhones). This settle stays for portrait windows with a mouse.
      if (touching || settling || !portrait.matches || reduced.matches || coarse.matches) return
      const r = track.getBoundingClientRect()
      const span = r.height - window.innerHeight
      if (span <= 0) return
      const v = (-r.top / span) * run
      const zone = zones.find((z) => v > z.from && v < z.to)
      if (!zone) return
      // Forward once a third of the slide is past (the visitor was scrolling on), else back.
      const target = window.scrollY + r.top + ((v < zone.from + (zone.to - zone.from) / 3 ? zone.back : zone.on) / run) * span
      if (Math.abs(target - window.scrollY) < 2) return
      // Touch screens scroll natively (Lenis leaves touch alone), so use the browser's own smooth scroll there; Lenis
      // could fight iOS's scrolling.
      const lenis = coarse.matches ? null : getLenis()
      settling = true
      const done = () => {
        settling = false
      }
      if (lenis) {
        lenis.scrollTo(target, { duration: 0.7, easing: (t) => 1 - Math.pow(1 - t, 3), onComplete: done })
      } else {
        window.scrollTo({ top: target, behavior: 'smooth' })
        window.setTimeout(done, 900)
      }
    }
    const schedule = () => {
      window.clearTimeout(timer)
      if (!settling) timer = window.setTimeout(settle, 250)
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
