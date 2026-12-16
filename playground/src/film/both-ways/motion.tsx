import type { CSSProperties, ReactNode } from "react"
import { Mark } from "../../covers/parts"

export const blue = "#2460ed"
export const ink = "#0b1428"
export const paper = "#f6f8ff"
export const mono = '"Geist Mono", monospace'
export const sides = [false, true] as const

/** All times in seconds, including the secondary motion inside each shot. */
export const ramp = (t: number, start: number, length: number) => Math.max(0, Math.min(1, (t - start) / length))
export const out = (t: number, start: number, length: number) => 1 - (1 - ramp(t, start, length)) ** 4
export function move(t: number, start: number, length: number) {
  const x = ramp(t, start, length)
  return x < .5 ? 8 * x ** 4 : 1 - 8 * (1 - x) ** 4
}
export function enter(t: number, start: number, y = 48, length = .7): CSSProperties {
  const k = out(t, start, length)
  return { opacity: k, transform: `translateY(${(1 - k) * y}px)` }
}

type LayerProps = { children?: ReactNode; style?: CSSProperties; className?: string }
export function Layer({ children, style, className }: LayerProps) {
  return <div className={className} style={{ position: "absolute", inset: 0, ...style }}>{children}</div>
}

export function Center({ children, style, className }: LayerProps) {
  return <Layer className={className} style={{ display: "flex", alignItems: "center", justifyContent: "center", ...style }}>{children}</Layer>
}

export function Arabic({ children, style }: LayerProps) {
  return <span lang="ar" dir="rtl" style={{ letterSpacing: 0, ...style }}>{children}</span>
}

export function Pair({ en, ar, style }: { en: ReactNode; ar: ReactNode; style?: CSSProperties }) {
  return (
    <div style={{ position: "absolute", display: "flex", alignItems: "center", justifyContent: "space-between", left: 112, right: 112, top: 88, fontSize: 54, fontWeight: 600, letterSpacing: "-.045em", lineHeight: 1.4, ...style }}>
      <span>{en}</span>
      <Arabic>{ar}</Arabic>
    </div>
  )
}

/** Use the same eight paths as the covers. They animate separately before locking together. */
export function Rosette({ size, progress = 1, color = "white", disc = "transparent" }: {
  size: number; progress?: number; color?: string; disc?: string
}) {
  return <div className="bw-rosette" style={{ "--progress": progress, "--petal": color, "--disc": disc } as CSSProperties}><Mark size={size} /></div>
}

export function Grid({ opacity = .55, step = 80 }: { opacity?: number; step?: number }) {
  return <Layer style={{
    opacity,
    backgroundImage: "linear-gradient(#487ad12b 1px,transparent 1px),linear-gradient(90deg,#487ad12b 1px,transparent 1px)",
    backgroundPosition: "center center",
    backgroundSize: `${step}px ${step}px`,
    maskImage: "radial-gradient(ellipse at center, black 16%, transparent 86%)",
  }} />
}
