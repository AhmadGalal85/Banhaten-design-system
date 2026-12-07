import { afterAll, beforeAll, describe, expect, it, vi } from "vitest"
import { init, use } from "echarts/core"
import { BarChart, LineChart, PictorialBarChart, PieChart, RadarChart, SankeyChart } from "echarts/charts"
import { DataZoomComponent, GridComponent, LegendComponent, PolarComponent, TooltipComponent } from "echarts/components"
import { SVGRenderer } from "echarts/renderers"
import { createChartOption, type ChartSpec } from "@/components/ui/chart-options"
import type { EChartTheme } from "@/components/ui/echart-theme"
import { attachChartInteractions } from "@/components/ui/chart-interactions"

use([BarChart, LineChart, PictorialBarChart, PieChart, RadarChart, SankeyChart, DataZoomComponent, GridComponent, LegendComponent, PolarComponent, TooltipComponent, SVGRenderer])

const theme: EChartTheme = {
  palette: ["#165bba", "#22804c", "#a66613"], foreground: "#121314", muted: "#65686c", border: "#e5e7eb", surface: "#ffffff", subtle: "#f6f7f8", neutral: "#b6b9bf",
  fontFamily: "Inter", fontSize: 13, fontWeight: 400, lineHeight: 20, letterSpacing: 0, labelFontSize: 11, mediumWeight: 500,
  headingFontSize: 24, headingLineHeight: 32, headingWeight: 600,
  space: { xs: 4, sm: 6, md: 8, lg: 12, xl: 16, xxl: 24, axis: 40 }, radius: 8, markRadius: 2, borderWidth: 1, lineWidth: 2,
  opacity: { area: 0.15, areaFill: 0.3, muted: 0.55, soft: 0.3 }, duration: 200, reducedMotion: false, rtl: false,
}

function builtSeries(spec: ChartSpec) {
  const series = createChartOption(theme, spec).series
  return Array.isArray(series) ? series : [series!]
}

describe("chart data integrity", () => {
  it("normalizes each percent stack without dividing by zero or inventing missing values", () => {
    const result = builtSeries({ family: "area", stack: "percent", series: [{ key: "a" }, { key: "b" }], data: [
      { name: "Empty", a: 0, b: 0 }, { name: "Split", a: 25, b: 75 }, { name: "Gap", a: null, b: 10 },
    ] })
    expect(result[0].data).toEqual([0, 25, null])
    expect(result[1].data).toEqual([0, 75, 100])
    expect(JSON.stringify(result)).not.toMatch(/NaN|Infinity/)
  })

  it("starts area fills at areaFill and keeps pattern tiles on area", () => {
    const data = [{ name: "Jan", a: 10 }, { name: "Feb", a: 20 }]
    const areaColor = (spec: Partial<ChartSpec>) =>
      (builtSeries({ family: "area", series: [{ key: "a" }], data, ...spec })[0] as { areaStyle: { color: unknown } }).areaStyle.color
    const gradient = areaColor({}) as { colorStops: { color: string }[] }
    expect(gradient.colorStops.map((stop) => stop.color)).toEqual(["rgba(22,91,186,0.3)", "rgba(22,91,186,0)"])
    expect(areaColor({ variant: "solid" })).toBe("rgba(22,91,186,0.3)")
  })

  it("keeps forecast values in a dashed final segment and preserves their numeric scale", () => {
    const result = builtSeries({ family: "line", series: [{ key: "value", buffer: true }], data: [
      { name: "Jan", value: 10 }, { name: "Feb", value: 20 }, { name: "Mar", value: 30 },
    ] })
    expect(result[0].data).toEqual([10, 20, null])
    expect(result[1].data).toEqual([null, 20, 30])
    expect(result[1]).toMatchObject({ lineStyle: { type: "dashed" }, silent: true })
  })

  it("rejects invalid Sankey edges before passing data to the layout engine", () => {
    const result = builtSeries({ family: "sankey", data: [], nodes: [{ name: "A" }, { name: "B" }], links: [
      { source: 0, target: 1, value: 12 }, { source: 0, target: 9, value: 4 }, { source: "A", target: "B", value: Number.NaN },
    ] })
    expect(result[0]).toMatchObject({ links: [{ source: "A", target: "B", value: 12 }] })
  })

  it("mirrors Cartesian category and value axes without mutating source data for RTL", () => {
    const data = [{ name: "Jan", value: 10 }, { name: "Feb", value: 20 }]
    const vertical = createChartOption({ ...theme, rtl: true }, { family: "line", data })
    const horizontal = createChartOption({ ...theme, rtl: true }, { family: "bar", data, horizontal: true })
    expect(vertical.xAxis).toMatchObject({ inverse: true, data: ["Jan", "Feb"] })
    expect(vertical.yAxis).toMatchObject({ position: "right" })
    expect(horizontal.xAxis).toMatchObject({ inverse: true })
    expect(horizontal.yAxis).toMatchObject({ position: "right" })
    expect(data[0].name).toBe("Jan")
  })

  it.each([
    { horizontal: false, rtl: false, positive: [2, 2, 0, 0], negative: [0, 0, 2, 2] },
    { horizontal: true, rtl: false, positive: [0, 2, 2, 0], negative: [2, 0, 0, 2] },
    { horizontal: true, rtl: true, positive: [2, 0, 0, 2], negative: [0, 2, 2, 0] },
  ])("keeps stack joins square and rounds the exposed ends (horizontal=$horizontal, rtl=$rtl)", ({ horizontal, rtl, positive, negative }) => {
    const option = createChartOption({ ...theme, rtl }, {
      family: "composed", horizontal, stack: "stacked",
      series: [{ key: "a", type: "bar" }, { key: "line", type: "line" }, { key: "b", type: "bar" }, { key: "c", type: "bar" }],
      data: [
        { name: "Positive", a: 10, line: 15, b: 5, c: 0 },
        { name: "Negative", a: -10, line: -15, b: -5, c: null },
        { name: "Mixed", a: 10, line: 15, b: -5, c: -1 },
      ],
    })
    const series = option.series as Array<{ data: Array<{ itemStyle: { borderRadius: number | number[] } }> }>
    const radii = (index: number) => series[index].data.map((entry) => entry.itemStyle.borderRadius)
    expect(radii(0)).toEqual([0, 0, positive])
    expect(radii(2)).toEqual([positive, negative, 0])
    expect(radii(3)).toEqual([0, 0, negative])
  })

  it("escapes tooltip labels and retains the last forecast value from the source row", () => {
    const option = createChartOption(theme, { family: "line", data: [{ name: "<img src=x>", value: 37 }], series: [{ key: "value", label: "<script>value</script>", buffer: true }] })
    const tooltip = Array.isArray(option.tooltip) ? option.tooltip[0] : option.tooltip
    const formatter = tooltip?.formatter as (params: unknown) => string
    const html = formatter([{ dataIndex: 0 }])
    expect(html).toContain("&lt;img src=x&gt;")
    expect(html).toContain("&lt;script&gt;value&lt;/script&gt;")
    expect(html).toContain("37")
    expect(html).not.toContain("<script>")
  })
})

