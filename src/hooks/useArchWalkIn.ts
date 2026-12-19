import { useEffect, type RefObject } from 'react'

/**
 * "Walking into the room": as the page scrolls, opens the home hero arch out until the photo inside it spans the
 * screen. The frame is full-bleed and clipped to an arch by CSS (`.hero-arch-frame`); `--open` (0 to 1) opens the clip.
 * The cart keeps its size, EXCEPT where the photo is narrower than the screen (wide screens, where it is capped so the
 * cart clears the hero text): there the photo (and the cut-out cart on it) scales up as the arch opens, by just enough
 * to fill the screen when fully open (client: the opened photo must always fill the screen). `--fill` = that scale.
 *
 * Parallax: the whole arch block drifts down as the page scrolls, by exactly the amount that puts the photo's bottom
 * edge on the bottom of the screen at the moment the arch is fully open, so the photo then fills the screen. The same
 * amount is reserved as margin below the block, so the drift never runs past the hero.
 *
 * Where the browser has scroll timelines (current Safari, Chrome), the DRIFT and the OPENING are both CSS
 * (`.is-scroll-driven` in App.css: `arch-drift`, `arch-open` on clip-path), run by the browser in step with the scroll:
 * a script setting them on scroll events lagged a frame behind and was glitchy on iPhone. The script then only measures
 * (`--arch-span`, `--arch-drift`, margin) and toggles the callout. Older browsers get both from here (`--open`).
 *
 * Optional hold (script path only): once open, the photo can stay still for another `hold` × screen height of
 * scroll. Default 0: the client did not want any point where scrolling seems to do nothing. Off under reduced motion
 * (the CSS defaults then draw the closed arch).
 */
export function useArchWalkIn(ref: RefObject<HTMLElement | null>, { distance = 0.55, hold = 0 } = {}) {
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const block = el.closest<HTMLElement>('.hero-arch')
    if (!block) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
    // The layers that drift (the arch, and the cut-out cart over it): moved separately so the headline can sit
    // between them; the block itself never moves.
    const drifters = [...block.querySelectorAll<HTMLElement>('.hero-arch-drift')]
    const cssDriven = CSS.supports('animation-timeline: scroll()')

    let span = 1 // scroll distance over which the arch opens, px
    let driftFull = 0 // block drift when fully open, px
    let holdPx = 0 // scroll over which the open photo stays still, px (script path)
    let short = false // huge screens: the room under the arch grows with the drift (see measure)
    let raf = 0

    const active = () => !reduce.matches

    const measure = () => {
      // Screen height from a 100lvh probe, NOT innerHeight: on iPhone innerHeight changes while the toolbar slides in
      // and out during a scroll, and re-measuring on every change made the photo jump.
      const vh = block.querySelector<HTMLElement>('.hero-vh-probe')?.offsetHeight || window.innerHeight
      span = vh * distance
      holdPx = cssDriven ? 0 : vh * hold
      if (!active()) {
        driftFull = 0
        block.style.marginBottom = ''
        return
      }
      // Where the photo's bottom sits on the page with no drift. Layout offsets ignore transforms, so the current
      // drift does not skew it: the block's offsetTop within the hero, plus the frame's offset in the block.
      const hero = block.offsetParent instanceof HTMLElement ? block.offsetParent : null
      const heroTop = hero ? hero.getBoundingClientRect().top + window.scrollY : 0
      const bottom = heroTop + block.offsetTop + el.offsetTop + el.offsetHeight
      // At scroll = span the photo bottom is at (bottom + drift − span) on screen; we want it at the screen's bottom.
      driftFull = Math.max(0, vh + span - bottom)
      // Huge screens: the closed arch ends well above the screen's bottom, so a fixed reserve below it (the drift's
      // room) would leave an empty band there at rest. Instead the room GROWS with the drift (`data-short`: CSS
      // `arch-grow`, or update() below), so the next section sits right under the photo all the way (client), and the
      // photo still fills the screen once open. The hero's bottom-left text then sits on the arch's foot
      // (`--hero-foot`) instead of the screen's.
      short = vh - bottom > vh * 0.1 // `bottom` is a page position: the arch foot on screen at the top of the page
      block.toggleAttribute('data-short', short)
      if (hero) {
        if (short)
          hero.style.setProperty('--hero-foot', `${(block.offsetTop + el.offsetTop + el.offsetHeight).toFixed(0)}px`)
        else hero.style.removeProperty('--hero-foot')
      }
      block.style.marginBottom = short ? '' : `${(driftFull + holdPx).toFixed(0)}px`
      block.style.setProperty('--arch-span', `${span.toFixed(0)}px`)
      block.style.setProperty('--arch-drift', `${driftFull.toFixed(1)}px`)
      // Scale that makes the photo as wide as the frame (a screen wide) once open; 1 where it already is. Layout widths
      // ignore the scale itself.
      const photo = el.querySelector<HTMLElement>('.hero-arch-photo-box')
      const fill = photo && photo.offsetWidth ? Math.max(1, el.offsetWidth / photo.offsetWidth) : 1
      block.style.setProperty('--fill', fill.toFixed(4))
    }
    const clear = () => {
      block.removeAttribute('data-callout')
      block.removeAttribute('data-short')
      el.style.removeProperty('--open')
      block.style.removeProperty('--open')
      drifters.forEach((d) => (d.style.transform = ''))
    }
    const update = () => {
      raf = 0
      if (!active()) return clear()
      const y = window.scrollY
      const p = Math.min(1, Math.max(0, y / span))
      // Half open (client: "show up sooner"): the callout on the dallah plays (CSS transitions on [data-callout]); it
      // reverses below that.
      block.toggleAttribute('data-callout', p >= 0.5)
      // With scroll timelines the opening (clip-path) and the drift are pure CSS (App.css `arch-open`, `arch-drift`):
      // the script only toggles the callout. Otherwise it drives both.
      if (cssDriven) return
      const e = p * p * (3 - 2 * p) // smoothstep: soft start and arrival
      el.style.setProperty('--open', e.toFixed(3))
      block.style.setProperty('--open', e.toFixed(3)) // the pop layer's photo box scales with it too (--fill)
      // Linear in the scroll while opening, so the photo glides and reaches driftFull exactly when the arch is fully
      // open; then 1:1 with the scroll for holdPx, so the open photo stands still.
      const drift = y < span ? driftFull * p : driftFull + Math.min(y - span, holdPx)
      drifters.forEach((d) => (d.style.transform = `translate3d(0, ${drift.toFixed(1)}px, 0)`))
      if (short) block.style.marginBottom = `${drift.toFixed(1)}px`
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    const onResize = () => {
      measure()
      onScroll()
    }

    if (cssDriven) block.classList.add('is-scroll-driven')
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
      block.classList.remove('is-scroll-driven')
      block.style.marginBottom = ''
      block.style.removeProperty('--arch-span')
      block.style.removeProperty('--arch-drift')
      block.style.removeProperty('--fill')
      if (block.offsetParent instanceof HTMLElement) block.offsetParent.style.removeProperty('--hero-foot')
    }
  }, [ref, distance, hold])
}
