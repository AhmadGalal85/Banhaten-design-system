/**
 * Banhaten seen from the air. The camera starts straight above the mark, so its eight tiles read as
 * the logo. Then it tilts, the tiles rise as towers around a square, and the city fills in around them.
 * Plain 2D canvas: every building is a prism, sorted back to front.
 */
type Vec = readonly [number, number]
type Paint = readonly [top: string, light: string, dark: string]
type Widget = "toggle" | "check" | "slider" | "avatar" | "bars" | "radio" | "button" | null
type Block = {
  x: number
  y: number
  /** Footprint corners around the centre. */
  plan: readonly Vec[]
  height: number
  /** 0 to 1: when it rises, counted out from the square. */
  order: number
  paint: Paint
  widget: Widget
  seed: number
  mark?: boolean
}

export type CityFrame = {
  time: number
  width: number
  height: number
  /** World units in the height of the frame. */
  span?: number
  /** 0 is the flat mark from above, 1 is the finished city. */
  built?: number
  /** Pointer in world-plane units from the middle of the frame, with its strength. */
  pointer?: readonly [x: number, y: number, strength: number]
  /** Where the square sits in the frame, as a share of width and height. */
  center?: readonly [number, number]
}

const EDGE = 6.615, CORNER = 4.96, DIAMOND = 3.31, PIXEL = 1.655
const LOT = 5.3, REACH = 13
const night = "#2b1150", street = "#3d1a6b", pavement = "#4b2380", water = "#1f43f0", ripple = "#5a78ff"
const paints: readonly Paint[] = [
  ["#ff8f6b", "#f2592f", "#a82c17"],
  ["#ffd9ab", "#fba65c", "#d56a2b"],
  ["#ffc2b4", "#ff8f86", "#cf4b55"],
  ["#8a5ad6", "#6a38bb", "#431c86"],
  ["#fff0da", "#ffd2a0", "#e79a63"],
]
const white: Paint = ["#ffffff", "#ffe6d6", "#f5a88a"]

const noise = (x: number, y: number) => {
  const value = Math.sin(x * 127.1 + y * 311.7) * 43758.5453
  return value - Math.floor(value)
}
const clamp = (value: number, from = 0, to = 1) => Math.min(to, Math.max(from, value))
const ease = (value: number) => { const t = clamp(value); return t * t * (3 - 2 * t) }
const settle = (value: number) => { const t = clamp(value); return t === 1 ? 1 : 1 - Math.pow(2, -9 * t) * Math.cos(t * 7.5) }
const square = (half: number): Vec[] => [[-half, -half], [half, -half], [half, half], [-half, half]]
const river = (y: number) => -31 + Math.sin(y * 0.045) * 7
const BANK = 8.5, BRIDGE = 13.2

const widgets: Widget[] = ["toggle", "check", "slider", "avatar", "bars", "radio", "button", null, null, null, null]

