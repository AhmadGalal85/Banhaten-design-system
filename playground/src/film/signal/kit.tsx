import type { CSSProperties } from "react"
import { Mark } from "../../covers/parts"
import { Placed } from "../ping/motion"

export const blue = "#245ded",
  ink = "#0b0c0f",
  milk = "#f6f6f4",
  cyan = "#56e1ff",
  ember = "#ff6835"
export const type: CSSProperties = {
  fontFamily: '"Geist Sans", "Noto Sans Arabic", sans-serif',
  letterSpacing: "-.052em",
  fontWeight: 500,
  lineHeight: 1.08,
  whiteSpace: "nowrap",
}
export const list = (n: number) => Array.from({ length: n }, (_, i) => i)
export const photo = {
  sign: new URL("./plates/sign.png", import.meta.url).href,
  cloth: new URL("./plates/cloth.png", import.meta.url).href,
  station: new URL("./plates/station.png", import.meta.url).href,
  key: new URL("./plates/key.png", import.meta.url).href,
}

export type Moment = { id: string; p: number; t: number; reprise: boolean }

export function Anchor({ color = "white", x = 960, style }: { color?: string; x?: number; style?: CSSProperties }) {
  return (
    <Placed x={x} y={540} style={{ color, ...style }}>
      <Mark size={166} className="sg-symbol" />
    </Placed>
  )
}
