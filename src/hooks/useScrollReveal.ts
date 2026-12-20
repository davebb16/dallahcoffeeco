import { useEffect } from 'react'

/** Blocks inside page sections that ease in as they enter the screen (outermost match only). */
const TARGETS = [
  '[data-reveal]',
  'h2',
  'h3',
  'p',
  'li',
  'img',
  'figure',
  'blockquote',
  'iframe',
  '[data-slot="accordion-item"]',
  'a.label',
  'section .section-container > a',
  'section .section-container > div > a',
].join(',')

const SCOPE = 'main section:not([data-reveal-skip])'

/** The nearest CSS multi-column container (`columns-*`) between an element and its section, if any. */
function multicolOf(el: Element, section: Element) {
  for (let node = el.parentElement; node && node !== section; node = node.parentElement) {
    if (getComputedStyle(node).columnCount !== 'auto') return node
  }
  return null
}
const STAGGER_MS = 70
const MAX_STAGGER = 6

/**
 * Scroll reveals for every page: blocks in `main` sections fade and rise into place (images ease in from a slight
 * zoom) the first time they enter the screen. Blocks entering together are staggered. Elements are marked before
 * the browser paints (MutationObserver), so nothing flashes. Sections marked `data-reveal-skip` (the home hero,
 * which has its own entrance) are left alone. Off under reduced motion; styles in App.css (`.js-reveal`).
 */
export function useScrollReveal() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const root = document.documentElement
    root.classList.add('js-reveal')

    const io = new IntersectionObserver(
      (entries) => {
        let i = 0
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          const el = entry.target as HTMLElement
          io.unobserve(el)
          el.style.setProperty('--rd', `${Math.min(i++, MAX_STAGGER) * STAGGER_MS}ms`)
          el.classList.add('is-in')
          // Hand the element back to its own styles (hover transitions etc.) once it has settled.
          window.setTimeout(
            () => {
              el.removeAttribute('data-r')
              el.classList.remove('is-in')
              el.style.removeProperty('--rd')
            },
            1400 + MAX_STAGGER * STAGGER_MS,
          )
        }
      },
      { rootMargin: '0px 0px -8% 0px' },
    )

    const seen = new WeakSet<Element>()
    // A prerendered page has already painted its first screen before this runs: hiding that to fade it back in would
    // flash, so on the first scan anything already on screen stays as it is. Later pages (client navigation) reveal.
    let firstScan = document.documentElement.hasAttribute('data-prerendered')
    const scan = (node: ParentNode) => {
      node.querySelectorAll(SCOPE).forEach((section) => {
        section.querySelectorAll(TARGETS).forEach((found) => {
          // iPhone Safari does not paint transformed / fading items inside CSS columns (the menu's "Oat milk", alone
          // in the second column, vanished; client, Dec 20): reveal the whole column block as one instead.
          const el = multicolOf(found, section) ?? found
          if (seen.has(el)) return
          seen.add(el)
          // only the outermost target: a <p> inside a revealed <li> rides along with it
          const outer = el.parentElement?.closest(TARGETS)
          if (outer && section.contains(outer)) return
          if (firstScan && el.getBoundingClientRect().top < window.innerHeight) return
          el.setAttribute('data-r', el.tagName === 'IMG' ? 'zoom' : 'up')
          io.observe(el)
        })
      })
    }

    const main = document.getElementById('main')
    if (!main) return
    scan(main)
    firstScan = false
    const mo = new MutationObserver(() => scan(main))
    mo.observe(main, { childList: true, subtree: true })

    return () => {
      mo.disconnect()
      io.disconnect()
      root.classList.remove('js-reveal')
    }
  }, [])
}
