/**
 * Reads a rendered component and turns it into blueprint geometry: its outline,
 * every box, icon and line of text, plus the few measurements worth calling out.
 * Nothing is drawn by hand, so the lines land exactly where the real parts are.
 */

export type PartKind = "outline" | "box" | "icon" | "text"

export type Point = { x: number; y: number }

export type Part = {
  kind: PartKind
  item: number
  x: number
  y: number
  width: number
  height: number
  radius: number
  /** When the line starts drawing, in ms from the start of the film. */
  delay: number
  /** When the line turns into the real part, in ms from the start of the film. */
  reveal: number
}

/** A part as it is read off the page, before it has a place on the clock. */
export type RawPart = Omit<Part, "delay" | "reveal"> & { element: HTMLElement }

/** What the film needs to know about one whole item. */
export type ItemFacts = {
  /** When the item leaves the paper. */
  lift: number
  radius: number
  /** False when the root paints nothing itself, so there is no slab to lift. */
  solid: boolean
  /** Top-left corner on the board. */
  origin: Point
  centre: Point
}

export type Callout = {
  item: number
  /** Dimension line along the right edge ("height"), under the part ("width") or between two items ("gap"). */
  axis: "height" | "width" | "gap"
  x: number
  y: number
  length: number
  label: string
  detail?: string
  delay: number
}

export type Blueprint = {
  parts: Part[]
  callouts: Callout[]
  items: ItemFacts[]
  /** Camera targets: the first item's corner and the button the cursor presses. Item centres are in `items`. */
  focus: { corner: Point; target: Point }
}

/**
 * The film's clock, in ms. Every CSS delay in reveal.css is written against these.
 * Each item gets one camera shot: it is drawn, then it turns real and lifts off
 * the paper, before the camera cuts to the next one.
 */
export const FILM = {
  duration: 12000,
  /** When each item starts drawing; the camera cuts at the second and third. */
  slots: [300, 3000, 5800],
  /** Drawing one item: its outline, then its parts. */
  draw: 1600,
  /** Turning one item's parts into the real ones. */
  materialize: 900,
  /** The paper develops under the finished parts. */
  develop: 8700,
  cursor: 9900,
  press: 11300,
} as const

/** When item `index` starts drawing. Items past the third follow at the last shot's pace. */
export function slotStart(index: number) {
  const { slots } = FILM
  if (index < slots.length) return slots[index]
  return slots[slots.length - 1] + (index - slots.length + 1) * 900
}

export const MAX_PARTS = 90

type Box = { x: number; y: number; width: number; height: number }

const round = (value: number) => Math.round(value * 10) / 10

/** "rgba(0, 0, 0, 0)" and "transparent" paint nothing. */
export function paints(color: string) {
  if (!color || color === "transparent") return false
  const alpha = /rgba?\([^)]*[,/]\s*([\d.]+%?)\s*\)$/.exec(color)
  if (!alpha || !/rgba|\//.test(color)) return true
  const value = alpha[1].endsWith("%") ? Number.parseFloat(alpha[1]) / 100 : Number.parseFloat(alpha[1])
  return value > 0.02
}

/** Blueprint labels: whole pixels, capitals, a real multiplication sign. */
export function sizeLabel(name: string, width: number, height: number) {
  return `${name.toUpperCase()} ${Math.round(width)} × ${Math.round(height)}`
}

/** "segmented-control-item" → "segmented control item". */
export function slotName(slot: string | null | undefined, fallback: string) {
  return (slot ?? "").replace(/-/g, " ").trim() || fallback
}

/** Spreads the parts of one item over its share of the drawing time. */
export function partDelay(index: number, count: number, start: number, span: number) {
  if (count <= 1) return start
  return Math.round(start + (span * index) / (count - 1))
}

function relative(rect: DOMRect | Box, origin: Box): Box {
  return { x: round(rect.x - origin.x), y: round(rect.y - origin.y), width: round(rect.width), height: round(rect.height) }
}

function radiusOf(style: CSSStyleDeclaration, box: Box) {
  const value = Number.parseFloat(style.borderTopLeftRadius) || 0
  return round(Math.min(value, box.width / 2, box.height / 2))
}

