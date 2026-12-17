import type Lenis from 'lenis'

/** The page's Lenis instance (set by useSmoothScroll), for code that scrolls the page itself. Null under reduced
 * motion or before mount. */
let instance: Lenis | null = null

export const setLenis = (lenis: Lenis | null) => {
  instance = lenis
}
export const getLenis = () => instance
