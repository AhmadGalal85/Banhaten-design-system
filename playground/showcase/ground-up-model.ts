/**
 * The build runs on one number, p. Whole numbers are the finished steps: at 5 the button has its
 * height, at 6 its sides. Everything on the stage is worked out from p, so it plays the same way
 * scrolled forwards, scrolled backwards or jumped to.
 */
export const stepIds = [
  "word", "typeface", "size", "line", "space", "height", "sides", "icon",
  "corner", "color", "focus", "controls", "field", "card", "page", "system",
] as const
export type StepId = (typeof stepIds)[number]
export const LAST = stepIds.length - 1
export const at = (id: StepId) => stepIds.indexOf(id)

export type Box = { x: number; y: number; w: number; h: number }
/** The world point in the middle of the stage, and how many screen pixels one world pixel takes. */
export type View = { x: number; y: number; z: number }
export type Size = { w: number; h: number }

export const clamp = (value: number, low = 0, high = 1) => Math.min(high, Math.max(low, value))
export const mix = (from: number, to: number, t: number) => from + (to - from) * t
/** 0 before `from`, 1 after `to`, eased at both ends. */
export function span(value: number, from: number, to: number) {
  const t = clamp((value - from) / (to - from))
  return t * t * t * (t * (t * 6 - 15) + 10)
}

/** How far a step has come in, 0 to 1. The page rests for a moment on both sides of a whole number. */
export const arriving = (p: number, step: number) => clamp((p - step + 0.85) / 0.7)
/** The step being described: the caption changes as its step sets off. */
export const captionAt = (p: number) => clamp(Math.floor(p + 0.8), 0, LAST)

// --- Camera ------------------------------------------------------------------

export function fit(box: Box, stage: Size, room = 0.14, cover = false): View {
  const across = (stage.w * (1 - room * 2)) / box.w
  const down = (stage.h * (1 - room * 2)) / box.h
  return { x: box.x + box.w / 2, y: box.y + box.h / 2, z: cover ? Math.max(across, down) : Math.min(across, down) }
}

export function between(a: View, b: View, t: number): View {
  const z = Math.exp(mix(Math.log(a.z), Math.log(b.z), t))
  // Move by the change in visible width, so the target stays in frame through a long zoom.
  const moved = Math.abs(Math.log(b.z / a.z)) < 0.01 ? t : (1 / a.z - 1 / z) / (1 / a.z - 1 / b.z)
  return { x: mix(a.x, b.x, moved), y: mix(a.y, b.y, moved), z }
}

export function viewAt(p: number, views: View[]): View {
  const step = clamp(Math.ceil(p), 1, LAST)
  return between(views[step - 1], views[step], span(arriving(p, step), 0, 0.62))
}

export function around(...boxes: Box[]): Box {
  const x = Math.min(...boxes.map(b => b.x)), y = Math.min(...boxes.map(b => b.y))
  return {
    x, y,
    w: Math.max(...boxes.map(b => b.x + b.w)) - x,
    h: Math.max(...boxes.map(b => b.y + b.h)) - y,
  }
}
export const grow = (b: Box, dx: number, dy = dx): Box => ({ x: b.x - dx, y: b.y - dy, w: b.w + dx * 2, h: b.h + dy * 2 })

// --- Measuring ---------------------------------------------------------------

export type Space = { name: string; size: number }
/** Every number the page shows. They are read from the rendered parts, not typed in. */
export type Facts = {
  sizes: number[]
  text: number
  fieldText: number
  readingText: number
  line: number
  /** The line, split into the room over the capitals, the capitals, and the room under them. */
  above: number
  cap: number
  below: number
  spaces: Space[]
  padY: number
  padX: number
  height: number
  icon: number
  iconInset: number
  gap: number
  radius: number
  cardRadius: number
  ring: number
  fieldGap: number
  groupGap: number
  cardPad: number
  columns: number
  gutter: number
  margin: number
}
type Letters = {
  family: string
  weight: string
  /** Distances for a 1px font: multiply by the size. */
  cap: number
  x: number
  width: number
  /** From the top of the line to the baseline, in world pixels. */
  baseline: number
}
/** An element that comes in with a step. Later parts of the same step follow in order. */
export type Part = { el: HTMLElement; step: number; order: number }
export type Model = {
  facts: Facts
  letters: Letters
  parts: Part[]
  word: Box
  icon: Box
  button: Box
  save: Box
  day: Box
  seats: Box
  dayLabel: Box
  seatsLabel: Box
  card: Box
  page: Box
  body: Box
  columns: Box[]
}