const city: Block[] = (() => {
  const blocks: Block[] = []
  for (const [sx, sy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
    blocks.push({ x: sx * CORNER, y: sy * CORNER, plan: square(PIXEL), height: 5, order: 0, paint: white, widget: null, seed: 1, mark: true })
  }
  for (const [x, y] of [[0, -EDGE], [EDGE, 0], [0, EDGE], [-EDGE, 0]]) {
    blocks.push({
      x, y, plan: [[0, -DIAMOND], [DIAMOND, 0], [0, DIAMOND], [-DIAMOND, 0]], height: 5, order: 0, paint: white, widget: null, seed: 2, mark: true,
    })
  }
  for (let i = -REACH; i <= REACH; i++) {
    for (let j = -REACH; j <= REACH; j++) {
      const x = i * LOT, y = j * LOT, far = Math.hypot(x, y)
      if (Math.max(Math.abs(x), Math.abs(y)) < 11 || far > REACH * LOT) continue
      if (Math.abs(x - river(y)) < BANK + 2.6 || Math.abs(y - BRIDGE) < 2) continue
      const seed = noise(i, j)
      if (seed < 0.07) continue
      const tall = Math.pow(noise(j + 9, i - 4), 2.4)
      blocks.push({
        x, y,
        plan: square(1.65 + noise(i + 3, j) * 0.55),
        // Nothing tall stands between the camera and the square.
        height: 1.6 + (tall * 19 * Math.exp(-far / 62) + noise(i, j + 5) * 2.4) * (far < 27 && x + y > 0 ? 0.3 : 1),
        order: 0.12 + (far / (REACH * LOT)) * 0.62 + seed * 0.08,
        paint: paints[Math.floor(noise(i - 7, j + 2) * paints.length)],
        widget: widgets[Math.floor(noise(i + 11, j + 13) * widgets.length)],
        seed,
      })
    }
  }
  return blocks
})()

const channel = (hex: string, at: number) => parseInt(hex.slice(at, at + 2), 16)
const blends = new Map<string, string>()
function blend(from: string, to: string, share: number) {
  const step = Math.round(clamp(share) * 24)
  const key = from + to + step
  let color = blends.get(key)
  if (!color) {
    const mixed = [1, 3, 5].map((at) => Math.round(channel(from, at) + (channel(to, at) - channel(from, at)) * step / 24))
    blends.set(key, color = `rgb(${mixed.join(" ")})`)
  }
  return color
}

/** Interface parts painted on the roofs, on a plate from -1 to 1. */
function drawWidget(ctx: CanvasRenderingContext2D, block: Block, time: number) {
  const on = Math.sin(time * 0.7 + block.seed * 40) > 0 ? 1 : 0
  const beat = ease((Math.abs(Math.sin(time * 0.7 + block.seed * 40)) - 0) * 5)
  const slide = on ? beat : 1 - beat
  const pill = (x: number, y: number, w: number, h: number, color: string) => {
    ctx.fillStyle = color
    ctx.beginPath()
    ctx.roundRect(x, y, w, h, Math.min(w, h) / 2)
    ctx.fill()
  }
  const disc = (x: number, y: number, r: number, color: string) => {
    ctx.fillStyle = color
    ctx.beginPath()
    ctx.arc(x, y, r, 0, 7)
    ctx.fill()
  }
  const dark = night
  if (block.widget === "toggle") {
    pill(-0.72, -0.4, 1.44, 0.8, blend("#b9a4dc", "#1f43f0", slide))
    disc(-0.32 + slide * 0.64, 0, 0.29, "#ffffff")
  } else if (block.widget === "check") {
    ctx.fillStyle = dark
    ctx.beginPath(); ctx.roundRect(-0.52, -0.52, 1.04, 1.04, 0.26); ctx.fill()
    ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 0.2
    ctx.beginPath(); ctx.moveTo(-0.26, 0.02); ctx.lineTo(-0.06, 0.22); ctx.lineTo(0.28, -0.18); ctx.stroke()
  } else if (block.widget === "slider") {
    pill(-0.8, -0.1, 1.6, 0.2, "#ffffff")
    const x = -0.45 + 0.9 * (0.5 + 0.5 * Math.sin(time * 0.5 + block.seed * 20))
    pill(-0.8, -0.1, x + 0.8, 0.2, dark)
    disc(x, 0, 0.27, dark)
  } else if (block.widget === "avatar") {
    disc(0, 0, 0.62, "#ffffff"); disc(0, -0.14, 0.22, dark)
    ctx.beginPath(); ctx.arc(0, 0.5, 0.36, Math.PI, 0); ctx.fill()
  } else if (block.widget === "bars") {
    for (let i = 0; i < 4; i++) {
      const h = 0.4 + 0.8 * Math.abs(Math.sin(time * 0.45 + block.seed * 9 + i * 1.3))
      ctx.fillStyle = i === 2 ? "#1f43f0" : dark
      ctx.fillRect(-0.66 + i * 0.36, 0.6 - h, 0.24, h)
    }
  } else if (block.widget === "radio") {
    disc(0, 0, 0.55, dark); disc(0, 0, 0.23, "#ffffff")
  } else if (block.widget === "button") {
    pill(-0.78, -0.36, 1.56, 0.72, dark)
    pill(-0.4, -0.07, 0.8, 0.14, "#ffffff")
  }
}

export function drawCity(ctx: CanvasRenderingContext2D, frame: CityFrame) {
  const { time, width, height, span = 58, built = 1, pointer = [0, 0, 0], center = [0.5, 0.5] } = frame
  const tilt = ease(built / 0.42)
  const yaw = tilt * (Math.PI / 4 + Math.sin(time * 0.13) * 0.09)
  const pitch = Math.PI / 2 - tilt * 0.86
  // Close in on the mark at first, so it reads as the logo, then pull back over the city.
  const scale = (height / span) * (1 + (1 - tilt) * 0.5)
  const cos = Math.cos(yaw), sin = Math.sin(yaw), flat = Math.sin(pitch), up = Math.cos(pitch)
  const ox = width * center[0], oy = height * center[1] + tilt * 9 * up * scale
  const sx = (x: number, y: number) => ox + (x * cos - y * sin) * scale
  const sy = (x: number, y: number, z: number) => oy + ((x * sin + y * cos) * flat - z * up) * scale
  const rise = ease((built - 0.2) / 0.3)

  ctx.setTransform(1, 0, 0, 1, 0, 0)
  ctx.fillStyle = "#f2592f"
  ctx.fillRect(0, 0, width, height)

  // The ground is one plane: pavements, the river and its ripples are drawn flat and tilted together.
  // Night opens out from the square and uncovers it.
  const ground = ease((built - 0.16) / 0.34)
  if (ground > 0) {
    ctx.save()
    if (ground < 1) {
      ctx.beginPath()
      ctx.arc(ox, oy, ground * Math.hypot(Math.max(ox, width - ox), Math.max(oy, height - oy)), 0, 7)
      ctx.clip()
    }
    ctx.fillStyle = street
    ctx.fillRect(0, 0, width, height)
    ctx.setTransform(cos * scale, sin * flat * scale, -sin * scale, cos * flat * scale, ox, oy)
    ctx.fillStyle = pavement
    ctx.beginPath()
    for (const block of city) if (!block.mark) ctx.rect(block.x - 2.3, block.y - 2.3, 4.6, 4.6)
    ctx.rect(-10.6, -10.6, 21.2, 21.2)
    ctx.fill()
    const end = REACH * LOT + 6
    ctx.lineCap = "butt"
    const flow = (offset: number) => {
      ctx.beginPath()
      for (let y = -end; y <= end; y += 3) ctx.lineTo(river(y) + offset, y)
    }
    ctx.strokeStyle = water; ctx.lineWidth = BANK * 2; flow(0); ctx.stroke()
    ctx.strokeStyle = ripple; ctx.lineWidth = 0.22; ctx.lineCap = "round"
    ;[-6, -3.4, -0.6, 2.4, 5.4].forEach((offset, index) => {
      ctx.setLineDash([2 + index % 3, 6.5 + index])
      ctx.lineDashOffset = -time * (0.9 + index * 0.12) - index * 4
      flow(offset); ctx.stroke()
    })
    ctx.restore()
  }

  type Drawn = { depth: number; draw: () => void }
  const queue: Drawn[] = []
  const prism = (x: number, y: number, plan: readonly Vec[], from: number, to: number, paint: Paint, block?: Block) => {
    const base = plan.map(([px, py]): [number, number, number] => [sx(x + px, y + py), sy(x + px, y + py, from), sy(x + px, y + py, to)])
    if (base.every(([bx]) => bx < -8) || base.every(([bx]) => bx > width + 8) || base.every(([, low]) => low < -8) || base.every(([, , high]) => high > height + 8)) return
    if (up > 0.01 && to > from) {
      for (let i = 0; i < plan.length; i++) {
        const [ax, ay] = plan[i], [bx, by] = plan[(i + 1) % plan.length]
        const length = Math.hypot(bx - ax, by - ay)
        // Outward normal, turned with the camera. Only sides that face it are drawn.
        const nx = (by - ay) / length, ny = -(bx - ax) / length
        if (nx * sin + ny * cos <= 0.01) continue
        const side = nx * cos - ny * sin
        const [x1, low1, high1] = base[i], [x2, low2, high2] = base[(i + 1) % base.length]
        ctx.fillStyle = blend(paint[2], paint[1], 0.5 - side * 0.72)
        ctx.beginPath()
        ctx.moveTo(x1, low1); ctx.lineTo(x2, low2); ctx.lineTo(x2, high2); ctx.lineTo(x1, high1)
        ctx.closePath(); ctx.fill()
        if (block && to - from > 3.4) {
          // Floors of windows. The pen is skewed with the wall, so every window leans correctly.
          const wide = length * scale, tall = (to - from) * up * scale
          ctx.save()
          ctx.transform((x2 - x1) / wide, (low2 - low1) / wide, 0, 1, x1, high1)
          const pane = wide / (length > 4 ? 9 : 7), floor = 1.5 * up * scale
          ctx.setLineDash([pane, pane])
          ctx.lineWidth = floor * 0.46
          ctx.strokeStyle = block.mark ? "#f2592f" : block.seed > 0.55 ? "#ffe08a" : paint[side > 0 ? 1 : 2]
          ctx.beginPath()
          for (let y = floor * 0.95; y < tall - floor * 0.5; y += floor) { ctx.moveTo(pane, y); ctx.lineTo(wide - pane * 0.5, y) }
          ctx.stroke()
          ctx.restore()
        }
      }
    }
    ctx.fillStyle = paint[0]
    ctx.beginPath()
    base.forEach(([px, , top], i) => (i ? ctx.lineTo(px, top) : ctx.moveTo(px, top)))
    ctx.closePath(); ctx.fill()
    if (block?.widget) {
      const half = Math.abs(plan[0][0])
      ctx.save()
      ctx.transform(cos * scale * half, sin * flat * scale * half, -sin * scale * half, cos * flat * scale * half, sx(x, y), sy(x, y, to))
      drawWidget(ctx, block, time)
      ctx.restore()
    }
  }

  for (const block of city) {
    const grown = block.mark ? rise : settle((built - 0.24 - block.order * 0.62) / 0.26)
    if (grown <= 0 && !block.mark) continue
    const depth = block.x * sin + block.y * cos
    const near = pointer[2] * Math.exp(-(Math.pow(sx(block.x, block.y) - ox - pointer[0] * scale, 2) + Math.pow(depth * flat - pointer[1], 2) * scale * scale) / (90 * scale * scale))
    const sway = block.mark ? 0 : Math.sin(time * 0.6 + block.seed * 30) * 0.35
    const top = Math.max(0, (block.height + sway) * grown + near * (block.mark ? 0 : 7))
    queue.push({ depth, draw: () => prism(block.x, block.y, block.plan, 0, top, block.paint, block) })
  }

  // The railway came to Banha before it came to most of the country, so a train always crosses the bridge.
  if (ground === 1) {
    const deck: Paint = ["#ffd9ab", "#fba65c", "#d56a2b"], car: Paint = ["#ffffff", "#ffe6d6", "#f5a88a"]
    for (let i = 0; i < 8; i++) {
      const x = river(BRIDGE) - 11 + i * 3.15
      queue.push({ depth: x * sin + BRIDGE * cos - 3, draw: () => prism(x, BRIDGE, [[-1.6, -1], [1.6, -1], [1.6, 1], [-1.6, 1]], i % 2 ? 0 : 1.2, 1.9, deck) })
    }
    const start = -75 + ((time * 7) % 190)
    for (let i = 0; i < 6; i++) {
      const x = start - i * 3.5
      if (Math.abs(x) > REACH * LOT + 4) continue
      queue.push({ depth: x * sin + (BRIDGE + 0.6) * cos, draw: () => prism(x, BRIDGE, [[-1.55, -0.62], [1.55, -0.62], [1.55, 0.62], [-1.55, 0.62]], 1.9, 3.5, car) })
    }
    for (let i = 0; i < 5; i++) {
      const y = ((i * 29 + time * (1.1 + i * 0.13)) % 128) - 64
      if (Math.abs(y - BRIDGE) < 5) continue
      const x = river(y) + (i % 2 ? 3 : -3)
      queue.push({
        depth: x * sin + y * cos,
        draw: () => {
          const px = sx(x, y), py = sy(x, y, 0), u = scale
          ctx.fillStyle = "#a82c17"
          ctx.beginPath(); ctx.ellipse(px, py, 1.5 * u, 0.5 * u, 0.35, 0, 7); ctx.fill()
          ctx.fillStyle = "#ffffff"
          ctx.beginPath(); ctx.moveTo(px - 0.5 * u, py - 0.4 * u); ctx.lineTo(px + 1.5 * u, py - 0.5 * u); ctx.quadraticCurveTo(px + 1.4 * u, py - 2.8 * u, px + 0.1 * u, py - 5 * u); ctx.closePath(); ctx.fill()
        },
      })
    }
  }
  queue.sort((a, b) => a.depth - b.depth)
  for (const { draw } of queue) draw()
}
