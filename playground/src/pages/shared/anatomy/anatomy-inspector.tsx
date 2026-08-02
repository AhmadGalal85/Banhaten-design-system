import * as React from "react"

import { cn } from "@/lib/utils"
import {
  measureAnatomy,
  type AnatomyMeasurement,
  type AnatomySegment,
} from "./measure"
import { formatPx, matchToken, type TokenMatch } from "./token-match"
import { useLiveTokens } from "./use-live-tokens"

export type AnatomyOptionValue = {
  id: string
  label: string
}

export type AnatomyOption = {
  id: string
  label: string
  values: AnatomyOptionValue[]
}

export type AnatomySelection = Record<string, string>
export type AnatomyMode = "hover" | "matrix"

export type ComponentAnatomyProps = {
  /**
   * Option groups the inspector can scrub through. The first group becomes the
   * rows of the spec matrix and is measured for every value at once.
   */
  options: AnatomyOption[]
  render: (selection: AnatomySelection) => React.ReactNode
  /** Optional: falls back to reading `--bh-*` off the document root. */
  tokens?: Record<string, string>
  /** CSS selector for the element to measure, when the rendered root is a wrapper. */
  measureSelector?: string
  /** Optional descendants to treat as the component's measurable content runs. */
  partSelector?: string
  /** Matrix compares variants; hover inspects one stable shape directly. */
  mode?: AnatomyMode
  /** Extra description shown under the section heading. */
  description?: string
  title?: string
}

type SpecColumn = {
  id: string
  label: string
  family: "radius" | "space" | "typography"
  px: number
  /** Ruler segments this column highlights. */
  segmentIds: string[]
  /**
   * Computed from other tokens (a height is padding + line-height + border)
   * rather than set from one, so it is never flagged as an off-token value.
   */
  derived?: boolean
  suffix?: string
  /** Set when the token is known up front, e.g. a pill radius. */
  tokenOverride?: string
}

type RowMeasurement = {
  columns: SpecColumn[]
  measurement: AnatomyMeasurement
  value: AnatomyOptionValue
}

const ZOOM_LEVELS = [1, 2, 3] as const

/** Diagram width the auto-fit zoom aims to stay inside. */
const FIT_WIDTH = 640

/**
 * Hairline borders get a tick on the ruler but no number: at 1px their label
 * would collide with the padding value beside it. Every other segment is
 * labelled, overflowing its own box when the segment is narrower than the text.
 */
function isLabelledSegment(segment: AnatomySegment) {
  return segment.kind !== "border"
}

/** Rulers read as a blueprint, so they round; the spec matrix keeps full precision. */
function formatRuler(px: number) {
  return String(Math.round(px))
}

