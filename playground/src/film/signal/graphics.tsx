import { useLayoutEffect, useRef } from "react"
import counts from "../../app/page-example-counts.json"
import { ease, mono, out, unit } from "../ping/motion"
import { blue, cyan, ember, ink, list, milk, type Moment } from "./kit"

type Pen = CanvasRenderingContext2D
const { PI, cos, sin, abs, sqrt } = Math
const tau = 2 * PI
const series = Object.entries(counts)
const total = Object.values(counts).reduce((sum, n) => sum + n, 0)

function dot(c: Pen, x: number, y: number, r: number) {
  c.moveTo(x + r, y)
  c.arc(x, y, r, 0, tau)
}
function disc(c: Pen, x: number, y: number, r: number, colour: string | CanvasGradient) {
  c.fillStyle = colour
  c.beginPath()
  dot(c, x, y, r)
  c.fill()
}
function label(c: Pen, text: string, x: number, y: number, colour: string, size = 24) {
  c.fillStyle = colour
  c.font = `500 ${size}px ${mono}`
  c.fillText(text, x, y)
}

// Each line follows the same four-fold symmetry as the petals in the mark.
function contour(c: Pen, { p, t }: Moment) {
  c.rotate(t * 0.28)
  for (let n = 0; n < 58; n++) {
    const r = 95 + (n + p * 1.8) * 23
    c.beginPath()
    for (let j = 0; j <= 300; j++) {
      const a = (tau * j) / 300
      const s = r * (1 + 0.16 * cos(4 * a - r * 0.004 + p * 0.45) + 0.04 * cos(8 * a + r * 0.009))
      c.lineTo(s * cos(a), s * sin(a))
    }
    c.closePath()
    c.strokeStyle = n % 9 === 1 ? cyan : "#ffffff"
    c.lineWidth = 2 + 12 * (0.5 + 0.5 * sin(n * 0.24 - t * 4))
    c.stroke()
  }
}

// Two offset screens give the printed border a broken edge.
function band(c: Pen, { p, reprise }: Moment) {
  for (const top of [false, true]) {
    c.fillStyle = top ? ink : blue
    c.beginPath()
    for (let x = -990; x < 990; x += 19) {
      const edge = (top ? -229 : 210) + sin(0.004 * x + p * 1.22) * 86 + (reprise ? 60 : -47) * sin(x * 0.007 - p * 2)
      for (let y = -570; y < 590; y += 19) {
        const r = 14 * unit(edge - y, -141, 282)
        if (r > 0.35) dot(c, x, y, r)
      }
    }
    c.fill()
  }
}

function matrix(c: Pen, { p, reprise }: Moment) {
  for (let i = -64; i <= 64; i++) {
    for (let j = -36; j <= 36; j++) {
      const r = Math.hypot(i, j)
      if (r < 5.4) continue
      const v = 0.5 + 0.5 * cos(0.38 * r - 4 * p + (reprise ? j * 0.1 : i * 0.16))
      const strength = unit(r, 5, 9) * (0.12 + 0.88 * v * v)
      disc(c, 15 * i, 15 * j, 5.78, `hsl(${229 - 43 * v} 100% ${6 + strength * 61}%)`)
    }
  }
}

function globe(c: Pen, { p }: Moment) {
  const radius = 451 + p * 44
  c.rotate(-0.34)
  for (let j = 0; j < 4; j++) {
    const depth = j % 2 ? 1 : -1
    c.beginPath()
    for (let n = 1; n < 85; n++) {
      const b = (PI * n) / 85
      const k = Math.round(170 * sin(b))
      for (let l = 0; l < k; l++) {
        const a = (tau * l) / k + p * 0.6
        const x = sin(b) * cos(a),
          y = cos(b),
          z = sin(b) * sin(a)
        if (z * depth < 0 || x * x + y * y < 0.034) continue
        const coast =
          sin(8 * x + 4 * y) + cos(13 * y - 3 * z) + 0.54 * sin(21 * x + 20 * z + 3 * y) + 0.22 * cos(64 * x - 20 * y)
        if (coast > 0.5 !== j >= 2) continue
        dot(c, radius * x, radius * y, (j >= 2 ? 3.9 : 2) * (0.56 + abs(z) * 0.44))
      }
    }
    c.fillStyle = ["#15224a", "#3656ab", "#223677", "#6adaff"][j]
    c.fill()
  }
  c.strokeStyle = "#7386da8c"
  c.lineWidth = 1.5
  for (const angle of [-0.08, 0.28]) {
    c.beginPath()
    c.ellipse(0, 0, radius * 1.55, radius * 0.35, angle, 0, tau)
    c.stroke()
  }
  disc(
    c,
    radius * 1.55 * cos(0.28) * cos(p * 0.8) - radius * 0.35 * sin(0.28) * sin(p * 0.8),
    radius * 0.35 * cos(0.28) * sin(p * 0.8) + radius * 1.55 * sin(0.28) * cos(p * 0.8),
    10,
    ember
  )
}

