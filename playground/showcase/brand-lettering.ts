/**
 * One skeleton for two scripts. Every letter is a single-width line on a lattice where the space
 * inside a letter is about as wide as the stroke, the rule square Kufic follows. A direction only
 * decides how the line is dressed: how heavy it is and what happens at a soft corner or a dot.
 *
 * Latin runs left to right, Arabic right to left. y is 0 on the baseline and 2 at the top.
 */
export type Cut = "honey" | "skyline" | "dot"

/** [x, y, soft]. A soft corner is rounded or chamfered, by a share of the cut’s corner; the rest stay square. */
type Point = readonly [x: number, y: number, soft?: number]
type Line = { points: readonly Point[]; closed?: boolean; thin?: boolean }
type Glyph = { advance: number; lines: Line[]; dots?: readonly (readonly [number, number])[] }

export const cuts: Record<Cut, { weight: number; corner: number; dot: number }> = {
  honey: { weight: 0.62, corner: 0.5, dot: 0.37 },
  skyline: { weight: 0.58, corner: 0.2, dot: 0.29 },
  dot: { weight: 0.56, corner: 0.36, dot: 0.42 },
}

const line = (...points: Point[]): Line => ({ points })
const loop = (...points: Point[]): Line => ({ points, closed: true })
const box = (x: number, w: number, top = 1): Line => loop([x, 0], [x, top, 1], [x + w, top, 1], [x + w, 0])
const glyph = (advance: number, lines: Line[], dots?: Glyph["dots"]): Glyph => ({ advance, lines, dots })