describe("native chart integration", () => {
  let restoreCanvas: () => void
  beforeAll(() => {
    // SVG SSR falls back to its built-in text metrics when canvas is unavailable.
    const canvas = vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(null)
    restoreCanvas = () => canvas.mockRestore()
  })
  afterAll(() => restoreCanvas())
  const data = [{ name: "Jan", a: 12, b: 8 }, { name: "Feb", a: 20, b: 11 }, { name: "Mar", a: 16, b: 19 }]
  const specs: ChartSpec[] = [
    { family: "area", data, series: [{ key: "a" }, { key: "b" }], stack: "stacked", brush: true },
    { family: "line", data, series: [{ key: "a", dots: true }] },
    { family: "bar", data, series: [{ key: "a" }], variant: "blocks" },
    { family: "composed", data, series: [{ key: "a", type: "bar" }, { key: "b", type: "line" }] },
    { family: "radar", data, series: [{ key: "a" }, { key: "b" }] },
    { family: "pie", data, series: [{ key: "a" }], variant: "padded" },
    { family: "radial", data, series: [{ key: "a" }], variant: "semi", max: 25 },
    { family: "sankey", data: [], nodes: [{ name: "A" }, { name: "B" }], links: [{ source: 0, target: 1, value: 12 }] },
  ]
  it.each(specs)("renders $family using the native SVG engine without invalid geometry", (spec) => {
    const chart = init(null, undefined, { renderer: "svg", ssr: true, width: 640, height: 320 })
    try {
      chart.setOption({ ...createChartOption(theme, spec), animation: false })
      const svg = chart.renderToSVGString()
      expect(svg).toContain("<path")
      expect(svg).not.toMatch(/NaN|Infinity/)
    } finally { chart.dispose() }
  })

  it("renders every radial ring at full token width and clips all tracks to a half circle", () => {
    const chart = init(null, undefined, { renderer: "svg", ssr: true, width: 300, height: 280 })
    try {
      const spec: ChartSpec = { family: "radial", max: 100, variant: "semi", legend: false,
        data: [61, 24, 10, 5].map((value, index) => ({ name: `Tier ${index}`, value })) }
      chart.setOption({ ...createChartOption(theme, spec), animation: false })
      const shapes = chart.getZr().storage.getDisplayList()
        .map((element) => (element as unknown as { shape: { r?: number; r0?: number; startAngle?: number; endAngle?: number } }).shape)
        .filter((shape) => typeof shape?.r0 === "number")
      expect(shapes).toHaveLength(8)
      for (const shape of shapes) {
        expect(shape.r! - shape.r0!).toBeCloseTo(theme.space.lg)
        expect(Math.abs(shape.endAngle! - shape.startAngle!)).toBeLessThanOrEqual(Math.PI)
      }
    } finally { chart.dispose() }
  })

  it("draws pie slices without labels by default and adds percentages only with labels inside", () => {
    const pieLabel = (spec: ChartSpec) => {
      const series = createChartOption(theme, spec).series as { label: { show: boolean; formatter?: string } }[]
      return series[0].label
    }
    for (const variant of [undefined, "donut", "padded", "petal"] as const) {
      expect(pieLabel({ family: "pie", data, series: [{ key: "a" }], variant }).show).toBe(false)
    }
    expect(pieLabel({ family: "pie", data, series: [{ key: "a" }], labels: "inside" })).toMatchObject({ show: true, formatter: "{d}%" })
  })

  it("disables perpetual dash animation for reduced motion and cleans up pointer listeners", () => {
    const on = vi.fn()
    const off = vi.fn()
    const chart = { getZr: () => ({ on, off }) } as unknown as Parameters<typeof attachChartInteractions>[0]
    const request = vi.spyOn(window, "requestAnimationFrame")
    const cleanup = attachChartInteractions(chart, { ...theme, reducedMotion: true }, { family: "line", data, series: [{ key: "a", stroke: "animated-dashed" }], hoverReveal: true })
    expect(request).not.toHaveBeenCalled()
    expect(on).toHaveBeenCalledWith("mousemove", expect.any(Function))
    cleanup()
    expect(off).toHaveBeenCalledWith("mousemove", expect.any(Function))
    request.mockRestore()
  })
})
