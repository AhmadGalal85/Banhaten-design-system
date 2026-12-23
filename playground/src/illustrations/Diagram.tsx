import { useId } from "react"
import "./diagrams.css"

const range = (length: number) => Array.from({ length }, (_, i) => i)
const round = (value: number) => Math.round(value * 100) / 100

type Paint = { id: string; ink: string; paper: string; hatch: string }

function Scan({ id, hatch, ink }: Paint) {
  const cells = range(40).map(i => (
    <circle key={i} cx={48 + i % 10 * 36} cy={51 + Math.floor(i / 10) * 36} r="13" />
  ))
  return (
    <>
      <defs>
        <clipPath id={id + "cut"}>
          <rect className="diagram-scan" width="420" y="-98" height="190" />
        </clipPath>
      </defs>
      <g strokeDasharray="1 3" strokeLinecap="round" opacity=".6">{cells}</g>
      <g clipPath={`url(#${id}cut)`} fill={hatch}>{cells}</g>
      <g className="diagram-scan">
        <path d="M22 92H398" strokeWidth="1.5" />
        <path d="M17 88l5 4-5 4ZM403 88l-5 4 5 4Z" fill={ink} stroke="none" />
      </g>
    </>
  )
}

function Acceleration({ ink }: Paint) {
  return (
    <>
      {[28, 81, 127, 167, 201, 230, 254, 274, 290, 303, 313, 321, 327, 361, 395].map((x, i) => (
        <path key={x} d={`M${x} 38v134`} strokeDasharray={i > 12 ? "1 3" : undefined}
          opacity={i > 12 ? .45 : .25 + i * .057} />
      ))}
      <g className="diagram-cursor">
        <path d="M327 32v146" strokeWidth="1.8" />
        <circle cx="327" cy="32" r="2.4" fill={ink} />
      </g>
    </>
  )
}

function Field({ ink }: Paint) {
  // Every dash points toward the same missing cell.
  const strokes = range(25 * 10).map(i => {
    const x = 30 + i % 25 * 15
    const y = 37.5 + Math.floor(i / 25) * 15
    const a = Math.atan2(y - 82.5, x - 270)
    const dx = 3.1 * Math.cos(a)
    const dy = 3.1 * Math.sin(a)
    return x === 270 && y === 82.5 ? "" :
      `M${round(x - dx)} ${round(y - dy)}l${round(2 * dx)} ${round(2 * dy)}`
  })
  return (
    <>
      <path d={strokes.join(" ")} strokeLinecap="round" opacity=".78" />
      <circle cx="270" cy="82.5" r="3" fill={ink} />
      <circle className="diagram-ping" cx="270" cy="82.5" r="8" />
    </>
  )
}

function Mismatch({ hatch }: Paint) {
  return range(40).map(i => {
    const col = i % 10
    const row = Math.floor(i / 10)
    const x = 48 + col * 36
    const y = 51 + row * 36
    const distance = Math.hypot(col - 3, row - 1)
    if (!distance) return <rect key={i} className="diagram-beat" x={x - 13} y={y - 13}
      width="26" height="26" rx="4" strokeWidth="1.6" fill={hatch} />
    return <circle key={i} cx={x} cy={y} r="13" strokeLinecap="round"
      strokeDasharray={distance > 2.25 ? "1 3" : undefined} opacity={distance > 2.25 ? .4 : .94} />
  })
}

function Growth({ ink }: Paint) {
  return (
    <>
      {range(6).map(i => (
        <path key={i} d={`M26 ${40 + 26 * i}H394`} strokeDasharray={i % 5 ? "1 3" : undefined} opacity=".38" />
      ))}
      {[24, 29, 39, 51, 72, 95, 124].map((h, i) => (
        <g key={i} transform={`translate(${50 + 49 * i} 170)`}>
          <g className="diagram-bar" style={{ animationDelay: `${i * .18}s` }}>
            <rect y={-h} width="26" height={h} fill={ink} fillOpacity=".14" stroke="none" />
            <path d={`M2 ${-h}h22`} strokeWidth="1.6" />
            <path d={`M2 ${-h * .73}h22`} opacity=".5" />
          </g>
        </g>
      ))}
    </>
  )
}

function Convergence({ ink }: Paint) {
  return (
    <>
      {[69, 57, 44, 32, 21, 12].map((r, i) => (
        <circle key={i} cx={[95, 200, 282, 339, 374, 392][i]} cy="105" r={r}
          strokeDasharray={i < 2 ? "1 3" : undefined} strokeLinecap="round" opacity={.4 + .12 * i} />
      ))}
      <circle className="diagram-travel" cx="392" cy="105" r="3" fill={ink} />
    </>
  )
}

function Waves({ paper }: Paint) {
  return (
    <>
      {[34, 52, 160, 178].map(y => <path key={y} d={`M26 ${y}H394`} strokeDasharray="1 3" opacity=".58" />)}
      {[[137, 30], [265, 45], [185, 66], [118, 37], [232, 54]].map(([x, height], i) => {
        const y = 70 + 18 * i
        return <g key={i} transform={`translate(${x} ${y})`}>
          <path className="diagram-wave" style={{ animationDelay: `${-i * .8}s` }} fill={paper}
            d={`M${26 - x} 0 H-72 C-30 0 -30 ${-height} 0 ${-height} S30 0 72 0 H${394 - x}`} />
        </g>
      })}
    </>
  )
}