const latin: Record<string, Glyph> = {
  A: glyph(1, [line([0, 0], [0, 2, 1], [1, 2, 1], [1, 0]), line([0, 1], [1, 1])]),
  B: glyph(1, [line([0, 1], [0.86, 1], [0.86, 2, 1], [0, 2], [0, 0], [1, 0, 1], [1, 1, 1], [0.7, 1])]),
  C: glyph(1, [line([1, 1.5], [1, 2, 1], [0, 2, 1], [0, 0, 1], [1, 0, 1], [1, 0.5])]),
  D: glyph(1, [loop([0, 0], [0, 2], [1, 2, 1], [1, 0, 1])]),
  E: glyph(0.92, [line([0.92, 2], [0, 2], [0, 0], [0.92, 0]), line([0, 1], [0.82, 1])]),
  F: glyph(0.88, [line([0.88, 2], [0, 2], [0, 0]), line([0, 1], [0.78, 1])]),
  G: glyph(1, [line([1, 2], [0, 2, 1], [0, 0, 1], [1, 0], [1, 1], [0.62, 1])]),
  H: glyph(1, [line([0, 0], [0, 2]), line([1, 0], [1, 2]), line([0, 1], [1, 1])]),
  I: glyph(0, [line([0, 0], [0, 2])]),
  J: glyph(0.92, [line([0.92, 2], [0.92, 0, 1], [0, 0, 1], [0, 0.6])]),
  K: glyph(1, [line([0, 0], [0, 2]), line([0, 1], [0.6, 1], [1, 1.45], [1, 2]), line([0.3, 1], [0.6, 1], [1, 0.55], [1, 0])]),
  L: glyph(0.86, [line([0, 2], [0, 0], [0.86, 0])]),
  M: glyph(1.84, [line([0, 0], [0, 2], [1.84, 2, 1], [1.84, 0]), line([0.92, 2], [0.92, 0.5])]),
  N: glyph(1, [line([0, 0], [0, 2], [1, 2, 1], [1, 0])]),
  O: glyph(1, [loop([0, 0, 1], [0, 2, 1], [1, 2, 1], [1, 0, 1])]),
  P: glyph(1, [line([0, 0], [0, 2], [1, 2, 1], [1, 1, 1], [0, 1])]),
  Q: glyph(1, [loop([0, 0, 1], [0, 2, 1], [1, 2, 1], [1, 0, 1]), line([0.72, 0.28], [1.24, -0.24])]),
  R: glyph(1, [line([0, 0], [0, 2], [1, 2, 1], [1, 1, 1], [0, 1]), line([0.2, 1], [0.6, 1], [1, 0.55], [1, 0])]),
  S: glyph(1, [line([1, 2], [0, 2, 1], [0, 1, 1], [1, 1, 1], [1, 0, 1], [0, 0])]),
  T: glyph(1.04, [line([0, 2], [1.04, 2]), line([0.52, 2], [0.52, 0])]),
  U: glyph(1, [line([0, 2], [0, 0, 0.3], [1, 0, 0.3], [1, 2])]),
  V: glyph(1, [line([0, 2], [0, 0.6], [0.5, 0], [1, 0.6], [1, 2])]),
  W: glyph(1.84, [line([0, 2], [0, 0], [1.84, 0, 1], [1.84, 2]), line([0.92, 0], [0.92, 1.5])]),
  X: glyph(1, [line([0, 2], [0, 1.5], [1, 0.5], [1, 0]), line([1, 2], [1, 1.5], [0, 0.5], [0, 0])]),
  Y: glyph(1, [line([0, 2], [0, 1, 1], [1, 1, 1], [1, 2]), line([0.5, 1], [0.5, 0])]),
  Z: glyph(1, [line([0, 2], [1, 2], [1, 1.5], [0, 0.5], [0, 0], [1, 0])]),
  0: glyph(1, [loop([0, 0, 1], [0, 2, 1], [1, 2, 1], [1, 0, 1])]),
  1: glyph(0.5, [line([0, 2], [0.5, 2], [0.5, 0])]),
  2: glyph(1, [line([0, 2], [1, 2, 1], [1, 1, 1], [0, 1, 1], [0, 0], [1, 0])]),
  3: glyph(1, [line([0, 2], [1, 2, 1], [1, 0, 1], [0, 0]), line([0.2, 1], [1, 1])]),
  4: glyph(1, [line([0, 2], [0, 1], [1, 1]), line([1, 2], [1, 0])]),
  5: glyph(1, [line([1, 2], [0, 2], [0, 1], [1, 1, 1], [1, 0, 1], [0, 0])]),
  6: glyph(1, [line([1, 2], [0, 2, 1], [0, 0, 1], [1, 0, 1], [1, 1, 1], [0, 1])]),
  7: glyph(1, [line([0, 2], [1, 2], [1, 1.4], [0.5, 0.8], [0.5, 0])]),
  8: glyph(1, [loop([0, 0, 1], [0, 2, 1], [1, 2, 1], [1, 0, 1]), line([0, 1], [1, 1])]),
  9: glyph(1, [line([0, 0], [1, 0, 1], [1, 2, 1], [0, 2, 1], [0, 1, 1], [1, 1])]),
  ".": glyph(0, [], [[0, 0]]),
  "-": glyph(0.6, [line([0, 1], [0.6, 1])]),
  "+": glyph(1, [line([0, 1], [1, 1]), line([0.5, 0.5], [0.5, 1.5])]),
  " ": glyph(0.16, []),
}

/** Dots above a tooth, below it, and above a letter with a taller neighbour. */
const ABOVE = 1.86, BELOW = -0.92, PAIR = 0.43

const tooth = (dots?: Glyph["dots"]) => glyph(1, [line([0, 1], [0, 0], [1, 0])], dots)
const hamza: Line[] = [
  { thin: true, points: [[-0.2, 3.3], [0.2, 3.3], [0.2, 2.86]] },
  { thin: true, points: [[-0.34, 2.86], [0.36, 2.86]] },
]
const ainHead = loop([0.72, 0], [0.1, 1.12, 1], [1.9, 1.12, 1], [1.28, 0])
const bowl = (top: number): Line => line([0, top], [0, -1, 1], [1.5, -1, 1], [1.5, 0.3])

