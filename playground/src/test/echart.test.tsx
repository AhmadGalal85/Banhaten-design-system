import * as React from "react"
import { act, fireEvent, render, screen, waitFor } from "@testing-library/react"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"
import { EChart } from "@/components/ui/echart"
import type { EChartTheme } from "@/components/ui/echart-theme"

const mocks = vi.hoisted(() => ({
  init: vi.fn(),
  readTheme: vi.fn(),
  createTheme: vi.fn(() => ({})),
}))
vi.mock("echarts/core", () => ({ init: mocks.init, use: vi.fn() }))
vi.mock("echarts/charts", () => ({ BarChart: {}, GaugeChart: {}, LineChart: {}, PictorialBarChart: {}, PieChart: {}, RadarChart: {}, SankeyChart: {} }))
vi.mock("echarts/components", () => ({ AriaComponent: {}, DataZoomComponent: {}, GraphicComponent: {}, GridComponent: {}, LegendComponent: {}, PolarComponent: {}, TooltipComponent: {} }))
vi.mock("echarts/renderers", () => ({ SVGRenderer: {} }))
vi.mock("@/components/ui/echart-theme", async (importOriginal) => ({
  ...await importOriginal<typeof import("@/components/ui/echart-theme")>(),
  readEChartTheme: mocks.readTheme,
  createEChartTheme: mocks.createTheme,
}))

const theme: EChartTheme = {
  palette: ["blue", "green"], foreground: "black", muted: "gray", border: "gray", surface: "white", subtle: "white", neutral: "gray",
  fontFamily: "Inter", fontSize: 13, fontWeight: 400, lineHeight: 20, letterSpacing: 0, labelFontSize: 11, mediumWeight: 500,
  headingFontSize: 24, headingLineHeight: 32, headingWeight: 600,
  space: { xs: 4, sm: 6, md: 8, lg: 12, xl: 16, xxl: 24, axis: 40 }, radius: 8, markRadius: 2, borderWidth: 1, lineWidth: 2,
  opacity: { area: 0.15, areaFill: 0.3, muted: 0.55, soft: 0.3 }, duration: 200, reducedMotion: false, rtl: false,
}
let intersect: (entries: { isIntersecting: boolean }[]) => void
let resize: () => void
let motionChange: () => void
let motionMatches = false
let instance: ReturnType<typeof createInstance>

function createInstance() {
  return { setOption: vi.fn(), getOption: vi.fn(() => ({})), resize: vi.fn(), dispose: vi.fn() }
}

beforeEach(() => {
  vi.clearAllMocks()
  instance = createInstance()
  mocks.init.mockReturnValue(instance)
  mocks.readTheme.mockImplementation((_element: HTMLElement, reducedMotion: boolean) => ({ ...theme, reducedMotion }))
  motionMatches = false
  vi.spyOn(window, "matchMedia").mockImplementation(() => ({
    get matches() { return motionMatches },
    addEventListener: (_name: string, callback: () => void) => { motionChange = callback },
    removeEventListener: vi.fn(),
  }) as unknown as MediaQueryList)
  vi.spyOn(HTMLElement.prototype, "clientWidth", "get").mockReturnValue(640)
  vi.spyOn(HTMLElement.prototype, "clientHeight", "get").mockReturnValue(288)
  vi.stubGlobal("IntersectionObserver", class {
    constructor(callback: typeof intersect) { intersect = callback }
    observe() {}
    disconnect() {}
  })
  vi.stubGlobal("ResizeObserver", class {
    constructor(callback: typeof resize) { resize = callback }
    observe() {}
    disconnect() {}
  })
})

afterEach(() => { vi.restoreAllMocks(); vi.unstubAllGlobals() })

async function makeVisible() {
  act(() => { intersect([{ isIntersecting: true }]) })
  await waitFor(() => { expect(mocks.init).toHaveBeenCalled() })
}

