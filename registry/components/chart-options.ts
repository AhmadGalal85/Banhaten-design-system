import type { EChartsOption } from "echarts"
import type { EChartTheme } from "./echart-theme"
import { cartesianOption } from "./chart-options.cartesian"
import { pieOption, radarOption, radialOption } from "./chart-options.radial"
import { chartColor, chartNumber, type ChartSpec } from "./chart-options.types"
import { styleChartParts } from "./chart-options.parts"

export type { ChartCurve, ChartDatum, ChartDotStyle, ChartFamily, ChartLegendIndicator, ChartSeries, ChartSpec, ChartStroke, ChartVariant } from "./chart-options.types"

/** Build native ECharts options using only resolved Banhaten tokens. */
export function createChartOption(theme: EChartTheme, spec: ChartSpec): EChartsOption {
  return styleChartParts(theme, spec, createFamilyOption(theme, spec))
}

function createFamilyOption(theme: EChartTheme, spec: ChartSpec): EChartsOption {
  if (["area", "line", "bar", "composed"].includes(spec.family)) return cartesianOption(theme, spec)
  if (spec.family === "pie") return pieOption(theme, spec)
  if (spec.family === "radial") return radialOption(theme, spec)
  if (spec.family === "radar") return radarOption(theme, spec)
  const nodes = spec.nodes ?? spec.data.map((row) => ({ name: String(row[spec.categoryKey ?? "name"] ?? "") }))
  const names = new Set(nodes.map((node) => node.name))
  const resolveName = (value: string | number) => typeof value === "number" ? nodes[value]?.name : value
  const links = (spec.links ?? []).flatMap((link) => {
    const source = resolveName(link.source)
    const target = resolveName(link.target)
    const value = chartNumber(link.value)
    return source && target && names.has(source) && names.has(target) && value !== null && value > 0
      ? [{ source, target, value }]
      : []
  })
  return {
    tooltip: { trigger: "item" },
    series: [{
      id: "flow", type: "sankey", orient: spec.horizontal === false ? "vertical" : "horizontal",
      left: theme.space.lg, right: theme.space.axis * 2, top: theme.space.lg, bottom: theme.space.lg,
      data: nodes.map((node, index) => ({ name: node.name, itemStyle: { color: chartColor(theme, "colorIndex" in node ? Number(node.colorIndex) : index), borderWidth: 0 } })),
      links, nodeWidth: spec.labels === "inside" ? theme.space.axis * 2 : theme.space.lg,
      nodeGap: theme.space.xl, draggable: false,
      lineStyle: { color: spec.variant === "solid" ? theme.palette[0] : spec.variant === "target" ? "target" : spec.variant === "gradient" ? "gradient" : "source", opacity: theme.opacity.area, curveness: 0.5 },
      emphasis: { focus: "adjacency", lineStyle: { opacity: theme.opacity.muted } },
      label: { show: spec.labels !== "none", position: spec.labels === "inside" ? "inside" : "right", color: theme.foreground, fontFamily: theme.fontFamily, fontSize: theme.labelFontSize, fontWeight: theme.fontWeight, distance: theme.space.sm, backgroundColor: spec.labels === "inside" ? theme.surface : undefined, padding: spec.labels === "inside" ? theme.space.xs : 0, borderRadius: theme.radius },
    }],
  }
}