export function ComponentAnatomy({
  description,
  measureSelector,
  mode = "hover",
  options,
  partSelector,
  render,
  title = "Anatomy",
  tokens: providedTokens,
}: ComponentAnatomyProps) {
  const tokens = useLiveTokens(providedTokens)
  const rowOption = options[0]
  const scrubOptions = options.slice(1)

  const [selection, setSelection] = React.useState<AnatomySelection>(() =>
    Object.fromEntries(options.map((option) => [option.id, option.values[0].id]))
  )
  const [zoom, setZoom] = React.useState<number>(2)
  const [zoomPinned, setZoomPinned] = React.useState(false)
  const [hoveredSegments, setHoveredSegments] = React.useState<string[]>([])

  const rackRef = React.useRef<HTMLDivElement>(null)
  const [rows, setRows] = React.useState<RowMeasurement[]>([])

  const activeRowId = rowOption ? selection[rowOption.id] : undefined
  const activeRow =
    rows.find((row) => row.value.id === activeRowId) || rows[0] || null

  // Measure every row variant from the off-screen rack after each paint so the
  // spec matrix always reflects the component as it is actually rendered.
  React.useLayoutEffect(() => {
    const rack = rackRef.current
    if (!rack || !rowOption) return

    let frame = 0

    const readAll = () => {
      const measured: RowMeasurement[] = []

      rowOption.values.forEach((value, index) => {
        const host = rack.querySelector<HTMLElement>(
          `[data-anatomy-row="${index}"]`
        )
        const target = resolveMeasureTarget(host, measureSelector)
        const measurement = measureAnatomy(target, 1, partSelector)

        if (!measurement) return

        measured.push({
          columns: buildColumns(measurement, tokens),
          measurement,
          value,
        })
      })

      setRows((previous) =>
        sameMeasurements(previous, measured) ? previous : measured
      )
    }

    frame = window.requestAnimationFrame(readAll)

    const observer = new ResizeObserver(() => {
      window.cancelAnimationFrame(frame)
      frame = window.requestAnimationFrame(readAll)
    })
    observer.observe(rack)

    const fonts = (document as Document & { fonts?: FontFaceSet }).fonts
    void fonts?.ready.then(readAll)

    return () => {
      window.cancelAnimationFrame(frame)
      observer.disconnect()
    }
  }, [measureSelector, partSelector, rowOption, selection, tokens])

  React.useEffect(() => {
    const rack = rackRef.current
    if (rack) rack.setAttribute("inert", "")
  }, [])

  // Small components read better magnified; a wide one at 2x would just be
  // clipped. Pick the largest zoom that still fits until the reader picks one.
  React.useEffect(() => {
    if (zoomPinned || !activeRow) return

    const width = activeRow.measurement.inlineSize
    const fitted = ZOOM_LEVELS.filter(
      (level) => width * level <= FIT_WIDTH
    ).pop()

    setZoom(fitted ?? 1)
  }, [activeRow, zoomPinned])

  if (!rowOption) return null

  const columns = activeRow?.columns || []

  return (
    <section
      className="min-w-0 rounded-lg border border-border bg-background"
      data-anatomy-inspector=""
    >
      <header className="flex flex-wrap items-start justify-between gap-3 border-b border-border px-4 py-4">
        <div className="min-w-0">
          <h3 className="text-sm font-semibold">{title}</h3>
          <p className="mt-1 text-sm leading-6 text-muted-foreground">
            {description ||
              (mode === "hover"
                ? "Measured from the live component. Hover the shape to highlight each spacing region."
                : "Measured from the live component. Hover a spec to highlight it on the diagram.")}
          </p>
        </div>
        <div
          aria-label="Diagram zoom"
          className="flex shrink-0 items-center gap-1 rounded-md border border-border bg-muted p-1"
          role="group"
        >
          {ZOOM_LEVELS.map((level) => (
            <button
              key={level}
              aria-pressed={zoom === level}
              className={cn(
                "rounded px-2 py-1 font-mono text-[11px] leading-none transition-colors",
                zoom === level
                  ? "bg-background text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              )}
              onClick={() => {
                setZoomPinned(true)
                setZoom(level)
              }}
              type="button"
            >
              {level}×
            </button>
          ))}
        </div>
      </header>

      <div
        className={cn(
          "grid p-4 md:p-6",
          mode === "hover" ? "gap-4" : "gap-8"
        )}
      >
        {activeRow ? (
          <AnatomyDiagram
            highlighted={hoveredSegments}
            measurement={activeRow.measurement}
            onHoverSegments={mode === "hover" ? setHoveredSegments : undefined}
            zoom={zoom}
          >
            {render({ ...selection, [rowOption.id]: activeRow.value.id })}
          </AnatomyDiagram>
        ) : (
          <div className="h-32 animate-pulse rounded-md bg-muted/40" />
        )}

        {mode === "matrix" && (
          <>
            <SpecMatrix
              activeRowId={activeRow?.value.id}
              columns={columns}
              onHoverSegments={setHoveredSegments}
              onSelectRow={(rowId) =>
                setSelection((current) => ({ ...current, [rowOption.id]: rowId }))
              }
              rowLabel={rowOption.label}
              rows={rows}
              tokens={tokens}
            />

            {scrubOptions.length > 0 && (
              <div className="grid gap-2">
                {scrubOptions.map((option) => (
                  <div
                    key={option.id}
                    className="flex flex-wrap items-baseline gap-x-4 gap-y-1"
                  >
                    <span className="w-24 shrink-0 font-mono text-[11px] uppercase tracking-normal text-muted-foreground">
                      {option.label}
                    </span>
                    <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                      {option.values.map((value) => {
                        const active = selection[option.id] === value.id
                        return (
                          <button
                            key={value.id}
                            aria-pressed={active}
                            className={cn(
                              "font-mono text-[11px] uppercase tracking-normal transition-colors",
                              active
                                ? "text-foreground"
                                : "text-muted-foreground/60 hover:text-muted-foreground"
                            )}
                            onClick={() =>
                              setSelection((current) => ({
                                ...current,
                                [option.id]: value.id,
                              }))
                            }
                            type="button"
                          >
                            {value.label}
                          </button>
                        )
                      })}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        )}
      </div>

      {/* Off-screen measurement rack: laid out, never visible or focusable. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 opacity-0"
        ref={rackRef}
        style={{ insetInlineStart: "-10000px", position: "absolute" }}
      >
        {rowOption.values.map((value, index) => (
          <div data-anatomy-row={index} key={value.id}>
            {render({ ...selection, [rowOption.id]: value.id })}
          </div>
        ))}
      </div>
    </section>
  )
}

function AnatomyDiagram({
  children,
  highlighted,
  measurement,
  onHoverSegments,
  zoom,
}: {
  children: React.ReactNode
  highlighted: string[]
  measurement: AnatomyMeasurement
  onHoverSegments?: (segmentIds: string[]) => void
  zoom: number
}) {
  const inlineSegments = measurement.segments.filter(
    (segment) => segment.axis === "inline"
  )
  const blockSegments = measurement.segments.filter(
    (segment) => segment.axis === "block"
  )
  const scaledInline = measurement.inlineSize * zoom
  const scaledBlock = measurement.blockSize * zoom
  const anyHighlighted = highlighted.length > 0

  return (
    <div className="min-w-0 overflow-x-auto">
      <div className="flex min-w-max items-start gap-3 p-2">
        <BlockRuler
          anyHighlighted={anyHighlighted}
          height={scaledBlock}
          highlighted={highlighted}
          segments={blockSegments}
          zoom={zoom}
        />

        <div className="grid gap-2">
          <div
            className="relative"
            data-anatomy-hover-diagram={onHoverSegments ? "" : undefined}
            style={{ height: scaledBlock, width: scaledInline }}
          >
            <div
              className="absolute start-0 top-0 origin-top-left [[dir=rtl]_&]:origin-top-right"
              style={{ transform: `scale(${zoom})` }}
            >
              {children}
            </div>
            {onHoverSegments && (
              <AnatomyHoverRegions
                highlighted={highlighted}
                measurement={measurement}
                onHoverSegments={onHoverSegments}
                zoom={zoom}
              />
            )}
          </div>

          <InlineRuler
            anyHighlighted={anyHighlighted}
            highlighted={highlighted}
            segments={inlineSegments}
            width={scaledInline}
            zoom={zoom}
          />
        </div>
      </div>
    </div>
  )
}

function AnatomyHoverRegions({
  highlighted,
  measurement,
  onHoverSegments,
  zoom,
}: {
  highlighted: string[]
  measurement: AnatomyMeasurement
  onHoverSegments: (segmentIds: string[]) => void
  zoom: number
}) {
  const activeSegments = measurement.segments.filter((segment) =>
    highlighted.includes(segment.id)
  )
  const lastSegmentRef = React.useRef("")

  const highlight = React.useCallback(
    (segmentId: string) => {
      if (lastSegmentRef.current === segmentId) return
      lastSegmentRef.current = segmentId
      onHoverSegments(segmentId ? [segmentId] : [])
    },
    [onHoverSegments]
  )

  const handlePointerMove = React.useCallback(
    (event: React.PointerEvent<HTMLDivElement>) => {
      const rect = event.currentTarget.getBoundingClientRect()
      const physicalInline = event.clientX - rect.left
      const inlineCoordinate =
        (measurement.direction === "rtl"
          ? rect.width - physicalInline
          : physicalInline) / zoom
      const blockCoordinate = (event.clientY - rect.top) / zoom
      const blockSegment = measurement.segments.find(
        (segment) =>
          segment.axis === "block" &&
          blockCoordinate >= segment.offset &&
          blockCoordinate < segment.offset + segment.size
      )
      const inlineSegment = measurement.segments.find(
        (segment) =>
          segment.axis === "inline" &&
          inlineCoordinate >= segment.offset &&
          inlineCoordinate < segment.offset + segment.size
      )

      // The outer block padding owns the top and bottom edges. Within the
      // content row, the inline runs expose padding, icon, gap, and text.
      const segment =
        blockSegment && blockSegment.kind !== "size"
          ? blockSegment
          : inlineSegment || blockSegment

      highlight(segment?.id || "")
    },
    [highlight, measurement, zoom]
  )

  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 z-10 cursor-crosshair overflow-hidden"
      data-anatomy-hover-surface=""
      dir={measurement.direction}
      onPointerLeave={() => highlight("")}
      onPointerMove={handlePointerMove}
      style={{ borderRadius: measurement.radius * zoom }}
    >
      {activeSegments.map((segment) => {
        const scaled = getScaledSegmentStyle(segment, zoom)
        const style: React.CSSProperties =
          segment.axis === "inline"
            ? {
                bottom: 0,
                insetInlineStart: scaled.start,
                top: 0,
                width: scaled.size,
              }
            : {
                height: scaled.size,
                insetInline: 0,
                top: scaled.start,
              }

        return (
          <span
            key={segment.id}
            className={cn(
              "pointer-events-none absolute border-2 border-dotted",
              segment.kind === "part" || segment.kind === "size"
                ? "border-foreground/50 bg-foreground/10"
                : "border-primary/60 bg-primary/15"
            )}
            data-anatomy-highlight={segment.id}
            style={style}
          />
        )
      })}
    </div>
  )
}

type RulerBoundary = {
  key: string
  offset: number
}

/**
 * Adjacent segments share boundaries. Drawing both segment borders stacks two
 * strokes at the same coordinate, so collect each position once and snap it to
 * the CSS pixel grid when rendered.
 */
function getRulerBoundaries(segments: AnatomySegment[]): RulerBoundary[] {
  const offsets = new Map<string, number>()

  segments.forEach((segment) => {
    const segmentBoundaries = [segment.offset, segment.offset + segment.size]
    segmentBoundaries.forEach((offset) => {
      const key = offset.toFixed(3)
      if (!offsets.has(key)) offsets.set(key, offset)
    })
  })

  return Array.from(offsets, ([key, offset]) => ({ key, offset })).sort(
    (a, b) => a.offset - b.offset
  )
}

function getScaledSegmentStyle(segment: AnatomySegment, zoom: number) {
  const start = Math.round(segment.offset * zoom)
  const end = Math.round((segment.offset + segment.size) * zoom)

  return { size: Math.max(end - start, 1), start }
}

function InlineRuler({
  anyHighlighted,
  highlighted,
  segments,
  width,
  zoom,
}: {
  anyHighlighted: boolean
  highlighted: string[]
  segments: AnatomySegment[]
  width: number
  zoom: number
}) {
  const boundaries = getRulerBoundaries(segments)

  return (
    <div className="grid gap-1">
      <div className="relative h-6" style={{ width }}>
        {segments.map((segment) => {
          const active = highlighted.includes(segment.id)
          if (!active) return null

          const scaled = getScaledSegmentStyle(segment, zoom)
          return (
            <span
              key={segment.id}
              className="absolute top-0 h-6 bg-foreground/15 transition-colors"
              style={{
                insetInlineStart: scaled.start,
                width: scaled.size,
              }}
            />
          )
        })}
        {boundaries.map((boundary) => (
          <span
            key={boundary.key}
            className="absolute inset-y-0 border-border"
            data-anatomy-ruler-boundary="inline"
            data-anatomy-ruler-offset={boundary.key}
            style={{
              borderInlineStartStyle: "dotted",
              borderInlineStartWidth: 2,
              insetInlineStart: Math.round(boundary.offset * zoom),
            }}
          />
        ))}
        <span
          className="absolute inset-x-0 bottom-0 border-border"
          data-anatomy-ruler-baseline="inline"
          style={{ borderBottomStyle: "dotted", borderBottomWidth: 2 }}
        />
      </div>
      <div className="relative h-4" style={{ width }}>
        {segments.map((segment) => {
          if (!isLabelledSegment(segment)) return null

          const scaledWidth = Math.max(segment.size * zoom, 1)
          const active = highlighted.includes(segment.id)
          return (
            <span
              key={segment.id}
              className={cn(
                "absolute top-0 flex justify-center whitespace-nowrap font-mono text-[11px] leading-4 transition-colors",
                active
                  ? "font-semibold text-foreground"
                  : anyHighlighted
                    ? "text-muted-foreground/40"
                    : "text-muted-foreground"
              )}
              style={{
                insetInlineStart: segment.offset * zoom,
                width: scaledWidth,
              }}
            >
              {formatRuler(segment.size)}
            </span>
          )
        })}
      </div>
    </div>
  )
}

function BlockRuler({
  anyHighlighted,
  height,
  highlighted,
  segments,
  zoom,
}: {
  anyHighlighted: boolean
  height: number
  highlighted: string[]
  segments: AnatomySegment[]
  zoom: number
}) {
  const boundaries = getRulerBoundaries(segments)

  return (
    <div className="flex items-start gap-1">
      <div className="relative w-10" style={{ height }}>
        {segments.map((segment) => {
          if (!isLabelledSegment(segment)) return null

          const scaledHeight = Math.max(segment.size * zoom, 1)
          const active = highlighted.includes(segment.id)
          return (
            <span
              key={segment.id}
              className={cn(
                "absolute end-0 flex w-10 items-center justify-end font-mono text-[11px] transition-colors",
                active
                  ? "font-semibold text-foreground"
                  : anyHighlighted
                    ? "text-muted-foreground/40"
                    : "text-muted-foreground"
              )}
              style={{
                height: scaledHeight,
                top: segment.offset * zoom,
              }}
            >
              {formatRuler(segment.size)}
            </span>
          )
        })}
      </div>
      <div className="relative w-3" style={{ height }}>
        {segments.map((segment) => {
          const active = highlighted.includes(segment.id)
          if (!active) return null

          const scaled = getScaledSegmentStyle(segment, zoom)
          return (
            <span
              key={segment.id}
              className="absolute start-0 w-3 bg-foreground/15 transition-colors"
              style={{
                height: scaled.size,
                top: scaled.start,
              }}
            />
          )
        })}
        {boundaries.map((boundary) => (
          <span
            key={boundary.key}
            className="absolute inset-x-0 border-border"
            data-anatomy-ruler-boundary="block"
            data-anatomy-ruler-offset={boundary.key}
            style={{
              borderTopStyle: "dotted",
              borderTopWidth: 2,
              top: Math.round(boundary.offset * zoom),
            }}
          />
        ))}
      </div>
    </div>
  )
}

function SpecMatrix({
  activeRowId,
  columns,
  onHoverSegments,
  onSelectRow,
  rowLabel,
  rows,
  tokens,
}: {
  activeRowId: string | undefined
  columns: SpecColumn[]
  onHoverSegments: (segmentIds: string[]) => void
  onSelectRow: (rowId: string) => void
  rowLabel: string
  rows: RowMeasurement[]
  tokens: Record<string, string>
}) {
  if (rows.length === 0) return null

  return (
    <div className="min-w-0 overflow-x-auto">
      <table
        aria-label={`${rowLabel} specs`}
        className="w-full min-w-max border-collapse font-mono text-[12px]"
        data-anatomy-spec-matrix=""
        onMouseLeave={() => onHoverSegments([])}
      >
        <caption className="sr-only">
          Measured specs per {rowLabel.toLowerCase()}. Values are CSS pixels read
          from the rendered component.
        </caption>
        <tbody>
          {rows.map((row) => {
            const isActive = row.value.id === activeRowId
            return (
              <tr
                key={row.value.id}
                className="cursor-pointer align-baseline"
                onFocus={() => onSelectRow(row.value.id)}
                onMouseEnter={() => onSelectRow(row.value.id)}
              >
                <th
                  className={cn(
                    "py-1 pe-6 text-start font-normal uppercase transition-colors",
                    isActive ? "text-foreground" : "text-muted-foreground/60"
                  )}
                  scope="row"
                >
                  <button
                    className="uppercase"
                    onClick={() => onSelectRow(row.value.id)}
                    type="button"
                  >
                    {row.value.label}
                  </button>
                </th>
                {row.columns.map((column) => {
                  const match = column.tokenOverride
                    ? { token: column.tokenOverride, value: "" }
                    : column.derived
                      ? null
                      : matchToken(column.px, tokens, column.family)
                  return (
                    <td
                      key={column.id}
                      className={cn(
                        "py-1 pe-6 uppercase transition-colors",
                        isActive ? "text-foreground" : "text-muted-foreground/60"
                      )}
                      onMouseEnter={() => onHoverSegments(column.segmentIds)}
                    >
                      <SpecCell column={column} match={match} />
                    </td>
                  )
                })}
              </tr>
            )
          })}
        </tbody>
      </table>

      <p className="mt-3 text-xs leading-5 text-muted-foreground">
        {columns.length > 0
          ? "Values are measured in CSS pixels from the rendered component. Hover a value to highlight it on the diagram; the token behind it is shown in the tooltip."
          : null}
      </p>
    </div>
  )
}

function SpecCell({
  column,
  match,
}: {
  column: SpecColumn
  match: TokenMatch | null
}) {
  const value = column.suffix || formatPx(column.px)
  const offToken = !column.derived && !match

  return (
    <span
      className={cn("inline-flex items-baseline gap-1.5", offToken && "text-warning")}
      title={
        column.derived
          ? `${column.label} ${value} · computed from padding, line height, and border`
          : match
            ? `${column.label} ${value} · ${match.token}`
            : `${column.label} ${value} · no matching Banhaten token`
      }
    >
      <span className="text-inherit opacity-70">{column.label}</span>
      <span>{value}</span>
      {offToken && <span aria-hidden="true">!</span>}
    </span>
  )
}

function buildColumns(
  measurement: AnatomyMeasurement,
  _tokens: Record<string, string>
): SpecColumn[] {
  const columns: SpecColumn[] = [
    {
      id: "height",
      label: "H",
      family: "space",
      derived: true,
      px: measurement.blockSize,
      segmentIds: measurement.segments
        .filter((segment) => segment.axis === "block")
        .map((segment) => segment.id),
    },
  ]

  const padStart = measurement.segments.find(
    (segment) => segment.id === "padding-inline-start"
  )
  const padEnd = measurement.segments.find(
    (segment) => segment.id === "padding-inline-end"
  )

  if (padStart || padEnd) {
    const symmetric =
      padStart && padEnd && Math.abs(padStart.size - padEnd.size) < 0.51

    if (symmetric && padStart) {
      columns.push({
        id: "pad",
        label: "PAD",
        family: "space",
        px: padStart.size,
        segmentIds: [padStart.id, padEnd!.id],
      })
    } else {
      if (padStart) {
        columns.push({
          id: "pad-start",
          label: "PAD-S",
          family: "space",
          px: padStart.size,
          segmentIds: [padStart.id],
        })
      }
      if (padEnd) {
        columns.push({
          id: "pad-end",
          label: "PAD-E",
          family: "space",
          px: padEnd.size,
          segmentIds: [padEnd.id],
        })
      }
    }
  }

  const padBlock = measurement.segments.find(
    (segment) => segment.id === "padding-block-start"
  )
  if (padBlock) {
    columns.push({
      id: "pad-block",
      label: "PAD-B",
      family: "space",
      px: padBlock.size,
      segmentIds: measurement.segments
        .filter(
          (segment) =>
            segment.id === "padding-block-start" ||
            segment.id === "padding-block-end"
        )
        .map((segment) => segment.id),
    })
  }

  const gaps = measurement.segments.filter((segment) => segment.kind === "gap")
  if (gaps.length > 0) {
    columns.push({
      id: "gap",
      label: "GAP",
      family: "space",
      px: gaps[0].size,
      segmentIds: gaps.map((segment) => segment.id),
    })
  }

  const icon = measurement.segments.find(
    (segment) => segment.kind === "part" && segment.label === "ICON"
  )
  if (icon) {
    columns.push({
      id: "icon",
      label: "ICON",
      family: "space",
      px: icon.size,
      segmentIds: [icon.id],
    })
  }

  if (measurement.radius > 0) {
    columns.push({
      id: "radius",
      label: "RADIUS",
      family: "radius",
      px: measurement.radius,
      segmentIds: [],
      suffix: measurement.radiusIsPill ? "FULL" : undefined,
      tokenOverride: measurement.radiusIsPill ? "--bh-radius-full" : undefined,
    })
  }

  if (measurement.borderWidth > 0) {
    columns.push({
      id: "border",
      label: "BORDER",
      family: "space",
      px: measurement.borderWidth,
      segmentIds: measurement.segments
        .filter((segment) => segment.kind === "border")
        .map((segment) => segment.id),
    })
  }

  columns.push({
    id: "text",
    label: "TEXT",
    family: "typography",
    px: measurement.fontSize,
    segmentIds: measurement.segments
      .filter((segment) => segment.kind === "part" && segment.label === "TEXT")
      .map((segment) => segment.id),
  })

  return columns
}

function resolveMeasureTarget(
  host: HTMLElement | null,
  measureSelector: string | undefined
) {
  if (!host) return null
  if (measureSelector) return host.querySelector<HTMLElement>(measureSelector)
  return (host.firstElementChild as HTMLElement | null) || host
}

function sameMeasurements(a: RowMeasurement[], b: RowMeasurement[]) {
  if (a.length !== b.length) return false

  return a.every((row, index) => {
    const next = b[index]
    return (
      row.value.id === next.value.id &&
      row.measurement.inlineSize === next.measurement.inlineSize &&
      row.measurement.blockSize === next.measurement.blockSize &&
      row.measurement.segments.length === next.measurement.segments.length &&
      row.measurement.segments.every(
        (segment, segmentIndex) =>
          segment.size === next.measurement.segments[segmentIndex].size &&
          segment.offset === next.measurement.segments[segmentIndex].offset
      )
    )
  })
}
