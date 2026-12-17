import { useEffect, type RefObject } from 'react'

/**
 * "Walking into the room": as the page scrolls, opens the home hero arch out until the photo inside it spans the
 * screen. The frame is full-bleed and clipped to an arch by CSS (`--clip-x` side insets, `--clip-r` corner radius,
 * see `.hero-arch-frame`); this eases both to 0 and sets `--open` (0 to 1). The photo never scales, so the cart keeps
 * its size.
 *
 * Parallax: the whole arch block (frame + event band) drifts down as the page scrolls, by exactly the amount that puts
 * the photo's bottom edge on the bottom of the screen at the moment the arch is fully open, so the photo then fills
 * the screen. The same amount is reserved as margin below the block, so the drift never runs past the hero.
 *
 * Optional hold: once fully open, the photo can stay still for another `hold` × screen height of scroll. Default 0:
 * the client did not want any point where scrolling seems to do nothing.
 *
 * Driven by the scroll position (Lenis smooths the native scroll), so it reverses on the way back up. Runs at every
 * screen size; off under reduced motion (the CSS defaults then draw the closed arch).
 */
export function useArchWalkIn(ref: RefObject<HTMLElement | null>, { distance = 0.55, hold = 0 } = {}) {
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const block = el.closest<HTMLElement>('.hero-arch')
    if (!block) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')

    let x0 = 0 // side inset of the closed arch, px
    let r0 = 0 // its corner radius, px
    let span = 1 // scroll distance over which the arch opens, px
    let driftFull = 0 // block drift when fully open, px
    let holdPx = 0 // scroll over which the open photo stays still, px
    let drift = 0 // the drift currently applied, px
    let raf = 0

    const active = () => !reduce.matches

    const measure = () => {
      // The closed arch's width (--arch-frame in App.css, which differs per breakpoint), read off a hidden sizer.
      const archW = block.querySelector<HTMLElement>('.hero-arch-sizer')?.offsetWidth ?? block.offsetWidth * 0.6
      x0 = Math.max(0, (el.offsetWidth - archW) / 2)
      r0 = archW / 2
      // Screen height from a 100lvh probe, NOT innerHeight: on iPhone innerHeight changes while the toolbar slides in
      // and out during a scroll, and re-measuring on every change made the photo jump.
      const vh = block.querySelector<HTMLElement>('.hero-vh-probe')?.offsetHeight || window.innerHeight
      span = vh * distance
      holdPx = vh * hold
      if (!active()) {
        driftFull = 0
        block.style.marginBottom = ''
        return
      }
      // Where the photo's bottom sits on the page with no drift (the applied drift is subtracted rather than the
      // transform cleared, which flashed). From layout offsets (the frame's offsetParent is the block), not the
      // frame's own box: its entrance animation (fade-up) shifts that box while it plays.
      const bottom = block.getBoundingClientRect().top + window.scrollY - drift + el.offsetTop + el.offsetHeight
      // At scroll = span the photo bottom is at (bottom + drift − span) on screen; we want it at the screen's bottom.
      driftFull = Math.max(0, vh + span - bottom)
      block.style.marginBottom = `${(driftFull + holdPx).toFixed(0)}px`
    }
    const clear = () => {
      el.style.removeProperty('--clip-x')
      el.style.removeProperty('--clip-r')
      el.style.removeProperty('--open')
      el.removeAttribute('data-callout')
      block.style.transform = ''
      drift = 0
    }
    const update = () => {
      raf = 0
      if (!active()) return clear()
      const y = window.scrollY
      const p = Math.min(1, Math.max(0, y / span))
      const e = p * p * (3 - 2 * p) // smoothstep: soft start and arrival
      el.style.setProperty('--clip-x', `${(x0 * (1 - e)).toFixed(1)}px`)
      el.style.setProperty('--clip-r', `${(r0 * (1 - e)).toFixed(1)}px`)
      el.style.setProperty('--open', e.toFixed(3))
      // Half open (client: "show up sooner"): the callout on the dallah plays (CSS transitions on [data-callout]); it
      // reverses below that.
      el.toggleAttribute('data-callout', p >= 0.5)
      // Linear in the scroll while opening, so the photo glides and reaches driftFull exactly when the arch is fully
      // open; then 1:1 with the scroll for holdPx, so the open photo stands still.
      drift = y < span ? driftFull * p : driftFull + Math.min(y - span, holdPx)
      block.style.transform = `translate3d(0, ${drift.toFixed(1)}px, 0)`
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    const onResize = () => {
      measure()
      onScroll()
    }

    measure()
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onResize)
    window.addEventListener('load', onResize)
    reduce.addEventListener('change', onResize)
    // Fonts and images settle the layout after mount: re-measure when the hero's height changes.
    const ro = new ResizeObserver(onResize)
    if (block.parentElement) ro.observe(block.parentElement)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onResize)
      window.removeEventListener('load', onResize)
      reduce.removeEventListener('change', onResize)
      ro.disconnect()
      if (raf) cancelAnimationFrame(raf)
      clear()
      block.style.marginBottom = ''
    }
  }, [ref, distance, hold])
}