function isBox(style: CSSStyleDeclaration) {
  const bordered = Number.parseFloat(style.borderTopWidth) > 0 && style.borderTopStyle !== "none" && paints(style.borderTopColor)
  return bordered || paints(style.backgroundColor) || (style.boxShadow !== "" && style.boxShadow !== "none")
}

function textLines(node: Text, origin: Box): Box[] {
  if (typeof document.createRange !== "function") return []
  const range = document.createRange()
  range.selectNodeContents(node)
  if (typeof range.getClientRects !== "function") return []
  const lines: Box[] = []
  for (const rect of Array.from(range.getClientRects())) {
    if (rect.width < 3 || rect.height < 3) continue
    const box = relative(rect, origin)
    const previous = lines[lines.length - 1]
    // One text node can report several fragments on the same line.
    if (previous && Math.abs(previous.y - box.y) < 2) {
      previous.width = round(Math.max(previous.x + previous.width, box.x + box.width) - previous.x)
      continue
    }
    lines.push(box)
  }
  return lines
}

/** Every drawable part of one item, in document order. Positions are relative to `origin`. */
export function readParts(root: HTMLElement, origin: Box, item: number): RawPart[] {
  const parts: RawPart[] = []
  const rootBox = relative(root.getBoundingClientRect(), origin)
  parts.push({ kind: "outline", item, element: root, ...rootBox, radius: radiusOf(getComputedStyle(root), rootBox) })

  const visit = (element: Element) => {
    for (const child of Array.from(element.childNodes)) {
      if (child.nodeType === Node.TEXT_NODE) {
        if (!child.textContent?.trim()) continue
        for (const line of textLines(child as Text, origin)) {
          const height = Math.min(8, Math.max(3, round(line.height * 0.34)))
          parts.push({ kind: "text", item, element: element as HTMLElement, x: line.x, y: round(line.y + (line.height - height) / 2), width: line.width, height, radius: height / 2 })
        }
        continue
      }
      if (!(child instanceof Element)) continue
      const style = getComputedStyle(child)
      if (style.display === "none" || style.visibility === "hidden" || Number.parseFloat(style.opacity) === 0) continue
      const box = relative(child.getBoundingClientRect(), origin)
      if (box.width < 2 || box.height < 2) {
        if (style.display === "contents") visit(child)
        continue
      }
      // Screen-reader-only text is clipped to a pixel; it has no place on a drawing.
      if (style.position === "absolute" && box.width <= 2 && box.height <= 2) continue
      const tag = child.tagName.toLowerCase()
      if (tag === "svg" || tag === "img" || tag === "canvas") {
        parts.push({ kind: "icon", item, element: child as HTMLElement, ...box, radius: tag === "svg" ? Math.min(4, box.width / 4) : radiusOf(style, box) })
        continue
      }
      if (isBox(style)) parts.push({ kind: "box", item, element: child as HTMLElement, ...box, radius: radiusOf(style, box) })
      visit(child)
    }
  }
  visit(root)
  return parts
}

/** Keeps the outline, then the largest parts, without changing their order. */
export function limitParts<T extends { kind: PartKind; width: number; height: number }>(parts: T[], max: number) {
  if (parts.length <= max) return parts
  const ranked = parts
    .map((part, index) => ({ index, score: part.kind === "outline" ? Number.POSITIVE_INFINITY : part.width * part.height }))
    .sort((a, b) => b.score - a.score)
    .slice(0, max)
  const keep = new Set(ranked.map((entry) => entry.index))
  return parts.filter((_, index) => keep.has(index))
}

/** The button the cursor presses at the end: the last enabled button of the first item. */
function pressTarget(root: HTMLElement) {
  const buttons = Array.from(root.querySelectorAll<HTMLElement>("button:not([disabled]), a[href]"))
  const wide = buttons.filter((button) => button.getBoundingClientRect().width > 64)
  return wide[wide.length - 1] ?? buttons[buttons.length - 1] ?? root
}

/**
 * Measures the items of a scene and marks every measured element with the moment
 * it turns real (`--m` and `data-bp-part`), so the drawing and the UI share one clock.
 * Call it while the plane is flat (no transform), or the rectangles come back in perspective.
 */
