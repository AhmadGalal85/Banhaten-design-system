import * as React from "react"
import { CheckIcon, CopyIcon, MinusIcon, PlusIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Select, SelectMenuItem } from "@/components/ui/select"
import { cn } from "@/lib/utils"
import { shadowSpecs } from "../button-spec"

export type Direction = "ltr" | "rtl"

type InspectionSelectionContextValue = {
  clearSelectedInspection: () => void
  selectedInspection: InspectionDetails | null
  setSelectedInspection: (inspection: InspectionDetails | null) => void
}

const InspectionSelectionContext =
  React.createContext<InspectionSelectionContextValue | null>(null)

export function ComponentPageHeader({
  title,
  description,
}: {
  title: string
  description: string
}) {
  const [copied, setCopied] = React.useState(false)

  const copyPageUrl = async () => {
    try {
      await window.navigator.clipboard?.writeText(window.location.href)
    } catch {
      return
    }

    setCopied(true)
    window.setTimeout(() => setCopied(false), 1600)
  }

  return (
    <div className="mb-10 border-b border-border pb-8">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-0">
          <h1 className="text-3xl font-semibold tracking-normal md:text-4xl">
            {title}
          </h1>
          <p dir="auto" className="mt-3 max-w-3xl text-base leading-7 text-muted-foreground">
            {description}
          </p>
        </div>
        <Button
          className="shrink-0"
          onClick={copyPageUrl}
          size="sm"
          type="button"
          variant="ghost"
        >
          {copied ? (
            <CheckIcon data-icon="inline-start" />
          ) : (
            <CopyIcon data-icon="inline-start" />
          )}
          {copied ? "Copied" : "Copy Page"}
        </Button>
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
      <h2 className="text-2xl font-semibold tracking-normal">{title}</h2>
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
          ? "inline-flex items-center gap-2 rounded-md border border-success/30 bg-success/10 px-2.5 py-1 text-xs font-medium text-success"
          : tone === "neutral"
            ? "inline-flex items-center gap-2 rounded-md border border-border bg-muted px-2.5 py-1 text-xs font-medium"
            : "inline-flex items-center gap-2 rounded-md border border-border bg-background px-2.5 py-1 text-xs font-medium"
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
  controlSize = "lg",
  open,
  onChange,
  onOpenChange,
}: {
  label: string
  value: string
  options: { value: string; label: string }[]
  controlSize?: "md" | "lg"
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
      size={controlSize}
      state="filled"
      triggerClassName={controlSize === "lg" ? "min-h-12" : undefined}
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
  const [selectedInspection, setSelectedInspection] =
    React.useState<InspectionDetails | null>(null)
  const clearSelectedInspection = React.useCallback(
    () => setSelectedInspection(null),
    []
  )
  const inspectionSelection = React.useMemo(
    () => ({
      clearSelectedInspection,
      selectedInspection,
      setSelectedInspection,
    }),
    [clearSelectedInspection, selectedInspection]
  )

  React.useEffect(() => {
    setSelectedInspection(null)
  }, [canvasSummary, selectedNode])

  return (
    <InspectionSelectionContext.Provider value={inspectionSelection}>
      <section id={id} className="w-full min-w-0 max-w-full border-b border-border pb-10">
        <SectionHeader title={title} description={description} />

        <div className="mt-6 grid w-full min-w-0 max-w-full gap-5 min-[1800px]:grid-cols-[minmax(0,1fr)_minmax(18rem,0.38fr)]">
          <div className="w-full min-w-0 max-w-full overflow-hidden rounded-lg border border-border bg-background">
            <div className="flex min-h-12 flex-wrap items-center justify-between gap-3 border-b border-border px-4 py-3">
              <div className="min-w-0">
                <h3 className="truncate text-sm font-medium">{canvasTitle}</h3>
                <p className="mt-0.5 truncate text-xs text-muted-foreground">
                  {canvasSummary}
                </p>
              </div>
            </div>

            {controls && (
              <div className="border-b border-border bg-muted/20 px-4 py-4">
                <div className="grid min-w-0 gap-3 sm:grid-cols-2 min-[1800px]:grid-cols-3 [&>div]:mt-0 [&_label]:mt-0 [&_[data-slot=button]]:h-7 [&_[data-slot=button]]:px-1.5 [&_[data-slot=button]]:py-1 [&_[data-slot=button]]:text-xs [&_[data-slot=button]_[data-slot=button-label]]:px-0.5">
                  {controls}
                </div>
              </div>
            )}

            <div className="w-full min-w-0 max-w-full p-4 md:p-6">{children}</div>
          </div>

          <ComponentPropertiesPanel selectedNode={selectedNode}>
            {properties}
          </ComponentPropertiesPanel>
        </div>
      </section>
    </InspectionSelectionContext.Provider>
  )
}

export function ComponentPropertiesPanel({
  selectedNode,
  children,
}: {
  selectedNode: string
  children: React.ReactNode
}) {
  const inspectionSelection = React.useContext(InspectionSelectionContext)
  const selectedInspection = inspectionSelection?.selectedInspection || null

  return (
    <aside className="w-full min-w-0 max-w-full rounded-lg border border-border bg-background">
      <div className="border-b border-border px-4 py-3">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="text-sm font-semibold">Figma Properties</h3>
            <p className="mt-1 text-xs text-muted-foreground">
              Selected node: {selectedInspection?.title || selectedNode}
            </p>
          </div>
          {selectedInspection ? (
            <Button
              aria-label="Show component properties"
              onClick={inspectionSelection?.clearSelectedInspection}
              size="xs"
              type="button"
              variant="outline"
            >
              Component
            </Button>
          ) : (
            <span className="rounded-md border border-border bg-muted px-2 py-1 text-xs font-medium text-muted-foreground">
              Inspect
            </span>
          )}
        </div>
      </div>

      <div className="grid gap-4 p-4">
        {selectedInspection ? (
          <InspectionPropertyDetails inspection={selectedInspection} />
        ) : (
          children
        )}
      </div>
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
      <p className="text-[11px] font-medium uppercase tracking-normal text-muted-foreground">
        {label}
      </p>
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

type InspectionLabelKind = "dimension" | "line" | "subject"

type InspectionLabel = {
  id: string
  kind: InspectionLabelKind
  style: React.CSSProperties
  text: string
}

type InspectionLabelRequest = {
  id: string
  kind: InspectionLabelKind
  placements: (size: InspectionLabelSize) => InspectionLabelBox[]
  text: string
}

type InspectionLabelBox = {
  bottom: number
  left: number
  right: number
  top: number
}

type InspectionLabelSize = {
  height: number
  width: number
}

type InspectionDetails = {
  containerRect: InspectionRect | null
  cursor: { x: number; y: number }
  dimensions: { height: string; width: string }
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
  const inspectionSelection = React.useContext(InspectionSelectionContext)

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

  const selectInspection = React.useCallback(
    (event: React.MouseEvent<HTMLDivElement>) => {
      event.preventDefault()

      const pointer = pointerRef.current
      const stage = stageRef.current

      inspectionSelection?.setSelectedInspection(
        pointer && stage ? readInspectionDetails(stage, pointer, scale) : null
      )
    },
    [inspectionSelection, scale]
  )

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
        onClick={selectInspection}
      />
      {inspection && <InspectionOverlay inspection={inspection} />}
    </div>
  )
}

function InspectionOverlay({ inspection }: { inspection: InspectionDetails }) {
  const labels = getInspectionLabels(inspection)

  return (
    <>
      {inspection.containerRect && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed z-[119] rounded-sm border border-dashed border-primary/70"
          data-inspection-ruler="true"
          style={{
            height: `${inspection.containerRect.height}px`,
            left: `${inspection.containerRect.left}px`,
            top: `${inspection.containerRect.top}px`,
            width: `${inspection.containerRect.width}px`,
          }}
        />
      )}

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
        </React.Fragment>
      ))}

      {labels.map((label) => (
        <div
          key={label.id}
          aria-hidden="true"
          className={
            label.kind === "subject"
              ? "pointer-events-none fixed z-[123] rounded-sm bg-foreground px-1.5 py-0.5 text-[10px] font-medium leading-none text-background shadow-sm"
              : "pointer-events-none fixed z-[123] rounded-sm bg-primary px-1.5 py-0.5 text-[10px] font-medium leading-none text-primary-foreground shadow-sm"
          }
          data-inspection-ruler="true"
          style={label.style}
        >
          {label.text}
        </div>
      ))}
    </>
  )
}

