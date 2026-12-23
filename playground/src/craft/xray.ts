import { spacingEquivalent } from "./spacing-measurements"

/** One measured band of space: a side of padding, or the gap between two neighbours. */
export type XrayMark = {
  kind: "padding" | "gap"
  /** Rendered size in px, to one decimal. */
  value: number
  /** The spacing token with this value, or null when the value is off the scale. */
  token: string | null
  left: number
  top: number
  width: number
  height: number
}

export type XraySummary = {
  total: number
  onScale: number
  values: { value: number; token: string | null; count: number }[]
}

const round = (value: number) => Math.round(value * 10) / 10
const close = (a: number, b: number) => Math.abs(a - b) < 0.6

/**
 * Padding and flex or grid gaps relative to `root`. Pass layout owners to
 * measure just those groups, leaving their nested groups out of the overlay.
 * Gaps are only drawn where the rendered distance equals the
 * declared gap, so space made by `justify-between` or a stretching child is not
 * counted as a gap.
 */
export function measureSpacing(
  root: HTMLElement,
  elements: Iterable<HTMLElement> = root.querySelectorAll<HTMLElement>("*"),
): XrayMark[] {
  const origin = root.getBoundingClientRect()
  const marks: XrayMark[] = []

  for (const element of elements) {
    if (!(element instanceof HTMLElement) || element.closest("[data-xray-ignore]")) continue
    const rect = element.getBoundingClientRect()
    if (rect.width < 2 || rect.height < 2) continue
    const style = getComputedStyle(element)
    if (style.visibility === "hidden") continue

    const read = (property: string) => Number.parseFloat(style.getPropertyValue(property)) || 0
    const add = (kind: XrayMark["kind"], value: number, left: number, top: number, width: number, height: number) => {
      if (value < 0.5 || width < 0.5 || height < 0.5) return
      marks.push({ kind, value: round(value), token: spacingEquivalent(`${round(value)}px`, style), left: left - origin.left, top: top - origin.top, width, height })
    }

    const padding = { top: read("padding-top"), right: read("padding-right"), bottom: read("padding-bottom"), left: read("padding-left") }
    const border = { top: read("border-top-width"), right: read("border-right-width"), bottom: read("border-bottom-width"), left: read("border-left-width") }
    // A bordered part often subtracts its border from the padding so the content
    // still sits a whole step from the edge. When the padding alone is off the
    // scale but padding plus border is on it, the inset is what was designed.
    const inset = (side: keyof typeof padding) => {
      const alone = padding[side]
      // Browsers snap a 1px border to whole device pixels (0.67px at 150% scaling), so count the declared width.
      const line = border[side] < 0.3 ? 0 : Math.max(1, Math.round(border[side]))
      const withBorder = alone + line
      if (alone < 0.5 || line === 0 || spacingEquivalent(`${round(alone)}px`, style)) return alone
      return spacingEquivalent(`${round(withBorder)}px`, style) ? withBorder : alone
    }
    const top = inset("top")
    const bottom = inset("bottom")
    const left = inset("left")
    const right = inset("right")
    // Bands are drawn from the content edge outwards, so an inset covers its border too.
    const contentTop = rect.top + border.top + padding.top
    const contentBottom = rect.bottom - border.bottom - padding.bottom
    const contentLeft = rect.left + border.left + padding.left
    const contentRight = rect.right - border.right - padding.right
    const bandLeft = contentLeft - left
    const bandWidth = contentRight + right - bandLeft
    add("padding", top, bandLeft, contentTop - top, bandWidth, top)
    add("padding", bottom, bandLeft, contentBottom, bandWidth, bottom)
    add("padding", left, bandLeft, contentTop, left, contentBottom - contentTop)
    add("padding", right, contentRight, contentTop, right, contentBottom - contentTop)

    if (!style.display.includes("flex") && !style.display.includes("grid")) continue
    const rowGap = read("row-gap")
    const columnGap = read("column-gap")
    if (rowGap < 0.5 && columnGap < 0.5) continue

    const boxes = Array.from(element.children)
      .filter((child): child is HTMLElement => child instanceof HTMLElement && !["absolute", "fixed"].includes(getComputedStyle(child).position))
      .map((child) => child.getBoundingClientRect())
      .filter((box) => box.width >= 1 && box.height >= 1)

    for (const box of boxes) {
      // Nearest neighbour to the right and below; each pair is then counted once.
      let right: DOMRect | null = null
      let below: DOMRect | null = null
      for (const other of boxes) {
        if (other === box) continue
        const overlapY = Math.min(box.bottom, other.bottom) - Math.max(box.top, other.top)
        const overlapX = Math.min(box.right, other.right) - Math.max(box.left, other.left)
        if (overlapY > 0 && other.left >= box.right - 0.5 && (!right || other.left < right.left)) right = other
        if (overlapX > 0 && other.top >= box.bottom - 0.5 && (!below || other.top < below.top)) below = other
      }
      if (right && columnGap >= 0.5 && close(right.left - box.right, columnGap)) {
        const top = Math.max(box.top, right.top)
        add("gap", columnGap, box.right, top, right.left - box.right, Math.min(box.bottom, right.bottom) - top)
      }
      if (below && rowGap >= 0.5 && close(below.top - box.bottom, rowGap)) {
        const left = Math.max(box.left, below.left)
        add("gap", rowGap, left, box.bottom, Math.min(box.right, below.right) - left, below.top - box.bottom)
      }
    }
  }
  return marks
}

/** How many measurements there are, how many sit on the spacing scale, and each distinct value. */
export function summarizeSpacing(marks: Pick<XrayMark, "value" | "token">[]): XraySummary {
  const byValue = new Map<number, { value: number; token: string | null; count: number }>()
  for (const mark of marks) {
    const entry = byValue.get(mark.value) ?? { value: mark.value, token: mark.token, count: 0 }
    entry.count += 1
    byValue.set(mark.value, entry)
  }
  return {
    total: marks.length,
    onScale: marks.filter((mark) => mark.token).length,
    values: [...byValue.values()].sort((a, b) => a.value - b.value),
  }
}

/** "--bh-space-5xl-24" reads as "5xl-24". */
export function tokenLabel(token: string) {
  return token.replace("--bh-space-", "")
}