export function readBlueprint(board: HTMLElement, roots: HTMLElement[]): Blueprint {
  const origin = board.getBoundingClientRect()
  const parts: Part[] = []
  const callouts: Callout[] = []
  const items: ItemFacts[] = []
  const perItem = Math.floor(MAX_PARTS / Math.max(1, roots.length))

  roots.forEach((root, item) => {
    const start = slotStart(item)
    const lift = start + FILM.draw
    const own = limitParts(readParts(root, origin, item), perItem)
    own.forEach(({ element, ...part }, index) => {
      // The outline goes first, in the drawing and in turning real.
      const delay = index === 0 ? start : partDelay(index - 1, own.length - 1, start + 380, FILM.draw - 900)
      const reveal = index === 0 ? lift : partDelay(index - 1, own.length - 1, lift + 180, FILM.materialize - 280)
      parts.push({ ...part, delay, reveal })
      // An element can hold several lines of text; it turns real with the first.
      if (!element.hasAttribute("data-bp-part")) {
        element.setAttribute("data-bp-part", "")
        element.style.setProperty("--m", String(reveal))
      }
    })

    const outline = own[0]
    const style = getComputedStyle(root)
    items.push({
      lift,
      radius: outline.radius,
      solid: isBox(style),
      origin: { x: outline.x, y: outline.y },
      centre: { x: round(outline.x + outline.width / 2), y: round(outline.y + outline.height / 2) },
    })

    const padding = Number.parseFloat(style.paddingTop) || Number.parseFloat(getComputedStyle(root.firstElementChild ?? root).paddingTop) || 0
    const calloutAt = start + 800
    callouts.push({
      item,
      axis: "height",
      x: outline.x + outline.width + 18,
      y: outline.y,
      length: outline.height,
      label: sizeLabel(slotName(root.dataset.bpName, "card"), outline.width, outline.height),
      detail: [`RADIUS ${Math.round(outline.radius)}`, padding ? `PAD ${Math.round(padding)}` : ""].filter(Boolean).join(" · "),
      delay: calloutAt,
    })

    const next = roots[item + 1]
    if (next) {
      const nextBox = relative(next.getBoundingClientRect(), origin)
      const gap = nextBox.x - (outline.x + outline.width)
      if (gap > 4) {
        callouts.push({ item, axis: "gap", x: outline.x + outline.width, y: Math.max(outline.y, nextBox.y) - 22, length: round(gap), label: `GAP ${Math.round(gap)}`, delay: calloutAt + 600 })
      }
    }

    const control = root.querySelector<HTMLElement>("[data-slot='button'], button")
    if (control) {
      const box = relative(pressTargetOrSelf(root, control).getBoundingClientRect(), origin)
      callouts.push({ item, axis: "width", x: box.x, y: box.y + box.height + 12, length: box.width, label: sizeLabel("button", box.width, box.height), delay: calloutAt + 300 })
    }
  })

  const first = parts[0] ?? { x: 0, y: 0, width: 0, height: 0 }
  const target = roots[0] ? relative(pressTarget(roots[0]).getBoundingClientRect(), origin) : first
  return {
    parts,
    callouts,
    items,
    focus: {
      corner: { x: first.x + Math.min(150, first.width / 3), y: first.y + Math.min(110, first.height / 3) },
      target: { x: round(target.x + target.width / 2), y: round(target.y + target.height / 2) },
    },
  }
}

function pressTargetOrSelf(root: HTMLElement, fallback: HTMLElement) {
  const target = pressTarget(root)
  return target === root ? fallback : target
}

/** SVG path of a rounded rectangle, started at the top-left corner so the line draws clockwise from there. */
export function roundedPath({ x, y, width, height, radius }: Pick<Part, "x" | "y" | "width" | "height" | "radius">) {
  const r = Math.max(0, Math.min(radius, width / 2, height / 2))
  if (r === 0) return `M${x} ${y}h${width}v${height}h${-width}z`
  return [
    `M${x} ${y + r}`,
    `a${r} ${r} 0 0 1 ${r} ${-r}`,
    `h${round(width - 2 * r)}`,
    `a${r} ${r} 0 0 1 ${r} ${r}`,
    `v${round(height - 2 * r)}`,
    `a${r} ${r} 0 0 1 ${-r} ${r}`,
    `h${round(-(width - 2 * r))}`,
    `a${r} ${r} 0 0 1 ${-r} ${-r}`,
    "z",
  ].join("")
}