// Arabic joins to the left by letting each letter carry its own piece of baseline.
const arabic: Record<string, { start: Glyph; middle?: Glyph; end?: Glyph; joins: boolean }> = {
  "ا": { joins: false, start: glyph(0, [line([0, 0], [0, 2])]) },
  "أ": { joins: false, start: glyph(0, [line([0, 0], [0, 2]), ...hamza]) },
  "ب": { joins: true, start: tooth([[0, BELOW]]) },
  "ت": { joins: true, start: tooth([[0.32 - PAIR, ABOVE], [0.32 + PAIR, ABOVE]]) },
  "ن": { joins: true, start: tooth([[0, ABOVE]]), end: glyph(1.5, [bowl(0.3)], [[0.75, 0.2]]) },
  "ي": { joins: true, start: tooth([[-PAIR, BELOW], [PAIR, BELOW]]) },
  "س": { joins: true, start: glyph(2.8, [line([0, 1], [0, 0], [2.8, 0]), line([0.92, 0], [0.92, 1]), line([1.84, 0], [1.84, 1])]) },
  "ش": {
    joins: true,
    start: glyph(2.8, [line([0, 1], [0, 0], [2.8, 0]), line([0.92, 0], [0.92, 1]), line([1.84, 0], [1.84, 1])],
      [[0.92 - PAIR, ABOVE], [0.92 + PAIR, ABOVE], [0.92, ABOVE + 0.62]]),
  },
  "ع": {
    joins: true,
    start: glyph(1.8, [line([0, 0], [1.8, 0]), line([0.1, 1], [0.86, 1, 1], [0.86, 0])]),
    middle: glyph(2.6, [line([0, 0], [2.6, 0]), ainHead]),
  },
  "غ": {
    joins: true,
    start: glyph(1.8, [line([0, 0], [1.8, 0]), line([0.1, 1], [0.86, 1, 1], [0.86, 0])], [[0.5, ABOVE]]),
    middle: glyph(2.6, [line([0, 0], [2.6, 0]), ainHead], [[1, ABOVE + 0.12]]),
  },
  "ق": { joins: true, start: glyph(2.25, [line([0, 0], [2.25, 0]), box(0.25, 1)], [[0.8 - PAIR, ABOVE], [0.8 + PAIR, ABOVE]]) },
  "م": { joins: true, start: glyph(2, [line([0, 0], [2, 0]), box(0, 1)]) },
  "ه": {
    joins: true,
    start: glyph(2, [line([0, 0], [2, 0]), box(0, 1), line([0, 0], [0, -1, 1], [1, -1, 1], [1, 0])]),
  },
  "ط": { joins: true, start: glyph(2.2, [line([0, 0], [2.2, 0]), box(0, 1.2), line([1.2, 0], [1.2, 2])]) },
  "ل": { joins: true, start: glyph(1, [line([0, 2], [0, 0], [1, 0])]), end: glyph(1.5, [bowl(2)]) },
  "د": { joins: false, start: glyph(1, [line([1, 1], [0, 1, 1], [0, 0], [1, 0])]) },
  "ر": { joins: false, start: glyph(0.8, [line([0, 0.6], [0, -1, 1], [0.8, -1])]) },
  "و": { joins: false, start: glyph(1, [box(0, 1), line([0, 0], [0, -1, 1], [1, -1])]) },
  "ة": { joins: false, start: glyph(1, [box(0, 1)], [[0.5 - PAIR, ABOVE], [0.5 + PAIR, ABOVE]]) },
}

export type SetText = {
  /** The stroked line, the thin line for the hamza, and the filled dots. */
  strokes: string
  thin: string
  dots: string
  weight: number
  box: { x: number; y: number; w: number; h: number }
}

export type SetOptions = {
  cut: Cut
  /** Extra height for each character, in lattice units. English grows up. */
  rise?: (index: number) => number
  /** Length of each kashida (ـ) in lattice units. Arabic grows sideways. */
  kashida?: number
}

const n = (value: number) => String(Math.round(value * 1000) / 1000)