describe("EChart lifecycle", () => {
  it("defers offscreen work, exposes a summary, and disposes chart interactions on unmount", async () => {
    const cleanup = vi.fn()
    const ready = vi.fn(() => cleanup)
    const { unmount } = render(<EChart label="Revenue by month" description="Revenue grew across the quarter." option={() => ({ series: [] })} onReady={ready} />)
    expect(screen.getByRole("figure", { name: "Revenue by month" })).toHaveAccessibleDescription("Revenue grew across the quarter.")
    expect(mocks.init).not.toHaveBeenCalled()
    await makeVisible()
    expect(mocks.init).toHaveBeenCalledWith(expect.any(HTMLElement), {}, { renderer: "svg" })
    expect(ready).toHaveBeenCalledWith(instance, theme)
    unmount()
    expect(cleanup).toHaveBeenCalledOnce()
    expect(instance.dispose).toHaveBeenCalledOnce()
  })

  it("resizes without resetting user interactions and replaces stale option callbacks", async () => {
    const first = vi.fn(() => ({ series: [{ type: "line" as const, data: [1, 2] }] }))
    const second = vi.fn(() => ({ series: [{ type: "line" as const, data: [3, 4] }] }))
    const { rerender } = render(<EChart label="Revenue" option={first} />)
    await makeVisible()
    const calls = instance.setOption.mock.calls.length
    act(() => resize())
    fireEvent(window, new Event("resize"))
    expect(instance.resize).toHaveBeenCalledTimes(3)
    expect(instance.setOption).toHaveBeenCalledTimes(calls)
    rerender(<EChart label="Revenue" option={second} />)
    await waitFor(() => expect(second).toHaveBeenCalled())
    expect(instance.setOption).toHaveBeenCalledWith(expect.objectContaining({ series: [expect.objectContaining({ type: "line", data: [3, 4] })] }), { notMerge: true })
    expect(mocks.init).toHaveBeenCalledOnce()
  })

  it("updates inherited tokens while retaining legend selection and zoom", async () => {
    const { container } = render(<div><EChart label="Revenue" option={() => ({ series: [] })} /></div>)
    await makeVisible()
    const next = createInstance()
    instance.getOption.mockReturnValue({ legend: [{ selected: { Revenue: false } }], dataZoom: [{ start: 25, end: 75 }] })
    mocks.init.mockReturnValue(next)
    mocks.readTheme.mockReturnValue({ ...theme, palette: ["purple"], rtl: true })
    act(() => { container.firstElementChild?.setAttribute("dir", "rtl") })
    await waitFor(() => expect(mocks.init).toHaveBeenCalledTimes(2))
    expect(instance.dispose).toHaveBeenCalledOnce()
    expect(next.setOption).toHaveBeenCalledWith({ legend: [{ selected: { Revenue: false } }], dataZoom: [{ start: 25, end: 75 }] }, { silent: true })
  })

  it("turns off chart motion when the system preference changes", async () => {
    render(<EChart label="Revenue" option={() => ({ animation: true, series: [{ type: "sankey", animationDuration: 900 }] })} />)
    await makeVisible()
    expect(instance.setOption).toHaveBeenCalledWith(expect.objectContaining({
      series: [expect.objectContaining({ animationDuration: theme.duration, animationDurationUpdate: theme.duration, stateAnimation: { duration: theme.duration } })],
    }), { notMerge: true })
    motionMatches = true
    act(() => motionChange())
    await waitFor(() => expect(instance.setOption).toHaveBeenCalledWith(expect.objectContaining({ animation: false }), { notMerge: true }))
    expect(instance.setOption).toHaveBeenCalledWith(expect.objectContaining({
      series: [expect.objectContaining({ animation: false, animationDuration: 0, animationDurationUpdate: 0, stateAnimation: { duration: 0 } })],
    }), { notMerge: true })
  })

  it.each(["data-english-font", "data-arabic-font", "data-radius"])("refreshes existing charts when the app changes %s", async (attribute) => {
    const { container } = render(<div><EChart label="Revenue" option={() => ({ series: [] })} /></div>)
    await makeVisible()
    const updatedTheme = { ...theme, fontFamily: "Cairo", radius: 10 }
    mocks.readTheme.mockReturnValue(updatedTheme)
    act(() => { container.firstElementChild?.setAttribute(attribute, "alternate") })
    await waitFor(() => expect(mocks.createTheme).toHaveBeenCalledWith(updatedTheme))
    expect(mocks.init).toHaveBeenCalledTimes(2)
  })
})

describe("EChart theme tokens", () => {
  it("replaces native tooltip shadows and selection colors with the token theme", async () => {
    const { createEChartTheme } = await vi.importActual<typeof import("@/components/ui/echart-theme")>("@/components/ui/echart-theme")
    const result = createEChartTheme(theme)
    expect(result.tooltip).toMatchObject({ shadowBlur: 0, shadowOffsetX: 0, shadowOffsetY: 0 })
    expect(result.pie.select.itemStyle.borderColor).toBe(theme.border)
    expect(result.pie.emphasis.label).toMatchObject({ color: theme.foreground, fontFamily: theme.fontFamily })
  })
  it("reads custom radius and translucent opacity token values without introducing defaults", async () => {
    const { readEChartTheme } = await vi.importActual<typeof import("@/components/ui/echart-theme")>("@/components/ui/echart-theme")
    const tokenValues: Record<string, string> = {
      "--bh-radius-sm-4": "3px", "--bh-radius-md-6": "7px", "--bh-radius-lg-8": "11px", "--bh-radius-xl-10": "15px",
      "--bh-opacity-90": "0.87", "--bh-opacity-15": "0.15", "--bh-chart-area-opacity": "0.3", "--bh-duration-default": "0.2s", "--bh-font-family": "Cairo, sans-serif",
    }
    vi.spyOn(window, "getComputedStyle").mockReturnValue({
      direction: "rtl",
      getPropertyValue: (token: string) => tokenValues[token] ?? "1",
    } as unknown as CSSStyleDeclaration)
    const result = readEChartTheme(document.createElement("div"), false)
    expect(result.radii).toEqual({ sm: 3, md: 7, lg: 11, xl: 15 })
    expect(result.translucentOpacity).toBe(0.87)
    expect(result.opacity).toMatchObject({ area: 0.15, areaFill: 0.3 })
    expect(result.fontFamily).toBe("Cairo, sans-serif")
    expect(result.duration).toBe(200)
    expect(result.rtl).toBe(true)
  })
})