// Rotate eight bevelled glass lozenges in perspective. Each facet reflects a
// different part of the same strip light as its normal turns through the light.
function glass(c: Pen, { p, reprise }: Moment) {
  type Vertex = [number, number, number]
  const facets: { d: number; v: Vertex[]; light: number; face: number }[] = []
  for (let i = 0; i < 8; i++) {
    const a = (tau * i) / 8 + p * 0.4 + (reprise ? 0.4 : 0)
    const b = a * 2 + p * 1.4
    const tilt = 0.55 * sin(a) + 0.28,
      r = 487 + 65 * cos(a * 2)
    const rings = [
      [-74, 0.66],
      [-42, 1],
      [42, 1],
      [74, 0.66],
    ].map(([z, scale]) =>
      list(4).map((j): Vertex => {
        const x0 = scale * 183 * cos((j * PI) / 2),
          y0 = scale * 136 * sin((j * PI) / 2)
        const x = r + x0 * cos(tilt) + z * sin(tilt)
        const z0 = z * cos(tilt) - x0 * sin(tilt)
        const y = y0 * cos(b) - z0 * sin(b)
        const w = z0 * cos(b) + y0 * sin(b) + sin(a) * 365
        const m = 1480 / (1480 - w)
        return [(x * cos(a) - y * sin(a)) * m, (x * sin(a) + y * cos(a)) * m, w]
      })
    )
    const add = (v: Vertex[], face: number) => {
      const [[x, y, z], [u, v0, w], [e, f, g]] = v
      const nx = (v0 - y) * (g - z) - (w - z) * (f - y)
      const ny = (w - z) * (e - x) - (u - x) * (g - z)
      const nz = (u - x) * (f - y) - (v0 - y) * (e - x)
      const light = abs((nx * 0.37 + ny * 0.6 + nz * 0.71) / Math.hypot(nx, ny, nz))
      facets.push({ v, d: v.reduce((s, q) => s + q[2], 0) / 4, light, face })
    }
    add(rings[0], 0)
    add(rings[3], 0)
    for (let j = 0; j < 4; j++)
      for (let k = 0; k < 3; k++) {
        const l = (j + 1) % 4
        add([rings[k][j], rings[k][l], rings[k + 1][l], rings[k + 1][j]], k === 1 ? 2 : 1)
      }
  }
  facets.sort((a, b) => a.d - b.d)
  for (const { v, light, face } of facets) {
    c.beginPath()
    for (const [x, y] of v) c.lineTo(x, y)
    c.closePath()
    const gradient = c.createLinearGradient(v[0][0], v[0][1], v[2][0], v[2][1])
    const strip = unit(light, 0.55, 0.42)
    gradient.addColorStop(0, face === 1 ? "#c6edff" : "#092987")
    gradient.addColorStop(0.16, `hsl(${226 - 30 * strip} 100% ${27 + strip * 53}%)`)
    gradient.addColorStop(
      0.25 + strip * 0.42,
      `hsl(${231 - 20 * light} 100% ${(face === 2 ? 17 : 26) + light ** 4 * 69}%)`
    )
    gradient.addColorStop(0.85, face === 0 ? blue : "#0823bd")
    gradient.addColorStop(1, face === 1 ? "white" : "#599afd")
    c.fillStyle = gradient
    c.fill()
    c.strokeStyle = light > 0.84 ? "white" : "#89cbffaa"
    c.lineWidth = 1.6
    c.stroke()
  }
}

