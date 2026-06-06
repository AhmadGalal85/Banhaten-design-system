import * as React from "react"
import { MinusIcon, PlusIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Select, SelectMenuItem } from "@/components/ui/select"
import { cn } from "@/lib/utils"
import { shadowSpecs } from "../button-spec"

export type Direction = "ltr" | "rtl"

export function ComponentPageHeader({
  title,
  description,
}: {
  title: string
  description: string
}) {
  return (
    <div className="mb-8 border-b border-border pb-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-0">
          <h2 className="text-2xl font-semibold tracking-normal">{title}</h2>
          <p dir="auto" className="mt-2 max-w-3xl text-sm leading-6 text-muted-foreground">
            {description}
          </p>
        </div>
      </div>
    </div>
  )
}

export function SectionHeader({
  title,
  description,
}: {
  title: string
  description: string
}) {
  return (
    <div className="max-w-3xl">
      <h2 className="text-lg font-semibold tracking-normal">{title}</h2>
      <p dir="auto" className="mt-1 text-sm leading-6 text-muted-foreground">
        {description}
      </p>
    </div>
  )
}

export function SummaryChip({
  label,
  value,
  tone = "default",
}: {
  label: string
  value: string
  tone?: "default" | "neutral" | "success"
}) {
  return (
    <span
      className={
        tone === "success"
          ? "inline-flex items-center gap-2 rounded-md border border-success/30 bg-success/10 px-3 py-1.5 text-xs font-medium text-success"
          : tone === "neutral"
            ? "inline-flex items-center gap-2 rounded-md border border-border bg-muted px-3 py-1.5 text-xs font-medium"
            : "inline-flex items-center gap-2 rounded-md border border-border bg-card px-3 py-1.5 text-xs font-medium"
      }
    >
      <span className="text-muted-foreground">{label}</span>
      <span>{value}</span>
    </span>
  )
}

export function InspectorSelect({
  label,
  value,
  options,
  open,
  onChange,
  onOpenChange,
}: {
  label: string
  value: string
  options: { value: string; label: string }[]
  open: boolean
  onChange: (value: string) => void
  onOpenChange: (open: boolean) => void
}) {
  const selectedOption =
    options.find((option) => option.value === value) || options[0]

  return (
    <Select
      className="[--bh-select-width:100%]"
      hasHelperText={false}
      hasLeadingIcon={false}
      hasTrailingIcon={false}
      label={label}
      onTriggerClick={() => onOpenChange(!open)}
      open={open}
      size="lg"
      state={open ? "focused" : "filled"}
      triggerClassName="min-h-12"
      value={selectedOption?.label || value}
    >
      {options.map((option) => (
        <SelectMenuItem
          key={option.value}
          label={option.label}
          onClick={() => {
            onChange(option.value)
            onOpenChange(false)
          }}
          onMouseDown={(event) => event.preventDefault()}
          selected={option.value === value}
        />
      ))}
    </Select>
  )
}

export function ComponentInspector({
  id,
  title = "Zoom Inspector",
  description,
  canvasTitle,
  canvasSummary,
  controls,
  selectedNode,
  children,
  properties,
}: {
  id: string
  title?: string
  description: string
  canvasTitle: string
  canvasSummary: string
  controls?: React.ReactNode
  selectedNode: string
  children: React.ReactNode
  properties: React.ReactNode
}) {
  return (
    <section id={id} className="border-b border-border pb-8">
      <SectionHeader title={title} description={description} />

      <div className="mt-5 grid gap-4 xl:grid-cols-[minmax(0,1fr)_minmax(20rem,0.36fr)]">
        <div className="min-w-0 overflow-hidden rounded-md border border-border bg-card">
          <div className="border-b border-border p-5">
            <div>
              <h3 className="text-lg font-semibold">{canvasTitle}</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                {canvasSummary}
              </p>
            </div>

            {controls && (
              <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-3 [&>div]:mt-0 [&_label]:mt-0 [&_[data-slot=button]]:h-7 [&_[data-slot=button]]:px-1.5 [&_[data-slot=button]]:py-1 [&_[data-slot=button]]:text-xs [&_[data-slot=button]_[data-slot=button-label]]:px-0.5">
                {controls}
              </div>
            )}
          </div>

          <div className="p-5">{children}</div>
        </div>

        <ComponentPropertiesPanel selectedNode={selectedNode}>
          {properties}
        </ComponentPropertiesPanel>
      </div>
    </section>
  )
}

export function ComponentPropertiesPanel({
  selectedNode,
  children,
}: {
  selectedNode: string
  children: React.ReactNode
}) {
  return (
    <aside className="min-w-0 rounded-md border border-border bg-card">
      <div className="border-b border-border p-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="text-sm font-semibold">Figma Properties</h3>
            <p className="mt-1 text-xs text-muted-foreground">
              Selected node: {selectedNode}
            </p>
          </div>
          <span className="rounded-sm bg-primary px-2 py-1 text-xs font-medium text-primary-foreground">
            Inspect
          </span>
        </div>
      </div>

      <div className="grid gap-4 p-4">{children}</div>
    </aside>
  )
}