function Contours({ id, ink }: Paint) {
  return (
    <>
      <defs><clipPath id={id + "box"}><rect x="26" y="32" width="368" height="146" /></clipPath></defs>
      <g clipPath={`url(#${id}box)`}>
        <path d="M38 32V178M124 32V178M210 32V178M296 32V178M382 32V178M26 44H394M26 105H394M26 166H394"
          opacity=".13" />
        <g transform="translate(26 30) rotate(22)">
          {range(10).map(i => (
            <ellipse key={i} cx={i * 18} rx={16 + i * 27} ry={13 + i * 11}
              strokeDasharray={i > 5 ? "1.5 2" : undefined} />
          ))}
          <g transform="translate(241 0)">
            <circle className="diagram-orbit" r="3.2" fill={ink} />
          </g>
        </g>
      </g>
      <rect x="26" y="32" width="368" height="146" />
    </>
  )
}

// Deterministic scatter so a download matches the preview.
function jitter(i: number) {
  const n = Math.sin(i * 127.1 + 311.7) * 43758.5453
  return n - Math.floor(n) - .5
}

function Sorting({ ink }: Paint) {
  const dots = range(47 * 8).map(i => {
    const col = i % 47
    const row = Math.floor(i / 47)
    const spread = Math.max(0, 1 - col / 25)
    const x = 40 + col * 7.5 + jitter(i) * spread * 27
    const y = 79 + row * 7.5 + jitter(i + 673) * spread * 72
    return `M${round(x)} ${round(y)}h.01`
  })
  return (
    <>
      <path d="M28 29H392M28 25v8M392 25v8M224 181H392M224 177v8M392 177v8" strokeDasharray="2 2" />
      <path d="M224 41V169M316 41V169M362 41V169M392 41V169" opacity=".18" />
      <path d={dots.join(" ")} strokeLinecap="round" strokeWidth="2.5" />
      <path className="diagram-sort" d="M224 47V163" stroke={ink} strokeWidth="1.6" />
    </>
  )
}

function Lenses({ ink }: Paint) {
  return (
    <>
      <path d="M62 105H358M210 22V188" opacity=".6" />
      <path d="M62 105l5 -2v4ZM358 105l-5 -2v4Z" fill={ink} />
      {[-1, 1].map(side => (
        <g key={side} transform={`translate(210 105) scale(${side} 1)`}>
          {[20, 40, 60, 80].map(r => (
            <g key={r} className="diagram-lens" style={{ animationDelay: `${-r / 16}s` }}>
              <ellipse cx={r} rx={r} ry="80" />
            </g>
          ))}
        </g>
      ))}
    </>
  )
}

function Network() {
  // Neighbouring routes share edges on a rounded hexagonal lattice.
  function route(rows: number[]) {
    return rows.reduce((d, row, i) => {
      if (!i) return `M30 ${row * 9 + 42}h6`
      const step = (row - rows[i - 1]) * 9
      return d + `c6 0 4 ${step} 10 ${step}h10`
    }, "") + "h8"
  }
  const tracks = [
    [7,6,7,6,5,4,3,4,5,4,3,4,3,2,3,2,1,2],
    [11,10,9,8,7,8,7,6,7,8,9,8,9,10,9,8,7,6],
    [13,12,13,12,11,10,11,12,11,10,11,12,13,12,11,12,11,10],
  ]
  return (
    <>
      {range(14).map(row => (
        <path key={row} d={route(range(18).map(i => row + ((row + i + 1) % 2)))} opacity=".24" strokeWidth=".75" />
      ))}
      {tracks.map((track, i) => <path key={i} d={route(track)} strokeWidth="1.45" />)}
      <path className="diagram-route" d={route(tracks[1])} strokeWidth="3" strokeDasharray="8 440" />
    </>
  )
}

function Layers({ hatch, id }: Paint) {
  return (
    <>
      <path d="M26 112L394 47V178H26Z" fill={hatch} />
      <path d="M26 131L394 85V178H26Z" fill={`url(#${id}reverse)`} />
      <rect x="26" y="32" width="368" height="146" />
      <path className="diagram-level" d="M26 130L394 84" strokeWidth="2" />
    </>
  )
}

const drawings = { scan: Scan, acceleration: Acceleration, field: Field, mismatch: Mismatch,
  growth: Growth, convergence: Convergence, waves: Waves, contours: Contours, sorting: Sorting,
  lenses: Lenses, network: Network, layers: Layers }

export type DiagramKind = keyof typeof drawings

export function Diagram({ kind, green = false, motion = false }: {
  kind: DiagramKind
  green?: boolean
  motion?: boolean
}) {
  const id = useId().replace(/:/g, "")
  const night = ["scan", "acceleration", "field", "mismatch", "growth", "convergence"].includes(kind)
  const paper = night ? (green ? "#04241f" : "#0a0b0d") : (green ? "#e0f6ed" : "#eae9e6")
  const ink = night ? (green ? "#89fbd1" : "#f6f6fa") : (green ? "#00634c" : "#17181b")
  const Drawing = drawings[kind]
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 210" width="420" height="210"
      className={motion ? "bh-diagram-motion" : undefined} data-diagram={kind} aria-hidden="true" fill="none">
      <rect width="420" height="210" fill={paper} />
      {["scan", "mismatch", "layers"].includes(kind) && (
        <defs>
          {["hatch", "reverse"].map((name, i) => (
            <pattern key={name} id={id + name} patternUnits="userSpaceOnUse" width="4" height="4"
              patternTransform={`rotate(${i ? -45 : 45})`}>
              <path d="M2 0V4" stroke={ink} strokeWidth=".85" />
            </pattern>
          ))}
        </defs>
      )}
      <g stroke={ink} strokeWidth="1.1">
        <Drawing id={id} paper={paper} ink={ink} hatch={`url(#${id}hatch)`} />
      </g>
    </svg>
  )
}
