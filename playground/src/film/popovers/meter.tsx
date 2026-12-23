import { cobalt, Cursor, ease, fg, Layer, line, list, mix, path, show, subtle, useMotion } from "./motion"

export const palette = [cobalt, "#9465e0", "#f49732"]
const rest = "#e8ebf1"
const { sin, cos, PI } = Math

// One hundred one-gigabyte tick marks. The midpoint of the strip stays
// anchored while the ends roll around it. Zero curvature gives a flat bar.
type Layout = [x: number, y: number, length: number, angle: number, height: number, weight: number]
const tracks: Record<string, Layout> = {
  label: [159, 12.8, 57.8, 2 * PI, 3.2, 1.1],
  usage: [132, 76, 232, 0, 14, 1.58],
  types: [144, 76, 256, 0, 15, 1.8],
  dial: [144, 59, 350, PI, 20, 2.02],
  alert: [144, 59, 350, PI, 20, 2.02],
  bars: [158, 192, 282, 0, 0, 2.1],
  trend: [158, 192, 282, 0, 0, 1.6],
  photos: [29, 23, 0, 0, 0, 0],
  preview: [26, 24, 0, 0, 0, 0],
}
const history = list(100).map((i) =>
  Math.round(
    32 +
      i * 0.35 +
      5 * sin(i * 0.15) +
      3 * sin(i * 0.32) +
      1.8 * sin(1 + i * 0.84) +
      (i > 52 ? 7 : 0) -
      (i > 73 ? 5 : 0)
  )
)
history[99] = 72
const height = (i: number) => (history[i] - 17) * 1.62
const xAxis = (i: number) => 17 + (282 * i) / 99
const points = list(100)
  .map((i) => `${xAxis(i)},${192 - height(i)}`)
  .join(" ")
const threshold = (t: number) =>
  path(t, [
    [6.33, 80],
    [7.02, 74],
    [7.93, 96],
    [8.64, 85],
  ])
const day = (t: number) =>
  path(t, [
    [9.76, 99],
    [10.67, 24],
    [11.55, 62],
    [12.27, 45],
    [13.04, 99],
  ])
function onTrack([x, y, length, arc]: Layout, f: number) {
  if (!arc) return [x + length * f, y]
  const r = length / arc
  return [x + r * sin(arc * f), y + r * (1 - cos(arc * f))]
}
function level(i: number) {
  const n = Math.floor(i)
  return mix(height(n), height(Math.min(99, n + 1)), i - n)
}
const date = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", timeZone: "UTC" })

export function Scrub() {
  const { t } = useMotion()
  const a = (PI * threshold(t)) / 100
  const j = day(t)
  return (
    <>
      <Cursor x={144 - 113 * cos(a)} y={173 - 113 * sin(a)} alpha={show(t, 6.07, 8.77)} press={show(t, 6.28, 8.56)} />
      <Cursor x={xAxis(j)} y={198 - level(j)} alpha={show(t, 9.54, 13.1)} />
      <Cursor
        x={65 - 10 * ease(t, 16, 0.42)}
        y={126 - 15 * ease(t, 16, 0.42)}
        alpha={show(t, 15.82, 16.44)}
        press={show(t, 16.26, 16.45)}
      />
    </>
  )
}