export function InspectorPropertyRows({ rows }: { rows: [string, string][] }) {
  return (
    <>
      {rows.map(([label, value], index) => (
        <PropertyRow key={`${label}-${index}`} label={label} value={value} />
      ))}
    </>
  )
}

export function PropertySection({
  title,
  children,
}: {
  title: string
  children: React.ReactNode
}) {
  return (
    <section className="grid gap-2 border-b border-border pb-4 last:border-b-0 last:pb-0">
      <h4 className="text-xs font-semibold uppercase tracking-normal text-muted-foreground">
        {title}
      </h4>
      <div className="grid gap-2">{children}</div>
    </section>
  )
}

export function PropertyRow({
  label,
  value,
  token,
}: {
  label: string
  value: string
  token?: string
}) {
  return (
    <div className="grid grid-cols-[5.5rem_minmax(0,1fr)] gap-3 text-xs">
      <span className="font-medium text-muted-foreground">{label}</span>
      <span className="min-w-0">
        <span className="block truncate font-medium text-foreground" title={value}>
          {value || "-"}
        </span>
        {token && (
          <span className="mt-0.5 block truncate text-muted-foreground" title={token}>
            {token}
          </span>
        )}
      </span>
    </div>
  )
}

export function ColorPropertyRow({
  label,
  name,
  token,
  value,
}: {
  label: string
  name: string
  token: string
  value: string
}) {
  const isEmptyPaint =
    token === "transparent" ||
    value === "transparent" ||
    token === "none" ||
    value === "none"
  const swatchStyle: React.CSSProperties = isEmptyPaint
    ? {
        backgroundColor: "transparent",
        backgroundImage:
          "linear-gradient(45deg, rgb(0 0 0 / 0.1) 25%, transparent 25%), linear-gradient(-45deg, rgb(0 0 0 / 0.1) 25%, transparent 25%), linear-gradient(45deg, transparent 75%, rgb(0 0 0 / 0.1) 75%), linear-gradient(-45deg, transparent 75%, rgb(0 0 0 / 0.1) 75%)",
        backgroundPosition: "0 0, 0 6px, 6px -6px, -6px 0",
        backgroundSize: "12px 12px",
      }
    : token.startsWith("--")
      ? { backgroundColor: `var(${token})` }
      : { backgroundColor: value }

  return (
    <div className="grid grid-cols-[5.5rem_minmax(0,1fr)] gap-3 text-xs">
      <span className="font-medium text-muted-foreground">{label}</span>
      <span className="flex min-w-0 items-start gap-2">
        <span
          className="mt-0.5 size-5 shrink-0 rounded-sm border border-border"
          style={swatchStyle}
        />
        <span className="min-w-0">
          <span className="block truncate font-medium text-foreground" title={name}>
            {name}
          </span>
          <span className="mt-0.5 block truncate text-muted-foreground" title={token}>
            {token}
          </span>
          <span className="mt-0.5 block truncate text-muted-foreground" title={value}>
            {value || "-"}
          </span>
        </span>
      </span>
    </div>
  )
}

export function ControlGroup({
  label,
  children,
}: {
  label: string
  children: React.ReactNode
}) {
  return (
    <div className="mt-3">
      <p className="text-[11px] font-medium text-muted-foreground">{label}</p>
      <div className="mt-1.5 flex flex-wrap gap-1.5">{children}</div>
    </div>
  )
}

export function ZoomControl({
  value,
  onChange,
  min = 1,
  max = 4,
}: {
  value: number
  onChange: React.Dispatch<React.SetStateAction<number>>
  min?: number
  max?: number
}) {
  const updateZoom = (nextValue: number) => {
    onChange(Math.min(max, Math.max(min, Number(nextValue.toFixed(2)))))
  }

  return (
    <label className="grid gap-1.5 text-[11px] font-medium text-muted-foreground">
      <span>Zoom {value.toFixed(2)}x</span>
      <div className="flex items-center gap-1.5">
        <Button
          aria-label="Decrease zoom"
          disabled={value <= min}
          onClick={() => updateZoom(value - 0.25)}
          size="icon-xs"
          type="button"
          variant="outline"
        >
          <MinusIcon />
        </Button>
        <input
          aria-label="Preview zoom"
          className="min-w-0 flex-1 accent-primary"
          max={max}
          min={min}
          onChange={(event) => updateZoom(Number(event.currentTarget.value))}
          onInput={(event) => updateZoom(Number(event.currentTarget.value))}
          step="0.25"
          type="range"
          value={value}
        />
        <Button
          aria-label="Increase zoom"
          disabled={value >= max}
          onClick={() => updateZoom(value + 0.25)}
          size="icon-xs"
          type="button"
          variant="outline"
        >
          <PlusIcon />
        </Button>
      </div>
    </label>
  )
}

type InspectionRect = {
  bottom: number
  height: number
  left: number
  right: number
  top: number
  width: number
}

