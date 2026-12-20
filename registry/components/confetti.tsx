"use client"

import * as React from "react"

import { useResolvedDirection, type Direction } from "@/hooks/use-direction"
import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { cn } from "@/lib/utils"

const presets = {
  sm: { pieces: 56, streamers: 3, lift: 0.76 },
  md: { pieces: 180, streamers: 8, lift: 0.92 },
  lg: { pieces: 440, streamers: 16, lift: 1.05 },
  xl: { pieces: 960, streamers: 32, lift: 1.18 },
}

const defaultColors = [
  "--bh-rose-500", "--bh-golden-300", "--bh-aqua-400", "--bh-violet-400",
  "--bh-orange-400", "--bh-rose-300", "--bh-sky-400", "--bh-slate-300",
]

type ConfettiIntensity = keyof typeof presets
type ConfettiOrigin = "sides" | "center" | "start" | "end"

type ConfettiProps = Pick<React.ComponentPropsWithoutRef<"canvas">, "className" | "style"> & {
  dir?: Direction
  /** Increment to launch again. Zero clears the canvas. */
  burst?: number
  intensity?: ConfettiIntensity
  origin?: ConfettiOrigin
  /** CSS colors or token names such as --bh-rose-400. */
  colors?: readonly string[]
  pieces?: number
  streamers?: number
  scale?: number
  power?: number
  spread?: number
  fallSpeed?: number
  /** Set a frame between 0 and 1 instead of running the internal clock. */
  progress?: number
}

function clamp(value: number, min: number, max: number) {
  return Number.isFinite(value) ? Math.max(min, Math.min(value, max)) : min
}

// The same burst should trace the same paths when scrubbing, resizing or
// adjusting a setting. Only a new burst changes the random sequence.
function createParticles(burst: number, pieces: number, streamers: number) {
  let seed = burst >>> 0
  function random() {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0
    return seed / 4294967296
  }

  return Array.from({ length: pieces + streamers }, (_, i) => ({
    ribbon: i >= pieces,
    side: i % 2 === 0 ? 1 : -1,
    shape: Math.floor(random() * 8),
    color: random(),
    delay: random() * 0.19,
    depth: random() ** 2,
    rise: 0.55 + random() * 0.84,
    reach: random() ** 1.45,
    drift: random() - 0.5,
    drag: 3.5 + random() * 3,
    fall: 0.26 + random() * 0.24,
    phase: random() * Math.PI * 2,
    spin: (random() - 0.5) * 9,
    flutter: 3 + random() * 6,
  })).sort((a, b) => a.depth - b.depth)
}

function paperShapes() {
  const strip = new Path2D("M-.36 -.72 H.36 V.72 H-.36 Z")
  const square = new Path2D("M-.5 -.5 H.5 V.5 H-.5 Z")
  return [
    strip, square, strip, square,
    new Path2D("M-.56 0 A.56 .56 0 1 0 .56 0 A.56 .56 0 1 0 -.56 0"),
    new Path2D("M0 -.8 L.2 -.24 .79 -.24 .31 .13 .48 .73 0 .37 -.48 .73 -.31 .13 -.79 -.24 -.2 -.24 Z"),
    new Path2D("M0 .68 C-1.45 -.28 -.54 -1 0 -.42 C.54 -1 1.45 -.28 0 .68"),
    new Path2D("M0 -.65 L.6 .45 H-.6 Z"),
  ]
}

// Project a loose helix. Offset each edge along the normal to the curve so
// the strip stays continuous through turns, even at the top of each loop.
function drawRibbon(ctx: CanvasRenderingContext2D, phase: number, color: string, light: string, alpha: number) {
  let leftX = 0, leftY = 0, rightX = 0, rightY = 0
  for (let i = 0; i <= 40; i++) {
    const angle = phase + i * 0.24
    const x = Math.sin(angle) * 1.25
    const y = (i - 20) * 0.18 + Math.cos(angle) * 1.22
    const dx = Math.cos(angle) * 1.25
    const dy = 0.75 - Math.sin(angle) * 1.22
    const facing = Math.cos(angle + 0.85)
    const width = (0.05 + 0.32 * Math.abs(facing)) / Math.hypot(dx, dy)
    const nx = -dy * width
    const ny = dx * width
    if (i > 0) {
      ctx.beginPath()
      ctx.moveTo(leftX, leftY)
      ctx.lineTo(rightX, rightY)
      ctx.lineTo(x + nx, y + ny)
      ctx.lineTo(x - nx, y - ny)
      ctx.closePath()
      ctx.fillStyle = color
      ctx.globalAlpha = alpha * (0.74 + 0.26 * facing)
      ctx.fill()
      if (facing > 0.6) {
        ctx.fillStyle = light
        ctx.globalAlpha = alpha * 0.84 * facing ** 12
        ctx.fill()
      }
    }
    leftX = x - nx
    leftY = y - ny
    rightX = x + nx
    rightY = y + ny
  }
}

