import type { CSSProperties, ReactNode } from "react"
import { Mark } from "../../covers/parts"

export const cover = new URL("../../assets/images/art-24.jpg", import.meta.url).href
export const photo = new URL("../../assets/images/nature-09.jpg", import.meta.url).href
export const cobalt = "#2049e9", lime = "#dcff65", night = "#0c1225", pearl = "#eef1fe"
export const mono = '"Geist Mono", monospace'
export const surface = "var(--bh-bg-raised)"
export const muted = "var(--bh-content-subtle)"
export const brand = "var(--bh-bg-brand-default)"

export const unit = (t: number, start = 0, length = 1) => Math.max(0, Math.min(1, (t - start) / length))
export const mix = (a: number, b: number, p: number) => a + (b - a) * p
export const out = (t: number, start: number, length: number) => 1 - (1 - unit(t, start, length)) ** 3
export function ease(t: number, start: number, length: number) {
  const p = unit(t, start, length)
  return p * p * p * (p * (p * 6 - 15) + 10)
}
export function pop(t: number, start: number, length: number) {
  const p = unit(t, start, length)
  return 1 - (1 - p) ** 3 * Math.cos(6 * p)
}
export const press = (t: number, start: number) => Math.sin(Math.PI * unit(t, start - .08, .21))
export const pos = (x: number, y: number, w?: number, h?: number): CSSProperties =>
  ({ position: "absolute", left: x, top: y, width: w, height: h })
export const row: CSSProperties = { display: "flex", alignItems: "center" }
export const center: CSSProperties = { ...row, justifyContent: "center" }
export const fill: CSSProperties = { position: "absolute", inset: 0 }
export const raised = (level: number): CSSProperties => ({
  outline: `1px solid var(--elevation-0${level}-ring)`, outlineOffset: -1,
  boxShadow: `var(--elevation-0${level}-shadow)`,
})
export function Placed({ x, y, z = 1, angle = 0, style, children }: {
  x: number; y: number; z?: number; angle?: number; style?: CSSProperties; children: ReactNode
}) {
  return <div style={{ ...pos(x, y), width: "max-content", transform: `translate(-50%,-50%) rotate(${angle}deg) scale(${z})`, ...style }}>{children}</div>
}

export function Logo({ size = 52, disc = "white", petals = cobalt }: { size?: number; disc?: string; petals?: string }) {
  return <div className="ping-mark" style={{ "--disc": disc, "--petals": petals } as CSSProperties}><Mark size={size} /></div>
}

/** The pulse and record share a centre and the same spacing between grooves. */
export function Sonar({ t, alpha = 1 }: { t: number; alpha?: number }) {
  return <svg style={{ ...fill, opacity: alpha }} width="1920" height="1080" viewBox="-960 -540 1920 1080">
    {Array.from({ length: 27 }, (_, i) => {
      const r = 110 + i * 39 + t * 12
      const d = Math.abs(r - (t - .12) * 830)
      return <circle key={i} r={r} stroke="white" fill="none" opacity={.12 + Math.max(0, 1 - d / 126) * .42} strokeWidth={1.5} />
    })}
    {[.2, .41, 1.5, 1.73].map(start => {
      const p = unit(t, start, 1.34)
      return <circle key={start} r={132 + 1190 * p} fill="none" stroke={lime} strokeWidth={4 - 3 * p} opacity={p ? (1 - p) ** 1.35 : 0} />
    })}
    <g transform={`rotate(${t * 11})`}>
      {Array.from({ length: 96 }, (_, i) => <path key={i} d={`M0 -427v${i % 8 ? -8 : -24}`} transform={`rotate(${3.75 * i})`} stroke="white" opacity={i % 8 ? .32 : .8} strokeWidth={2}/>)}
    </g>
  </svg>
}

export function Pointer({ t, x, y, at }: { t: number; x: number; y: number; at: number }) {
  const enter = out(t, at - .63, .58)
  const leave = ease(t, at + .06, .28)
  const p = unit(t, at, .36)
  if (!enter || leave === 1 && p === 1) return null
  return <>
    <div style={{ ...pos(x - p * 86, y - p * 86, p * 172, p * 172), border: "4px solid white", borderRadius: "50%", opacity: p ? 1 - p : 0 }} />
    <svg width="78" height="90" viewBox="0 0 78 90" style={{
      ...pos(x - 6 + 166 * (1 - enter) + 50 * leave, y - 6 + 184 * (1 - enter) + 104 * leave),
      filter: "drop-shadow(0 4px 7px #07113755)", opacity: Math.min(1, enter * 2) * (1 - leave),
      transform: `scale(${1 - press(t, at) * .22}) rotate(${(1 - enter) * -16}deg)`, transformOrigin: "6px 6px",
    }}>
      <path d="M6 8Q5 3 10 6L70 46Q74 50 69 51L44 54L56 76Q57 79 54 80L45 85Q42 86 41 83L29 60L12 78Q8 81 8 75Z" fill={night} stroke="white" strokeWidth="5" strokeLinejoin="round" />
    </svg>
  </>
}
