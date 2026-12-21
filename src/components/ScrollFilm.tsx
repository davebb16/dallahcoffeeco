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
  portraitTop = false,
  portraitTopInset = 0,
  portraitStartAfter,
  portraitRoom = 0,
  portraitZoom = 1,
  portraitStartLead = 0,
  portraitStartFrame = 0,
  marks,
  label,
  className,
  children,
  canvasClassName,
}: {
  /** Folder under /public holding `lg/` (large) and `sm/` (small) frames. */
  dir: string
  frames: number
  /** Extra classes for the canvas (e.g. to move it on phones). */
  canvasClassName?: string
  /** Track height: how much scrolling the film takes. */
  height?: '250svh' | '300svh' | '350svh' | '455svh' | '510svh'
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
  /** Contain-fit on a portrait screen: sit the frame on the TOP of the screen, its bottom edge fading into the backdrop,
   *  leaving the space below it for content. */
  portraitTop?: boolean
  /** With portraitTop: start the frame this many rem below the top of the screen (under the site header). Mirror it
   *  in CSS (`--why-top` in App.css). */
  portraitTopInset?: number
  /** With portraitTop: a selector (inside the track) for content that scrolls at normal speed over the top of the film
   *  (e.g. the intro). On portrait screens the film's first key waits until that element's foot has risen to the
   *  film's top, so its start is never hidden behind it; the first stretch plays faster to keep the later keys. */
  portraitStartAfter?: string
  /** With portraitBottom: keep at least this many rem of screen ABOVE the film (the film shrinks on short phones).
   *  Mirror it in CSS (`--why-film` in App.css). */
  portraitRoom?: number
  /** Portrait (with portraitTop/portraitBottom): the frame may be up to this many times the screen width (centred, the
   *  sides it crops are plain backdrop); `portraitRoom` still caps its height. Mirror it in CSS (`--why-film`). */
  portraitZoom?: number
  /** With portraitStartAfter: start the film once that element's foot is this fraction of the film's height BELOW
   *  the film's top (0 = at its top), so the film starts while the element still covers its top part. */
  portraitStartLead?: number
  /** With portraitStartAfter and portraitStartLead: on portrait screens the film may start right where the track pins
   *  (progress 0, before the first key), at this frame, and without the `revealIn` wipe (the element covers the
   *  frame's top anyway). */
  portraitStartFrame?: number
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
    // `startP`: where the film starts (the first key), later on portrait with `portraitStartAfter` (set in resize).
    let startP = playFrom
    // Portrait early start (`portraitStartLead`): the first frame and whether the reveal wipe is skipped.
    let startFrame = keyList[0][1]
    let early = false
    const keyP = (k: number) => (k === 0 ? Math.min(startP, keyList[1]?.[0] ?? 1) : keyList[k][0])
    const frameAt = (p: number) => {
      if (p <= keyP(0)) return startFrame
      for (let k = 1; k < keyList.length; k++) {
        const [p1, f1] = keyList[k]
        if (p <= p1) {
          const p0 = keyP(k - 1)
          const f0 = k === 1 ? startFrame : keyList[k - 1][1]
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
      // Coarse to fine: every 8th frame first, then every 4th, 2nd and the rest, so the whole film scrubs (roughly)
      // early and sharpens as the rest arrive; drawing falls back to the nearest loaded frame before.
      const order: number[] = []
      const seen = new Set([0])
      for (const step of [8, 4, 2, 1])
        for (let i = 0; i < frames; i += step)
          if (!seen.has(i)) {
            seen.add(i)
            order.push(i)
          }
      for (let k = 0; k < order.length && !cancelled; k += 6) {
        await Promise.all(order.slice(k, k + 6).map(load))
        schedule()
      }
    }
    // Frames load only once the page itself has finished loading (so they never compete with the hero) and the film
    // is within a screen of view.
    const near = new IntersectionObserver((entries) => entries.some((e) => e.isIntersecting) && void preload(), {
      rootMargin: '100% 0px',
    })
    const watch = () => near.observe(track)
    if (document.readyState === 'complete') watch()
    else window.addEventListener('load', watch, { once: true })

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const { width, height } = canvas.getBoundingClientRect()
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      startP = playFrom
      startFrame = keyList[0][1]
      early = false
      if (portraitStartAfter && portraitTop && height > width) {
        const el = track.querySelector(portraitStartAfter)
        const run = track.offsetHeight - height
        if (el && run > 0) {
          // The element moves up one pixel per pixel of scroll: its foot at progress 0, measured now at `current`.
          const foot0 = el.getBoundingClientRect().bottom - canvas.getBoundingClientRect().top + current * run
          const rem = parseFloat(getComputedStyle(document.documentElement).fontSize)
          const inset = portraitTopInset * rem
          // The film's height on screen, as `draw` fits it (square frames): the width or the room left, × zoom.
          const filmH = Math.min(width * portraitZoom, height - portraitRoom * rem - inset)
          const from = (foot0 - inset - portraitStartLead * filmH) / run
          if (portraitStartLead > 0) {
            // Early start (client, Dec 20: "show up sooner" on phones; the intro now fades out from where the track
            // pins): at the start frame, no later than the first key, whatever the screen's height.
            early = true
            startP = Math.max(0, Math.min(from, playFrom))
            startFrame = portraitStartFrame
          } else startP = Math.max(playFrom, from)
        }
      }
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
      const remPx = parseFloat(getComputedStyle(document.documentElement).fontSize) * (ch / (canvas.clientHeight || ch))
      const inset = portraitTop && ch > cw ? portraitTopInset * remPx : 0
      const room = (portraitBottom || portraitTop) && ch > cw ? portraitRoom * remPx + inset : 0
      const fitted = room
        ? Math.min(contain * portraitZoom, Math.max(0, ch - room) / img.naturalHeight)
        : contain
      const scale = fit === 'contain' ? fitted : Math.min(cover, (maxZoom * cw) / img.naturalWidth)
      const w = img.naturalWidth * scale
      const h = img.naturalHeight * scale
      const x = (cw - w) / 2
      const bottom = portraitBottom && h < ch
      const top = portraitTop && h < ch
      const y = bottom ? ch - h : top ? inset : (ch - h) / 2
      if (h < ch || w < cw) {
        ctx.fillStyle = backdrop
        ctx.fillRect(0, 0, cw, ch)
      }
      ctx.drawImage(img, x, y, w, h)
      if (h < ch) {
        // portraitBottom: only a short fade, the page's pattern band (`.why-sides` on portrait) covers the frame's top edge
        // top (phones): NO fade (client, Dec 20): the text blocks' backdrop panels fade the film out instead (App.css,
        // `.why-band` panels). Was 0.3, then 0.14.
        const fade = h * (bottom ? 0.06 : top ? 0 : 0.18)
        for (const [from, to] of bottom
          ? [[y, y + fade]]
          : top
            ? [[y + h, y + h - fade]]
            : [
                [y, y + fade],
                [y + h, y + h - fade],
              ]) {
          const g = ctx.createLinearGradient(0, from, 0, to)
          g.addColorStop(0, backdrop)
          g.addColorStop(1, backdropClear)
          ctx.fillStyle = g
          ctx.fillRect(0, Math.min(from, to), cw, Math.abs(to - from))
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
      const reveal = revealIn > 0 && !early ? Math.min(1, Math.max(0, (p - startP) / revealIn)) : 1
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
      window.removeEventListener('load', watch)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [
    dir,
    frames,
    fit,
    revealIn,
    portraitBottom,
    portraitTop,
    portraitTopInset,
    portraitStartAfter,
    portraitRoom,
    portraitZoom,
    portraitStartLead,
    portraitStartFrame,
    keySig,
  ]) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div
      ref={trackRef}
      className={cn(
        'relative motion-reduce:h-svh',
        height === '250svh' && 'h-[250svh]',
        height === '300svh' && 'h-[300svh]',
        height === '350svh' && 'h-[350svh]',
        height === '455svh' && 'h-[455svh]',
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
        <canvas
          ref={canvasRef}
          aria-hidden
          className={cn('absolute inset-0 size-full motion-reduce:hidden', canvasClassName)}
        />
        {children}
      </div>
    </div>
  )
}
