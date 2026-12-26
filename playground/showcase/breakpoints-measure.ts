// Finds the exact widths where a design changes, by resizing a hidden copy of it
// and comparing what the browser laid out. Nothing here is written by hand per example.

export type FindingKind = "switch" | "wrap" | "clip" | "spill"

export type Finding = {
  id: string
  kind: FindingKind
  /** The widest width that shows the change. One pixel wider still looks like before. */
  px: number
  /** The text on the part that changed, quoted in front of the title. */
  subject?: string
  title: string
  detail: string
  /** What the same part does one pixel wider. */
  before: string
  /** Name of the container breakpoint that caused it. */
  breakpoint?: string
  /** Child positions from the root to the part that changed. */
  path: number[]
  /** The child that moved, when the part is a row. */
  moved?: number
  /** The child that runs into the one after it. */
  collides?: number
  /** Other changes at the same pixel. */
  also: number
}

/** A width where the example swaps parts in JavaScript, so its elements must be read again. */
export type Stop = Pick<Finding, "px" | "title" | "before"> & { selector: string }

type Box = { left: number; right: number; top: number; bottom: number }

// Tailwind's container sizes, which the examples use for their breakpoints.
const breakpointNames: Record<number, string> = {
  256: "3xs", 288: "2xs", 320: "xs", 384: "sm", 448: "md", 512: "lg", 576: "xl",
  672: "2xl", 768: "3xl", 896: "4xl", 1024: "5xl", 1152: "6xl", 1280: "7xl",
}

/** Which row each box sits in, reading the boxes in order. */
export function rowsOf(boxes: Box[]) {
  let row = 0
  let bottom = -Infinity
  return boxes.map((box, index) => {
    if (index && box.top >= bottom - 1) {
      row += 1
      bottom = box.bottom
    } else {
      bottom = Math.max(bottom, box.bottom)
    }
    return row
  })
}

/** How many of the items share the fullest row. */
export function columnsOf(rows: number[]) {
  const counts = new Map<number, number>()
  for (const row of rows) counts.set(row, (counts.get(row) ?? 0) + 1)
  return Math.max(0, ...counts.values())
}

export function shorten(text: string, length = 26) {
  const clean = text.replace(/\s+/g, " ").replace(/^[\s·]+/, "").trim()
  if (clean.length <= length) return clean
  const cut = clean.slice(0, length)
  return `${cut.slice(0, Math.max(cut.lastIndexOf(" "), length - 10)).trimEnd()}…`
}

export function resolvePath(root: Element, path: number[]) {
  let node: Element | undefined = root
  for (const index of path) node = node?.children[index]
  return node as HTMLElement | undefined
}

/** The width lives in a variable, because a frozen example keeps its container wider than itself. */
export function setBoxWidth(root: HTMLElement, px: number) {
  root.style.setProperty("--w", `${px}px`)
}

/* --- Reading one element -------------------------------------------------- */

type Part = {
  node: HTMLElement
  path: number[]
  texts: Text[]
  /** The nearest box a person can see around the text: a button, a card, or the example itself. */
  frame: HTMLElement
  /** Items of the same list share a shape, so only the first one to change is reported. */
  shape: string
}

type State = {
  shown: boolean
  /** Still in the layout, but with no width left. */
  squeezed: boolean
  lines: number
  cut: number
  scrolls: number
  spill: number
  /** How far one child's content runs into the next, and which child. */
  collision: { by: number; index: number }
  rows: number[]
  layout: string
}

const hiddenState: State = { shown: false, squeezed: false, lines: 0, cut: 0, scrolls: 0, spill: 0, collision: { by: 0, index: -1 }, rows: [], layout: "" }
const skipped = "svg, canvas, [aria-hidden=true], [data-slot^=chart-plot], [data-slot=echart], [_echarts_instance_]"

export const textsIn = (node: Node) =>
  [...node.childNodes].filter((child): child is Text => child.nodeType === 3 && !!child.nodeValue?.trim())

function frameOf(node: HTMLElement, root: HTMLElement) {
  for (let item: HTMLElement | null = node; item && item !== root; item = item.parentElement) {
    const { backgroundColor, borderLeftWidth, borderRightWidth, boxShadow } = getComputedStyle(item)
    const painted = !/^(transparent|rgba\(.*, 0\)|.* \/ 0\))$/.test(backgroundColor)
    if (painted || boxShadow !== "none" || (parseFloat(borderLeftWidth) > 0 && parseFloat(borderRightWidth) > 0)) return item
  }
  return root
}