/** Draws a line, turning soft corners into curves or 45 degree cuts. */
function trace({ points, closed }: Line, place: (x: number, y: number) => [number, number], cut: Cut) {
  const at = points.map(([x, y]) => place(x, y))
  const total = at.length
  let d = ""
  for (let i = 0; i < total; i++) {
    const [x, y] = at[i]
    const open = !closed && (i === 0 || i === total - 1)
    const soft = points[i][2]
    if (open || !soft) {
      d += `${d ? "L" : "M"}${n(x)} ${n(y)}`
      continue
    }
    const before = at[(i - 1 + total) % total], after = at[(i + 1) % total]
    const step = (to: [number, number]) => {
      const length = Math.hypot(to[0] - x, to[1] - y)
      const reach = Math.min(cuts[cut].corner * soft, length / 2) / length
      return `${n(x + (to[0] - x) * reach)} ${n(y + (to[1] - y) * reach)}`
    }
    d += `${d ? "L" : "M"}${step(before)}`
    d += cut === "honey" ? `Q${n(x)} ${n(y)} ${step(after)}` : `L${step(after)}`
  }
  return closed ? `${d}Z` : d
}

function drawDot(x: number, y: number, cut: Cut) {
  const r = cuts[cut].dot
  if (cut === "dot") return `M${n(x)} ${n(y - r)}L${n(x + r)} ${n(y)}L${n(x)} ${n(y + r)}L${n(x - r)} ${n(y)}Z`
  if (cut === "skyline") return `M${n(x - r)} ${n(y - r)}h${n(r * 2)}v${n(r * 2)}h${n(-r * 2)}Z`
  return `M${n(x - r)} ${n(y)}a${r} ${r} 0 1 0 ${r * 2} 0a${r} ${r} 0 1 0 ${-r * 2} 0Z`
}

export const isArabic = (text: string) => /[\u0600-\u06ff]/.test(text)

export function setText(text: string, { cut, rise, kashida = 1 }: SetOptions): SetText {
  const { weight, dot } = cuts[cut]
  const rtl = isArabic(text)
  const letters = [...(rtl ? text : text.toUpperCase())]
  const gap = weight + (rtl ? 0.44 : 0.34)
  let pen = 0, strokes = "", thin = "", dots = ""
  let left = Infinity, right = -Infinity, top = Infinity, bottom = -Infinity
  const cover = (x: number, y: number, by: number) => {
    left = Math.min(left, x - by); right = Math.max(right, x + by)
    top = Math.min(top, y - by); bottom = Math.max(bottom, y + by)
  }

  letters.forEach((letter, index) => {
    let shape: Glyph | undefined
    let joinsNext = false
    if (rtl) {
      const next = arabic[letters[index + 1]] ?? (letters[index + 1] === "ـ" ? arabic["ب"] : undefined)
      const previous = letters[index - 1] === "ـ" ? arabic["ب"] : arabic[letters[index - 1]]
      if (letter === " ") { pen += 0.5; return }
      if (letter === "ـ") shape = glyph(kashida, [line([0, 0], [kashida, 0])])
      else {
        const forms = arabic[letter]
        if (!forms) return
        joinsNext = forms.joins && Boolean(next)
        shape = previous?.joins ? forms.middle ?? forms.start : forms.start
        if (!joinsNext && forms.end) shape = forms.end
      }
      joinsNext ||= letter === "ـ"
    } else shape = latin[letter]
    if (!shape) return

    const lift = rise?.(index) ?? 0
    const place = (x: number, y: number): [number, number] => [
      rtl ? -(pen + x) : pen + x,
      // Only the part below the waist stretches, so a tall letter keeps its head.
      -(y + lift * Math.min(1, Math.max(0, y))),
    ]
    for (const each of shape.lines) {
      const d = trace(each, place, cut)
      if (each.thin) thin += d; else strokes += d
      each.points.forEach(([x, y]) => cover(...place(x, y), (each.thin ? weight * 0.42 : weight) / 2))
    }
    for (const [x, y] of shape.dots ?? []) {
      const [dx, dy] = place(x, y)
      dots += drawDot(dx, dy, cut)
      cover(dx, dy, dot)
    }
    pen += shape.advance + (joinsNext ? 0 : gap)
  })

  if (left > right) { left = 0; right = 0; top = 0; bottom = 0 }
  return { strokes, thin, dots, weight, box: { x: left, y: top, w: right - left, h: bottom - top } }
}
