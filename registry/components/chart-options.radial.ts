import type { EChartsOption } from "echarts"
import type { BarSeriesOption, PieSeriesOption, RadarSeriesOption } from "echarts/charts"
import type { EChartTheme } from "./echart-theme"
import { chartAlpha, chartGradient, seriesColors } from "./chart-options.paint"
import { chartColor, chartNumber, chartSeries, type ChartSpec } from "./chart-options.types"
import { dotItemStyle } from "./chart-options.parts"

function labelStyle(theme: EChartTheme) {
  return { color: theme.foreground, fontFamily: theme.fontFamily, fontSize: theme.labelFontSize, fontWeight: theme.mediumWeight, lineHeight: theme.lineHeight }
}

export function pieOption(theme: EChartTheme, spec: ChartSpec): EChartsOption {
  const entry = chartSeries(spec)[0]
  const category = spec.categoryKey ?? "name"
  const donut = ["donut", "padded", "petal"].includes(spec.variant ?? "")
  const data = spec.data.flatMap((row, index) => {
    const value = chartNumber(row[entry.key])
    if (value === null || value < 0) return []
    const colors = entry.colorIndices?.length
      ? [chartColor(theme, index), chartColor(theme, index + 1)]
      : [chartColor(theme, index + (entry.colorIndex ?? 0))]
    return [{ name: String(row[category] ?? ""), value, itemStyle: { color: chartGradient(colors) } }]
  })
  const series: PieSeriesOption = {
    id: entry.key, type: "pie", data,
    radius: [donut ? "48%" : "0%", spec.labels === "outside" ? "58%" : "74%"],
    center: ["50%", "50%"],
    padAngle: spec.variant === "padded" ? theme.borderWidth * 2 : 0,
    itemStyle: {
      borderRadius: spec.variant === "petal" || spec.variant === "padded" ? theme.markRadius : 0,
      borderColor: theme.surface,
      borderWidth: spec.variant === "petal" ? theme.space.xs : spec.variant === "padded" ? theme.borderWidth : 0,
    },
    selectedMode: "single", selectedOffset: theme.space.md,
    emphasis: { scale: true, scaleSize: theme.space.xs, label: labelStyle(theme) },
    label: { ...labelStyle(theme), show: spec.labels === "inside" || spec.labels === "outside", position: spec.labels === "inside" ? "inside" : "outside", formatter: spec.labels === "inside" ? "{d}%" : "{b}", backgroundColor: spec.labels === "inside" ? theme.surface : undefined, padding: spec.labels === "inside" ? theme.space.xs : 0, borderRadius: theme.radius },
    labelLine: { show: spec.labels === "outside", lineStyle: { color: theme.border, width: theme.borderWidth }, length: theme.space.md, length2: theme.space.md },
  }
  return { legend: { show: spec.legend !== false, bottom: 0 }, tooltip: { trigger: "item" }, series: [series] }
}

