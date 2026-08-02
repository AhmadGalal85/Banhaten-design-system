/**
 * Runtime anatomy measurement.
 *
 * Every number rendered by the anatomy inspector is read back from the live DOM
 * instead of being hand-authored per component, so specs can never drift from
 * the shipped component. Rect-derived values are divided by the preview zoom
 * factor; computed-style values are already unscaled by transforms.
 */

export type AnatomyAxis = "block" | "inline"

export type AnatomyMeasureKind =
  | "border"
  | "gap"
  | "padding"
  | "part"
  | "size"

export type AnatomySegment = {
  /** Stable id used to cross-link a spec row with its ruler segment. */
  id: string
  axis: AnatomyAxis
  kind: AnatomyMeasureKind
  label: string
  /** Logical px offset from the logical start edge of the root box. */
  offset: number
  size: number
}

export type AnatomyMeasurement = {
  blockSize: number
  borderWidth: number
  direction: "ltr" | "rtl"
  fontSize: number
  inlineSize: number
  lineHeight: number
  radius: number
  radiusIsPill: boolean
  segments: AnatomySegment[]
}

const MIN_VISIBLE_SEGMENT = 0.4

export function measureAnatomy(
  root: HTMLElement | null,
  zoom = 1,
  partSelector?: string
): AnatomyMeasurement | null {
  if (!root || !root.isConnected) return null

  const rect = root.getBoundingClientRect()
  const inlineSize = rect.width / zoom
  const blockSize = rect.height / zoom

  if (inlineSize <= 0 || blockSize <= 0) return null

  const styles = window.getComputedStyle(root)
  const direction = styles.direction === "rtl" ? "rtl" : "ltr"
  const isRtl = direction === "rtl"

  const padTop = toPx(styles.paddingTop)
  const padBottom = toPx(styles.paddingBottom)
  const padLeft = toPx(styles.paddingLeft)
  const padRight = toPx(styles.paddingRight)
  const padInlineStart = isRtl ? padRight : padLeft
  const padInlineEnd = isRtl ? padLeft : padRight

  const borderTop = toPx(styles.borderTopWidth)
  const borderLeft = toPx(styles.borderLeftWidth)
  const borderRight = toPx(styles.borderRightWidth)
  const borderInlineStart = isRtl ? borderRight : borderLeft
  const borderInlineEnd = isRtl ? borderLeft : borderRight
  const borderWidth = Math.max(
    borderTop,
    borderLeft,
    borderRight,
    toPx(styles.borderBottomWidth)
  )

  const fontSize = toPx(styles.fontSize)
  const lineHeight =
    styles.lineHeight === "normal" ? fontSize * 1.2 : toPx(styles.lineHeight)

  const radius = toPx(styles.borderTopLeftRadius)
  const radiusIsPill = radius > 0 && radius >= blockSize / 2 - 0.5

  const parts = collectParts(root, rect, zoom, isRtl, partSelector)
  const segments: AnatomySegment[] = []

  // Inline axis, walked in logical order from the logical start edge.
  let cursor = 0

  if (borderInlineStart > MIN_VISIBLE_SEGMENT) {
    segments.push({
      id: "border-inline-start",
      axis: "inline",
      kind: "border",
      label: "BORDER",
      offset: cursor,
      size: borderInlineStart,
    })
  }
  cursor += borderInlineStart

  if (padInlineStart > MIN_VISIBLE_SEGMENT) {
    segments.push({
      id: "padding-inline-start",
      axis: "inline",
      kind: "padding",
      label: "PAD",
      offset: cursor,
      size: padInlineStart,
    })
  }
  cursor += padInlineStart

  let gapIndex = 0
  parts.forEach((part, index) => {
    const gap = part.start - cursor
    if (gap > MIN_VISIBLE_SEGMENT) {
      segments.push({
        id: `gap-${gapIndex}`,
        axis: "inline",
        kind: "gap",
        label: "GAP",
        offset: cursor,
        size: gap,
      })
      gapIndex += 1
    }

    segments.push({
      id: `part-${index}`,
      axis: "inline",
      kind: "part",
      label: part.label,
      offset: part.start,
      size: part.size,
    })

    cursor = part.start + part.size
  })

  const trailing = inlineSize - borderInlineEnd - cursor
  if (trailing > MIN_VISIBLE_SEGMENT) {
    segments.push({
      id: "padding-inline-end",
      axis: "inline",
      kind: "padding",
      label: "PAD",
      offset: cursor,
      size: trailing,
    })
  }

  if (borderInlineEnd > MIN_VISIBLE_SEGMENT) {
    segments.push({
      id: "border-inline-end",
      axis: "inline",
      kind: "border",
      label: "BORDER",
      offset: inlineSize - borderInlineEnd,
      size: borderInlineEnd,
    })
  }

  // Block axis. Border segments are included so the ruler spans the full box.
  const borderBottom = toPx(styles.borderBottomWidth)
  const contentBlockSize = Math.max(
    0,
    blockSize - padTop - padBottom - borderTop - borderBottom
  )

  if (borderTop > MIN_VISIBLE_SEGMENT) {
    segments.push({
      id: "border-block-start",
      axis: "block",
      kind: "border",
      label: "BORDER",
      offset: 0,
      size: borderTop,
    })
  }

  if (padTop > MIN_VISIBLE_SEGMENT) {
    segments.push({
      id: "padding-block-start",
      axis: "block",
      kind: "padding",
      label: "PAD",
      offset: borderTop,
      size: padTop,
    })
  }

  segments.push({
    id: "content-block",
    axis: "block",
    kind: "size",
    label: "CONTENT",
    offset: borderTop + padTop,
    size: contentBlockSize,
  })

  if (padBottom > MIN_VISIBLE_SEGMENT) {
    segments.push({
      id: "padding-block-end",
      axis: "block",
      kind: "padding",
      label: "PAD",
      offset: borderTop + padTop + contentBlockSize,
      size: padBottom,
    })
  }

  if (borderBottom > MIN_VISIBLE_SEGMENT) {
    segments.push({
      id: "border-block-end",
      axis: "block",
      kind: "border",
      label: "BORDER",
      offset: blockSize - borderBottom,
      size: borderBottom,
    })
  }

  return {
    blockSize,
    borderWidth,
    direction,
    fontSize,
    inlineSize,
    lineHeight,
    radius,
    radiusIsPill,
    segments,
  }
}

