/**
 * The camera looks at a flat sheet. A pose names the point it looks at in card pixels, how many
 * screen pixels one card pixel takes there (z), and how far the sheet tips (tilt) and turns (turn).
 */
export type Pose = { x: number; y: number; z: number; tilt: number; turn: number }
type Shot = { at: number; blend: number; from: Pose; to: Pose }

export const WIDTH = 1920
export const HEIGHT = 1080
export const DURATION = 25
/** Distance from the lens to the sheet, in screen pixels. */
export const LENS = 2300
/** Card pixels the sheet covers. Guides fade out before they reach the edge. */
export const BOUNDS = { left: -330, top: -230, right: 650, bottom: 574 }

const pose = (x: number, y: number, z: number, tilt = 0, turn = 0): Pose => ({ x, y, z, tilt, turn })
const wide = pose(160, 172, 2.36)

/** Each shot drifts from one pose to another and blends into the next over `blend` seconds. */
const shots: Shot[] = [
  { at: 0, blend: 0, from: wide, to: wide },
  { at: 1.75, blend: 1.35, from: pose(13, 9.5, 21), to: pose(14, 10.5, 24) },
  { at: 4.85, blend: 1.25, from: pose(34, 25, 11.5, 38, -20), to: pose(84, 31, 9.6, 46, -30) },
  { at: 8, blend: 1.1, from: pose(252, 34, 9.4, 44, 26), to: pose(263, 35, 10.6, 40, 17) },
  { at: 10.05, blend: 1.15, from: pose(66, 82, 8.8, 40, -13), to: pose(104, 92, 7.6, 41, -25) },
  { at: 13.75, blend: 1.2, from: pose(96, 168, 6.8, 43, 26), to: pose(208, 217, 7.4, 41, 18) },
  { at: 16.95, blend: 1.15, from: pose(58, 293, 7.6, 42, -27), to: pose(104, 298, 7.3, 41, -23) },
  { at: 18.35, blend: 1.1, from: pose(196, 300, 7.2, 41, -19), to: pose(224, 304, 7, 38, -12) },
  { at: 19.75, blend: 1.55, from: wide, to: wide },
]
const ends = shots.map((shot, i) => i + 1 < shots.length ? shots[i + 1].at + shots[i + 1].blend : DURATION)

export const unit = (t: number, start = 0, length = 1) => Math.max(0, Math.min(1, (t - start) / length))
export const mix = (a: number, b: number, p: number) => a + (b - a) * p
export function ease(t: number, start: number, length: number) {
  const p = unit(t, start, length)
  return p * p * p * (p * (p * 6 - 15) + 10)
}
export const out = (t: number, start: number, length: number) => 1 - (1 - unit(t, start, length)) ** 4

function blend(a: Pose, b: Pose, p: number): Pose {
  const z = Math.exp(mix(Math.log(a.z), Math.log(b.z), p))
  // On a long zoom, move by the change in visible width so the target stays in frame.
  const ratio = Math.abs(Math.log(b.z / a.z))
  const zoomed = ratio > 1 ? 1 - (1 / z - 1 / b.z) / (1 / a.z - 1 / b.z) : p
  return {
    x: mix(a.x, b.x, zoomed), y: mix(a.y, b.y, zoomed), z,
    tilt: mix(a.tilt, b.tilt, p), turn: mix(a.turn, b.turn, p),
  }
}

export function cameraAt(t: number): Pose {
  let result = shots[0].from
  shots.forEach((shot, i) => {
    if (t < shot.at) return
    const here = blend(shot.from, shot.to, unit(t, shot.at, ends[i] - shot.at))
    result = shot.blend ? blend(result, here, ease(t, shot.at, shot.blend)) : here
  })
  return result
}

/** Row-major matrix from sheet offsets (card pixels from the pose's point) to the screen, centre origin. */
export function matrix({ z, tilt, turn }: Pose) {
  const rad = Math.PI / 180
  const [ct, st] = [Math.cos(tilt * rad), Math.sin(tilt * rad)]
  const [cr, sr] = [Math.cos(turn * rad), Math.sin(turn * rad)]
  // Turn in the plane, then tip the top edge away from the lens.
  const a = [cr * z, sr * ct * z, sr * st * z]
  const b = [-sr * z, cr * ct * z, cr * st * z]
  return [LENS * a[0], LENS * b[0], 0, LENS * a[1], LENS * b[1], 0, -a[2], -b[2], LENS]
}

export function invert(m: number[]) {
  const [a, b, c, d, e, f, g, h, i] = m
  const A = e * i - f * h, B = f * g - d * i, C = d * h - e * g
  const det = a * A + b * B + c * C
  return [A, c * h - b * i, b * f - c * e, B, a * i - c * g, c * d - a * f, C, b * g - a * h, a * e - b * d].map(v => v / det)
}

/** The part of the sheet this frame can see, with a margin for blur, and the scale to draw it at. */
export function visible(pose: Pose, limit: number) {
  const m = invert(matrix(pose))
  let [left, top, right, bottom] = [Infinity, Infinity, -Infinity, -Infinity]
  const [w, h] = [WIDTH / 2 + 50, HEIGHT / 2 + 50]
  for (let i = 0; i <= 8; i++) for (const [x, y] of [[mix(-w, w, i / 8), -h], [mix(-w, w, i / 8), h], [-w, mix(-h, h, i / 8)], [w, mix(-h, h, i / 8)]]) {
    const k = m[6] * x + m[7] * y + m[8]
    // Past the horizon the sheet goes on forever, so take everything it has.
    if (k <= 0) return fit(BOUNDS.left, BOUNDS.top, BOUNDS.right, BOUNDS.bottom, pose.z, limit)
    const u = pose.x + (m[0] * x + m[1] * y + m[2]) / k
    const v = pose.y + (m[3] * x + m[4] * y + m[5]) / k
    left = Math.min(left, u); right = Math.max(right, u)
    top = Math.min(top, v); bottom = Math.max(bottom, v)
  }
  return fit(Math.max(left, BOUNDS.left), Math.max(top, BOUNDS.top), Math.min(right, BOUNDS.right), Math.min(bottom, BOUNDS.bottom), pose.z, limit)
}

function fit(x: number, y: number, right: number, bottom: number, z: number, limit: number) {
  const scale = Math.min(z * 1.5, limit / (right - x), limit / (bottom - y))
  return { x, y, scale, width: Math.floor((right - x) * scale), height: Math.floor((bottom - y) * scale) }
}