const round = (value: number) => Math.round(value * 10) / 10

function readLetters(label: HTMLElement): Letters {
  const style = getComputedStyle(label)
  const pen = document.createElement("canvas").getContext("2d")!
  // Measure large, then scale down, to avoid hinting and rounding.
  pen.font = `${style.fontWeight} 1000px ${style.fontFamily}`
  const read = (text: string) => pen.measureText(text)
  const face = read("B")
  // An empty inline block sits on the baseline, so its bottom edge is where the browser put it.
  const mark = document.createElement("span")
  mark.style.cssText = "display:inline-block;width:0;height:0"
  label.append(mark)
  const baseline = mark.getBoundingClientRect().bottom - label.getBoundingClientRect().top
  mark.remove()
  return {
    family: style.fontFamily,
    weight: style.fontWeight,
    cap: face.actualBoundingBoxAscent / 1000,
    x: read("x").actualBoundingBoxAscent / 1000,
    width: read(label.textContent ?? "").width / 1000,
    baseline,
  }
}

const textStyles = ["3xs", "2xs", "xs", "sm", "md", "lg", "xl"]
const spaceNames = ["xxs-2", "xs-4", "sm-6", "md-8", "lg-10", "xl-12", "2xl-14", "3xl-16", "4xl-20", "5xl-24", "6xl-32"]

/** Reads the finished screen. Call it with the world's own transform switched off. */
export function measure(world: HTMLElement): Model | null {
  const origin = world.getBoundingClientRect()
  const box = (el: Element): Box => {
    const b = el.getBoundingClientRect()
    return { x: b.x - origin.x, y: b.y - origin.y, w: b.width, h: b.height }
  }
  const one = (selector: string) => world.querySelector<HTMLElement>(selector)
  const label = one("[data-gu=book] [data-slot=button-label]")
  if (!label || !label.getBoundingClientRect().height) return null

  // Letters rarely add up to a whole number. Round the label up, so every edge lands on a pixel.
  label.style.width = ""
  label.style.width = `${Math.ceil(label.getBoundingClientRect().width)}px`

  const root = getComputedStyle(document.documentElement)
  const px = (token: string) => parseFloat(root.getPropertyValue(token))
  const button = one("[data-gu=book]")!
  const [word, icon, frame] = [box(label), box(button.querySelector("svg")!), box(button)]
  const day = box(one("[data-gu=day] [data-slot=select-trigger]")!)
  const seats = box(one("[data-gu=seats] [data-slot=input-surface]")!)
  const dayLabel = box(one("[data-gu=day] [data-slot=select-label]")!)
  const seatsLabel = box(one("[data-gu=seats] [data-slot=input-label]")!)
  const [card, page, body] = [one("[data-gu=card]")!, one("[data-gu=page]")!, one("[data-gu=body]")!]
  const corner = (el: HTMLElement) => Math.min(parseFloat(getComputedStyle(el).borderTopLeftRadius) || 0, el.getBoundingClientRect().height / 2)
  const letters = readLetters(label)
  const text = parseFloat(getComputedStyle(label).fontSize)
  const cap = Math.round(letters.cap * text * 2) / 2, below = round(word.h - letters.baseline)
  const columns = Array.from(world.querySelectorAll("[data-gu=column]"), box)

  const parts: Part[] = Array.from(world.querySelectorAll<HTMLElement>("[data-at]"), el => ({
    el, step: at(el.dataset.at as StepId), order: Number(el.dataset.order ?? 0),
  }))
  // The labels belong to Select and Input, so they come in by their slot names.
  for (const slot of ["select-label", "input-label"]) {
    parts.push({ el: one(`[data-gu=content] [data-slot=${slot}]`)!, step: at("field"), order: slot === "input-label" ? 2 : 0 })
  }

  return {
    letters, parts, word, icon, button: frame, day, seats, dayLabel, seatsLabel, columns,
    save: box(one("[data-gu=save]")!), card: box(card), page: box(page), body: box(body),
    facts: {
      sizes: textStyles.map(name => px(`--bh-text-body-${name}-medium-font-size`)),
      text,
      fieldText: parseFloat(getComputedStyle(one("[data-slot=select-value]")!).fontSize),
      readingText: px("--bh-text-body-md-regular-font-size"),
      line: round(word.h),
      above: round(word.h) - below - cap,
      cap,
      below,
      spaces: spaceNames.map(name => ({ name: `space-${name}`, size: px(`--bh-space-${name}`) })),
      padY: round(word.y - frame.y),
      padX: round(frame.x + frame.w - word.x - word.w),
      height: round(frame.h),
      icon: round(icon.w),
      iconInset: round(icon.x - frame.x),
      gap: round(word.x - icon.x - icon.w),
      radius: round(corner(button)),
      cardRadius: round(corner(one("[data-gu=surface]")!)),
      ring: px("--bh-focus-ring-width"),
      fieldGap: round(day.y - dayLabel.y - dayLabel.h),
      groupGap: round(seatsLabel.y - day.y - day.h),
      cardPad: round(day.x - box(card).x),
      columns: columns.length,
      gutter: columns.length > 1 ? round(columns[1].x - columns[0].x - columns[0].w) : 0,
      margin: columns.length ? round(columns[0].x - box(page).x) : 0,
    },
  }
}