export function radialOption(theme: EChartTheme, spec: ChartSpec): EChartsOption {
  const entry = chartSeries(spec)[0]
  const rows = spec.data.filter((row) => chartNumber(row[entry.key]) !== null && Number(row[entry.key]) >= 0)
  const categories = rows.map((row) => String(row[spec.categoryKey ?? "name"] ?? ""))
  const max = spec.max && spec.max > 0 ? spec.max : Math.max(1, ...rows.map((row) => Number(row[entry.key])))
  const semi = spec.variant === "semi"
  const series: BarSeriesOption[] = rows.map((row, index) => ({
    id: `${entry.key}-${index}`, name: categories[index], type: "bar", coordinateSystem: "polar", polarIndex: 0,
    data: [{ name: categories[index], value: [Number(row[entry.key]), index] }],
    encode: { angle: 0, radius: 1 },
    // Every series occupies a different category. Sharing the stack keeps ECharts
    // from allocating a progressively smaller grouped bar band to each ring.
    stack: "rings", barWidth: theme.space.lg, roundCap: true,
    showBackground: false, z: 3,
    itemStyle: { color: chartGradient(entry.colorIndices?.length ? [chartColor(theme, index), chartColor(theme, index + 1)] : [chartColor(theme, index + (entry.colorIndex ?? 0))]) },
    emphasis: { focus: "series" },
    selectedMode: "single",
    label: { ...labelStyle(theme), show: spec.labels === "inside", position: "middle", backgroundColor: theme.surface, padding: theme.space.xs, borderRadius: theme.radius },
  }))
  // Native polar backgrounds always draw 360 degrees. A second identical polar
  // gives the explicit track its own bar band and respects the semi-circle sweep.
  series.push({
    id: "ring-tracks", type: "bar", coordinateSystem: "polar", polarIndex: 1,
    data: rows.map((_row, index) => ({ value: [max, index] })), encode: { angle: 0, radius: 1 },
    barWidth: theme.space.lg, roundCap: true, silent: true, animation: false,
    itemStyle: { color: theme.neutral }, emphasis: { disabled: true },
    tooltip: { show: false }, z: 1,
  })
  return {
    polar: [0, 1].map(() => ({ radius: ["28%", "78%"], center: ["50%", semi ? "68%" : "46%"] })),
    angleAxis: [0, 1].map((polarIndex) => ({ polarIndex, type: "value", min: 0, max, startAngle: semi ? 180 : 90, endAngle: semi ? 0 : -270, clockwise: true, show: false })),
    radiusAxis: [0, 1].map((polarIndex) => ({ polarIndex, type: "category", data: categories, inverse: true, show: false })),
    legend: { show: spec.legend !== false, bottom: 0, data: categories },
    tooltip: { trigger: "item", valueFormatter: (value) => String(Array.isArray(value) ? value[0] : value) },
    series,
  }
}

export function radarOption(theme: EChartTheme, spec: ChartSpec): EChartsOption {
  const all = chartSeries(spec)
  const max = spec.max && spec.max > 0 ? spec.max : Math.max(1, ...spec.data.flatMap((row) => all.map((entry) => chartNumber(row[entry.key]) ?? 0)))
  const series: RadarSeriesOption[] = all.flatMap((entry, index) => {
    const values = spec.data.map((row) => chartNumber(row[entry.key]))
    if (values.some((value) => value === null)) return []
    const colors = seriesColors(theme, entry, index)
    return [{
      id: entry.key, name: entry.label ?? entry.key, type: "radar",
      data: [{ name: entry.label ?? entry.key, value: values as number[] }],
      lineStyle: { color: chartGradient(colors), width: theme.lineWidth },
      areaStyle: entry.variant === "lines" || spec.variant === "lines" ? { opacity: 0 } : { color: chartGradient(colors.map((paint) => chartAlpha(paint, theme.opacity.area))), opacity: 1 },
      symbol: entry.dots || entry.dotStyle ? "circle" : "none", symbolSize: entry.dotStyle === "border" ? theme.space.md : theme.space.sm,
      itemStyle: dotItemStyle(theme, colors[0], entry.dotStyle),
      emphasis: { focus: "self", itemStyle: dotItemStyle(theme, colors[0], entry.activeDotStyle ?? entry.dotStyle) },
    }]
  })
  return {
    radar: {
      indicator: spec.data.map((row) => ({ name: String(row[spec.categoryKey ?? "name"] ?? ""), max })),
      shape: spec.grid === "circle" ? "circle" : "polygon", radius: "65%",
      axisName: { color: theme.muted, fontFamily: theme.fontFamily, fontSize: theme.labelFontSize },
      axisLine: { lineStyle: { color: theme.border, width: theme.borderWidth } },
      splitLine: { lineStyle: { color: theme.border, width: theme.borderWidth } },
      splitArea: { show: false },
    },
    legend: { show: spec.legend !== false, bottom: 0, data: all.map((entry) => entry.label ?? entry.key) },
    tooltip: { trigger: "item" }, series,
  }
}
