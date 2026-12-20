// The camera, UI and pointer all sample the same time in seconds, including on seek.
export const duration = 20
export const unit = (t: number, start: number, end: number) => Math.max(0, Math.min(1, (t - start) / (end - start)))
export const out = (t: number, start: number, end: number) => 1 - (1 - unit(t, start, end)) ** 3
export function ease(t: number, start: number, end: number) {
  const p = unit(t, start, end)
  return p * p * p * (10 + p * (6 * p - 15))
}
export const hold = (t: number, start: number, end: number) => out(t, start, start + .32) * (1 - ease(t, end, end + .25))

// Aim in the 1280 × 968 dashboard's coordinates. A shallow arc between
// close-ups leaves enough space to see how the next target relates to the last.
type Shot = [time: number, x: number, y: number, zoom: number, pitch: number, yaw: number, roll: number, arc?: number]
const shots: Shot[] = [
  [0,    358, 491, 6.3,  35, -12, -13],
  [1.65, 661, 457, 4.5, 23,   9,  -8],
  [2.52, 450, 230, 4.05, 13, -15,   7, .43],
  [3.6,  470, 233, 4.35,  7,  -9,   5],
  [4.8,  808, 426, 2.85, 14,  12,  -5, .56],
  [6.3,  829, 420, 3.15,  5,   5,  -2],
  [7.9,  646, 463,  .815, 22,  -9,  -6],
  [8.65, 671, 451,  .83, 19,  -8,  -5],
  [9.92, 1134, 83, 3.25, 17,  14,  -7],
  [11.4, 1125, 98, 3.75,  7,   7,  -3],
  [12.76, 664, 434, .87, 17,  -8,   5],
  [14.1,  920, 734, 1.92, 25, -11,   8],
  [15.7,  914, 748, 2.05, 13,  -8,   5],
  [16.72, 913, 743, 2.14,  6,  -4,   2],
  [18.55, 640, 484, .826,  0,   0,   0],
  [duration, 640, 484, .855, 0, 0, 0],
]

export function camera(t: number) {
  const next = shots.findIndex(([start]) => t < start)
  const index = (next === -1 ? shots.length : next) - 1
  const from = shots[index]
  const to = shots[index + 1] ?? from
  const fraction = from === to ? 1 : unit(t, from[0], to[0])
  // A little travel during the holds, a faster ease through the long moves.
  const p = index === 0 ? 1 - (1 - fraction) ** 1.65 : fraction * fraction * (3 - 2 * fraction)
  const interpolate = (i: 1 | 2 | 3 | 4 | 5 | 6) => from[i] + (to[i] - from[i]) * p
  const arc = (to[7] ?? 0) * Math.sin(Math.PI * p)
  const zoom = from[3] * (to[3] / from[3]) ** p * (1 - arc)
  return {
    x: interpolate(1), y: interpolate(2), zoom,
    pitch: interpolate(4), yaw: interpolate(5), roll: interpolate(6),
  }
}

export const openMenu = 10
export const lightsOut = 11.45
export const darkButton = { x: 1177, y: 120 }

export function pointer(t: number) {
  const hover = ease(t, 3.44, 4.95)
  const avatar = ease(t, 6.37, 9.93)
  const click = ease(t, 10.36, 11.32)
  const leave = ease(t, 11.65, 12.63)
  return {
    x: 525 + 425 * hover + 290 * avatar - (1240 - darkButton.x) * click - 94 * leave,
    y: 260 + 178 * hover - 409 * avatar + (darkButton.y - 29) * click + 210 * leave
      + 64 * Math.sin(Math.PI * hover) - 72 * Math.sin(Math.PI * avatar),
    opacity: hold(t, 3.36, 12.16),
    scale: 1 - .23 * (Math.sin(Math.PI * unit(t, openMenu - .1, openMenu + .13))
      + Math.sin(Math.PI * unit(t, lightsOut - .1, lightsOut + .13))),
  }
}
