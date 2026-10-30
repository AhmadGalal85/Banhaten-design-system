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
      <button type="button" onClick={() => handlers.current.click?.({ name: "Datawell" })}>Select Datawell in chart</button>
    </div>
  },
}))

const theme: EChartTheme = {
  palette: ["brand", "success", "warning", "danger", "information", "purple", "aqua", "fuchsia"],
  foreground: "foreground", muted: "muted", border: "border", surface: "surface", subtle: "subtle", neutral: "neutral",
  fontFamily: "Inter", fontSize: 13, fontWeight: 400, lineHeight: 20, letterSpacing: 0, labelFontSize: 11, mediumWeight: 500,
  headingFontSize: 24, headingLineHeight: 32, headingWeight: 600,
  space: { xs: 4, sm: 6, md: 8, lg: 12, xl: 16, xxl: 24, axis: 40 }, radius: 8, markRadius: 2, borderWidth: 1, lineWidth: 2,
  opacity: { area: 0.15, muted: 0.55, soft: 0.3 }, duration: 200, reducedMotion: false, rtl: false,
}

function chartOption(label: string) {
  return JSON.parse(screen.getByRole("figure", { name: label }).getAttribute("data-option")!)
}

describe("Chart blocks", () => {
  it("synchronizes pointer and keyboard-accessible legend selection without changing share amounts", () => {
    render(<ChartBlock block="market-share" />)
    const skyline = screen.getByRole("button", { name: /Skyline/ })
    const datawell = screen.getByRole("button", { name: /^Datawell/ })
    fireEvent.click(skyline)
    expect(skyline).toHaveAttribute("aria-pressed", "true")
    let slices = chartOption("Market Share").series[0].data
    expect(slices.find((slice: { name: string }) => slice.name === "Skyline")).toMatchObject({ value: 27, selected: true })
    expect(slices.reduce((sum: number, slice: { value: number }) => sum + slice.value, 0)).toBe(100)

    fireEvent.click(within(screen.getByRole("figure", { name: "Market Share" })).getByRole("button", { name: "Select Datawell in chart" }))
    expect(skyline).toHaveAttribute("aria-pressed", "false")
    expect(datawell).toHaveAttribute("aria-pressed", "true")
    slices = chartOption("Market Share").series[0].data
    expect(slices.find((slice: { name: string }) => slice.name === "Datawell")).toMatchObject({ value: 21, selected: true })

    fireEvent.click(datawell)
    expect(datawell).toHaveAttribute("aria-pressed", "false")
    expect(chartOption("Market Share").series[0].data.every((slice: { selected: boolean; itemStyle: { opacity: number } }) => !slice.selected && slice.itemStyle.opacity === 1)).toBe(true)
  })
})