function createRenderer(canvas: HTMLCanvasElement, ctx: CanvasRenderingContext2D, options: ConfettiProps) {
  const {
    intensity = "md", origin = "sides", burst = 1, scale = 1, spread = 1,
    power = 1, colors, fallSpeed = 1,
  } = options
  const preset = presets[intensity]
  const particles = createParticles(
    burst,
    Math.round(clamp(options.pieces ?? preset.pieces, 0, 2000)),
    Math.round(clamp(options.streamers ?? preset.streamers, 0, 60))
  )
  const style = getComputedStyle(canvas)
  const token = (name: string) => style.getPropertyValue(name).trim()
  const palette = (colors?.length ? colors : defaultColors).map((color) =>
    color.startsWith("--") ? token(color) : color
  )
  const light = token("--bh-base-white")
  const unit = parseFloat(token("--bh-space-md-8")) * clamp(scale, 0.5, 2)
  const lift = preset.lift * clamp(power, 0.5, 1.5)
  const fan = clamp(spread, 0.5, 1.5)
  const gravity = clamp(fallSpeed, 0.5, 2)
  const duration = 1 + 4 / gravity
  const shapes = paperShapes()
  const fromStart = (origin === "start") !== (options.dir === "rtl")
  let lastProgress = 0

  function draw(progress = lastProgress) {
    lastProgress = progress
    const width = canvas.clientWidth
    const height = canvas.clientHeight
    if (!width || !height) return
    const ratio = Math.min(window.devicePixelRatio || 1, 2)
    const w = Math.round(width * ratio)
    const h = Math.round(height * ratio)
    if (canvas.width !== w) canvas.width = w
    if (canvas.height !== h) canvas.height = h
    ctx.setTransform(1, 0, 0, 1, 0, 0)
    ctx.clearRect(0, 0, w, h)
    if (progress <= 0 || progress >= 1) return

    const size = unit * ratio * clamp(Math.sqrt(width / 600), 0.65, 1.5)
    const fade = Math.min(1, (1 - progress) * 6)
    for (const p of particles) {
      const t = progress * duration - p.delay
      if (t <= 0) continue

      // Closed-form motion under linear drag. The initial impulse dies away
      // quickly, leaving a slower flutter at each piece's terminal velocity.
      const flight = 1 - Math.exp(-p.drag * t)
      const fall = t - flight / p.drag
      const turn = p.phase + t * p.flutter
      const sway = Math.sin(turn) * flight
      const side = origin === "start" || origin === "end" ? (fromStart ? 1 : -1) : p.side
      const source = origin === "center" ? 0.5 : side === 1 ? 0.045 : 0.955
      const reach = origin === "center" ? p.reach * 0.5 : 0.015 + p.reach * 0.34
      const x = w * (source + side * reach * flight * fan * lift + fall * p.drift * 0.08) + sway * size * 1.8
      const y = h * (1.04 - p.rise * lift * flight + gravity * p.fall * fall) + sway * size * 0.8
      const near = !p.ribbon && p.depth > 0.94
      const radius = size * (0.44 + p.depth * 1.35) * (near ? 1.6 : 1)
      const margin = radius * (p.ribbon ? 6 : 1)
      if (y < -margin || y > h + margin || x < -margin || x > w + margin) continue

      const color = palette[Math.floor(p.color * palette.length)]
      const rotation = p.phase + p.spin * t * (p.ribbon ? 0.22 : 1)
      const cos = Math.cos(rotation) * radius
      const sin = Math.sin(rotation) * radius
      const face = Math.cos(turn)
      const alpha = fade * (0.72 + 0.28 * Math.min(1, p.depth * 3))
      if (p.ribbon) {
        ctx.setTransform(cos, sin, -sin, cos, x, y)
        drawRibbon(ctx, turn * 0.55, color, light, alpha)
      } else {
        ctx.setTransform(cos, sin, -sin * face, cos * face, x, y)
        // Only the few pieces passing closest to the lens leave the focal plane.
        if (near) ctx.filter = "blur(" + radius * 0.16 + "px)"
        ctx.globalAlpha = alpha * (near ? 0.62 : 0.8 + 0.2 * face)
        ctx.fillStyle = color
        ctx.fill(shapes[p.shape])
        if (near) ctx.filter = "none"
        else if (face > 0.84) {
          ctx.globalAlpha = alpha * (face - 0.84) * 3
          ctx.fillStyle = light
          ctx.fill(shapes[p.shape])
        }
      }
    }
  }

  return { draw, duration }
}

/** A decorative burst confined to the nearest positioned ancestor. */
function Confetti({
  burst = 1, intensity, origin, colors, pieces, streamers, scale, power, spread, fallSpeed,
  progress, className, dir, style,
}: ConfettiProps) {
  const canvasRef = React.useRef<HTMLCanvasElement>(null)
  const renderer = React.useRef<ReturnType<typeof createRenderer> | null>(null)
  const direction = useResolvedDirection(dir, canvasRef)
  const reducedMotion = useReducedMotion()
  const active = burst > 0 && !reducedMotion
  const controlled = progress !== undefined

  React.useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas || !active) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return
    renderer.current = createRenderer(canvas, ctx, {
      burst, intensity, origin, colors, pieces, streamers, scale, power, spread, fallSpeed, dir: direction,
    })
    return () => {
      renderer.current = null
    }
  }, [active, burst, intensity, origin, colors, pieces, streamers, scale, power, spread, fallSpeed, direction])

  // Keep the clock independent of settings, including inline color arrays.
  React.useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas || !renderer.current) return
    if (controlled) {
      if (typeof ResizeObserver === "undefined") return
      const observer = new ResizeObserver(() => renderer.current?.draw())
      observer.observe(canvas)
      return () => observer.disconnect()
    }
    let frame: number
    const start = performance.now()
    function tick(now: number) {
      const scene = renderer.current
      if (!scene) return
      const position = (now - start) / (scene.duration * 1000)
      scene.draw(position)
      if (position < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [active, burst, controlled])

  React.useEffect(() => {
    if (progress !== undefined) renderer.current?.draw(clamp(progress, 0, 1))
  })

  if (!active) return null
  return (
    <canvas
      aria-hidden="true"
      className={cn("pointer-events-none absolute inset-0 size-full", className)}
      data-slot="confetti"
      dir={direction}
      ref={canvasRef}
      style={style}
    />
  )
}

export { Confetti }
export type { ConfettiIntensity, ConfettiOrigin, ConfettiProps }
