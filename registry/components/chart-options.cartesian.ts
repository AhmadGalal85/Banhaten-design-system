import type { BarSeriesOption, LineSeriesOption, PictorialBarSeriesOption } from "echarts/charts"
import type { EChartsOption } from "echarts"
import type { EChartTheme } from "./echart-theme"
import { areaPaint, barPaint, chartDecal, chartGradient, seriesColors } from "./chart-options.paint"
import { chartNumber, chartSeries, type ChartCurve, type ChartSeries, type ChartSpec } from "./chart-options.types"
import { cartesianTooltip, dotItemStyle } from "./chart-options.parts"

function curveOption(curve: ChartCurve | undefined): Pick<LineSeriesOption, "smooth" | "smoothMonotone" | "step"> {
  if (curve === "step") return { step: "middle" }
  if (!curve || curve === "linear") return { smooth: false }
  return { smooth: curve === "bump" ? 0.5 : true, smoothMonotone: curve === "monotoneY" ? "y" : "x" }
}

function valuesFor(spec: ChartSpec, series: ChartSeries, all: ChartSeries[]) {
  const percent = spec.stack === "percent" || spec.stack === "expanded"
  return spec.data.map((row) => {
    const value = chartNumber(row[series.key])
    if (value === null || !percent) return value
    const sum = all.reduce((total, entry) => total + Math.max(0, chartNumber(row[entry.key]) ?? 0), 0)
    return sum === 0 ? 0 : Math.max(0, value) / sum * 100
  })
}

function isBarSeries(spec: ChartSpec, entry: ChartSeries) {
  return entry.type === "bar" || (spec.family === "bar" && !entry.type)
}

function barEndRadius(theme: EChartTheme, spec: ChartSpec, all: ChartSeries[], index: number, point: number, value: number | null): number | number[] {
  if (!value) return 0
  // Positive and negative stacks have independent exposed ends; missing values leave no join.
  if (spec.stack && spec.stack !== "default" && all.slice(index + 1).some((entry) => {
    const next = chartNumber(spec.data[point][entry.key])
    return isBarSeries(spec, entry) && next !== null && next * value > 0
  })) return 0
  const radius = theme.markRadius
  if (spec.horizontal) return (value > 0) !== theme.rtl ? [0, radius, radius, 0] : [radius, 0, 0, radius]
  return value > 0 ? [radius, radius, 0, 0] : [0, 0, radius, radius]
}

function lineSeries(theme: EChartTheme, spec: ChartSpec, entry: ChartSeries, index: number, all: ChartSeries[]): LineSeriesOption[] {
  const values = valuesFor(spec, entry, all)
  const colors = seriesColors(theme, entry, index)
  const isArea = entry.type === "area" || spec.family === "area"
  // Forecast tails must not enter a stack as a duplicate series and change totals.
  const hasBuffer = entry.buffer && values.length > 1 && (!spec.stack || spec.stack === "default")
  const base: LineSeriesOption = {
    id: entry.key,
    name: entry.label ?? entry.key,
    type: "line",
    ...curveOption(entry.curve ?? spec.curve),
    data: hasBuffer ? values.map((value, point) => point === values.length - 1 ? null : value) : values,
    stack: spec.stack && spec.stack !== "default" ? "total" : undefined,
    connectNulls: false,
    showSymbol: entry.dots ?? Boolean(entry.dotStyle),
    symbol: "circle",
    symbolSize: entry.dotStyle === "border" ? theme.space.md : theme.space.sm,
    lineStyle: { color: chartGradient(colors), width: theme.lineWidth, type: entry.stroke === "solid" || !entry.stroke ? "solid" : "dashed", cap: "round" },
    itemStyle: dotItemStyle(theme, colors[0], entry.dotStyle),
    areaStyle: isArea ? { color: areaPaint(theme, colors, entry.variant ?? spec.variant ?? "gradient"), opacity: 1 } : undefined,
    emphasis: { focus: spec.hoverHighlight ? "series" : "none", scale: true, lineStyle: { width: theme.lineWidth }, itemStyle: dotItemStyle(theme, colors[0], entry.activeDotStyle ?? entry.dotStyle) },
    blur: { lineStyle: { opacity: theme.opacity.muted }, areaStyle: { opacity: theme.opacity.muted }, itemStyle: { opacity: theme.opacity.muted } },
    selectedMode: "single",
    select: { itemStyle: { color: colors[0] } },
  }
  if (!hasBuffer) return [base]
  return [base, {
    ...base, id: `${entry.key}-buffer`,
    data: values.map((value, point) => point >= values.length - 2 ? value : null),
    stack: undefined, silent: true,
    lineStyle: { ...base.lineStyle, type: "dashed" },
  }]
}