/** Every text size on its own line, stacked around the word: smaller ones above it, larger ones below. */
export function specimen({ word, letters, facts }: Model) {
  const leading = 1.3, chosen = facts.sizes.indexOf(facts.text)
  const down = (from: number, to: number) => facts.sizes.slice(from + 1, to + 1).reduce((sum, size) => sum + size * leading, 0)
  return facts.sizes.map((size, i) => ({
    size, baseline: word.y + letters.baseline + (i < chosen ? -down(i, chosen) : down(chosen, i)),
  }))
}

/** Where the ruler of nested squares hangs: under the word, clear of the room the button will add. */
export const rulerAt = ({ word }: Model) => ({ x: word.x, y: word.y + word.h + 15 })
/** The button before it has an icon: the word with the same space on both sides. */
export const plainButton = ({ word, button, facts }: Model): Box =>
  ({ x: word.x - facts.padX, y: button.y, w: word.w + facts.padX * 2, h: button.h })

/** The camera's stop for each step, in the order of `stepIds`. */
export function viewsFor(model: Model, stage: Size): View[] {
  const { word, button, day, seats, dayLabel, save, card, page, letters, facts } = model
  // On a phone the buttons cover the bottom of the stage, and dimension numbers need a wider margin.
  const covered = stage.w < 640 ? 56 : 0, clear: Size = { w: stage.w, h: stage.h - covered }
  const beside = Math.max(0.08, 48 / stage.w), arc = Math.max(12, facts.radius) * 2
  const ruler = rulerAt(model), plain = plainButton(model)
  const rows = specimen(model), first = rows[0], last = rows[rows.length - 1], steps = facts.spaces[facts.spaces.length - 1].size
  const nested = { ...ruler, w: steps, h: steps }
  const controls = around(day, seats, save, button)
  const boxes: Record<StepId, View> = {
    word: fit(grow(word, 5), clear, 0.16),
    typeface: fit(grow(word, 7, 1), clear, 0.16),
    size: fit({
      x: word.x - 8, y: first.baseline - first.size,
      w: letters.width * last.size + 32, h: last.baseline - first.baseline + first.size + last.size * 0.3,
    }, clear, 0.09),
    line: fit(grow(word, 9, 2), clear, 0.14),
    space: fit(around(grow(word, 6, 1), nested), clear, 0.1),
    height: fit(around(grow(plain, 5, 2), nested), clear, 0.1),
    sides: fit(around(grow(plain, 5, 2), nested), clear, 0.1),
    icon: fit(grow(button, 6), clear, 0.12),
    corner: fit({ x: button.x - 5, y: button.y - 5, w: arc + 10, h: arc + 4 }, clear, 0.12),
    color: fit(grow(button, 8), clear, 0.14),
    focus: fit(grow(button, 9), clear, 0.14),
    controls: fit(grow(controls, 20, 10), clear, beside),
    field: fit(grow(around(controls, dayLabel), 20, 10), clear, beside),
    card: fit(grow(card, 12), clear, 0.1),
    page: fit(page, clear, 0.05),
    system: fit(grow(page, 1300, 960), stage, 0, true),
  }
  return stepIds.map(id => id === "system" ? boxes[id] : { ...boxes[id], y: boxes[id].y + covered / 2 / boxes[id].z })
}