function InspectionPropertyDetails({
  inspection,
}: {
  inspection: InspectionDetails
}) {
  return (
    <>
      <PropertySection title="Selected element">
        <InspectorPropertyRows
          rows={[
            ["Element", inspection.title],
            ["Node", inspection.subtitle],
          ]}
        />
      </PropertySection>
      <PropertySection title="Spacing">
        <InspectorPropertyRows rows={inspection.spacing} />
      </PropertySection>
      {inspection.typography.length > 0 && (
        <PropertySection title="Typography">
          <InspectorPropertyRows rows={inspection.typography} />
        </PropertySection>
      )}
      {inspection.icon.length > 0 && (
        <PropertySection title="Icon">
          <InspectorPropertyRows rows={inspection.icon} />
        </PropertySection>
      )}
      <PropertySection title="Surface">
        <InspectorPropertyRows rows={inspection.surface} />
      </PropertySection>
    </>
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
  const container = getInspectionContainer(element, stage)
  const containerStyles = container ? window.getComputedStyle(container) : null
  const siblingGaps = getSiblingGaps(element, rect, safeScale)
  const parentGaps = getParentGaps(rect, container, containerStyles, safeScale)
  const lines = getInspectionLines(siblingGaps, parentGaps)

  return {
    containerRect: container
      ? toInspectionRect(container.getBoundingClientRect())
      : null,
    cursor: pointer,
    dimensions: {
      height: formatDistance(rect.height, safeScale),
      width: formatDistance(rect.width, safeScale),
    },
    icon: getIconRows(element, styles, rect, safeScale),
    lines,
    rect,
    spacing: getSpacingRows(
      styles,
      rect,
      safeScale,
      siblingGaps,
      parentGaps,
      containerStyles
    ),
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
      (element.dataset.inspectionStage ||
        element.dataset.inspectionContent ||
        element.dataset.inspectionSkip)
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
  const slottedElement = element.closest("[data-slot]")

  if (slottedElement && stage.contains(slottedElement)) {
    return slottedElement
  }

  const svg = element.closest("svg")

  if (svg && stage.contains(svg)) {
    return svg
  }

  return element
}

function getInspectionContainer(element: Element, stage: HTMLElement) {
  let parent = element.parentElement

  while (parent && parent !== stage && stage.contains(parent)) {
    if (
      parent.dataset.inspectionStage ||
      parent.dataset.inspectionContent ||
      parent.dataset.inspectionSkip ||
      parent.dataset.inspectionOverlay
    ) {
      return null
    }

    if (isVisualInspectionContainer(parent)) {
      return parent
    }

    parent = parent.parentElement
  }

  return null
}

function isVisualInspectionContainer(element: HTMLElement) {
  const styles = window.getComputedStyle(element)
  const hasPadding =
    pxValue(styles.paddingTop) > 0 ||
    pxValue(styles.paddingRight) > 0 ||
    pxValue(styles.paddingBottom) > 0 ||
    pxValue(styles.paddingLeft) > 0
  const hasBackground =
    styles.backgroundColor !== "" &&
    styles.backgroundColor !== "rgba(0, 0, 0, 0)" &&
    styles.backgroundColor !== "transparent"
  const hasBorder =
    pxValue(styles.borderTopWidth) > 0 ||
    pxValue(styles.borderRightWidth) > 0 ||
    pxValue(styles.borderBottomWidth) > 0 ||
    pxValue(styles.borderLeftWidth) > 0

  return Boolean(element.getAttribute("data-slot")) || hasPadding || hasBackground || hasBorder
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
  parentGaps: Record<string, InspectionGap | null>,
  containerStyles: CSSStyleDeclaration | null
): [string, string][] {
  const adjacent = formatGapSummary(siblingGaps)
  const parentInset = formatGapSummary(parentGaps)
  const containerPadding = containerStyles
    ? formatBoxValues(containerStyles, "padding")
    : formatBoxValues(styles, "padding")

  return [
    ["Size", `${formatDistance(rect.width, scale)} x ${formatDistance(rect.height, scale)}`],
    ["Box padding", containerPadding],
    ["Self padding", formatBoxValues(styles, "padding")],
    ["Margin", formatBoxValues(styles, "margin")],
    ["Adjacent", adjacent || "-"],
    ["Inset to box", parentInset || "-"],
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
  const insetRect = getParentInsetRect(parentRect, parentStyles, scale)

  const parentGapValues = {
    bottom: insetRect.bottom - rect.bottom,
    left: rect.left - insetRect.left,
    right: insetRect.right - rect.right,
    top: rect.top - insetRect.top,
  }

  if (parentGapValues.left > 0.5) {
    gaps.left = {
      label: formatDistance(parentGapValues.left, scale),
      line: makeHorizontalLine(
        "parent-left",
        insetRect.left,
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
        insetRect.right,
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
        insetRect.top,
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
        insetRect.bottom,
        formatDistance(parentGapValues.bottom, scale)
      ),
      value: parentGapValues.bottom,
    }
  }

  return gaps
}

function getParentInsetRect(
  parentRect: InspectionRect,
  parentStyles: CSSStyleDeclaration,
  scale: number
) {
  return {
    bottom:
      parentRect.bottom -
      getMeasuredBorderInset(
        parentStyles.paddingBottom,
        parentStyles.borderBottomWidth,
        scale
      ),
    left:
      parentRect.left +
      getMeasuredBorderInset(
        parentStyles.paddingLeft,
        parentStyles.borderLeftWidth,
        scale
      ),
    right:
      parentRect.right -
      getMeasuredBorderInset(
        parentStyles.paddingRight,
        parentStyles.borderRightWidth,
        scale
      ),
    top:
      parentRect.top +
      getMeasuredBorderInset(
        parentStyles.paddingTop,
        parentStyles.borderTopWidth,
        scale
      ),
  }
}

function getMeasuredBorderInset(
  paddingValue: string,
  borderValue: string,
  scale: number
) {
  return pxValue(paddingValue) > 0.5 ? pxValue(borderValue) * scale : 0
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

function getInspectionLabels(inspection: InspectionDetails): InspectionLabel[] {
  const requests: InspectionLabelRequest[] = [
    ...inspection.lines.map(createLineLabelRequest),
    createSubjectLabelRequest(inspection.rect, inspection.title),
    createWidthLabelRequest(inspection.rect, inspection.dimensions.width),
    createHeightLabelRequest(inspection.rect, inspection.dimensions.height),
  ]

  return resolveInspectionLabels(requests)
}

function createLineLabelRequest(line: InspectionLine): InspectionLabelRequest {
  if (line.orientation === "horizontal") {
    return {
      id: `${line.id}-label`,
      kind: "line",
      text: line.label,
      placements: (size) => {
        const centerX = Math.min(line.x1, line.x2) + Math.abs(line.x2 - line.x1) / 2

        return [
          makeLabelBox(centerX - size.width / 2, line.y1 - size.height - 5, size),
          makeLabelBox(centerX - size.width / 2, line.y1 + 5, size),
          makeLabelBox(centerX - size.width / 2, line.y1 - size.height - 21, size),
          makeLabelBox(centerX - size.width / 2, line.y1 + 21, size),
          makeLabelBox(Math.min(line.x1, line.x2) - size.width - 6, line.y1 - size.height / 2, size),
          makeLabelBox(Math.max(line.x1, line.x2) + 6, line.y1 - size.height / 2, size),
        ]
      },
    }
  }

  return {
    id: `${line.id}-label`,
    kind: "line",
    text: line.label,
    placements: (size) => {
      const centerY = Math.min(line.y1, line.y2) + Math.abs(line.y2 - line.y1) / 2

      return [
        makeLabelBox(line.x1 + 6, centerY - size.height / 2, size),
        makeLabelBox(line.x1 - size.width - 6, centerY - size.height / 2, size),
        makeLabelBox(line.x1 + 18, centerY - size.height / 2, size),
        makeLabelBox(line.x1 - size.width - 18, centerY - size.height / 2, size),
        makeLabelBox(line.x1 - size.width / 2, Math.min(line.y1, line.y2) - size.height - 6, size),
        makeLabelBox(line.x1 - size.width / 2, Math.max(line.y1, line.y2) + 6, size),
      ]
    },
  }
}

function createSubjectLabelRequest(
  rect: InspectionRect,
  title: string
): InspectionLabelRequest {
  return {
    id: "subject-label",
    kind: "subject",
    text: title,
    placements: (size) => [
      makeLabelBox(rect.left, rect.top - size.height - 4, size),
      makeLabelBox(rect.left, rect.bottom + 5, size),
      makeLabelBox(rect.right + 6, rect.top, size),
      makeLabelBox(rect.left - size.width - 6, rect.top, size),
    ],
  }
}

function createWidthLabelRequest(
  rect: InspectionRect,
  width: string
): InspectionLabelRequest {
  return {
    id: "width-label",
    kind: "dimension",
    text: width,
    placements: (size) => [
      makeLabelBox(rect.left + rect.width / 2 - size.width / 2, rect.bottom + 5, size),
      makeLabelBox(rect.left + rect.width / 2 - size.width / 2, rect.top - size.height - 5, size),
      makeLabelBox(rect.left, rect.bottom + 21, size),
      makeLabelBox(rect.right - size.width, rect.bottom + 21, size),
    ],
  }
}

function createHeightLabelRequest(
  rect: InspectionRect,
  height: string
): InspectionLabelRequest {
  return {
    id: "height-label",
    kind: "dimension",
    text: height,
    placements: (size) => [
      makeLabelBox(rect.right + 5, rect.top + rect.height / 2 - size.height / 2, size),
      makeLabelBox(rect.left - size.width - 5, rect.top + rect.height / 2 - size.height / 2, size),
      makeLabelBox(rect.right + 17, rect.top, size),
      makeLabelBox(rect.left - size.width - 17, rect.bottom - size.height, size),
    ],
  }
}

function resolveInspectionLabels(
  requests: InspectionLabelRequest[]
): InspectionLabel[] {
  const placed: InspectionLabelBox[] = []

  return requests.map((request) => {
    const size = getInspectionLabelSize(request.text, request.kind)
    const candidates = request.placements(size).map((candidate) =>
      clampLabelBox(candidate, size)
    )
    let resolved =
      candidates.find((candidate) => !doesLabelOverlap(candidate, placed)) ||
      getLeastOverlappingLabel(candidates, placed)

    resolved = nudgeLabelBox(resolved, placed, size)
    placed.push(resolved)

    return {
      id: request.id,
      kind: request.kind,
      style: {
        left: `${resolved.left}px`,
        top: `${resolved.top}px`,
      },
      text: request.text,
    }
  })
}

function getInspectionLabelSize(
  text: string,
  kind: InspectionLabelKind
): InspectionLabelSize {
  const maxWidth = kind === "subject" ? 180 : 72
  const minWidth = kind === "subject" ? 34 : 26

  return {
    height: 16,
    width: Math.max(minWidth, Math.min(maxWidth, text.length * 6 + 12)),
  }
}

function makeLabelBox(
  left: number,
  top: number,
  size: InspectionLabelSize
): InspectionLabelBox {
  return {
    bottom: top + size.height,
    left,
    right: left + size.width,
    top,
  }
}

function clampLabelBox(
  box: InspectionLabelBox,
  size: InspectionLabelSize
): InspectionLabelBox {
  if (typeof window === "undefined") {
    return box
  }

  return makeLabelBox(
    Math.max(8, Math.min(box.left, window.innerWidth - size.width - 8)),
    Math.max(8, Math.min(box.top, window.innerHeight - size.height - 8)),
    size
  )
}

function getLeastOverlappingLabel(
  candidates: InspectionLabelBox[],
  placed: InspectionLabelBox[]
) {
  return candidates.reduce((best, candidate) =>
    getOverlapScore(candidate, placed) < getOverlapScore(best, placed)
      ? candidate
      : best
  )
}

function nudgeLabelBox(
  box: InspectionLabelBox,
  placed: InspectionLabelBox[],
  size: InspectionLabelSize
) {
  if (!doesLabelOverlap(box, placed)) {
    return box
  }

  const offsets = [
    [0, 18],
    [0, -18],
    [18, 0],
    [-18, 0],
    [0, 36],
    [0, -36],
    [36, 0],
    [-36, 0],
  ]

  for (const [xOffset, yOffset] of offsets) {
    const candidate = clampLabelBox(
      makeLabelBox(box.left + xOffset, box.top + yOffset, size),
      size
    )

    if (!doesLabelOverlap(candidate, placed)) {
      return candidate
    }
  }

  return box
}

function doesLabelOverlap(
  candidate: InspectionLabelBox,
  placed: InspectionLabelBox[]
) {
  return placed.some((label) => labelBoxesOverlap(candidate, label))
}

function labelBoxesOverlap(a: InspectionLabelBox, b: InspectionLabelBox) {
  const gap = 4

  return (
    a.left < b.right + gap &&
    a.right + gap > b.left &&
    a.top < b.bottom + gap &&
    a.bottom + gap > b.top
  )
}

function getOverlapScore(
  candidate: InspectionLabelBox,
  placed: InspectionLabelBox[]
) {
  return placed.reduce((score, label) => {
    const horizontalOverlap = Math.max(
      0,
      Math.min(candidate.right, label.right) - Math.max(candidate.left, label.left)
    )
    const verticalOverlap = Math.max(
      0,
      Math.min(candidate.bottom, label.bottom) - Math.max(candidate.top, label.top)
    )

    return score + horizontalOverlap * verticalOverlap
  }, 0)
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
  const rounded = Math.round(normalized)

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
    <div
      className="w-full min-w-0 max-w-full overflow-auto rounded-md border border-border bg-background p-8"
      style={{ contain: "inline-size" }}
    >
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
