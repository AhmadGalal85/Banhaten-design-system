import { flushSync } from "react-dom"
import { createRoot } from "react-dom/client"
import "../../../showcase/index.css"
import { portraits } from "../../lib/portraits"
import { ease, fill, mix, Placed } from "../ping/motion"
import { Anchor, blue, cyan, ink, milk, photo, type, type Moment } from "./kit"
import { Graphic } from "./graphics"
import { Interface } from "./interface"
import sequence from "./cuts.json"
import "./stage.css"

const cuts = sequence as [number, string][]
const root = createRoot(document.getElementById("root")!)

// Keep a single mark above every plate until the final horizontal reveal.
function palette({ id, reprise, t }: Moment): [string, string] {
  switch (id) {
    case "station":
      return [ink, "#132033"]
    case "cloth":
      return [ink, "#e8ede7"]
    case "sign":
    case "key":
      return [ink, "#fffdf7"]
    case "swatch":
      return reprise ? [blue, blue] : [t > 3 ? ink : milk, "white"]
    case "keys":
    case "tools":
    case "reply":
      return ["#f2f2f4", "white"]
    case "contour":
    case "blueprint":
      return [blue, "white"]
    case "grid":
    case "word":
      return [milk, blue]
    case "band":
      return [milk, "white"]
    case "people":
    case "matrix":
    case "pulse":
    case "globe":
    case "map":
      return ["#070910", "white"]
    case "glass":
      return ["#e1ebff", blue]
    case "nav":
      return [ink, ink]
    case "type":
      return ["#cef85b", ink]
    case "print":
      return reprise ? [ink, "#ffe46c"] : [blue, milk]
    case "sheet":
    case "sheets":
      return ["#cccac1", blue]
    case "phone":
      return reprise ? ["#d2d1cf", ink] : ["#c3d5ff", "white"]
    case "record":
      return ["#c7c8c8", "white"]
    case "plot":
      return reprise ? [ink, ink] : [milk, "white"]
    case "cards":
      return reprise ? [blue, "white"] : [ink, "white"]
    case "language":
      return [ink, cyan]
    case "stream":
      return [milk, blue]
    case "resolve":
    case "lockup":
      return ["#040404", "white"]
    default:
      throw Error(`Missing shot ${id}`)
  }
}

function Film({ t }: { t: number }) {
  const frame = Math.min(1199, Math.max(0, Math.round(t * 60)))
  const index = cuts.filter(([at]) => at <= frame).length - 1
  const [at, id] = cuts[index]
  const p = (frame - at) / ((cuts[index + 1]?.[0] ?? 1200) - at)
  const shot = { id, t, p, reprise: frame >= 560 }
  const [bg, fg] = palette(shot)
  const end = id === "lockup"
  const reveal = end ? ease(frame - at, 0, 29) : 0
  const physical = id in photo
  return (
    <div style={{ ...fill, overflow: "hidden", background: bg }}>
      <Graphic {...shot} />
      <Interface {...shot} />
      <Anchor
        color={fg}
        x={mix(960, 653, reveal)}
        style={
          physical
            ? {
                filter:
                  id === "cloth"
                    ? "drop-shadow(0 2px 1px #040411cb)"
                    : id === "key"
                      ? "drop-shadow(0 1px 1px #20265e7d)"
                      : undefined,
                mixBlendMode: id === "station" ? "multiply" : "screen",
                opacity: id === "cloth" ? 0.9 : 0.98,
              }
            : undefined
        }
      />
      {end && (
        <Placed
          x={mix(1344, 1037, reveal)}
          y={537}
          style={{
            ...type,
            color: fg,
            fontWeight: 600,
            fontSize: 136,
            letterSpacing: "-.066em",
            clipPath: `inset(0 ${100 * (1 - reveal)}% 0 0)`,
          }}
        >
          Banhaten
        </Placed>
      )}
    </div>
  )
}

declare global {
  interface Window {
    seekSignal: (time: number) => Promise<void>
  }
}
async function prepare() {
  await Promise.all([
    ...[400, 500, 600, 700].flatMap((weight) => [
      document.fonts.load(`${weight} 24px Inter`, "Banhaten"),
      document.fonts.load(`${weight} 24px "Geist Sans"`, "Banhaten"),
      document.fonts.load(`${weight} 24px "Geist Mono"`, "24"),
      document.fonts.load(`${weight} 24px "Noto Sans Arabic"`, "بنهاتن"),
    ]),
    ...[...Object.values(photo), ...portraits].map((src) => {
      const img = new Image()
      img.src = src
      return img.decode()
    }),
  ])
  window.seekSignal = async (t) => {
    flushSync(() => root.render(<Film t={t} />))
    await Promise.all(Array.from(document.images, (img) => (img.complete && img.naturalWidth ? null : img.decode())))
  }
  await window.seekSignal(Number(new URLSearchParams(location.search).get("t") ?? 0))
}
void prepare()
