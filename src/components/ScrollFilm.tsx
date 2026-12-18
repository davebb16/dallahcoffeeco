import { useEffect, useRef, type ReactNode } from 'react'
import { cn } from '@/lib/utils'

/**
 * A scroll-scrubbed film: an image sequence drawn into a canvas that stays pinned (sticky, one screen tall) while its
 * tall track scrolls past, so scrolling plays the film forwards and backwards. Frames are WebP files at
 * `/{dir}/{lg,sm}/001.webp…` (an image sequence, not a video, so scrubbing backwards is smooth everywhere).
 *
 * The track gets `--film` (0…1, the scroll progress) and `data-film-started` / `data-film-ended`, so content laid over
 * the film (`children`, absolutely placed in the pinned stage) can rise in and out with plain CSS and no re-render.
 * Under reduced motion the last frame shows as a still image and the track is one screen tall.
 */
/** The frames' backdrop (sampled from their edges): fills the stage and the bands above and below on tall screens. */
const backdrop = 'rgb(223 193 167)'
const backdropClear = 'rgb(223 193 167 / 0)'

export function ScrollFilm({
  dir,
  frames,
  height = '300svh',
  fit = 'cover',
  play = [0, 1],
  keys,
  revealIn = 0,
  portraitBottom = false,
  marks,
  label,
  className,
  children,
}: {
  /** Folder under /public holding `lg/` (large) and `sm/` (small) frames. */
  dir: string
  frames: number
  /** Track height: how much scrolling the film takes. */
  height?: '250svh' | '300svh' | '350svh' | '510svh'
  /** cover: fill the screen (crops). contain: the whole frame always shows (square films), the backdrop fills the rest. */
  fit?: 'cover' | 'contain'
  /** The stretch of the track (0…1) over which the frames play; before it the first frame holds, after it the last. */
  play?: [number, number]
  /** Instead of `play`: [track progress, frame index] pairs, frames interpolated between them, so parts of the film
   *  can run slower or faster (e.g. the pour lasts while text plays over it). The first pair starts the film. */
  keys?: [number, number][]
  /** Track fraction from `play[0]` over which the film is revealed from the TOP of the screen down (a soft edge
   *  wipes down while the frames play in place), so it pours into view instead of opening on a mid-pour frame. */
  revealIn?: number
  /** Contain-fit on a portrait screen: sit the frame on the BOTTOM of the screen (no band under it) with only its top
   *  edge fading into the backdrop, leaving the space above it for content. */
  portraitBottom?: boolean
  /** Named scroll points: the track gets `data-film-{name}` once the progress passes each one. */
  marks?: Record<string, number>
  /** What the film shows, for screen readers. */
  label: string
  className?: string
  children?: ReactNode
}) {
  const trackRef = useRef<HTMLDivElement>(null)
  const playFrom = keys ? keys[0][0] : play[0]
  const keyList: [number, number][] = keys ?? [
    [play[0], 0],
    [play[1], frames - 1],
  ]
  const keySig = keyList.join(';')
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const src = (size: 'lg' | 'sm', i: number) => `/${dir}/${size}/${String(i).padStart(3, '0')}.webp`

  useEffect(() => {
    const track = trackRef.current
    const canvas = canvasRef.current
    if (!track || !canvas) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const size: 'lg' | 'sm' = window.innerWidth * Math.min(window.devicePixelRatio, 2) > 1100 ? 'lg' : 'sm'
    const images: (HTMLImageElement | null)[] = Array.from({ length: frames }, () => null)
    let cancelled = false
    let started = false
    let raf = 0
    let shown = -1
    let shownPan = -1
    let current = 0
    let target = 0
    const markList = Object.entries(marks ?? {})
    // Frame index at a track progress: linear between the keys, held before the first and after the last.
    const frameAt = (p: number) => {
      if (p <= keyList[0][0]) return keyList[0][1]
      for (let k = 1; k < keyList.length; k++) {
        const [p1, f1] = keyList[k]
        if (p <= p1) {
          const [p0, f0] = keyList[k - 1]
          return f0 + ((f1 - f0) * (p - p0)) / (p1 - p0)
        }
      }
      return keyList[keyList.length - 1][1]
    }

    const load = (i: number) =>
      new Promise<void>((resolve) => {
        const img = new Image()
        img.decoding = 'async'
        img.onload = () => {
          images[i] = img
          resolve()
        }
        img.onerror = () => resolve()
        img.src = src(size, i + 1)
      })
    // Frames load only once the film is near the screen, first frame first, then in order a few at a time.
    const preload = async () => {
      if (started) return
      started = true
      await load(0)
      if (cancelled) return
      schedule()
      for (let i = 1; i < frames && !cancelled; i += 6) {
        await Promise.all(
          Array.from({ length: 6 }, (_, k) => i + k)
            .filter((n) => n < frames)
            .map(load),
        )
        schedule()
      }
    }
    const near = new IntersectionObserver((entries) => entries.some((e) => e.isIntersecting) && void preload(), {
      rootMargin: '150% 0px',
    })
    near.observe(track)

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const { width, height } = canvas.getBoundingClientRect()
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      shown = -1
      shownPan = -1
      schedule()
    }

    const progress = () => {
      const r = track.getBoundingClientRect()
      const run = r.height - window.innerHeight
      return run > 0 ? Math.min(1, Math.max(0, -r.top / run)) : 0
    }

    // Cover-fit, centred (the pour and the cup sit in the middle of every frame). On tall screens (phones) a full
    // cover crop cuts the cup off at the sides, so the frame is at most `maxZoom` × the screen width; the bands left
    // above and below are the film's backdrop colour, and the frame's top and bottom edges fade into them.
    const maxZoom = 2.2
    const draw = (index: number, reveal: number) => {
      let i = index
      while (i > 0 && !images[i]) i--
      const img = images[i]
      if (!img) return
      const cw = canvas.width
      const ch = canvas.height
      ctx.imageSmoothingEnabled = true
      ctx.imageSmoothingQuality = 'high'
      const cover = Math.max(cw / img.naturalWidth, ch / img.naturalHeight)
      const contain = Math.min(cw / img.naturalWidth, ch / img.naturalHeight)
      const scale = fit === 'contain' ? contain : Math.min(cover, (maxZoom * cw) / img.naturalWidth)
      const w = img.naturalWidth * scale
      const h = img.naturalHeight * scale
      const x = (cw - w) / 2
      const bottom = portraitBottom && h < ch
      const y = bottom ? ch - h : (ch - h) / 2
      if (h < ch || w < cw) {
        ctx.fillStyle = backdrop
        ctx.fillRect(0, 0, cw, ch)
      }
      ctx.drawImage(img, x, y, w, h)
      if (h < ch) {
        const fade = h * (bottom ? 0.4 : 0.18)
        for (const [from, to] of bottom
          ? [[y, y + fade]]
          : [
              [y, y + fade],
              [y + h, y + h - fade],
            ]) {
          const g = ctx.createLinearGradient(0, from, 0, to)
          g.addColorStop(0, backdrop)
          g.addColorStop(1, backdropClear)
          ctx.fillStyle = g
          ctx.fillRect(0, Math.min(from, to), cw, fade)
        }
      }
      // Contain on a wide screen: bands left and right, the frame's side edges fade into them.
      if (w < cw) {
        const fade = w * 0.12
        for (const [from, to] of [
          [x, x + fade],
          [x + w, x + w - fade],
        ]) {
          const g = ctx.createLinearGradient(from, 0, to, 0)
          g.addColorStop(0, backdrop)
          g.addColorStop(1, backdropClear)
          ctx.fillStyle = g
          ctx.fillRect(Math.min(from, to), 0, fade, ch)
        }
      }
      // Reveal from the top: below the soft edge the backdrop still covers the frame.
      if (reveal < 1) {
        const soft = ch * 0.08
        // The edge runs from the frame's top (the top of the screen unless it sits at the bottom) to past its foot.
        const top = Math.max(0, y)
        const edge = top + reveal * (ch - top + soft)
        const g = ctx.createLinearGradient(0, edge - soft, 0, edge)
        g.addColorStop(0, backdropClear)
        g.addColorStop(1, backdrop)
        ctx.fillStyle = g
        ctx.fillRect(0, edge - soft, cw, soft)
        ctx.fillStyle = backdrop
        ctx.fillRect(0, edge, cw, ch - edge)
      }
      shown = i
      shownPan = reveal
    }

    // Eases toward the scroll position, so a wheel tick glides rather than jumps between frames. The overlay variables
    // follow the eased value too, so content laid over the film moves in step with the frames.
    const apply = (p: number) => {
      track!.style.setProperty('--film', p.toFixed(4))
      track!.toggleAttribute('data-film-started', p > 0.02)
      track!.toggleAttribute('data-film-ended', p > 0.98)
      for (const [name, at] of markList) track!.toggleAttribute(`data-film-${name}`, p >= at)
      const index = Math.round(frameAt(p))
      const reveal = revealIn > 0 ? Math.min(1, Math.max(0, (p - playFrom) / revealIn)) : 1
      if (index !== shown || Math.abs(reveal - shownPan) > 0.0005) draw(index, reveal)
    }
    const tick = () => {
      raf = 0
      current += (target - current) * 0.25
      if (Math.abs(target - current) < 0.0002) current = target
      apply(current)
      if (current !== target) raf = requestAnimationFrame(tick)
    }
    function schedule() {
      target = progress()
      if (!raf) raf = requestAnimationFrame(tick)
    }

    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(canvas)
    window.addEventListener('scroll', schedule, { passive: true })
    return () => {
      cancelled = true
      near.disconnect()
      ro.disconnect()
      window.removeEventListener('scroll', schedule)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [dir, frames, fit, revealIn, portraitBottom, keySig]) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div
      ref={trackRef}
      className={cn(
        'relative motion-reduce:h-svh',
        height === '250svh' && 'h-[250svh]',
        height === '300svh' && 'h-[300svh]',
        height === '350svh' && 'h-[350svh]',
        height === '510svh' && 'h-[510svh]',
        className,
      )}
    >
      {/* The stage's colour is the film's backdrop (sampled from the frames) until the first frame is drawn. */}
      <div className="sticky top-0 h-svh overflow-hidden bg-[rgb(223_193_167)]">
        {/* Still of the last frame: shown only under reduced motion (the canvas is hidden there). */}
        <img
          src={src('lg', frames)}
          srcSet={`${src('sm', frames)} 720w, ${src('lg', frames)} 1080w`}
          sizes="100vw"
          alt={label}
          loading="lazy"
          decoding="async"
          className={cn(
            'absolute inset-0 hidden size-full motion-reduce:block',
            fit === 'contain' ? 'object-contain' : 'object-cover',
          )}
        />
        <canvas ref={canvasRef} aria-hidden className="absolute inset-0 size-full motion-reduce:hidden" />
        {children}
      </div>
    </div>
  )
}
