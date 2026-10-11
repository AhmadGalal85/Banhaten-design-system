import { graphic, type ECharts } from "echarts/core"
import type { EChartsOption, SeriesOption } from "echarts"
import type { EChartTheme } from "./echart-theme"
import { createChartOption } from "./chart-options"
import { barPaint, chartAlpha, expandablePaint, seriesColors } from "./chart-options.paint"
import { chartSeries, type ChartSpec } from "./chart-options.types"

/** Attach optional interaction behavior. Every listener and animation has a cleanup. */
export function attachChartInteractions(chart: ECharts, theme: EChartTheme, spec: ChartSpec): () => void {
  const entries = chartSeries(spec)
  const animated = entries.filter((entry) => entry.stroke === "animated-dashed")
  const expanding = entries.filter((entry) => (entry.variant ?? spec.variant) === "expandable")
  const stripped = entries.filter((entry) => (entry.variant ?? spec.variant) === "stripped")
  const reveal = Boolean(spec.hoverReveal && (spec.family === "line" || spec.family === "area"))
  if (!animated.length && !expanding.length && !stripped.length && !reveal) return () => {}
  const original = createChartOption(theme, spec)
  const series = (Array.isArray(original.series) ? original.series : [original.series]).filter((item): item is SeriesOption => Boolean(item))
  let frame: number | undefined
  let hovered: number | null = null
  let disposed = false
  let dirty = false
  const started = performance.now()
  let capSignature = ""

  // Keep the colored cap a token-sized strip after data changes, zoom, and resize.
  const updateCaps = () => {
    if (disposed || chart.isDisposed()) return
    const ratios: number[] = []
    const patches = stripped.flatMap((entry) => {
      const originalSeries = series.find((item) => item.id === entry.key)
      if (originalSeries?.type !== "bar") return []
      const colors = seriesColors(theme, entry, entries.indexOf(entry))
      const data = originalSeries.data?.map((datum, index) => {
        if (!datum || typeof datum !== "object" || Array.isArray(datum) || !("value" in datum) || typeof datum.value !== "number") return datum
        const point = chart.convertToPixel({ gridIndex: 0 }, spec.horizontal ? [datum.value, index] : [index, datum.value])
        const origin = chart.convertToPixel({ gridIndex: 0 }, spec.horizontal ? [0, index] : [index, 0])
        const axis = spec.horizontal ? 0 : 1
        const span = Array.isArray(point) && Array.isArray(origin) ? Math.abs(point[axis] - origin[axis]) : 0
        const ratio = span > 0 ? Math.min(1, theme.space.xs / span) : 0
        ratios.push(ratio)
        return { ...datum, itemStyle: { ...datum.itemStyle, color: barPaint(theme, colors, "stripped", Boolean(spec.horizontal), ratio) } }
      })
      return [{ id: entry.key, type: "bar" as const, data }]
    })
    const signature = ratios.join(",")
    if (signature === capSignature) return
    capSignature = signature
    chart.setOption({ series: patches }, { silent: true, lazyUpdate: true })
  }

  const paint = (time: number) => {
    frame = undefined
    if (disposed || chart.isDisposed()) return
    const patches: SeriesOption[] = []
    entries.forEach((entry, seriesIndex) => {
      const originalSeries = series.find((item) => item.id === entry.key)
      if (!originalSeries) return
      const colors = seriesColors(theme, entry, seriesIndex)
      const patch: Record<string, unknown> = { id: entry.key }
      let changed = false
      if (entry.stroke === "animated-dashed" && !theme.reducedMotion) {
        patch.lineStyle = { dashOffset: -((time - started) / Math.max(theme.duration, 1)) * theme.space.xl }
        changed = true
      }
      if (reveal && dirty && originalSeries.type === "line") {
        const cutoff = hovered === null ? 1 : hovered / Math.max(1, spec.data.length - 1)
        const gradient = new graphic.LinearGradient(0, 0, 1, 0, [
          { offset: 0, color: colors[0] }, { offset: cutoff, color: colors.at(-1)! },
          { offset: cutoff, color: hovered === null ? colors.at(-1)! : theme.neutral },
          { offset: 1, color: hovered === null ? colors.at(-1)! : theme.neutral },
        ])
        patch.lineStyle = { ...originalSeries.lineStyle, ...patch.lineStyle as object, color: gradient }
        if (spec.family === "area") {
          patch.areaStyle = hovered === null ? originalSeries.areaStyle : {
            color: new graphic.LinearGradient(0, 0, 1, 0, gradient.colorStops.map((stop) => ({ ...stop, color: chartAlpha(stop.color, theme.opacity.area) }))),
          }
        }
        changed = true
      }
      if ((entry.variant ?? spec.variant) === "expandable" && dirty && originalSeries.type === "bar") {
        patch.data = originalSeries.data?.map((datum, index) => ({
          ...(typeof datum === "object" && datum !== null && !Array.isArray(datum) ? datum : { value: datum }),
          itemStyle: { color: expandablePaint(colors[0], hovered === index ? 1 : theme.opacity.soft, Boolean(spec.horizontal)) },
        }))
        changed = true
      }
      if (changed) patches.push(patch as SeriesOption)
    })
    if (patches.length) chart.setOption({ series: patches } satisfies EChartsOption, { silent: true, lazyUpdate: true })
    dirty = false
    if (animated.length && !theme.reducedMotion) frame = requestAnimationFrame(paint)
  }
  const schedule = () => { if (frame === undefined) frame = requestAnimationFrame(paint) }
  const move = (event: { offsetX: number; offsetY: number }) => {
    const point = [event.offsetX, event.offsetY]
    const converted = chart.containPixel({ gridIndex: 0 }, point) ? chart.convertFromPixel({ gridIndex: 0 }, point) : null
    const value = Array.isArray(converted) ? converted[spec.horizontal ? 1 : 0] : null
    const next = typeof value === "number" ? Math.max(0, Math.min(spec.data.length - 1, Math.round(value))) : null
    if (next === hovered) return
    hovered = next
    dirty = true
    schedule()
  }
  const leave = () => {
    hovered = null
    dirty = true
    schedule()
  }
  const renderer = chart.getZr()
  if (expanding.length || reveal) {
    renderer.on("mousemove", move)
    renderer.on("globalout", leave)
  }
  if (animated.length && !theme.reducedMotion) schedule()
  if (stripped.length) { updateCaps(); chart.on("finished", updateCaps) }
  return () => {
    disposed = true
    if (frame !== undefined) cancelAnimationFrame(frame)
    renderer.off("mousemove", move)
    renderer.off("globalout", leave)
    if (stripped.length) chart.off("finished", updateCaps)
  }
}