type InspectionLine = {
  id: string
  label: string
  orientation: "horizontal" | "vertical"
  x1: number
  x2: number
  y1: number
  y2: number
}

type InspectionDetails = {
  cursor: { x: number; y: number }
  icon: [string, string][]
  lines: InspectionLine[]
  rect: InspectionRect
  spacing: [string, string][]
  subtitle: string
  surface: [string, string][]
  title: string
  typography: [string, string][]
}

export function InspectableSurface({
  children,
  className,
  scale = 1,
}: {
  children: React.ReactNode
  className?: string
  scale?: number
}) {
  const stageRef = React.useRef<HTMLDivElement>(null)
  const frameRef = React.useRef<number | null>(null)
  const pointerRef = React.useRef<{ x: number; y: number } | null>(null)
  const [inspection, setInspection] = React.useState<InspectionDetails | null>(
    null
  )

  const inspectPointer = React.useCallback(() => {
    frameRef.current = null

    const pointer = pointerRef.current
    const stage = stageRef.current

    if (!pointer || !stage) {
      return
    }

    setInspection(readInspectionDetails(stage, pointer, scale))
  }, [scale])

  const handlePointerMove = React.useCallback(
    (event: React.PointerEvent<HTMLDivElement>) => {
      pointerRef.current = { x: event.clientX, y: event.clientY }

      if (frameRef.current === null) {
        frameRef.current = window.requestAnimationFrame(inspectPointer)
      }
    },
    [inspectPointer]
  )

  const clearInspection = React.useCallback(() => {
    pointerRef.current = null

    if (frameRef.current !== null) {
      window.cancelAnimationFrame(frameRef.current)
      frameRef.current = null
    }

    setInspection(null)
  }, [])

  React.useEffect(() => clearInspection, [clearInspection])

  return (
    <div
      ref={stageRef}
      className={cn("relative", className)}
      data-inspection-stage="true"
    >
      {children}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-20 cursor-crosshair"
        data-inspection-overlay="true"
        onPointerCancel={clearInspection}
        onPointerLeave={clearInspection}
        onPointerMove={handlePointerMove}
      />
      {inspection && <InspectionOverlay inspection={inspection} />}
    </div>
  )
}

function InspectionOverlay({ inspection }: { inspection: InspectionDetails }) {
  const tooltipPosition = getTooltipPosition(inspection.cursor)

  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed z-[120] rounded-sm border border-primary bg-primary/10 shadow-[0_0_0_1px_hsl(var(--primary)/0.35)]"
        data-inspection-ruler="true"
        style={{
          height: `${inspection.rect.height}px`,
          left: `${inspection.rect.left}px`,
          top: `${inspection.rect.top}px`,
          width: `${inspection.rect.width}px`,
        }}
      />

      {inspection.lines.map((line) => (
        <React.Fragment key={line.id}>
          <div
            aria-hidden="true"
            className="pointer-events-none fixed z-[121] bg-primary"
            data-inspection-ruler="true"
            style={getLineStyle(line)}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none fixed z-[122] rounded-sm bg-primary px-1.5 py-0.5 text-[10px] font-medium leading-none text-primary-foreground shadow-sm"
            data-inspection-ruler="true"
            style={getLineLabelStyle(line)}
          >
            {line.label}
          </div>
        </React.Fragment>
      ))}

      <div
        className="pointer-events-none fixed z-[130] max-h-[calc(100vh-1rem)] w-[18rem] overflow-hidden rounded-md border border-border bg-popover p-3 text-xs text-popover-foreground shadow-lg"
        data-inspection-ruler="true"
        style={tooltipPosition}
      >
        <div>
          <p className="font-semibold text-foreground">{inspection.title}</p>
          <p className="mt-0.5 text-[11px] text-muted-foreground">
            {inspection.subtitle}
          </p>
        </div>

        <InspectionRows title="Spacing" rows={inspection.spacing} />
        <InspectionRows title="Typography" rows={inspection.typography} />
        <InspectionRows title="Icon" rows={inspection.icon} />
        <InspectionRows title="Surface" rows={inspection.surface} />
      </div>
    </>
  )
}

