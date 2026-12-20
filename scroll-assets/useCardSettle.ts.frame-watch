import { useEffect, type RefObject } from 'react'
import { getLenis } from '@/lib/lenis'

/** A hand-off between two phone cards, in svh of the film's run (`--film` × `--why-run`): from when the next card
 *  starts to show (`from`) to when it has settled (`to`). Stopping inside it eases to whichever card is nearer:
 *  `back` (the one before, fully readable) or `to` (the new one, in place). */
type Zone = { from: number; to: number; back: number }

/** SMOOTH SETTLE on the phone cards over the Why Dallah film (client, Dec 20: "very smooth, and only snap if they sit
 *  between two cards fully static for like 20ms"). CSS scroll snap was too snappy (it grabs on every stop) and the
 *  first script missed on iPhones (it relied on scroll/touch events, which iOS delivers unevenly during momentum).
 *  This one WATCHES THE SCROLL POSITION EVERY FRAME: once no finger is down and the page has not moved for ~20ms, and
 *  only if it rests inside a hand-off, it animates the scroll itself (frame by frame, a slow ease, ~0.75s) to the
 *  nearer card. A touch or wheel cancels it at once. Portrait only; never under reduced motion.
 *  The zones follow the phone card places in App.css (`.why-band .why-r1` … `.why-pricing`, `--logo-at`): a card shows
 *  from 22svh before its place. KEEP IN STEP. Backups scroll-assets/useCardSettle.ts.before-*. */
const zones: Zone[] = [
  // quality (40) → family (82)
  { from: 60, to: 82, back: 40 },
  // family → Highly rated (128; its reviews are all out by ~137)
  { from: 106, to: 137, back: 82 },
  // Highly rated → premium service (212)
  { from: 190, to: 212, back: 137 },
  // the mug gap → "Marketing guests will remember" (fades in over 20svh from 262)
  { from: 262, to: 284, back: 246 },
]

const STILL_MS = 20
const DURATION_MS = 750
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)

export function useCardSettle(sectionRef: RefObject<HTMLElement | null>, run = 410) {
  useEffect(() => {
    const section = sectionRef.current
    const track = section?.querySelector<HTMLElement>('[class*="h-[510svh]"]')
    if (!section || !track) return
    const portrait = window.matchMedia('(max-aspect-ratio: 1/1)')
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    const coarse = window.matchMedia('(pointer: coarse)')

    let frame = 0
    let touching = false
    let lastY = window.scrollY
    let stillSince = performance.now()
    let settledAt = NaN // the scroll position we last settled at (or decided to leave alone)
    let anim: { from: number; to: number; start: number } | null = null

    const cancel = () => {
      anim = null
    }

    const tick = (now: number) => {
      frame = requestAnimationFrame(tick)
      const y = window.scrollY

      if (anim) {
        const t = Math.min(1, (now - anim.start) / DURATION_MS)
        const next = anim.from + (anim.to - anim.from) * ease(t)
        window.scrollTo(0, next)
        lastY = next
        if (t >= 1) {
          settledAt = anim.to
          anim = null
        }
        return
      }

      if (Math.abs(y - lastY) > 0.5) {
        lastY = y
        stillSince = now
        settledAt = NaN
        return
      }
      if (touching || now - stillSince < STILL_MS || !Number.isNaN(settledAt)) return
      settledAt = y // decide once per stop
      if (!portrait.matches || reduced.matches) return

      const r = track.getBoundingClientRect()
      const span = r.height - window.innerHeight
      if (span <= 0) return
      const v = (-r.top / span) * run
      const zone = zones.find((z) => v > z.from && v < z.to)
      if (!zone) return
      const goTo = v - zone.back < zone.to - v ? zone.back : zone.to
      const target = y + r.top + (goTo / run) * span
      if (Math.abs(target - y) < 2) return

      const lenis = coarse.matches ? null : getLenis()
      if (lenis) {
        // Mouse: Lenis owns the scroll there.
        lenis.scrollTo(target, { duration: DURATION_MS / 1000, easing: ease })
        settledAt = target
      } else {
        anim = { from: y, to: target, start: now }
      }
    }

    const down = () => {
      touching = true
      cancel()
    }
    const up = () => {
      touching = false
      stillSince = performance.now()
    }
    frame = requestAnimationFrame(tick)
    window.addEventListener('touchstart', down, { passive: true })
    window.addEventListener('touchend', up, { passive: true })
    window.addEventListener('touchcancel', up, { passive: true })
    window.addEventListener('wheel', cancel, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('touchstart', down)
      window.removeEventListener('touchend', up)
      window.removeEventListener('touchcancel', up)
      window.removeEventListener('wheel', cancel)
    }
  }, [sectionRef, run])
}
