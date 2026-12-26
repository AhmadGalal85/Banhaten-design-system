import { createContext, useContext, useId, type ReactNode } from "react"
import { ease, mix } from "./camera"

/** Lines and labels keep one size on screen, so they need the size of a screen pixel on the sheet. */
export const Pixel = createContext(1)
const usePx = () => useContext(Pixel)

export type Box = { x: number; y: number; w: number; h: number; r: number }
export const INK = "#eef3fb", ACCENT = "#7aa2ff"

/** Fades in and out around the time a part of the drawing is needed. */
export const show = (t: number, from: number, to: number, fade = .3) => ease(t, from, fade) * (1 - ease(t, to, .45))

/** A construction line that grows both ways from `from` and fades out at its ends. */
export function Guide({ x, y, from, p = 1, a = .5, reach = 210, solid, weight = 1.3 }: {
  x?: number; y?: number; from: number; p?: number; a?: number; reach?: number; solid?: boolean; weight?: number
}) {
  const id = useId()
  const px = usePx()
  if (p <= 0 || a <= .002) return null
  const [low, high] = [from - reach * p, from + reach * p]
  const line = x === undefined ? { x1: low, x2: high, y1: y, y2: y } : { x1: x, x2: x, y1: low, y2: high }
  return <g opacity={a}>
    <linearGradient id={id} gradientUnits="userSpaceOnUse" {...line}>
      <stop offset="0" stopColor={INK} stopOpacity="0" /><stop offset=".32" stopColor={INK} stopOpacity=".8" />
      <stop offset=".5" stopColor={INK} /><stop offset=".68" stopColor={INK} stopOpacity=".8" />
      <stop offset="1" stopColor={INK} stopOpacity="0" />
    </linearGradient>
    <line {...line} stroke={`url(#${id})`} strokeWidth={weight * px} strokeDasharray={solid ? undefined : "1.05 .62"} strokeDashoffset={reach * p} />
  </g>
}

export function Cross({ x, y, p = 1, size = 17 }: { x: number; y: number; p?: number; size?: number }) {
  const px = usePx()
  const s = size * px * p
  return p > 0 ? <path d={`M${x - s} ${y}h${2 * s}M${x} ${y - s}v${2 * s}`} stroke="white" strokeWidth={2.4 * px} opacity={Math.min(1, p * 2)} /> : null
}

export function Dot({ x, y, p = 1, ring }: { x: number; y: number; p?: number; ring?: boolean }) {
  const px = usePx()
  return p > 0 ? <g opacity={Math.min(1, p * 2)}>
    <circle cx={x} cy={y} r={4.4 * px * p} fill="white" />
    {ring && <circle cx={x} cy={y} r={10 * px * (2 - p)} fill="none" stroke={INK} strokeWidth={1.2 * px} opacity=".75" />}
  </g> : null
}

export function Rounded({ x, y, w, h, r, a = 1, weight = 2, p = 1 }: Box & { a?: number; weight?: number; p?: number }) {
  const px = usePx()
  return a > .002 && w > 0 && h > 0 ? <rect x={x} y={y} width={w} height={h} rx={Math.min(r, w / 2, h / 2)}
    fill="none" stroke={INK} opacity={a} strokeWidth={weight * px} pathLength={1} strokeDasharray={p < 1 ? `${p} 1` : undefined} /> : null
}

/** The points where each corner's curve meets its straight edges. */
export function Tangents({ box: { x, y, w, h, r }, p }: { box: Box; p: number }) {
  return <>{[[r, 0], [w - r, 0], [w, r], [w, h - r], [w - r, h], [r, h], [0, h - r], [0, r]].map(([dx, dy], i) =>
    <Dot key={i} x={x + dx} y={y + dy} p={p * .82} />)}</>
}

export function Text({ x, y, size = 24, a = 1, children, tone = "white", anchor = "middle", weight = 600 }: {
  x: number; y: number; size?: number; a?: number; children: ReactNode; tone?: string; anchor?: "start" | "middle" | "end"; weight?: number
}) {
  const px = usePx()
  return a > .002 ? <text transform={`translate(${x} ${y}) scale(${px})`} fontSize={size} fontWeight={weight}
    fill={tone} textAnchor={anchor} dominantBaseline="central" opacity={a} style={{ fontVariantNumeric: "tabular-nums" }}>{children}</text> : null
}

/** A counting number shows one decimal until it lands on its measured value. */
export const count = (value: number, p: number) => p >= .999 ? String(Math.round(value * 10) / 10) : (value * p).toFixed(1)

/** A dimension line. The value sits on one side of it and the token on the other. */
export function Dim({ x, y, length, down, value = length, p = 1, a = 1, token, side = -1, size = 34, gap = 27 }: {
  x: number; y: number; length: number; down?: boolean; value?: number; p?: number; a?: number
  token?: string; side?: 1 | -1; size?: number; gap?: number
}) {
  const px = usePx()
  if (a <= .002 || p <= 0) return null
  const tick = 8 * px, l = length * p
  // Beside an upright line the text stays level, so a long token name never has to fit a short gap.
  const label = (at: number, node: ReactNode, big: boolean) => <Text
    x={down ? x + Math.sign(at) * 17 * px : x + l / 2} y={down ? y + l / 2 : y + at * px}
    anchor={down ? at < 0 ? "end" : "start" : "middle"}
    size={big ? size : size * .7} tone={big ? "white" : ACCENT} weight={big ? 600 : 500}>{node}</Text>
  return <g opacity={a}>
    <path stroke={INK} strokeWidth={1.7 * px} d={down
      ? `M${x - tick} ${y}h${2 * tick}M${x} ${y}v${l}M${x - tick} ${y + l}h${2 * tick}`
      : `M${x} ${y - tick}v${2 * tick}M${x} ${y}h${l}M${x + l} ${y - tick}v${2 * tick}`} />
    {label(side * gap, count(value, p), true)}
    {token && <g opacity={ease(p, .8, .2)}>{label(-side * gap, token, false)}</g>}
  </g>
}

/** Padding and gaps, shaded so the empty space reads as something that was designed. */
export function Band({ x, y, w, h, a = 1 }: { x: number; y: number; w: number; h: number; a?: number }) {
  const id = useId()
  const px = usePx()
  if (a <= .002 || w <= 0 || h <= 0) return null
  const step = mix(1.15, 9 * px, .5)
  return <g opacity={a} clipPath="url(#card-shape)">
    <pattern id={id} width={step} height={step} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <path d={`M0 0V${step}`} stroke={ACCENT} strokeWidth={1.5 * px} opacity=".75" />
    </pattern>
    <rect x={x} y={y} width={w} height={h} fill={ACCENT} opacity=".13" />
    <rect x={x} y={y} width={w} height={h} fill={`url(#${id})`} opacity=".62" />
  </g>
}