type PartBox = {
  label: string
  size: number
  start: number
}

/**
 * Collects the laid-out content runs inside the component: element children and
 * bare text nodes alike, so a label that is not wrapped in an element still
 * shows up as a measured segment.
 */
function collectParts(
  root: HTMLElement,
  rootRect: DOMRect,
  zoom: number,
  isRtl: boolean,
  partSelector?: string
): PartBox[] {
  const boxes: PartBox[] = []
  const nodes: Node[] = partSelector
    ? Array.from(root.querySelectorAll<HTMLElement>(partSelector))
    : Array.from(root.childNodes)

  for (const node of nodes) {
    if (node.nodeType === Node.TEXT_NODE) {
      const text = node.textContent || ""
      if (!text.trim()) continue

      const range = document.createRange()
      range.selectNodeContents(node)
      const rect = range.getBoundingClientRect()
      range.detach()

      if (rect.width <= 0) continue
      boxes.push(toPartBox(rect, rootRect, zoom, isRtl, "TEXT"))
      continue
    }

    if (node.nodeType !== Node.ELEMENT_NODE) continue

    const element = node as HTMLElement
    const elementStyles = window.getComputedStyle(element)

    if (
      elementStyles.display === "none" ||
      elementStyles.position === "absolute" ||
      elementStyles.position === "fixed" ||
      elementStyles.visibility === "hidden"
    ) {
      continue
    }

    const rect = element.getBoundingClientRect()
    if (rect.width <= 0 || rect.height <= 0) continue

    boxes.push(toPartBox(rect, rootRect, zoom, isRtl, labelForElement(element)))
  }

  return boxes.sort((a, b) => a.start - b.start)
}

function toPartBox(
  rect: DOMRect,
  rootRect: DOMRect,
  zoom: number,
  isRtl: boolean,
  label: string
): PartBox {
  const start = isRtl
    ? (rootRect.right - rect.right) / zoom
    : (rect.left - rootRect.left) / zoom

  return { label, size: rect.width / zoom, start }
}

function labelForElement(element: HTMLElement) {
  const explicit = element.dataset.anatomyLabel
  if (explicit) return explicit.toUpperCase()

  const slot = element.dataset.slot
  if (slot?.includes("icon")) return "ICON"
  if (slot && /(?:copy|label|text|title)/.test(slot)) return "TEXT"

  const tag = element.tagName.toLowerCase()
  if (tag === "img") return "IMAGE"
  if (tag === "input" || tag === "textarea") return "FIELD"
  if (tag === "svg") return "ICON"

  // Only a wrapper that holds nothing but an icon counts as one. Without the
  // text check, any content block containing an icon would be reported as an
  // ICON the width of the whole block.
  if (element.querySelector("svg") && !element.textContent?.trim()) return "ICON"

  return "PART"
}

function toPx(value: string) {
  const parsed = Number.parseFloat(value)
  return Number.isFinite(parsed) ? parsed : 0
}