export function Meter() {
  const { a, b, p, t, w, h } = useMotion()
  const source = tracks[a],
    target = tracks[b]
  const [, , , arc, depth, weight] = source.map((n, i) => mix(n, target[i], p))
  const blend = (name: string) => mix(Number(a === name), Number(b === name), p)
  const plot = blend("bars") + blend("trend"),
    curve = blend("trend")
  const sections = blend("types")
  const alert = blend("alert")
  const label = blend("label")
  const limit = threshold(t)
  const current = day(t)
  const indicator = (PI * limit) / 100
  const inChart = plot > 0.5
  const pointerX = xAxis(current)
  const reading = Math.round(mix(72, limit, alert) + plot * (history[Math.round(current)] - 72))
  const big = alert + blend("dial")
  // The value crosses the strip as it folds. Let the marks pass in front.
  const folding = big > 0.001 && big < 0.999
  const numberStyle = folding ? { opacity: ease(Math.abs(2 * big - 1), 0.48, 0.48) } : {}
  return (
    <>
      <svg style={{ position: "absolute", inset: 0 }} width={w} height={h}>
        <defs>
          <linearGradient id="below-trend" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={cobalt} stopOpacity=".25" />
            <stop offset="100%" stopColor={cobalt} stopOpacity="0" />
          </linearGradient>
        </defs>
        <g opacity={plot}>
          {[98, 145, 192].map((n) => (
            <path
              key={n}
              d={`M16 ${n}H300`}
              stroke="#e5e9f0"
              strokeWidth=".75"
              strokeDasharray={n === 192 ? undefined : "3 3"}
            />
          ))}
        </g>
        <g opacity={curve * ease(plot, 0.74, 0.26)}>
          <polygon points={`17,192 ${points} 299,192`} fill="url(#below-trend)" />
          <polyline
            points={points}
            fill="none"
            stroke={cobalt}
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
        {list(100).map((i) => {
          const f = i / 99 - 0.5
          const theta = arc * f
          const [x0, y0] = onTrack(source, f)
          const [x1, y1] = onTrack(target, f)
          const rise = height(i)
          const cx = mix(x0, x1, p)
          const cy = mix(y0, y1, p) - ((plot + curve) * rise) / 2
          const size = Math.max(0, depth + (plot - curve) * rise)
          const halfX = (sin(theta) * size) / 2,
            halfY = (cos(theta) * size) / 2
          const colour =
            plot > 0.47
              ? i <= current
                ? cobalt
                : "#c5d5ff"
              : i < 72
                ? sections > 0.46
                  ? palette[i < 36 ? 0 : i < 58 ? 1 : 2]
                  : cobalt
                : i < limit && alert > 0.35
                  ? "#8caffd"
                  : rest
          return (
            <line
              key={i}
              x1={cx - halfX}
              y1={cy + halfY}
              x2={cx + halfX}
              y2={cy - halfY}
              stroke={colour}
              strokeLinecap="round"
              strokeWidth={Math.max(0, weight)}
              opacity={(1 - curve) * (size > 0 ? 1 : 0)}
            />
          )
        })}
        <g opacity={ease(alert, 0.73, 0.27)}>
          <circle
            cx={144 - 111.4 * cos(indicator)}
            cy={170.4 - 111.4 * sin(indicator)}
            r="9"
            fill={cobalt}
            stroke="white"
            strokeWidth="3"
          />
        </g>
        <g opacity={plot * show(t, 9.5, 13.15)}>
          <path d={`M${pointerX} 87V193`} stroke="#252c3d" strokeDasharray="2 2" strokeWidth="1" />
          <circle cx={pointerX} cy={192 - level(current)} r="4.6" fill={cobalt} stroke="white" strokeWidth="2" />
        </g>
        <circle cx="159" cy="22" r="6" fill="white" opacity={ease(label, 0.9, 0.1)} />
      </svg>
      <Layer
        boxes={{
          usage: [16, 39, 90, 22],
          types: [16, 39, 90, 22],
          dial: [64, 112, 160, 39],
          alert: [64, 112, 160, 39],
          bars: [17, 44, 136, 38],
          trend: [17, 44, 136, 38],
        }}
        style={{
          ...numberStyle,
          display: "flex",
          alignItems: "center",
          justifyContent: big > 0.42 ? "center" : "flex-start",
          fontSize: 19 + big * 17 + plot * 12,
          fontWeight: 600,
          letterSpacing: "-.065em",
          fontVariantNumeric: "tabular-nums",
          color: fg,
        }}
      >
        {reading}
        <span
          style={{
            marginLeft: 5,
            fontSize: 13 + big * 5 + plot * 3,
            alignSelf: "flex-end",
            lineHeight: `${21 + big * 11 + plot * 10}px`,
            letterSpacing: "-.042em",
            fontWeight: 500,
            color: subtle,
          }}
        >
          GB
        </span>
      </Layer>
      <Layer
        boxes={{ usage: [69, 41, 90, 20], types: [69, 41, 90, 20], dial: [99, 149, 90, 20], alert: [99, 149, 90, 20] }}
        style={{ ...numberStyle, ...line(13, 400), textAlign: big > 0.4 ? "center" : "left", color: subtle }}
      >
        of 100 GB
      </Layer>
      <Layer
        boxes={{ bars: [191, 51, 108, 21], trend: [191, 51, 108, 21] }}
        style={{ ...line(13, 500), color: inChart ? cobalt : subtle, textAlign: "right" }}
      >
        {date.format(Date.UTC(2027, 0, 1 + Math.round(current)))}
      </Layer>
      {["Jan 1", "Feb 1", "Mar 1", "Apr 10"].map((text, i) => {
        const x = [16, 104, 185, 263][i]
        return (
          <Layer key={text} boxes={{ bars: [x, 202], trend: [x, 202] }} style={{ ...line(11, 400), color: subtle }}>
            {text}
          </Layer>
        )
      })}
    </>
  )
}