/** The first child whose content sticks out far enough to touch the next one on its row. */
function collisionIn(children: Element[], rows: number[]) {
  let worst = { by: 0, index: -1 }
  children.forEach((child, index) => {
    const next = children[index + 1]
    if (!next || rows[index] !== rows[index + 1]) return
    const over = child.scrollWidth - child.clientWidth
    if (over <= 1 || getComputedStyle(child).overflowX !== "visible") return
    const [box, after] = [child.getBoundingClientRect(), next.getBoundingClientRect()]
    const by = after.left >= box.left ? box.right + over - after.left : after.right - (box.left - over)
    if (by > worst.by) worst = { by, index }
  })
  return worst
}

function collect(root: HTMLElement) {
  const parts: Part[] = []
  const visit = (node: HTMLElement, path: number[]) => {
    if (path.length) {
      const texts = textsIn(node)
      const shape = [node, node.parentElement, node.parentElement?.parentElement]
        .map((item) => `${item?.tagName}.${item?.className}`).join(">")
      parts.push({ frame: texts.length ? frameOf(node, root) : root, node, path, shape, texts })
    }
    ;[...node.children].forEach((child, index) => {
      if (child instanceof HTMLElement && !child.matches(skipped)) visit(child, [...path, index])
    })
  }
  visit(root, [])
  return parts
}

const range = typeof document === "undefined" ? undefined : document.createRange()

export function textLines(texts: Text[]) {
  const rects = texts.flatMap((text) => {
    range!.selectNodeContents(text)
    return [...range!.getClientRects()].filter((rect) => rect.width > 0.5)
  })
  const lines: Box[] = []
  for (const rect of rects) {
    const line = lines.find((item) => rect.top < item.bottom - 2 && rect.bottom > item.top + 2)
    if (!line) lines.push({ bottom: rect.bottom, left: rect.left, right: rect.right, top: rect.top })
    else {
      line.left = Math.min(line.left, rect.left)
      line.right = Math.max(line.right, rect.right)
    }
  }
  return lines
}

/** Children that take part in the layout of a row. */
export function flowChildren(node: Element) {
  return [...node.children].filter((child) => {
    const { height, width } = child.getBoundingClientRect()
    if (width < 2 || height < 2) return false
    const { position } = getComputedStyle(child)
    return position !== "absolute" && position !== "fixed"
  })
}

function read({ frame, node, texts }: Part, edge: Box): State {
  const box = node.getBoundingClientRect()
  if (box.width < 2 || box.height < 2) return node.getClientRects().length ? { ...hiddenState, squeezed: true } : hiddenState
  const style = getComputedStyle(node)
  const lines = texts.length ? textLines(texts) : []

  const hidden = node.scrollWidth - node.clientWidth
  const cut = style.textOverflow === "ellipsis" && style.overflowX !== "visible" && hidden > 0 ? hidden : 0
  const scrolls = (style.overflowX === "auto" || style.overflowX === "scroll") && hidden > 1 ? hidden : 0

  // Text that leaves the example, or the button, tag or card it belongs to.
  let spill = 0
  if (lines.length && !cut) {
    const right = Math.max(...lines.map((line) => line.right))
    const left = Math.min(...lines.map((line) => line.left))
    const around = frame.getBoundingClientRect()
    spill = Math.max(right - Math.min(edge.right, around.right), Math.max(edge.left, around.left) - left, 0)
  } else if (!node.childElementCount) {
    spill = Math.max(box.right - edge.right, edge.left - box.left, 0)
  }

  let rows: number[] = []
  let layout = ""
  let collision = hiddenState.collision
  if (/flex|grid/.test(style.display) && node.childElementCount > 1) {
    const children = flowChildren(node)
    rows = rowsOf(children.map((child) => child.getBoundingClientRect()))
    collision = collisionIn(children, rows)
    const tracks = style.display.includes("grid") ? style.gridTemplateColumns.split(" ").length : style.flexDirection
    layout = `${style.display} ${tracks}`
  }
  return { collision, cut, layout, lines: lines.length, rows, scrolls, shown: true, spill, squeezed: false }
}

const signature = (state: State) =>
  state.shown
    ? `${Math.min(state.lines, 2)}${state.cut > 0 ? "c" : ""}${state.scrolls > 0 ? "s" : ""}${state.spill > 1 ? "x" : ""}${state.collision.by > 1 ? "o" : ""}${state.rows.join("")}`
    : "-"

/** How much of a part is hidden or out of its box right now. */
export function amountOf(node: HTMLElement, root: HTMLElement) {
  const { collision, cut, scrolls, spill } = read(
    { frame: frameOf(node, root), node, path: [], shape: "", texts: textsIn(node) }, root.getBoundingClientRect())
  return Math.round(Math.max(collision.by, cut, scrolls, spill))
}

/* --- Naming a change ------------------------------------------------------ */

