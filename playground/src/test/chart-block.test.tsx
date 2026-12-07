import * as React from "react"
import { fireEvent, render, screen, within } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"
import type { EChartProps, EChartTheme } from "@/components/ui/echart"
import { ChartBlock } from "@/components/ui/chart-block"

vi.mock("@/components/ui/chart-interactions", () => ({ attachChartInteractions: () => () => {} }))
vi.mock("@/components/ui/echart", () => ({
  EChart: ({ label, option, onReady }: EChartProps) => {
    const handlers = React.useRef<Record<string, (event: { name: string }) => void>>({})
    React.useEffect(() => {
      const chart = {
        on: (event: string, handler: (event: { name: string }) => void) => { handlers.current[event] = handler },
        off: (event: string) => { delete handlers.current[event] },
      }
      return onReady?.(chart as never, theme)
    }, [onReady])
    return <div role="figure" aria-label={label} data-option={JSON.stringify(option(theme))}>
      <button type="button" onClick={() => handlers.current.click?.({ name: "Delta Express" })}>Select Delta Express in chart</button>
    </div>
  },
}))

const theme: EChartTheme = {
  palette: ["brand", "success", "warning", "danger", "information", "purple", "aqua", "fuchsia"],
  foreground: "foreground", muted: "muted", border: "border", surface: "surface", subtle: "subtle", neutral: "neutral",
  fontFamily: "Inter", fontSize: 13, fontWeight: 400, lineHeight: 20, letterSpacing: 0, labelFontSize: 11, mediumWeight: 500,
  headingFontSize: 24, headingLineHeight: 32, headingWeight: 600,
  space: { xs: 4, sm: 6, md: 8, lg: 12, xl: 16, xxl: 24, axis: 40 }, radius: 8, markRadius: 2, borderWidth: 1, lineWidth: 2,
  opacity: { area: 0.15, areaFill: 0.3, muted: 0.55, soft: 0.3 }, duration: 200, reducedMotion: false, rtl: false,
}

function chartOption(label: string) {
  return JSON.parse(screen.getByRole("figure", { name: label }).getAttribute("data-option")!)
}

describe("Chart blocks", () => {
  it.each(["budget", "ride"] as const)("keeps every %s gauge series and axis attached to an existing polar coordinate system", (block) => {
    render(<ChartBlock block={block} />)
    for (const figure of screen.getAllByRole("figure")) {
      const option = JSON.parse(figure.getAttribute("data-option")!)
      const polars = Array.isArray(option.polar) ? option.polar : [option.polar]
      for (const series of option.series) {
        if (series.coordinateSystem === "polar") expect(polars[series.polarIndex ?? 0]).toBeDefined()
      }
      for (const axisKey of ["angleAxis", "radiusAxis"]) {
        const axes = Array.isArray(option[axisKey]) ? option[axisKey] : [option[axisKey]]
        for (const axis of axes) expect(polars[axis.polarIndex ?? 0]).toBeDefined()
      }
    }
  })

  it("keeps the selected period's graph and summary in agreement without a footer", () => {
    const { container } = render(<ChartBlock block="grid" />)
    expect(screen.getByText("2,219")).toBeInTheDocument()
    expect(chartOption("Grid Bar Chart").xAxis.data).toHaveLength(24)
    expect(container.querySelector("footer, details, table")).toBeNull()

    fireEvent.click(screen.getByRole("button", { name: "6 hours" }))
    expect(screen.getByRole("button", { name: "6 hours" })).toHaveAttribute("aria-pressed", "true")
    expect(screen.getByText("475")).toBeInTheDocument()
    expect(screen.queryByText("2,219")).not.toBeInTheDocument()
    expect(chartOption("Grid Bar Chart").xAxis.data).toEqual(["18:00", "19:00", "20:00", "21:00", "22:00", "23:00"])

    fireEvent.click(screen.getByRole("button", { name: /^All$/ }))
    expect(screen.getByText("2,219")).toBeInTheDocument()
  })

  it.each([
    ["market-share", "Swift Couriers", "EGP 27B", "27%"],
    ["budget", "Payroll", "EGP 920,000", "46%"],
    ["cache-tiers", "L1 Memory", "610/1,000", "61%"],
  ] as const)("shows each %s list share as a Badge next to its amount", (block, name, amount, share) => {
    const { container } = render(<ChartBlock block={block} />)
    const row = [...container.querySelectorAll(".bh-chart-block-list-row")].find((item) => item.textContent?.startsWith(name))!
    expect(row.querySelector("strong")?.textContent).toBe(amount)
    expect(row.querySelector('[data-slot="badge"]')?.textContent).toBe(share)
  })

  it("synchronizes pointer and keyboard-accessible legend selection without changing share amounts", () => {
    render(<ChartBlock block="market-share" />)
    const nileShipping = screen.getByRole("button", { name: /Swift Couriers/ })
    const deltaExpress = screen.getByRole("button", { name: /^Delta Express/ })
    fireEvent.click(nileShipping)
    expect(nileShipping).toHaveAttribute("aria-pressed", "true")
    let slices = chartOption("Market Share").series[0].data
    expect(slices.find((slice: { name: string }) => slice.name === "Swift Couriers")).toMatchObject({ value: 27, selected: true })
    expect(slices.reduce((sum: number, slice: { value: number }) => sum + slice.value, 0)).toBe(100)

    fireEvent.click(within(screen.getByRole("figure", { name: "Market Share" })).getByRole("button", { name: "Select Delta Express in chart" }))
    expect(nileShipping).toHaveAttribute("aria-pressed", "false")
    expect(deltaExpress).toHaveAttribute("aria-pressed", "true")
    slices = chartOption("Market Share").series[0].data
    expect(slices.find((slice: { name: string }) => slice.name === "Delta Express")).toMatchObject({ value: 21, selected: true })

    fireEvent.click(deltaExpress)
    expect(deltaExpress).toHaveAttribute("aria-pressed", "false")
    expect(chartOption("Market Share").series[0].data.every((slice: { selected: boolean; itemStyle: { opacity: number } }) => !slice.selected && slice.itemStyle.opacity === 1)).toBe(true)
  })
})
