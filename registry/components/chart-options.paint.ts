import { color, graphic } from "echarts/core"
import type { EChartTheme } from "./echart-theme"
import { chartColor, type ChartSeries, type ChartVariant } from "./chart-options.types"

export function chartAlpha(paint: string, opacity: number): string {
  return color.modifyAlpha(paint, opacity) ?? paint
}

export function seriesColors(theme: EChartTheme, series: ChartSeries, index: number): string[] {
  return (series.colorIndices?.length ? series.colorIndices : [series.colorIndex ?? index]).map((slot) => chartColor(theme, slot))
}

export function chartGradient(colors: string[], vertical = false) {
  if (colors.length === 1) return colors[0]
  return new graphic.LinearGradient(0, 0, vertical ? 0 : 1, vertical ? 1 : 0,
    colors.map((paint, index) => ({ offset: index / (colors.length - 1), color: paint })))
}

export function areaPaint(theme: EChartTheme, colors: string[], variant: ChartVariant) {
  if (["dotted", "lines", "hatched"].includes(variant) && typeof document !== "undefined") {
    const tile = document.createElement("canvas")
    tile.width = Math.max(1, Math.round(theme.space.md))
    tile.height = tile.width
    const context = tile.getContext("2d")
    if (context) {
      context.fillStyle = chartAlpha(colors[0], theme.opacity.soft)
      context.fillRect(0, 0, tile.width, tile.height)
      context.fillStyle = chartAlpha(colors[0], theme.opacity.area)
      context.strokeStyle = context.fillStyle
      context.lineWidth = theme.borderWidth
      if (variant === "dotted") {
        context.beginPath()
        context.arc(tile.width / 2, tile.height / 2, theme.borderWidth, 0, Math.PI * 2)
        context.fill()
      } else if (variant === "lines") {
        context.fillRect(0, 0, tile.width, theme.borderWidth)
      } else {
        for (const offset of [-tile.width, 0, tile.width]) {
          context.beginPath()
          context.moveTo(offset, tile.height)
          context.lineTo(offset + tile.width, 0)
          context.stroke()
        }
      }
      return { image: tile, repeat: "repeat" as const }
    }
  }
  const fill = theme.opacity.areaFill ?? theme.opacity.area
  if (variant === "gradient" || variant === "gradient-reverse") {
    const reverse = variant === "gradient-reverse"
    return new graphic.LinearGradient(0, 0, 0, 1, [
      { offset: 0, color: chartAlpha(colors[0], reverse ? 0 : fill) },
      { offset: 1, color: chartAlpha(colors.at(-1)!, reverse ? fill : 0) },
    ])
  }
  return chartGradient(colors.map((paint) => chartAlpha(paint, fill)))
}

export function chartDecal(theme: EChartTheme, paint: string, variant: ChartVariant) {
  if (!["hatched", "lines", "dotted"].includes(variant)) return undefined
  return {
    symbol: variant === "dotted" ? "circle" : "rect",
    symbolSize: variant === "dotted" ? theme.opacity.area : 1,
    color: paint,
    backgroundColor: chartAlpha(paint, theme.opacity.soft),
    dashArrayX: variant === "dotted" ? [theme.space.xs, theme.space.xs] : [1, 0],
    dashArrayY: [theme.borderWidth, theme.space.xs],
    rotation: variant === "hatched" ? -Math.PI / 4 : 0,
  }
}

export function expandablePaint(paint: string, fraction: number, horizontal: boolean) {
  const low = (1 - fraction) / 2
  const high = 1 - low
  const clear = chartAlpha(paint, 0)
  return new graphic.LinearGradient(0, 0, horizontal ? 0 : 1, horizontal ? 1 : 0, [
    { offset: 0, color: clear }, { offset: low, color: clear },
    { offset: low, color: paint }, { offset: high, color: paint },
    { offset: high, color: clear }, { offset: 1, color: clear },
  ])
}

export function barPaint(theme: EChartTheme, colors: string[], variant: ChartVariant, horizontal: boolean, capFraction = theme.space.xs / theme.space.axis) {
  if (variant === "expandable") return expandablePaint(colors[0], theme.opacity.soft, horizontal)
  if (variant === "gradient") return new graphic.LinearGradient(0, 0, horizontal ? 1 : 0, horizontal ? 0 : 1, [
    { offset: 0, color: colors[0] }, { offset: 1, color: chartAlpha(colors.at(-1)!, theme.opacity.soft) },
  ])
  if (variant === "duotone" || variant === "duotone-reverse" || variant === "stripped") {
    const muted = chartAlpha(colors[0], theme.opacity.area)
    const reverse = variant === "duotone-reverse" || (variant === "stripped" && horizontal)
    const first = reverse ? muted : colors[0]
    const second = reverse ? colors[0] : muted
    const split = variant === "stripped" ? horizontal ? 1 - capFraction : capFraction : 0.5
    return new graphic.LinearGradient(0, 0, horizontal ? 1 : 0, horizontal ? 0 : 1, [
      { offset: 0, color: first }, { offset: split, color: first },
      { offset: split, color: second }, { offset: 1, color: second },
    ])
  }
  return chartGradient(colors, !horizontal)
}