function labelOf(node: Element): string | undefined {
  const own = node.getAttribute("aria-label")
  if (own) return shorten(own)
  // Take the first piece of text, not all of it run together.
  const walker = document.createTreeWalker(node, NodeFilter.SHOW_TEXT)
  while (walker.nextNode()) {
    const text = walker.currentNode.nodeValue?.trim()
    const hidden = walker.currentNode.parentElement?.closest("[aria-hidden=true]")
    if (text && /[\p{L}\d]/u.test(text) && !(hidden && node.contains(hidden))) return shorten(text)
  }
  return node.querySelector("[aria-label]")?.getAttribute("aria-label") ?? undefined
}

type Change = Omit<Finding, "id" | "also" | "px"> & { weight: number; shape: string }

const linesOf = (count: number) => `${count} ${count === 1 ? "line" : "lines"}`
const pixels = (value: number) => `${Math.max(1, Math.round(value))} px`

function compare(part: Part, wide: State, narrow: State, px: number): Change | undefined {
  const { node, path } = part
  const box = node.getBoundingClientRect()
  const base = { path, shape: part.shape, weight: box.width * box.height }

  if (wide.shown !== narrow.shown) {
    const subject = labelOf(node)
    if (!subject || wide.squeezed) return undefined
    if (narrow.squeezed) return { ...base, before: "Still showing", detail: `No room left at ${px} px`, kind: "clip", subject, title: "is squeezed out" }
    return narrow.shown
      ? { ...base, before: "Not there yet", detail: `Shows from ${px} px down`, kind: "switch", subject, title: "appears" }
      : { ...base, before: "Still showing", detail: `Shows down to ${px + 1} px`, kind: "switch", subject, title: "hides" }
  }
  if (!narrow.shown) return undefined

  if (narrow.spill > 1 && wide.spill <= 1) {
    return { ...base, before: "Fits", detail: `Fits at ${px + 1} px, ${pixels(narrow.spill)} over at ${px} px`, kind: "spill", subject: labelOf(node), title: "overflows" }
  }
  if (narrow.collision.by > 1 && wide.collision.by <= 1) {
    const { by, index } = narrow.collision
    const child = flowChildren(node)[index]
    return {
      ...base, before: "Clear of each other", collides: index, kind: "spill",
      detail: `Clear at ${px + 1} px, ${pixels(by)} over at ${px} px`,
      subject: child && labelOf(child), title: child && labelOf(child) ? "hits the next item" : "Items overlap",
    }
  }
  if (narrow.cut && !wide.cut) {
    return { ...base, before: "Fits in full", detail: `Fits at ${px + 1} px, ${pixels(narrow.cut)} hidden at ${px} px`, kind: "clip", subject: labelOf(node), title: "is cut short" }
  }
  if (narrow.scrolls && !wide.scrolls) {
    return { ...base, before: "Fits without scrolling", detail: `${pixels(narrow.scrolls)} out of view, all of it fits at ${px + 1} px`, kind: "clip", subject: labelOf(node), title: "starts to scroll" }
  }

  const from = columnsOf(wide.rows)
  const to = columnsOf(narrow.rows)
  const moved = narrow.rows.findIndex((row, index) => row > (wide.rows[index] ?? 0))
  if (moved > 0 && wide.rows.length === narrow.rows.length) {
    const count = narrow.rows.length
    if (wide.layout !== narrow.layout) {
      const stacks = to === 1
      return {
        ...base, moved, kind: "switch",
        before: `${from} across`,
        detail: `${from} across at ${px + 1} px, ${stacks ? "stacked" : to} at ${px} px`,
        title: stacks ? (count === 2 ? "Two columns stack" : `${count} columns stack`) : `${from} columns become ${to}`,
      }
    }
    const child = flowChildren(node)[moved]
    const rows = (narrow.rows.at(-1) ?? 0) + 1
    return {
      ...base, moved, kind: "wrap",
      before: (wide.rows.at(-1) ?? 0) === 0 ? "All on one row" : `Fits on row ${wide.rows[moved] + 1}`,
      detail: `${wide.rows.at(-1)! + 1} ${wide.rows.at(-1) ? "rows" : "row"} at ${px + 1} px, ${rows} at ${px} px`,
      subject: child && labelOf(child),
      title: child && labelOf(child) ? "drops to a new row" : "Row wraps",
    }
  }

  if (wide.lines === 1 && narrow.lines > 1) {
    return { ...base, before: "Fits on 1 line", detail: `${linesOf(1)} at ${px + 1} px, ${narrow.lines} at ${px} px`, kind: "wrap", subject: labelOf(node), title: "wraps" }
  }
  return undefined
}

const order: FindingKind[] = ["switch", "spill", "clip", "wrap"]