function InspectionRows({
  rows,
  title,
}: {
  rows: [string, string][]
  title: string
}) {
  if (rows.length === 0) {
    return null
  }

  return (
    <div className="mt-2 border-t border-border pt-2">
      <p className="text-[10px] font-semibold uppercase tracking-normal text-muted-foreground">
        {title}
      </p>
      <div className="mt-1 grid gap-1">
        {rows.map(([label, value]) => (
          <div
            key={`${title}-${label}`}
            className="grid grid-cols-[5.75rem_minmax(0,1fr)] gap-2"
          >
            <span className="text-muted-foreground">{label}</span>
            <span className="min-w-0 truncate font-medium" title={value}>
              {value}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

function readInspectionDetails(
  stage: HTMLElement,
  pointer: { x: number; y: number },
  scale: number
): InspectionDetails | null {
  const element = getInspectableElement(stage, pointer)

  if (!element) {
    return null
  }

  const rect = toInspectionRect(element.getBoundingClientRect())
  const styles = window.getComputedStyle(element)
  const safeScale = Math.max(0.01, scale)
  const parent = getInspectableParent(element, stage)
  const parentStyles = parent ? window.getComputedStyle(parent) : null
  const siblingGaps = getSiblingGaps(element, rect, safeScale)
  const parentGaps = getParentGaps(rect, parent, parentStyles, safeScale)
  const lines = getInspectionLines(siblingGaps, parentGaps)

  return {
    cursor: pointer,
    icon: getIconRows(element, styles, rect, safeScale),
    lines,
    rect,
    spacing: getSpacingRows(styles, rect, safeScale, siblingGaps, parentGaps),
    subtitle: getElementSubtitle(element),
    surface: getSurfaceRows(styles),
    title: getElementTitle(element),
    typography: getTypographyRows(element, styles),
  }
}

function getInspectableElement(
  stage: HTMLElement,
  pointer: { x: number; y: number }
): Element | null {
  const elements = document.elementsFromPoint(pointer.x, pointer.y)

  for (const element of elements) {
    if (!stage.contains(element)) {
      continue
    }

    if (
      element.closest("[data-inspection-overlay], [data-inspection-ruler]")
    ) {
      continue
    }

    if (
      element instanceof HTMLElement &&
      (element.dataset.inspectionStage || element.dataset.inspectionContent)
    ) {
      continue
    }

    const candidate = normalizeInspectableElement(element, stage)

    if (!candidate || !stage.contains(candidate)) {
      continue
    }

    if (
      candidate.closest("[data-inspection-overlay], [data-inspection-ruler]")
    ) {
      continue
    }

    const rect = candidate.getBoundingClientRect()

    if (rect.width >= 2 && rect.height >= 2) {
      return candidate
    }
  }

  return null
}

function normalizeInspectableElement(element: Element, stage: HTMLElement) {
  const svg = element.closest("svg")

  if (svg && stage.contains(svg)) {
    return svg
  }

  return element
}

function getInspectableParent(element: Element, stage: HTMLElement) {
  const parent = element.parentElement

  if (!parent || parent === stage || !stage.contains(parent)) {
    return null
  }

  return parent
}

function getElementTitle(element: Element) {
  const slot = element.getAttribute("data-slot")
  const tagName = element.tagName.toLowerCase()

  if (slot) {
    return slot
      .split("-")
      .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
      .join(" ")
  }

  if (tagName === "svg") {
    return "Icon"
  }

  const text = element.textContent?.trim().replace(/\s+/g, " ")

  if (text) {
    return text.length > 28 ? `${text.slice(0, 28)}...` : text
  }

  return tagName
}

function getElementSubtitle(element: Element) {
  const tagName = element.tagName.toLowerCase()
  const slot = element.getAttribute("data-slot")
  const state = element.getAttribute("data-state")
  const type = element.getAttribute("data-type")
  const size = element.getAttribute("data-size")
  const parts = [`<${tagName}>`]

  if (slot) {
    parts.push(`slot ${slot}`)
  }

  if (type) {
    parts.push(`type ${type}`)
  }

  if (size) {
    parts.push(`size ${size}`)
  }

  if (state) {
    parts.push(`state ${state}`)
  }

  return parts.join(" / ")
}

function getSpacingRows(
  styles: CSSStyleDeclaration,
  rect: InspectionRect,
  scale: number,
  siblingGaps: Record<string, InspectionGap | null>,
  parentGaps: Record<string, InspectionGap | null>
): [string, string][] {
  const adjacent = formatGapSummary(siblingGaps)
  const parentInset = formatGapSummary(parentGaps)

  return [
    ["Size", `${formatDistance(rect.width, scale)} x ${formatDistance(rect.height, scale)}`],
    ["Padding", formatBoxValues(styles, "padding")],
    ["Margin", formatBoxValues(styles, "margin")],
    ["Adjacent", adjacent || "-"],
    ["Parent inset", parentInset || "-"],
  ]
}

function getTypographyRows(
  element: Element,
  styles: CSSStyleDeclaration
): [string, string][] {
  const text = element.textContent?.trim()

  if (!text || element.tagName.toLowerCase() === "svg") {
    return []
  }

  return [
    ["Font", getPrimaryFont(styles.fontFamily)],
    ["Size", styles.fontSize],
    ["Weight", styles.fontWeight],
    ["Line height", styles.lineHeight],
    ["Letter space", styles.letterSpacing],
    ["Color", styles.color],
  ]
}

function getIconRows(
  element: Element,
  styles: CSSStyleDeclaration,
  rect: InspectionRect,
  scale: number
): [string, string][] {
  if (element.tagName.toLowerCase() !== "svg") {
    return []
  }

  return [
    ["Size", `${formatDistance(rect.width, scale)} x ${formatDistance(rect.height, scale)}`],
    ["Stroke", styles.stroke || "-"],
    ["Fill", styles.fill || "-"],
    ["Color", styles.color || "-"],
  ]
}

function getSurfaceRows(styles: CSSStyleDeclaration): [string, string][] {
  const borderWidth = formatBoxValues(styles, "border-width")
  const borderColor = styles.borderColor || "-"
  const background = styles.backgroundColor || "-"
  const radius = formatBoxValues(styles, "border-radius")
  const shadow = styles.boxShadow === "none" ? "-" : styles.boxShadow

  return [
    ["Background", background],
    ["Border", `${borderWidth} / ${borderColor}`],
    ["Radius", radius],
    ["Shadow", shadow],
  ]
}

type InspectionGap = {
  label: string
  line: InspectionLine
  value: number
}

function getSiblingGaps(
  element: Element,
  rect: InspectionRect,
  scale: number
): Record<string, InspectionGap | null> {
  const parent = element.parentElement
  const gaps: Record<string, InspectionGap | null> = {
    bottom: null,
    left: null,
    right: null,
    top: null,
  }

  if (!parent) {
    return gaps
  }

  Array.from(parent.children).forEach((child) => {
    if (child === element || child.hasAttribute("data-inspection-overlay")) {
      return
    }

    const childRect = toInspectionRect(child.getBoundingClientRect())

    if (childRect.width < 1 || childRect.height < 1) {
      return
    }

    if (hasRangeOverlap(rect.top, rect.bottom, childRect.top, childRect.bottom)) {
      if (childRect.right <= rect.left) {
        setNearestGap(gaps, "left", {
          label: formatDistance(rect.left - childRect.right, scale),
          line: makeHorizontalLine(
            "adjacent-left",
            childRect.right,
            rect.left,
            rect.top + rect.height / 2,
            formatDistance(rect.left - childRect.right, scale)
          ),
          value: rect.left - childRect.right,
        })
      }

      if (childRect.left >= rect.right) {
        setNearestGap(gaps, "right", {
          label: formatDistance(childRect.left - rect.right, scale),
          line: makeHorizontalLine(
            "adjacent-right",
            rect.right,
            childRect.left,
            rect.top + rect.height / 2,
            formatDistance(childRect.left - rect.right, scale)
          ),
          value: childRect.left - rect.right,
        })
      }
    }

    if (hasRangeOverlap(rect.left, rect.right, childRect.left, childRect.right)) {
      if (childRect.bottom <= rect.top) {
        setNearestGap(gaps, "top", {
          label: formatDistance(rect.top - childRect.bottom, scale),
          line: makeVerticalLine(
            "adjacent-top",
            rect.left + rect.width / 2,
            childRect.bottom,
            rect.top,
            formatDistance(rect.top - childRect.bottom, scale)
          ),
          value: rect.top - childRect.bottom,
        })
      }

      if (childRect.top >= rect.bottom) {
        setNearestGap(gaps, "bottom", {
          label: formatDistance(childRect.top - rect.bottom, scale),
          line: makeVerticalLine(
            "adjacent-bottom",
            rect.left + rect.width / 2,
            rect.bottom,
            childRect.top,
            formatDistance(childRect.top - rect.bottom, scale)
          ),
          value: childRect.top - rect.bottom,
        })
      }
    }
  })

  return gaps
}

function getParentGaps(
  rect: InspectionRect,
  parent: HTMLElement | null,
  parentStyles: CSSStyleDeclaration | null,
  scale: number
): Record<string, InspectionGap | null> {
  const gaps: Record<string, InspectionGap | null> = {
    bottom: null,
    left: null,
    right: null,
    top: null,
  }

  if (!parent || !parentStyles) {
    return gaps
  }

  const parentRect = toInspectionRect(parent.getBoundingClientRect())
  const contentRect = {
    bottom: parentRect.bottom - pxValue(parentStyles.paddingBottom),
    left: parentRect.left + pxValue(parentStyles.paddingLeft),
    right: parentRect.right - pxValue(parentStyles.paddingRight),
    top: parentRect.top + pxValue(parentStyles.paddingTop),
  }

  const parentGapValues = {
    bottom: contentRect.bottom - rect.bottom,
    left: rect.left - contentRect.left,
    right: contentRect.right - rect.right,
    top: rect.top - contentRect.top,
  }

  if (parentGapValues.left > 0.5) {
    gaps.left = {
      label: formatDistance(parentGapValues.left, scale),
      line: makeHorizontalLine(
        "parent-left",
        contentRect.left,
        rect.left,
        rect.top + rect.height / 2,
        formatDistance(parentGapValues.left, scale)
      ),
      value: parentGapValues.left,
    }
  }

  if (parentGapValues.right > 0.5) {
    gaps.right = {
      label: formatDistance(parentGapValues.right, scale),
      line: makeHorizontalLine(
        "parent-right",
        rect.right,
        contentRect.right,
        rect.top + rect.height / 2,
        formatDistance(parentGapValues.right, scale)
      ),
      value: parentGapValues.right,
    }
  }

  if (parentGapValues.top > 0.5) {
    gaps.top = {
      label: formatDistance(parentGapValues.top, scale),
      line: makeVerticalLine(
        "parent-top",
        rect.left + rect.width / 2,
        contentRect.top,
        rect.top,
        formatDistance(parentGapValues.top, scale)
      ),
      value: parentGapValues.top,
    }
  }

  if (parentGapValues.bottom > 0.5) {
    gaps.bottom = {
      label: formatDistance(parentGapValues.bottom, scale),
      line: makeVerticalLine(
        "parent-bottom",
        rect.left + rect.width / 2,
        rect.bottom,
        contentRect.bottom,
        formatDistance(parentGapValues.bottom, scale)
      ),
      value: parentGapValues.bottom,
    }
  }

  return gaps
}

function getInspectionLines(
  siblingGaps: Record<string, InspectionGap | null>,
  parentGaps: Record<string, InspectionGap | null>
) {
  const lines: InspectionLine[] = []

  Object.values(siblingGaps).forEach((gap) => {
    if (gap && gap.value > 0.5) {
      lines.push(gap.line)
    }
  })

  Object.values(parentGaps).forEach((gap) => {
    if (gap && gap.value > 0.5 && lines.length < 4) {
      lines.push(gap.line)
    }
  })

  return lines.slice(0, 4)
}

function setNearestGap(
  gaps: Record<string, InspectionGap | null>,
  side: string,
  gap: InspectionGap
) {
  const current = gaps[side]

  if (!current || gap.value < current.value) {
    gaps[side] = gap
  }
}

function makeHorizontalLine(
  id: string,
  x1: number,
  x2: number,
  y: number,
  label: string
): InspectionLine {
  return { id, label, orientation: "horizontal", x1, x2, y1: y, y2: y }
}

function makeVerticalLine(
  id: string,
  x: number,
  y1: number,
  y2: number,
  label: string
): InspectionLine {
  return { id, label, orientation: "vertical", x1: x, x2: x, y1, y2 }
}

function getLineStyle(line: InspectionLine): React.CSSProperties {
  if (line.orientation === "horizontal") {
    return {
      height: "1px",
      left: `${Math.min(line.x1, line.x2)}px`,
      top: `${line.y1}px`,
      width: `${Math.abs(line.x2 - line.x1)}px`,
    }
  }

  return {
    height: `${Math.abs(line.y2 - line.y1)}px`,
    left: `${line.x1}px`,
    top: `${Math.min(line.y1, line.y2)}px`,
    width: "1px",
  }
}

function getLineLabelStyle(line: InspectionLine): React.CSSProperties {
  if (line.orientation === "horizontal") {
    return {
      left: `${Math.min(line.x1, line.x2) + Math.abs(line.x2 - line.x1) / 2}px`,
      top: `${line.y1 - 17}px`,
      transform: "translateX(-50%)",
    }
  }

  return {
    left: `${line.x1 + 6}px`,
    top: `${Math.min(line.y1, line.y2) + Math.abs(line.y2 - line.y1) / 2}px`,
    transform: "translateY(-50%)",
  }
}

function getTooltipPosition(cursor: { x: number; y: number }) {
  if (typeof window === "undefined") {
    return { left: cursor.x + 14, top: cursor.y + 14 }
  }

  return {
    left: Math.max(8, Math.min(cursor.x + 14, window.innerWidth - 304)),
    top: Math.max(8, Math.min(cursor.y + 14, window.innerHeight - 560)),
  }
}

function toInspectionRect(rect: DOMRect): InspectionRect {
  return {
    bottom: rect.bottom,
    height: rect.height,
    left: rect.left,
    right: rect.right,
    top: rect.top,
    width: rect.width,
  }
}

function formatBoxValues(styles: CSSStyleDeclaration, prefix: string) {
  if (prefix === "border-width") {
    return [
      styles.borderTopWidth,
      styles.borderRightWidth,
      styles.borderBottomWidth,
      styles.borderLeftWidth,
    ].join(" / ")
  }

  if (prefix === "border-radius") {
    return [
      styles.borderTopLeftRadius,
      styles.borderTopRightRadius,
      styles.borderBottomRightRadius,
      styles.borderBottomLeftRadius,
    ].join(" / ")
  }

  return [
    styles.getPropertyValue(`${prefix}-top`),
    styles.getPropertyValue(`${prefix}-right`),
    styles.getPropertyValue(`${prefix}-bottom`),
    styles.getPropertyValue(`${prefix}-left`),
  ]
    .map((value) => value.trim() || "0px")
    .join(" / ")
}

function formatGapSummary(gaps: Record<string, InspectionGap | null>) {
  const left = gaps.left?.label || "-"
  const right = gaps.right?.label || "-"
  const top = gaps.top?.label || "-"
  const bottom = gaps.bottom?.label || "-"

  if ([left, right, top, bottom].every((value) => value === "-")) {
    return ""
  }

  return `L ${left} / R ${right} / T ${top} / B ${bottom}`
}

function formatDistance(value: number, scale: number) {
  const normalized = value / Math.max(0.01, scale)
  const rounded = Math.abs(normalized) < 10
    ? Number(normalized.toFixed(1))
    : Math.round(normalized)

  return `${rounded}px`
}

function hasRangeOverlap(
  startA: number,
  endA: number,
  startB: number,
  endB: number
) {
  return Math.max(startA, startB) < Math.min(endA, endB)
}

function pxValue(value: string) {
  const parsed = Number.parseFloat(value)

  return Number.isFinite(parsed) ? parsed : 0
}

function getPrimaryFont(fontFamily: string) {
  return fontFamily.split(",")[0]?.replace(/['"]/g, "").trim() || "-"
}

export function ZoomStage({
  zoom,
  children,
  direction = "ltr",
  baseWidth,
  baseHeight,
}: {
  zoom: number
  children: React.ReactNode
  direction?: Direction
  baseWidth: number
  baseHeight: number
}) {
  return (
    <div className="min-w-0 overflow-auto rounded-md border border-border bg-background p-8">
      <div
        className="relative"
        style={{
          height: `${baseHeight * zoom}px`,
          width: `${baseWidth * zoom}px`,
        }}
      >
        <InspectableSurface className="absolute inset-0" scale={zoom}>
          <div
            className="inline-flex"
            data-inspection-content="true"
            dir={direction}
            style={{
              transform: `scale(${zoom})`,
              transformOrigin: "top left",
            }}
          >
            {children}
          </div>
        </InspectableSurface>
      </div>
    </div>
  )
}

export function TokenReadout({ rows }: { rows: [string, string][] }) {
  return (
    <div className="mt-4 grid gap-2 text-xs">
      {rows.map(([label, value]) => (
        <div key={label} className="grid grid-cols-[7rem_minmax(0,1fr)] gap-3">
          <span className="font-medium">{label}</span>
          <span className="truncate text-muted-foreground" title={value}>
            {value || "-"}
          </span>
        </div>
      ))}
    </div>
  )
}

export function resolveTokenValue(
  tokens: Record<string, string>,
  token: string,
  seen = new Set<string>()
): string {
  if (!token || token === "none" || token === "transparent") {
    return token || "-"
  }

  if (!token.startsWith("--")) {
    return token
  }

  if (seen.has(token)) {
    return tokens[token] || "-"
  }

  seen.add(token)

  const value = tokens[token]?.trim()

  if (!value) {
    return "-"
  }

  const varOnlyMatch = value.match(/^var\((--[^,\s)]+)(?:,\s*([^)]+))?\)$/)

  if (varOnlyMatch) {
    const resolved = resolveTokenValue(tokens, varOnlyMatch[1], seen)

    return resolved === "-" ? varOnlyMatch[2] || value : resolved
  }

  return value
}

export function getTokenAlias(tokens: Record<string, string>, token: string) {
  if (!token.startsWith("--")) {
    return token
  }

  return tokens[token] || "-"
}

export type ShadowLayerDetail = {
  raw: string
  kind: string
  x: string
  y: string
  blur: string
  spread: string
  color: string
  colorLabel: string
  swatchColor: string
  opacity: string
}

export function parseShadowLayers(value: string): ShadowLayerDetail[] {
  return splitShadowLayers(value).map(parseShadowLayer)
}

function parseShadowLayer(layer: string): ShadowLayerDetail {
  const raw = layer.trim()
  const kind = raw.startsWith("inset ") ? "Inner shadow" : "Drop shadow"
  const value = raw.replace(/^inset\s+/, "")
  const colorMatch = value.match(
    /(rgba?\([^)]+\)|var\([^)]+\)|#[0-9a-fA-F]{3,8}|[a-zA-Z]+)$/
  )
  const metricText =
    colorMatch && typeof colorMatch.index === "number"
      ? value.slice(0, colorMatch.index).trim()
      : value
  const metrics = metricText.split(/\s+/).filter(Boolean)
  const color = colorMatch?.[1] || "currentColor"
  const parsedColor = parseShadowColor(color)

  return {
    raw,
    kind,
    x: metrics[0] || "0px",
    y: metrics[1] || "0px",
    blur: metrics[2] || "0px",
    spread: metrics[3] || "0px",
    color,
    colorLabel: parsedColor.label,
    swatchColor: parsedColor.swatchColor,
    opacity: parsedColor.opacity,
  }
}

function parseShadowColor(color: string) {
  const rgbMatch = color.match(/^rgba?\((.*)\)$/)

  if (!rgbMatch) {
    return { label: color, opacity: "-", swatchColor: color }
  }

  const [channelPart, slashAlpha] = rgbMatch[1].split("/")
  const commaParts = channelPart.split(",").map((part) => part.trim())
  const channels =
    commaParts.length >= 3
      ? commaParts.slice(0, 3)
      : channelPart.trim().split(/\s+/).slice(0, 3)
  const commaAlpha = commaParts.length >= 4 ? commaParts[3] : undefined
  const alphaRaw = (slashAlpha || commaAlpha || "1").trim()
  const alphaValue = alphaRaw.endsWith("%")
    ? Number.parseFloat(alphaRaw)
    : Number.parseFloat(alphaRaw) * 100
  const opacity = Number.isFinite(alphaValue)
    ? `${Number(alphaValue.toFixed(1)).toString()}%`
    : "-"
  const hex = channelsToHex(channels)
  const label = hex || color

  return { label, opacity, swatchColor: label }
}

function channelsToHex(channels: string[]) {
  if (channels.length < 3) {
    return ""
  }

  return `#${channels
    .map((channel) =>
      Math.min(255, Math.max(0, Math.round(Number.parseFloat(channel))))
        .toString(16)
        .padStart(2, "0")
        .toUpperCase()
    )
    .join("")}`
}

function splitShadowLayers(value: string) {
  if (!value || value === "-" || value === "none") {
    return []
  }

  const layers: string[] = []
  let current = ""
  let depth = 0

  for (const character of value) {
    if (character === "(") {
      depth += 1
    } else if (character === ")") {
      depth = Math.max(0, depth - 1)
    }

    if (character === "," && depth === 0) {
      layers.push(current.trim())
      current = ""
    } else {
      current += character
    }
  }

  if (current.trim()) {
    layers.push(current.trim())
  }

  return layers
}

export function ShadowLayerList({ layers }: { layers: ShadowLayerDetail[] }) {
  if (layers.length === 0) {
    return <PropertyRow label="Layers" value="None" />
  }

  return (
    <div className="grid grid-cols-[5.5rem_minmax(0,1fr)] gap-3 text-xs">
      <span className="font-medium text-muted-foreground">Layers</span>
      <div className="grid gap-2">
        {layers.map((layer, index) => (
          <div
            key={`${layer.raw}-${index}`}
            className="rounded-md border border-border bg-background p-2"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="truncate font-medium text-foreground">
                {layer.kind}
              </span>
              <span className="shrink-0 text-[11px] text-muted-foreground">
                Layer {index + 1}
              </span>
            </div>

            <div className="mt-2 grid grid-cols-4 gap-1.5">
              <ShadowMetric label="X" value={layer.x} />
              <ShadowMetric label="Y" value={layer.y} />
              <ShadowMetric label="Blur" value={layer.blur} />
              <ShadowMetric label="Spread" value={layer.spread} />
            </div>

            <div className="mt-1.5 grid grid-cols-[minmax(0,1fr)_4.5rem] gap-1.5">
              <div className="flex min-w-0 items-center gap-1.5 rounded-sm border border-border bg-muted/40 px-1.5 py-1">
                <span
                  className="size-4 shrink-0 rounded-sm border border-border"
                  style={{ backgroundColor: layer.swatchColor }}
                />
                <span className="min-w-0">
                  <span className="block text-[9px] font-medium uppercase leading-3 text-muted-foreground">
                    Color
                  </span>
                  <span
                    className="block truncate text-[11px] font-medium leading-4 text-foreground"
                    title={layer.colorLabel}
                  >
                    {layer.colorLabel}
                  </span>
                </span>
              </div>
              <ShadowMetric label="Alpha" value={layer.opacity} />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function ShadowMetric({ label, value }: { label: string; value: string }) {
  return (
    <span className="min-w-0 rounded-sm border border-border bg-muted/40 px-1.5 py-1">
      <span className="block text-[9px] font-medium uppercase leading-3 text-muted-foreground">
        {label}
      </span>
      <span
        className="block truncate text-[11px] font-medium leading-4 text-foreground"
        title={value}
      >
        {value}
      </span>
    </span>
  )
}

export function ShadowRawDetails({
  alias,
  value,
}: {
  alias: string
  value: string
}) {
  if (value === "none") {
    return null
  }

  return (
    <details className="rounded-md border border-border bg-background px-2 py-1.5 text-xs">
      <summary className="cursor-pointer font-medium text-muted-foreground">
        Raw CSS
      </summary>
      <div className="mt-2 grid gap-2">
        <PropertyRow label="Alias" value={alias} />
        <PropertyRow label="Value" value={value} />
      </div>
    </details>
  )
}

export function ShadowAudit({ tokens }: { tokens: Record<string, string> }) {
  return (
    <div className="mt-5 overflow-hidden rounded-md border border-border bg-card">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[760px] text-sm">
          <thead className="bg-muted text-muted-foreground">
            <tr className="[&>th]:px-3 [&>th]:py-2 [&>th]:text-start [&>th]:font-medium">
              <th>Token</th>
              <th>Layers</th>
              <th>Usage</th>
              <th>Current value</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {shadowSpecs.map((shadow) => (
              <tr key={shadow.token} className="[&>td]:px-3 [&>td]:py-2">
                <td className="font-medium">{shadow.token}</td>
                <td>{shadow.layers}</td>
                <td>{shadow.usage}</td>
                <td className="max-w-[36rem] truncate text-muted-foreground">
                  {tokens[shadow.token]}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
