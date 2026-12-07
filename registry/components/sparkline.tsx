import * as React from "react"

import { cn } from "@/lib/utils"

/** Series colors: the chart's categorical palette plus its neutral. */
const sparklineColors = {
  brand: "text-[var(--bh-chart-categorical-brand)]",
  success: "text-[var(--bh-chart-categorical-success)]",
  warning: "text-[var(--bh-chart-categorical-warning)]",
  danger: "text-[var(--bh-chart-categorical-danger)]",
  information: "text-[var(--bh-chart-categorical-information)]",
  purple: "text-[var(--bh-chart-categorical-purple)]",
  aqua: "text-[var(--bh-chart-categorical-aqua)]",
  fuchsia: "text-[var(--bh-chart-categorical-fuchsia)]",
  neutral: "text-[var(--bh-chart-neutral-default)]",
} as const

type SparklineColor = keyof typeof sparklineColors

type SparklineProps = Omit<React.ComponentProps<"svg">, "color" | "height" | "width" | "strokeWidth"> & {
  /** The values, oldest first. */
  data: number[]
  color?: SparklineColor
  /** Fades the series color under the line, like an area chart. */
  area?: boolean
  width?: number
  height?: number
  /** Line width in px. Defaults to the chart line width, --bh-icon-stroke-200. */
  strokeWidth?: number
  /** Names the trend for screen readers. Without it (or aria-label) the sparkline is decorative. */
  label?: string
}

type Point = { x: number; y: number }

// --bh-icon-stroke-200 is 2px. The default line is drawn with the token, and
// the highest point sits half this width (plus 1px) below the top edge so the
// stroke never clips.
const tokenStrokeWidth = 2

const round = (value: number) => Math.round(value * 100) / 100

function sparklinePoints(data: number[], width: number, height: number, strokeWidth: number): Point[] {
  const values = data.filter(Number.isFinite)
  const middle = height / 2

  if (values.length < 2) return [{ x: 0, y: middle }, { x: width, y: middle }]

  const top = strokeWidth / 2 + 1
  const bottom = Math.max(top, height * 0.8)
  const min = Math.min(...values)
  const max = Math.max(...values)
  const step = width / (values.length - 1)

  return values.map((value, index) => ({
    x: index * step,
    y: max === min ? middle : bottom - ((value - min) / (max - min)) * (bottom - top),
  }))
}

/**
 * Catmull-Rom through every point as cubic Beziers. Control points are clamped
 * to the plotted range, so the curve never overshoots the highest or lowest value.
 */
function sparklinePath(points: Point[]) {
  const ys = points.map((point) => point.y)
  const top = Math.min(...ys)
  const bottom = Math.max(...ys)
  const clamp = (y: number) => Math.min(bottom, Math.max(top, y))
  let path = `M${round(points[0].x)} ${round(points[0].y)}`

  for (let index = 0; index < points.length - 1; index += 1) {
    const p0 = points[index - 1] ?? points[index]
    const p1 = points[index]
    const p2 = points[index + 1]
    const p3 = points[index + 2] ?? p2
    const c1 = { x: p1.x + (p2.x - p0.x) / 6, y: clamp(p1.y + (p2.y - p0.y) / 6) }
    const c2 = { x: p2.x - (p3.x - p1.x) / 6, y: clamp(p2.y - (p3.y - p1.y) / 6) }

    path += ` C${round(c1.x)} ${round(c1.y)} ${round(c2.x)} ${round(c2.y)} ${round(p2.x)} ${round(p2.y)}`
  }

  return path
}

/** A small trend line with an optional fade underneath, for tables, stats and cards. */
function Sparkline({
  data,
  color = "brand",
  area = true,
  width = 96,
  height = 28,
  strokeWidth,
  label,
  className,
  "aria-label": ariaLabel,
  ...props
}: SparklineProps) {
  const gradientId = `sparkline-${React.useId().replace(/[^A-Za-z0-9_-]/g, "")}`
  const lineWidth = strokeWidth ?? tokenStrokeWidth
  const line = sparklinePath(sparklinePoints(data, width, height, lineWidth))
  const name = ariaLabel ?? label

  return (
    <svg
      aria-hidden={name ? undefined : true}
      aria-label={name}
      className={cn("inline-block shrink-0 overflow-hidden rtl:-scale-x-100", sparklineColors[color], className)}
      data-color={color}
      data-slot="sparkline"
      focusable="false"
      height={height}
      role={name ? "img" : undefined}
      viewBox={`0 0 ${width} ${height}`}
      width={width}
      {...props}
    >
      {area ? (
        <>
          <defs>
            <linearGradient id={gradientId} x1="0" x2="0" y1="0" y2="1">
              <stop className="[stop-opacity:var(--bh-chart-area-opacity)]" offset="0" stopColor="currentColor" />
              <stop offset="1" stopColor="currentColor" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d={`${line} L${round(width)} ${round(height)} L0 ${round(height)} Z`}
            data-slot="sparkline-area"
            fill={`url(#${gradientId})`}
          />
        </>
      ) : null}
      <path
        className={strokeWidth === undefined ? "[stroke-width:var(--bh-icon-stroke-200)]" : undefined}
        d={line}
        data-slot="sparkline-line"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={lineWidth}
      />
    </svg>
  )
}

export { Sparkline, type SparklineColor, type SparklineProps }