/** One finding per pixel: the biggest change leads, the rest are counted. */
function summarize(changes: Change[], px: number, seen: Set<string>): Finding | undefined {
  // Text that rewraps because the layout just switched is a consequence, not a break.
  const switched = changes.some((change) => change.kind === "switch")
  const fresh = changes
    .filter((change) => !switched || change.kind === "switch")
    // Something inside a part that already changed does not count again.
    .filter((change) => !changes.some((other) => other !== change && other.kind === change.kind &&
      other.path.length < change.path.length && other.path.every((step, index) => step === change.path[index])))
    .filter((change) => change.kind === "switch" || !seen.has(`${change.kind}${change.shape}`))
  for (const change of changes) seen.add(`${change.kind}${change.shape}`)
  if (!fresh.length) return undefined
  // A row that rearranges says more than a part that hides next to it.
  const [lead, ...rest] = fresh.sort((a, b) =>
    order.indexOf(a.kind) - order.indexOf(b.kind) || Number(b.moved !== undefined) - Number(a.moved !== undefined) || b.weight - a.weight)
  const { shape: _shape, weight: _weight, ...finding } = lead
  return {
    ...finding, px,
    also: rest.length,
    breakpoint: finding.kind === "switch" ? breakpointNames[px + 1] : undefined,
    id: `${finding.kind}-${px}`,
  }
}

/* --- Sweeping ------------------------------------------------------------- */

const pause = (ms = 0) => new Promise<void>((done) => setTimeout(done, ms))

type ScanOptions = {
  root: HTMLElement
  from: number
  to: number
  stops?: Stop[]
  signal: AbortSignal
  /** Called with the whole list each time it grows, widest first. */
  onFind: (findings: Finding[]) => void
}

/** Two of the same kind this close together read as one mark on the ruler. */
const nearby = 16

export function addFinding(list: Finding[], finding: Finding): Finding[] {
  const last = list.at(-1)
  if (last && finding.kind !== "switch" && last.kind === finding.kind && last.px - finding.px < nearby) {
    return [...list.slice(0, -1), { ...last, also: last.also + 1 + finding.also }]
  }
  return [...list, finding]
}

/** Sweeps from wide to narrow in short slices, so the page stays responsive. */
export async function scan({ root, from, to, stops = [], signal, onFind }: ScanOptions) {
  let slice = performance.now()
  const breathe = async () => {
    if (performance.now() - slice < 10) return
    await pause()
    slice = performance.now()
  }
  const setWidth = (px: number) => setBoxWidth(root, px)
  const seen = new Set<string>()
  let found: Finding[] = []
  const report = (finding: Finding) => onFind(found = addFinding(found, finding))
  const cuts = stops.filter((stop) => stop.px < from && stop.px >= to).sort((a, b) => b.px - a.px)

  let top = from
  for (const stop of [...cuts, undefined]) {
    const bottom = stop ? stop.px + 1 : to
    setWidth(top)
    // Parts swapped in JavaScript settle a frame or two after the resize.
    if (stops.length) await pause(120)
    if (signal.aborted) return
    const parts = collect(root)
    const measure = (px: number) => {
      setWidth(px)
      const edge = root.getBoundingClientRect()
      const states = parts.map((part) => read(part, edge))
      return { px, states, key: states.map(signature).join("|") }
    }
    type Sample = ReturnType<typeof measure>

    // Halve the gap until the two sides of a change are one pixel apart.
    const narrowDown = async (wide: Sample, narrow: Sample): Promise<void> => {
      if (signal.aborted || wide.key === narrow.key) return
      if (wide.px - narrow.px === 1) {
        setWidth(narrow.px)
        const changes = parts.flatMap((part, index) => compare(part, wide.states[index], narrow.states[index], narrow.px) ?? [])
        const finding = summarize(changes, narrow.px, seen)
        if (finding) report(finding)
        return
      }
      const middle = measure(Math.floor((wide.px + narrow.px) / 2))
      await breathe()
      await narrowDown(wide, middle)
      await narrowDown(middle, narrow)
    }

    let wide = measure(top)
    while (wide.px > bottom) {
      const narrow = measure(Math.max(bottom, wide.px - 6))
      await narrowDown(wide, narrow)
      if (signal.aborted) return
      wide = narrow
      await breathe()
    }

    if (stop) {
      const node = root.querySelector(stop.selector)
      const path: number[] = []
      for (let item: Element | null = node; item && item !== root; item = item.parentElement) {
        path.unshift([...item.parentElement!.children].indexOf(item))
      }
      report({
        also: 0, before: stop.before, breakpoint: breakpointNames[stop.px + 1], detail: `${stop.before} at ${stop.px + 1} px`,
        id: `switch-${stop.px}`, kind: "switch", path, px: stop.px, title: stop.title,
      })
      top = stop.px
    }
  }
}
