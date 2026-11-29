import type { EChartTheme } from "./echart-theme"

export type ChartFamily = "area" | "line" | "bar" | "composed" | "radar" | "pie" | "radial" | "sankey"
export type ChartDatum = Record<string, string | number | null>
export type ChartVariant = "default" | "gradient" | "gradient-reverse" | "solid" | "dotted" | "lines" | "hatched" | "duotone" | "duotone-reverse" | "stripped" | "blocks" | "expandable" | "filled" | "donut" | "padded" | "petal" | "full" | "semi" | "source" | "target"
export type ChartCurve = "linear" | "smooth" | "bump" | "monotone" | "monotoneX" | "monotoneY" | "natural" | "step"
export type ChartStroke = "solid" | "dashed" | "animated-dashed"
export type ChartDotStyle = "default" | "border" | "colored-border"
export type ChartLegendIndicator = "square" | "circle" | "circle-outline" | "rounded-square" | "rounded-square-outline" | "vertical-bar" | "horizontal-bar"

/** Series colors are palette indices: application data cannot introduce off-brand colors. */
export interface ChartSeries {
  key: string
  label?: string
  type?: "line" | "bar" | "area"
  colorIndex?: number
  colorIndices?: number[]
  variant?: ChartVariant
  stroke?: ChartStroke
  curve?: ChartCurve
  buffer?: boolean
  dots?: boolean
  dotStyle?: ChartDotStyle
  activeDotStyle?: ChartDotStyle
}

export interface ChartSpec {
  family: ChartFamily
  data: ChartDatum[]
  series?: ChartSeries[]
  categoryKey?: string
  variant?: ChartVariant
  stack?: "default" | "stacked" | "percent" | "expanded"
  curve?: ChartCurve
  horizontal?: boolean
  legend?: boolean
  brush?: boolean
  /** Value labels. Pie, donut and radial charts draw none unless this is `"inside"` or `"outside"`; Sankey shows node names unless it is `"none"`. */
  labels?: "none" | "inside" | "outside"
  max?: number
  grid?: "polygon" | "circle"
  nodes?: { name: string; colorIndex?: number }[]
  links?: { source: string | number; target: string | number; value: number }[]
  highlightMax?: boolean
  hoverHighlight?: boolean
  hoverReveal?: boolean
  legendIndicator?: ChartLegendIndicator
  tooltipSurface?: "default" | "translucent"
  tooltipRadius?: "sm" | "md" | "lg" | "xl"
  tooltipCursor?: boolean
  tooltipPosition?: "variable" | "fixed"
}

export function chartSeries(spec: ChartSpec): ChartSeries[] {
  if (spec.series?.length) return spec.series
  const key = Object.keys(spec.data[0] ?? {}).find((entry) =>
    entry !== (spec.categoryKey ?? "name") && spec.data.some((row) => typeof row[entry] === "number"))
  return [{ key: key ?? "value" }]
}

/** Missing values remain gaps; they never become a fabricated zero or infinity. */
export function chartNumber(value: unknown): number | null {
  return typeof value === "number" && Number.isFinite(value) ? value : null
}

export function chartColor(theme: EChartTheme, index: number): string {
  return theme.palette[((Math.trunc(index) % theme.palette.length) + theme.palette.length) % theme.palette.length] ?? theme.foreground
}
