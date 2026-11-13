import type { EChartsOption, LegendComponentOption, TooltipComponentOption } from "echarts"
import type { EChartTheme } from "./echart-theme"
import { chartAlpha } from "./chart-options.paint"
import { chartColor, chartNumber, chartSeries, type ChartDotStyle, type ChartSpec } from "./chart-options.types"

export function dotItemStyle(theme: EChartTheme, paint: string, style: ChartDotStyle = "default") {
  return {
    color: style === "colored-border" ? theme.surface : paint,
    borderColor: style === "border" ? theme.surface : paint,
    borderWidth: style === "border" ? theme.lineWidth : style === "colored-border" ? theme.borderWidth : 0,
  }
}

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[character]!)
}

/** Read the original row so split forecast series don't duplicate or hide tooltip values. */
export function cartesianTooltip(theme: EChartTheme, spec: ChartSpec): NonNullable<TooltipComponentOption["formatter"]> {
  const entries = chartSeries(spec)
  return (params) => {
    const point = Array.isArray(params) ? params[0] : params
    const row = spec.data[point.dataIndex]
    if (!row) return ""
    const title = escapeHtml(String(row[spec.categoryKey ?? "name"] ?? ""))
    const rows = entries.map((entry) => {
      const value = chartNumber(row[entry.key])
      return `<div>${escapeHtml(entry.label ?? entry.key)}: <span style="font-weight:${theme.mediumWeight}">${value === null ? "—" : value.toLocaleString()}</span></div>`
    })
    return `<div>${title}</div>${rows.join("")}`
  }
}

/** Fixed gap ECharts adds between a legend icon and its text (LegendView textX). */
const ECHARTS_LEGEND_TEXT_GAP = 5

function styleLegend(theme: EChartTheme, spec: ChartSpec, legend: LegendComponentOption): LegendComponentOption {
  const variant = spec.legendIndicator ?? "rounded-square"
  const all = chartSeries(spec)
  const data = legend.data ?? (spec.family === "pie" || spec.family === "radial"
    ? spec.data.map((row) => String(row[spec.categoryKey ?? "name"] ?? ""))
    : all.map((series) => series.label ?? series.key))
  const outlined = variant.endsWith("outline")
  const icon = variant.startsWith("circle") ? "circle" : variant.startsWith("rounded") ? "roundRect" : "rect"
  // ECharts puts the label a fixed 5px from the icon; pull it in to space/xs-4.
  const pull = theme.space.xs - ECHARTS_LEGEND_TEXT_GAP
  return {
    ...legend, icon, align: theme.rtl ? "right" : "left",
    textStyle: { ...legend.textStyle, padding: theme.rtl ? [0, pull, 0, 0] : [0, 0, 0, pull] },
    itemWidth: variant === "vertical-bar" ? theme.space.xs : variant === "horizontal-bar" ? theme.space.lg : theme.space.md,
    itemHeight: variant === "horizontal-bar" ? theme.space.xs : variant === "vertical-bar" ? theme.space.lg : theme.space.md,
    data: data.map((item, index) => {
      const paint = chartColor(theme, all[index]?.colorIndex ?? index)
      return { ...(typeof item === "string" ? { name: item } : item), icon, itemStyle: { color: outlined ? theme.surface : paint, borderColor: paint, borderWidth: outlined ? theme.borderWidth : 0 } }
    }),
  }
}

export function styleChartParts(theme: EChartTheme, spec: ChartSpec, option: EChartsOption): EChartsOption {
  const originalTooltip = !Array.isArray(option.tooltip) ? option.tooltip ?? {} : {}
  const tooltip: TooltipComponentOption = {
    ...originalTooltip,
    backgroundColor: spec.tooltipSurface === "translucent" ? chartAlpha(theme.surface, theme.translucentOpacity ?? theme.opacity.muted) : theme.surface,
    borderColor: theme.border, borderWidth: theme.borderWidth,
    borderRadius: theme.radii?.[spec.tooltipRadius ?? "lg"] ?? theme.radius,
    textStyle: { color: theme.foreground, fontFamily: theme.fontFamily, fontSize: theme.fontSize, fontWeight: theme.fontWeight, lineHeight: theme.lineHeight },
    axisPointer: { ...originalTooltip.axisPointer, show: spec.tooltipCursor !== false },
  }
  if (spec.tooltipPosition === "fixed") {
    tooltip.position = (point, _params, _element, _rect, size) => [Math.max(0, Math.min(point[0] - size.contentSize[0] / 2, size.viewSize[0] - size.contentSize[0])), theme.space.lg]
  }
  return {
    ...option, tooltip,
    legend: Array.isArray(option.legend)
      ? option.legend.map((legend) => styleLegend(theme, spec, legend))
      : option.legend ? styleLegend(theme, spec, option.legend) : undefined,
  }
}
