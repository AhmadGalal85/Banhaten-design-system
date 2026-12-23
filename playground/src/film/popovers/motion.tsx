import { createContext, useContext, type CSSProperties, type ReactNode } from "react"
import { popoverContentVariants } from "@/components/ui/popover"
import { center, ease, fill, mix, mono, pos, unit } from "../ping/motion"

export { center, ease, fill, mix, pos, unit }
export const subtle = "var(--bh-content-subtle)",
  soft = "var(--bh-interactive-soft-default)",
  rule = "var(--bh-border-subtle)",
  fg = "var(--bh-content-default)"
export const mint = "#60e9ac",
  cobalt = "#3066e8"
export const list = (length: number) => Array.from({ length }, (_, i) => i)

// All positions are measured inside the same changing Popover. A shared
// layer travels between poses. A detail unique to one pose folds in or out.
export type Pose = [
  time: number,
  id: string,
  label: string,
  width: number,
  height: number,
  zoom?: number,
  duration?: number,
]
type Box = [x: number, y: number, w?: number, h?: number, scale?: number]
type Boxes = Partial<Record<string, Box>>
function spring(t: number) {
  if (t <= 0 || t >= 1) return unit(t)
  return 1 - Math.exp(-7.7 * t) * (Math.cos(t * 5.4) + 1.43 * Math.sin(t * 5.4))
}

function sample(poses: Pose[], t: number) {
  const index = Math.max(0, poses.filter(([at]) => t >= at).length - 1)
  const [at, b, caption, w, h, z = 1, duration = 0.53] = poses[index]
  const [, a, previous, prevW, prevH, prevZ = 1] = poses[Math.max(0, index - 1)]
  const u = index === 0 ? 1 : unit(t, at, duration)
  const p = spring(u)
  return {
    a,
    b,
    t,
    u,
    p,
    caption,
    previous,
    w: mix(prevW, w, p),
    h: mix(prevH, h, p),
    zoom: mix(prevZ, z, ease(u, 0, 1)),
  }
}
type Motion = ReturnType<typeof sample>
const MotionContext = createContext<Motion>(null!)
export const useMotion = () => useContext(MotionContext)

export function Layer({
  boxes,
  delay = 0,
  children,
  style,
}: {
  boxes: Boxes
  delay?: number
  children: ReactNode
  style?: CSSProperties
}) {
  const { a, b, u } = useMotion()
  const from = boxes[a],
    to = boxes[b]
  if (!from && !to) return null
  const p = spring(unit(u, delay, 1 - delay))
  const alpha = from && to ? 1 : to ? ease(u, 0.065 + delay, 0.398) : 1 - ease(u, 0, 0.324)
  if (alpha === 0) return null
  const start = from ?? to!,
    end = to ?? from!
  const [x, y, w, h] = start.map((n, i) => mix(n!, end[i] ?? n!, p))
  const z = mix(start[4] ?? 1, end[4] ?? 1, p)
  return (
    <div
      style={{
        ...pos(x, y + (to ? 5 : -5) * (1 - alpha), w, h),
        opacity: alpha,
        transform: `scale(${(z ?? 1) * (0.93 + 0.07 * alpha)})`,
        filter: alpha < 0.999 ? `blur(${(1 - alpha) * 3}px)` : undefined,
        ...style,
      }}
    >
      {children}
    </div>
  )
}

export function Panel({
  poses,
  t,
  dark,
  children,
  overlay,
}: {
  poses: Pose[]
  t: number
  dark: boolean
  children: ReactNode
  overlay?: ReactNode
}) {
  const m = sample(poses, t)
  const { w, h, u, zoom } = m
  const tag = m.previous === m.caption ? 1 : ease(u, 0.05, 0.39)
  const radius = Math.min(17, w / 13, h / 2.6)
  return (
    <MotionContext.Provider value={m}>
      <div style={{ ...fill, background: dark ? "#080a0a" : "#f2f3f6" }}>
        <div
          style={{
            ...pos(94, 85),
            fontFamily: mono,
            opacity: 1 - ease(zoom, 1.09, 0.113),
            fontSize: 27,
            letterSpacing: "-.02em",
            color: dark ? "#858988" : "#777b86",
          }}
        >
          <div style={{ ...pos(0, -tag * 9), opacity: 1 - tag }}>{m.previous}</div>
          <div style={{ ...pos(0, (1 - tag) * 9), opacity: tag }}>{m.caption}</div>
        </div>
        <div style={{ ...pos(960 - w / 2, 720 - h / 2, w, h), transform: `scale(${3.58 * zoom})` }}>
          <div
            className={popoverContentVariants({ size: "auto" })}
            data-slot="popover-content"
            style={{
              ...fill,
              width: "100%",
              height: "100%",
              padding: 0,
              borderRadius: radius,
              boxShadow: dark
                ? "inset 0 1px 0 #ffffff0d,0 14px 28px -9px #000d,0 4px 6px -2px #000b"
                : "0 18px 40px -13px #18203828,0 3px 7px -1px #11152209",
            }}
          >
            <div className="pp-tip" />
            <div style={{ ...fill, overflow: "hidden", borderRadius: radius, whiteSpace: "nowrap" }}>{children}</div>
          </div>
        </div>
      </div>
      {overlay}
    </MotionContext.Provider>
  )
}

// The cursor lives outside the clip, but follows the same camera as the panel.
export function Cursor({ x, y, alpha = 1, press = 0 }: { x: number; y: number; alpha?: number; press?: number }) {
  const { w, h, zoom } = useMotion()
  const scale = 3.58 * zoom
  if (alpha <= 0) return null
  return (
    <svg
      viewBox="0 0 26 31"
      style={{
        ...pos(960 + (x - w / 2 - 3) * scale, 720 + (y - h / 2 - 3) * scale, 23 * scale, 27.42 * scale),
        zIndex: 1000,
        opacity: alpha,
        transform: `scale(${1 - 0.18 * press})`,
        transformOrigin: "12% 10%",
        filter: "drop-shadow(0px 4px 5px #0004)",
      }}
    >
      <path
        d="M3 3Q3 1.7 4 2.5L22.6 18.7Q23.6 19.7 22 19.7L14.7 20 18 27Q18.3 27.9 17.5 28.2L14.9 29.4Q14.2 29.8 13.7 29L10.3 21.7 4.3 27Q3 28 3 26.6Z"
        fill="#161718"
        stroke="white"
        strokeWidth="1.65"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export const touch = (t: number, at: number) => Math.sin(Math.PI * unit(t, at - 0.095, 0.205))
export const show = (t: number, first: number, last: number) => ease(t, first, 0.22) * (1 - ease(t, last, 0.19))
export function path(t: number, points: [number, number][]) {
  for (let i = 1; i < points.length; i++) {
    const [start, x] = points[i - 1],
      [end, y] = points[i]
    if (t < end) return mix(x, y, ease(t, start, end - start))
  }
  return points[points.length - 1][1]
}
export const line = (size = 14, weight = 500): CSSProperties => ({
  fontSize: size,
  fontWeight: weight,
  letterSpacing: "-.028em",
  lineHeight: "20px",
})
export const divider: CSSProperties = { height: 1, background: rule }