function barSeries(theme: EChartTheme, spec: ChartSpec, entry: ChartSeries, index: number, all: ChartSeries[]): (BarSeriesOption | PictorialBarSeriesOption)[] {
  const values = valuesFor(spec, entry, all)
  const colors = seriesColors(theme, entry, index)
  const variant = entry.variant ?? spec.variant ?? "default"
  const totals = spec.data.map((row) => all.reduce((total, series) => total + (chartNumber(row[series.key]) ?? 0), 0))
  const maximumIndex = totals.indexOf(Math.max(...totals))
  const fill = barPaint(theme, colors, variant, Boolean(spec.horizontal))
  const data = values.map((value, point) => ({
    value,
    itemStyle: {
      color: spec.highlightMax && point !== maximumIndex ? theme.neutral : fill,
      decal: chartDecal(theme, colors[0], entry.buffer && point === values.length - 1 ? "hatched" : variant),
      borderWidth: entry.buffer && point === values.length - 1 ? theme.borderWidth : 0,
      borderColor: colors[0],
      borderRadius: variant === "blocks" || variant === "expandable" ? 0 : barEndRadius(theme, spec, all, index, point, value),
    },
  }))
  const base: BarSeriesOption = {
    id: entry.key, name: entry.label ?? entry.key, type: "bar", data,
    stack: spec.stack && spec.stack !== "default" ? "total" : undefined,
    barMaxWidth: theme.space.xxl,
    barCategoryGap: "35%",
    itemStyle: { color: fill, borderRadius: 0 },
    emphasis: { focus: spec.hoverHighlight ? "series" : "none", itemStyle: { color: colors[0] }, label: { show: variant === "expandable", position: spec.horizontal ? "right" : "top", color: theme.foreground, fontFamily: theme.fontFamily, fontSize: theme.fontSize, fontWeight: theme.mediumWeight } },
    blur: { itemStyle: { opacity: theme.opacity.muted } },
    selectedMode: "single",
    select: { itemStyle: { color: colors[0] } },
  }
  if (variant !== "blocks") return [base]
  const max = spec.max ?? Math.max(1, ...values.map((value) => value ?? 0))
  const blocks: PictorialBarSeriesOption = {
    id: entry.key, name: base.name, type: "pictorialBar", data,
    symbol: "rect", symbolRepeat: true, symbolClip: true,
    symbolSize: spec.horizontal ? [theme.space.sm, theme.space.lg] : [theme.space.lg, theme.space.sm],
    symbolMargin: theme.borderWidth, symbolBoundingData: max,
    itemStyle: { color: colors[0] }, z: 2,
    emphasis: { itemStyle: { color: colors[0] } },
  }
  const background: PictorialBarSeriesOption = {
    ...blocks, id: `${entry.key}-track`, name: "", data: values.map(() => max),
    symbolClip: false, silent: true, tooltip: { show: false },
    itemStyle: { color: theme.neutral }, z: 0,
  }
  return [background, blocks]
}

export function cartesianOption(theme: EChartTheme, spec: ChartSpec): EChartsOption {
  const all = chartSeries(spec)
  const percent = spec.stack === "percent" || spec.stack === "expanded"
  const category = {
    type: "category" as const,
    data: spec.data.map((row) => String(row[spec.categoryKey ?? "name"] ?? "")),
    boundaryGap: spec.family === "bar" || spec.family === "composed",
    inverse: spec.horizontal ? true : theme.rtl,
    position: spec.horizontal && theme.rtl ? "right" as const : undefined,
    axisTick: { show: false }, axisLine: { show: false },
    axisLabel: { color: theme.muted, fontFamily: theme.fontFamily, fontSize: theme.labelFontSize, margin: theme.space.md },
  }
  const value = {
    type: "value" as const,
    inverse: Boolean(spec.horizontal && theme.rtl),
    position: !spec.horizontal && theme.rtl ? "right" as const : undefined,
    max: percent ? 100 : spec.max,
    axisLine: { show: false }, axisTick: { show: false },
    axisLabel: { color: theme.muted, fontFamily: theme.fontFamily, fontSize: theme.labelFontSize, formatter: percent ? "{value}%" : undefined },
    splitLine: { lineStyle: { color: theme.border, width: theme.borderWidth, type: "dashed" as const } },
  }
  const series = all.flatMap<LineSeriesOption | BarSeriesOption | PictorialBarSeriesOption>((entry, index) => isBarSeries(spec, entry)
    ? barSeries(theme, spec, entry, index, all)
    : lineSeries(theme, spec, entry, index, all))
  return {
    grid: { left: theme.rtl ? theme.space.lg : theme.space.axis, right: theme.rtl ? theme.space.axis : theme.space.lg, top: spec.legend === false ? theme.space.lg : theme.space.axis, bottom: spec.brush ? theme.space.axis * 2 : theme.space.axis },
    xAxis: spec.horizontal ? value : category,
    yAxis: spec.horizontal ? category : value,
    legend: { show: spec.legend !== false, data: all.map((entry) => entry.label ?? entry.key), top: 0, right: 0 },
    tooltip: { trigger: "axis", formatter: cartesianTooltip(theme, spec), axisPointer: { type: "line", lineStyle: { color: theme.border, width: theme.borderWidth } } },
    dataZoom: spec.brush ? [{
      type: "slider", xAxisIndex: spec.horizontal ? undefined : 0, yAxisIndex: spec.horizontal ? 0 : undefined,
      bottom: theme.space.xs, height: theme.space.xxl, start: 0, end: 100,
      borderColor: theme.border, backgroundColor: theme.surface, fillerColor: theme.neutral,
      handleStyle: { color: theme.surface, borderColor: theme.border },
      moveHandleStyle: { color: theme.border },
      textStyle: { color: theme.muted, fontFamily: theme.fontFamily, fontSize: theme.labelFontSize },
      dataBackground: { lineStyle: { color: theme.muted }, areaStyle: { color: theme.neutral } },
      selectedDataBackground: { lineStyle: { color: theme.palette[0] }, areaStyle: { color: theme.neutral } },
    }] : [],
    series,
  }
}