function record(c: Pen, { p, reprise }: Moment) {
  const r = 729
  disc(c, 0, 0, r, "#08090f")
  const glow = c.createConicGradient(-0.7 + 0.035 * sin(p * 3), 0, 0)
  for (let i = 0; i < 2; i++)
    for (const [s, col] of [
      [0, "#121318"],
      [0.27, "#252530"],
      [0.42, "#111217"],
      [0.55, "#454752"],
      [0.64, "#8a8b97"],
      [0.73, "#363840"],
      [0.88, "#101017"],
      [1, "#121318"],
    ] as const)
      glow.addColorStop((s + i) / 2, col)
  disc(c, 0, 0, r - 8, glow)
  for (let j = 214; j < 715; j += 3.1) {
    c.beginPath()
    c.arc(0, 0, j, 0, tau)
    c.strokeStyle = j % 96 < 9 ? "#030308bd" : "#0407137f"
    c.lineWidth = j % 96 < 9 ? 2.5 : 1.55
    c.stroke()
  }
  disc(c, 0, 0, 212, reprise ? ember : blue)
  c.rotate(-0.42 + p * 1.15 + (reprise ? 2 : 0))
  c.strokeStyle = "#ffffff8a"
  c.lineWidth = 1
  c.beginPath()
  c.arc(0, 0, 186, 0, tau)
  c.arc(0, 0, 109, 0, tau)
  c.stroke()
  const letters = "BANHATEN   •   SIGNAL   •   SIDE A   •   33⅓ RPM   •   "
  c.textAlign = "center"
  for (let i = 0; i < letters.length; i++) {
    label(c, letters[i], 0, -141, "white", 21)
    c.rotate(tau / letters.length)
  }
}

function pulse(c: Pen, { p }: Moment) {
  const n = series.length
  c.rotate(-PI / 2)
  for (let j = 0; j < n; j++) {
    const r = 175 + series[j][1] * 13 * out(p + 0.36 - (j / n) * 0.3, 0, 0.8)
    c.fillStyle = j % 12 === 0 ? ember : cyan
    c.fillRect(157, -3, r - 157, 6)
    c.fillStyle = "#4683bb"
    c.fillRect(477, -1, j % 8 ? 11 : 33, 2)
    c.rotate(tau / n)
  }
}

function plot(c: Pen, { p, reprise }: Moment) {
  const a = reprise ? "#a5f587" : blue
  const fg = reprise ? milk : ink
  label(c, "Component examples", -815, -352, fg, 31)
  c.font = '500 96px "Geist Sans", Inter'
  c.fillText(String(total), -820, -251)
  c.textAlign = "right"
  label(c, "A — Z", 814, -352, fg, 27)
  const x = (i: number) => -803 + (1606 * i) / (series.length - 1)
  for (let j = 0; j <= 5; j++) {
    c.fillStyle = reprise ? "#ffffff23" : "#11131821"
    c.fillRect(-814, 355 - 111 * j, 1628, 1.6)
    label(c, String(j * 6), -845, 362 - 111 * j, fg, 20)
  }
  series.forEach(([name, n], i) => {
    const h = n * 18.5 * (0.71 + 0.29 * out(p + 0.25 - (i / series.length) * 0.35, 0, 0.65))
    const lit = Math.abs(i - (p * 0.44 + 0.34) * series.length) < 3
    c.fillStyle = lit ? ember : a
    if (reprise) {
      for (let j = 0; j < Math.round(h / 15); j++) c.fillRect(x(i) - 5, 343 - j * 15, 10, 10)
    } else {
      c.beginPath()
      c.roundRect(x(i) - 5.5, 355 - h, 11, h, [6, 6, 0, 0])
      c.fill()
    }
    if (i % 19 === 0) {
      c.textAlign = "center"
      label(c, name, x(i), 411, fg, 21)
    }
  })
  disc(c, 0, 0, 98, reprise ? milk : ink)
}

