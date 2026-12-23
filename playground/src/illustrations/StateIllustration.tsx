import { useId } from "react"
import "./motion.css"

export type IllustrationKind = "empty" | "error" | "upload"

type Props = {
  kind: IllustrationKind
  dark?: boolean
  motion?: boolean
}

const angles = [0, 45, 90, 135, 180, 225, 270, 315]

// Draw each family of contours as one path. Round to hundredths for SVG export.
function contours(count: number, draw: (t: number) => string) {
  return Array.from({ length: count }, (_, i) => draw(i / (count - 1)))
    .join(" ").replace(/\d+\.\d{3,}/g, number => String(+Number(number).toFixed(2)))
}

const petals = contours(9, t => {
  const tip = -109 + 38 * t
  const root = -26 - 18 * t
  const width = 47 - 23 * t
  return `M0 ${tip} C${width} -73 ${width} -49 0 ${root} C${-width} -49 ${-width} -73 0 ${tip}Z`
})

function Rosette() {
  return (
    <g className="bh-rosette" strokeWidth=".8">
      {angles.map(angle => (
        <path key={angle} d={petals} transform={`rotate(${angle})`} />
      ))}
    </g>
  )
}

// Four points of the same eightfold star on each side of a diagonal break.
// Moving the control points from one side of each segment to the other
// twists the threads together as they turn the corners.
const band = contours(26, t => {
  const end = 94 - t * 40
  const y = -8 - t * 10
  const peaks = [-157.5, -112.5, -67.5, -22.5].map(angle => {
    const a = (angle + 6 * t) * Math.PI / 180
    const r = 107 - t * 52
    return [r * Math.cos(a), r * Math.sin(a)]
  })
  let path = `M${-end} ${y}`
  peaks.forEach(([x, y], i) => {
    if (i === 0) path += `L${x} ${y}`
    else {
      const [px, py] = peaks[i - 1]
      const factor = .61 + t * .54
      path += `Q${(px + x) * factor / 2} ${(py + y) * factor / 2} ${x} ${y}`
    }
  })
  return path + `L${end} ${y}`
})

function Fracture({ accent }: { accent: string }) {
  return (
    <>
      <g transform="rotate(-22.5)">
        {[0, 180].map(angle => (
          <g key={angle} transform={`rotate(${angle})`}>
            <g className="bh-fracture">
              <path d={band} strokeWidth=".9" />
              <path d="M-94 -8L-54 -18M54 -18L94 -8" strokeWidth="1.5" />
              <g fill={accent} stroke="none">
                <rect x="-92" y="-5" width="5" height="5" />
                <rect x="64" y="-11" width="4" height="4" />
                <rect x="77" y="-3" width="8" height="8" transform="rotate(20 81 1)" />
              </g>
            </g>
          </g>
        ))}
      </g>
      <g stroke="none" fill={accent}>
        <path d="M-9 -36H9L6 11H-6Z" />
        <path d="M0 17L10 27L0 37L-10 27Z" />
      </g>
    </>
  )
}

// A pair of squares set 45° apart, seen from above at a shallow angle.
const pool = contours(15, t => {
  const r = 108 - 57 * t
  const vertices = Array.from({ length: 16 }, (_, i) => {
    const a = i * Math.PI / 8 + t * 0.24
    const radius = i % 2 ? r * 0.7654 : r
    return `${radius * Math.cos(a)} ${radius * Math.sin(a) * .38 + 72 - t * 6}`
  })
  return `M${vertices.join(" ")}Z`
})

const arrow = contours(14, t => {
  const w = 1 + 16 * t
  const tip = -67 - 30 * t
  const edge = 42 + 14 * t
  const join = -66 + 16 * t
  return `M${-w} ${42 - 7 * t} V${join} L${-edge} ${tip + edge} L0 ${tip}
    L${edge} ${tip + edge} L${w} ${join} V${42 - 7 * t}`
})

function Ascent({ ink }: { ink: string }) {
  return (
    <>
      <path d={pool} strokeWidth=".9" />
      <g className="bh-ascent">
        <path d={arrow} strokeWidth="1.1" />
      </g>
      {[-76, -49, -31, 32, 51, 74].map((x, i) => (
        <g key={x} className="bh-particle" style={{ animationDelay: `${-i * .71}s` }}>
          <path d={`M${x} 43v${-58 + (i % 3) * 9}`} stroke={ink} opacity=".5" strokeDasharray="1 4" />
          <rect x={x - 2.5} y={-18 + (i % 3) * 9} width="5" height="5" fill={ink} stroke="none" />
        </g>
      ))}
    </>
  )
}

export function StateIllustration({ kind, dark = false, motion = false }: Props) {
  const id = useId().replace(/:/g, "")
  const ink = dark ? "#58ebbe" : "#008b74"
  const stops = dark
    ? ["#b7f87d", "#52e2a0", "#25ae93", "#7afae5", "#40c392"]
    : ["#a9dc36", "#0ac58a", "#027a63", "#1abda6", "#004e4a"]
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg" viewBox="-128 -128 256 256"
      width="256" height="256" fill="none" aria-hidden="true"
      className={motion ? "bh-state-motion" : undefined}
    >
      <defs>
        <linearGradient id={id} x1=".26" x2=".73" y1="0" y2=".93">
          {stops.map((color, i) => <stop key={i} offset={i / 4} stopColor={color} />)}
        </linearGradient>
        <pattern id={id + "grid"} width="8" height="8" patternUnits="userSpaceOnUse">
          <circle r=".85" cx="4" cy="4" fill={ink} />
        </pattern>
      </defs>
      <circle r="114" fill={`url(#${id}grid)`} opacity=".25" />
      <g stroke={ink} strokeWidth=".7">
        <path d="M-120 0H120M0 -120V120" opacity=".32" strokeDasharray="2 4" />
        <circle r="100" opacity=".24" />
        {angles.map(angle => (
          <g key={angle} transform={`rotate(${angle + 22.5})`}>
            <path d="M0 -95v-27" opacity=".4" />
            <rect x="-2.3" y="-116" width="4.6" height="4.6" fill={ink} stroke="none" />
          </g>
        ))}
      </g>
      <g stroke={`url(#${id})`} strokeLinejoin="round">
        {kind === "empty" && <Rosette />}
        {kind === "error" && <Fracture accent={dark ? "#ff9575" : "#ef5a34"} />}
        {kind === "upload" && <Ascent ink={ink} />}
      </g>
    </svg>
  )
}
