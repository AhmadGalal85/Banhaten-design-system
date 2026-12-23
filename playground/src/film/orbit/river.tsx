import { useLayoutEffect, useMemo, useRef } from "react"
import { ease, mix, out, unit } from "../ping/motion"

const { PI, sin, cos, abs } = Math
const W = 1920,
  H = 1080,
  water = 709
const noise = (i: number) => {
  const n = 18349.217 * sin(i * 314.153 + 27)
  return n - Math.floor(n)
}

function paint(ctx: CanvasRenderingContext2D, skyline: OffscreenCanvas, t: number) {
  function polygon(path: number[][], fill: string) {
    ctx.beginPath()
    for (const [x, y] of path) ctx.lineTo(x, y)
    ctx.closePath()
    ctx.fillStyle = fill
    ctx.fill()
  }
  function circle(x: number, y: number, r: number, fill: string) {
    ctx.fillStyle = fill
    ctx.beginPath()
    ctx.arc(x, y, r, 0, 2 * PI)
    ctx.fill()
  }
  const dusk = unit(t, 13.5, 2)
  const sky = ctx.createLinearGradient(0, 0, 0, water)
  sky.addColorStop(0, "#0b135d")
  sky.addColorStop(0.27, "#2c4ec7")
  sky.addColorStop(0.51, "#9572d8")
  sky.addColorStop(0.73, "#fc7769")
  sky.addColorStop(1, "#ffb14d")
  ctx.fillStyle = sky
  ctx.fillRect(0, 0, W, water)
  const halo = ctx.createRadialGradient(960, 540, 140, 960, 540, 750)
  halo.addColorStop(0, "#fffab68f")
  halo.addColorStop(0.41, "#ff8a561f")
  halo.addColorStop(1, "#ed597a00")
  ctx.fillStyle = halo
  ctx.fillRect(0, 0, W, water)
  for (let i = 1; i < 410; i++) {
    const x = noise(i) * W,
      y = noise(i + 987) * 416
    ctx.globalAlpha = (0.58 + 0.33 * sin(i + t * 3)) * (1 - y / 465)
    const r = 0.45 + 1.64 * noise(i + 433)
    circle(x, y, r, "white")
    if (i % 29 === 0) {
      ctx.fillRect(x - 0.8, y - r * 5, 1.6, r * 10)
      ctx.fillRect(x - r * 4, y - 0.8, r * 8, 1.6)
    }
  }
  // Long fragments of cloud catch the last light above the banks.
  for (let i = 1; i < 65; i++) {
    const x = noise(i * 2) * W - 120 + 55 * dusk,
      y = noise(i + 566) * 310 + 265
    ctx.globalAlpha = noise(i) * 0.28
    ctx.fillStyle = "#ffb9b5"
    ctx.beginPath()
    ctx.ellipse(x, y, noise(i + 83) * 165, noise(i + 9) * 5, 0, 0, PI * 2)
    ctx.fill()
  }
  ctx.globalAlpha = 1
  const sun = 157 + 48 * out(t, 13.5, 1.7)
  circle(960, 540, sun, "#fff3ad")
  // The horizon splits into progressively darker banks with different parallax.
  for (let layer = 0; layer < 3; layer++) {
    const path = [[0, water]]
    for (let x = -140; x < W + 145; x += 12) {
      const u = x + (x - 960) * 0.095 * dusk * (1 + 0.35 * layer)
      const y =
        654 +
        layer * 33 -
        abs((u - 960) / 960) * (190 - layer * 41) +
        sin(u * 0.012 + layer) * 22 +
        sin(u * 0.028 + 13 * layer) * 9 +
        noise(x + 353) * 7
      path.push([x, y])
    }
    polygon([...path, [W, water]], ["#bf536e", "#763974", "#412774"][layer])
  }
  function town(side: number) {
    ctx.save()
    ctx.translate(side === 1 ? -67 * dusk : W + 67 * dusk, 0)
    ctx.scale(side, 1)
    const indigo = "#191953"
    for (let i = 0; i < 32; i++) {
      const x = i * 25,
        n = i + side * 73
      const y = water - (820 - x) * (0.08 + 0.17 * noise(n))
      ctx.fillStyle = indigo
      ctx.fillRect(x, y, 42, water - y)
      if (i % 6 === 0) circle(x + 16, y, 15, indigo)
      for (let f = 0; f < 4; f++) {
        if (noise(f + n - 6) > 0.5 && y + f * 15 < water - 22) {
          ctx.fillStyle = "#ffad65"
          ctx.fillRect(x + 7, y + f * 15 + 10, 4, 7)
        }
      }
    }
    if (side === 1) {
      const minaret = (x: number, y: number) => {
        polygon(
          [
            [x - 12, 658],
            [x - 8, y + 60],
            [x + 8, y + 60],
            [x + 12, 658],
          ],
          indigo
        )
        ctx.fillRect(x - 16, y + 90, 32, 9)
        ctx.fillRect(x - 12, y + 56, 24, 6)
        polygon(
          [
            [x - 8, y + 56],
            [x, y],
            [x + 8, y + 56],
          ],
          indigo
        )
        circle(x, y, 3, indigo)
      }
      minaret(292, 330)
      minaret(501, 397)
      circle(398, 545, 62, indigo)
      polygon(
        [
          [320, 545],
          [473, 545],
          [480, 687],
          [310, 687],
        ],
        indigo
      )
      polygon(
        [
          [388, 490],
          [398, 441],
          [408, 490],
        ],
        indigo
      )
      circle(398, 458, 7, indigo)
      for (let i = 0; i < 6; i++) {
        ctx.fillStyle = "#ff8662"
        ctx.fillRect(342 + i * 21, 554, 6, 13)
        circle(345 + i * 21, 554, 3, "#ff8662")
      }
    }
    const palm = (x: number, y: number, k: number) => {
      ctx.save()
      ctx.translate(x, y)
      ctx.scale(k, k)
      polygon(
        [
          [0, 0],
          [26, 114],
          [36, 312],
          [10, 322],
          [9, 120],
          [-7, 0],
        ],
        "#0b1040"
      )
      for (let i = 0; i < 10; i++) {
        const dx = (i < 5 ? -1 : 1) * (50 + noise(i + 25) * 114)
        const dy = -65 + (i % 5) * 53
        ctx.beginPath()
        ctx.moveTo(0, 5)
        ctx.quadraticCurveTo(dx * 0.68, dy - 128, dx, dy)
        for (let j = 10; j > 0; j--) {
          const u = j / 11
          const h = (dy - 112) * 2 * u * (1 - u) + dy * u * u
          ctx.lineTo(u * dx, h + 26 * sin(u * PI))
          ctx.lineTo(u * dx, h - 4)
        }
        ctx.fill()
      }
      ctx.restore()
    }
    palm(103, 287, 1.44)
    palm(201, 465, 0.91)
    if (side < 0) {
      palm(375, 421, 1)
      palm(441, 532, 0.65)
    }
    polygon(
      [
        [-50, 513],
        [145, 606],
        [312, 673],
        [552, 693],
        [743, water],
        [-50, water],
      ],
      "#090e38"
    )
    ctx.restore()
  }
  town(1)
  town(-1)
  // Reflect the drawn skyline on strips of water. Short distant waves stretch
  // toward the viewer, with independent ripples in the reflected sun.
  skyline.getContext("2d")!.drawImage(ctx.canvas, 0, 0)
  for (let y = water; y < H; y += 3) {
    const p = (y - water) / (H - water)
    const z = Math.sqrt(p)
    const shift = (sin(y * 0.49 - t * 4) + sin(y * 0.155 + t * 3) + sin(y * 0.07 - t * 2.7)) * (3 + 24 * z)
    const width = W * (1.01 + p * 0.14)
    ctx.drawImage(skyline, 0, water - 4 - 535 * p, W, 3, (W - width) / 2 + shift, y, width, 3)
    ctx.fillStyle = `rgba(29,22,109,${0.14 + p * 0.52})`
    ctx.fillRect(0, y, W, 3)
    ctx.fillStyle = `rgba(10,14,72,${0.19 + 0.14 * sin(y * 0.83 + t * 4)})`
    ctx.fillRect(0, y, W, 1 + p)
    for (let k = 0; k < 6; k++) {
      const x = 960 + shift * 0.85 + (noise(y * 17 + k) - 0.5) * (520 - 303 * p)
      ctx.globalAlpha = (0.5 + 0.44 * sin(y * 7 + k + t * 4)) * (1 - 0.64 * p)
      ctx.fillStyle = "#fff2a6"
      ctx.fillRect(x, y, (12 + 26 * noise(y + k)) * (1 + p), 2 + 1.5 * p)
    }
    ctx.globalAlpha = 1
  }
  const x = 1340 - 128 * dusk,
    y = 842 + 4 * sin(t * 4)
  const coal = "#100e39"
  polygon(
    [
      [x - 106, y],
      [x + 120, y - 6],
      [x + 70, y + 20],
      [x - 77, y + 19],
    ],
    coal
  )
  polygon(
    [
      [x - 114, y - 211],
      [x + 60, y - 26],
      [x + 102, y - 14],
    ],
    "#ffc58e"
  )
  polygon(
    [
      [x - 114, y - 211],
      [x - 48, y - 19],
      [x + 55, y - 28],
    ],
    "#ffe2ad"
  )
  polygon(
    [
      [x - 120, y - 221],
      [x + 109, y - 9],
      [x + 96, y - 12],
      [x - 120, y - 215],
    ],
    coal
  )
  ctx.fillStyle = coal
  ctx.fillRect(x + 15, y - 105, 5, 110)
  for (let i = 1; i < 14; i++) {
    ctx.globalAlpha = 1 - i / 14
    ctx.fillRect(x - 76 + 21 * sin(i + t * 3), y + 18 + 5 * i, 150 - i * 4, 4)
  }
  ctx.globalAlpha = 1
}

export function River({ t }: { t: number }) {
  const ref = useRef<HTMLCanvasElement>(null)
  const skyline = useMemo(() => new OffscreenCanvas(W, water), [])
  useLayoutEffect(() => {
    const ctx = ref.current!.getContext("2d")!
    paint(ctx, skyline, t)
  }, [t, skyline])
  const enter = ease(t, 13.5, 0.77)
  return (
    <canvas
      width={W}
      height={H}
      ref={ref}
      style={{ width: "100%", height: "100%", transform: `scale(${mix(1.17, 1, enter)})` }}
    />
  )
}