// Pack real example totals into four rectangles, leaving room for the symbol.
function map(c: Pen, { p }: Moment) {
  const palette = ["#1d4fe5", "#367afb", "#4990fa", "#0a329f", "#1544bb", "#10265b", "#133277", "#0a1842"]
  const sorted = [...series].sort((a, b) => b[1] - a[1])
  function split(items: typeof series, x: number, y: number, w: number, h: number) {
    const sum = items.reduce((s, o) => s + o[1], 0)
    if (items.length > 1) {
      let n = 0,
        idx = 0
      while (n < sum / 2) n += items[idx++][1]
      const f = n / sum
      if (w > h) {
        split(items.slice(0, idx), x, y, w * f, h)
        split(items.slice(idx), x + w * f, y, w * (1 - f), h)
      } else {
        split(items.slice(0, idx), x, y, w, h * f)
        split(items.slice(idx), x, y + h * f, w, h * (1 - f))
      }
      return
    }
    const [name, num] = items[0]
    const distance = Math.hypot(x + w / 2, y + h / 2)
    const peak = Math.abs(distance - p * 1250) < 114
    c.fillStyle = peak ? cyan : palette[(num + name.length) % palette.length]
    c.fillRect(x + 2, y + 2, w - 4, h - 4)
    c.textAlign = "center"
    const fg = peak ? ink : milk
    if (w > 100 && name.length * 10 < w - 12 && h > 86) label(c, name, x + w / 2, y + h / 2 - 10, fg, 16)
    if (w > 54 && h > 46)
      label(
        c,
        String(num),
        x + w / 2,
        y + h / 2 + (w > 100 && name.length * 10 < w - 12 && h > 86 ? 25 : 8),
        fg,
        Math.min(32, h * 0.34)
      )
  }
  for (let j = 0; j < 4; j++) {
    const side = j % 2 === 0
    // Each of the two narrow central strips takes about 5% of the total.
    const group = sorted.filter((_, i) => (i % 20 === 4 ? 1 : i % 20 === 15 ? 3 : 2 * (i % 2)) === j)
    split(group, [-960, -110, 110, -110][j], [-540, -540, -540, 110][j], side ? 850 : 220, side ? 1080 : 430)
  }
}

// Two opposing particle jets converge on a single vanishing point.
function stream(c: Pen, { p }: Moment) {
  const seed = (i: number) => {
    const s = sin(i * 172.31) * 64623.854
    return s - Math.floor(s)
  }
  const collapse = 1 - ease(p, 0.63, 0.37)
  const points = []
  for (let i = 0; i < 2450; i++) {
    const u = (seed(i + 5) + 2 - p * 0.54) % 1
    const a = seed(i + 17) * tau + p * 1.7 + u * 3
    const side = i % 2 ? -1 : 1
    const radius = (0.11 + u ** 1.9) * (0.14 + 0.86 * sqrt(seed(i + 142)))
    const z = radius * sin(a)
    const depth = 1 / (1 - z * 0.48)
    const x = (105 + 1160 * u) * depth * side
    const y = radius * cos(a) * 600 * depth
    const r = (1.8 + seed(i + 97) ** 3 * 16) * (0.25 + u) * depth
    const col = [blue, blue, ink, cyan, "#a1afff", ember, "#ffc540", "#1539a1"][Math.floor(seed(i + 119) * 8)]
    points.push({ x, y, z, r, col })
  }
  points.sort((a, b) => a.z - b.z)
  for (const { x, y, r, col } of points) {
    const m = unit(abs(x) * collapse, 76, 68)
    if (m > 0) disc(c, x * collapse, y * collapse, r * m, col)
  }
}

type Drawing = (pen: Pen, moment: Moment) => void
const drawings: Partial<Record<string, Drawing>> = { contour, band, matrix, globe, glass, record, pulse, plot, map, stream }
export function Graphic(props: Moment) {
  const ref = useRef<HTMLCanvasElement>(null)
  const draw = drawings[props.id]
  useLayoutEffect(() => {
    if (!draw) return
    const c = ref.current!.getContext("2d")!
    c.clearRect(0, 0, 1920, 1080)
    c.save()
    c.translate(960, 540)
    draw(c, props)
    c.restore()
  }, [draw, props])
  return draw ? <canvas width={1920} height={1080} ref={ref} /> : null
}
