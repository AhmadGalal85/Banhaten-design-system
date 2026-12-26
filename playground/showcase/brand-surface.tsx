import * as React from "react"

import { drawCity } from "./brand-city"
import type { Cut } from "./brand-lettering"
import { drawShader } from "./brand-shaders"

/** False holds every surface on one frame: the Pause button and the reduced motion setting. */
export const MotionContext = React.createContext(true)

/** Seconds the city takes to grow out of the mark. */
const BUILD = 5.4
/** The slowest a frame may be before the surface settles for every other one. */
const HEAVY = 9

type Painter = (now: number) => void
const painters = new Set<Painter>()
let raf = 0

function tick(now: number) {
  raf = painters.size ? requestAnimationFrame(tick) : 0
  painters.forEach((paint) => paint(now))
}

/** One clock for every surface on the page. */
function subscribe(paint: Painter) {
  painters.add(paint)
  if (!raf) raf = requestAnimationFrame(tick)
  return () => { painters.delete(paint) }
}

export type SurfaceProps = Omit<React.ComponentPropsWithoutRef<"canvas">, "children"> & {
  kind: Cut
  /** Seconds into the loop: where a still is taken, or where a live surface starts. */
  time?: number
  /** Units in the height of the picture. Smaller moves the camera in. */
  span?: number
  live?: boolean
  /** The city only: how much of it stands, 0 to 1. Leave out to have a live surface build it. */
  built?: number
  center?: readonly [number, number]
  /** The pointer stirs the honey, lifts the buildings or turns the tiles. */
  interactive?: boolean
}

/** What each surface falls back to where a canvas can't draw. */
const still: Record<Cut, string> = {
  honey: "linear-gradient(150deg, #ffc21a, #e87f00 55%, #7a3000)",
  skyline: "#f2592f",
  dot: "#1b3fff",
}

export function Surface({ kind, time = 6, span, live = false, built, center, interactive = false, style, ...props }: SurfaceProps) {
  const ref = React.useRef<HTMLCanvasElement>(null)
  const moving = React.useContext(MotionContext) && live
  const clock = React.useRef({ time, age: 0 })
  const trail = React.useRef<{ x: number; y: number; strength: number }[]>([])

  React.useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext("2d")
    if (!canvas || !ctx) return
    let visible = false, last = 0, cost = 0, skipped = false

    const paint = () => {
      const { width, height } = canvas
      if (!width || !height) return
      const started = performance.now()
      const points = trail.current
      if (kind === "skyline") {
        const [near] = points
        drawCity(ctx, {
          time: clock.current.time, width, height, span, center,
          built: built ?? (live ? Math.min(1, clock.current.age / BUILD) : 1),
          pointer: near ? [near.x, -near.y, near.strength] : undefined,
        })
      } else {
        const source = drawShader(kind, {
          width, height, span, time: clock.current.time,
          trail: points.map(({ x, y, strength }) => [x, y, strength] as const),
        })
        if (source) ctx.drawImage(source, 0, source.height - height, width, height, 0, 0, width, height)
      }
      cost += (performance.now() - started - cost) * 0.15
    }

    const fit = () => {
      const box = canvas.getBoundingClientRect()
      // Honey is soft, so it can be drawn smaller than the screen. The other two have hard edges.
      const density = Math.min(window.devicePixelRatio || 1, kind === "honey" ? 1.25 : 2)
      const limit = Math.min(1, 2200 / (Math.max(box.width, box.height) * density || 1))
      const width = Math.round(box.width * density * limit), height = Math.round(box.height * density * limit)
      if (!width || !height || (canvas.width === width && canvas.height === height)) return
      canvas.width = width
      canvas.height = height
      paint()
    }

    const frame = (now: number) => {
      const step = last ? Math.min(0.05, (now - last) / 1000) : 0
      if (cost > HEAVY && !skipped) { skipped = true; return }
      skipped = false
      last = now
      clock.current.time += step
      clock.current.age += step
      trail.current = trail.current
        .map((point) => ({ ...point, strength: point.strength * Math.exp(-step * 1.5) }))
        .filter((point) => point.strength > 0.01)
      paint()
    }

    let stop: (() => void) | undefined
    const sync = () => {
      if (visible && moving) stop ??= subscribe(frame)
      else { stop?.(); stop = undefined; last = 0 }
    }
    const watch = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      // Pictures further down are only drawn once they are close.
      if (visible) fit()
      sync()
    }, { rootMargin: "200px" })
    const resize = new ResizeObserver(() => { if (visible) fit() })
    watch.observe(canvas)
    resize.observe(canvas)
    // A held surface shows the finished picture rather than an empty first frame.
    if (live && !moving && clock.current.age === 0) clock.current.age = BUILD
    paint()
    return () => { stop?.(); watch.disconnect(); resize.disconnect() }
  }, [kind, span, live, built, center, moving])

  const stir = (event: React.PointerEvent<HTMLCanvasElement>) => {
    const box = event.currentTarget.getBoundingClientRect()
    const units = (span ?? { honey: 2.6, skyline: 58, dot: 74 }[kind]) / box.height
    const x = (event.clientX - box.left - box.width * (center?.[0] ?? 0.5)) * units
    const y = -(event.clientY - box.top - box.height * (center?.[1] ?? 0.5)) * units
    const [newest] = trail.current
    const strength = Math.min(1, (newest?.strength ?? 0) + 0.12)
    const moved = newest && Math.hypot(newest.x - x, newest.y - y) > units * 70
    trail.current = moved || !newest
      ? [{ x, y, strength }, ...trail.current].slice(0, 6)
      : [{ x, y, strength }, ...trail.current.slice(1)]
  }

  return (
    <canvas
      ref={ref}
      aria-hidden
      onPointerMove={interactive ? stir : undefined}
      style={{ display: "block", width: "100%", height: "100%", background: still[kind], ...style }}
      {...props}
    />
  )
}
