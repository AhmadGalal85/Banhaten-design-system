import type { CSSProperties, ReactNode } from "react"
import { Mark } from "../../covers/parts"
import { center, fill, Placed, pos } from "../ping/motion"

export const ink = "#0b0d17",
  blue = "#245ded",
  milk = "#f9f8f3",
  ice = "#e8efff"
export const orange = "#ff6039",
  yellow = "#ffe86b"
export const count = (n: number) => Array.from({ length: n }, (_, i) => i)
export const rad = Math.PI / 180
export const artworks = [
  new URL("../../assets/images/art-04.jpg", import.meta.url).href,
  new URL("../../assets/images/art-24.jpg", import.meta.url).href,
  new URL("../../assets/images/art-25.jpg", import.meta.url).href,
  new URL("../../assets/images/art-20.jpg", import.meta.url).href,
  new URL("../../assets/images/art-16.jpg", import.meta.url).href,
  new URL("../../assets/images/art-12.jpg", import.meta.url).href,
  new URL("../../assets/images/art-13.jpg", import.meta.url).href,
  new URL("../../assets/images/nature-09.jpg", import.meta.url).href,
]

// The same 192-unit mark is the anchor through every match cut.
export function Emblem({
  color = "white",
  tile,
  radius = 200,
  scale = 1,
  y = 540,
  angle = 0,
}: {
  color?: string
  tile?: string
  radius?: number
  scale?: number
  y?: number
  angle?: number
}) {
  return (
    <Placed x={960} y={y} z={scale} angle={angle}>
      <div
        className="orbit-mark"
        style={{ ...center, width: 212, height: 212, background: tile, borderRadius: radius, color }}
      >
        <Mark size={192} />
      </div>
    </Placed>
  )
}

export function Field({ bg, children }: { bg: string; children: ReactNode }) {
  return <div style={{ ...fill, background: bg }}>{children}</div>
}

export const type: CSSProperties = { fontWeight: 600, letterSpacing: "-.065em", lineHeight: 1.07, whiteSpace: "nowrap" }
export function Pair({
  en,
  ar,
  color,
  size,
  offset = 0,
}: {
  en: string
  ar: string
  color: string
  size: number
  offset?: number
}) {
  return (
    <div style={{ ...type, color, fontSize: size }}>
      <span style={{ ...pos(820 - offset, 540), translate: "-100% -50%" }}>{en}</span>
      <span dir="rtl" lang="ar" style={{ ...pos(1100 + offset, 527), letterSpacing: 0, translate: "0 -50%" }}>
        {ar}
      </span>
    </div>
  )
}
