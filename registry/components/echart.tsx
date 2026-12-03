"use client"

import * as React from "react"
import { init, use, type ECharts } from "echarts/core"
import { BarChart, GaugeChart, LineChart, PictorialBarChart, PieChart, RadarChart, SankeyChart } from "echarts/charts"
import { AriaComponent, DataZoomComponent, GraphicComponent, GridComponent, LegendComponent, PolarComponent, TooltipComponent } from "echarts/components"
import { SVGRenderer } from "echarts/renderers"
import type { EChartsOption } from "echarts"

import { cn } from "@/lib/utils"
import { createEChartBaseOption, createEChartTheme, readEChartTheme, type EChartTheme } from "./echart-theme"
import "./echart.css"

use([BarChart, GaugeChart, LineChart, PictorialBarChart, PieChart, RadarChart, SankeyChart, AriaComponent, DataZoomComponent, GraphicComponent, GridComponent, LegendComponent, PolarComponent, TooltipComponent, SVGRenderer])

export type EChartProps = Omit<React.ComponentProps<"div">, "children"> & {
  /** Build all chart styling from the resolved, inherited Banhaten tokens. */
  option: (theme: EChartTheme) => EChartsOption
  label: string
  description?: string
  /** Optional instance interactions; return a cleanup for listeners and timers. */
  onReady?: (chart: ECharts, theme: EChartTheme) => void | (() => void)
}

export function EChart({ className, option, label, description, onReady, ...props }: EChartProps) {
  const viewportRef = React.useRef<HTMLDivElement>(null)
  const refreshRef = React.useRef<(() => void) | null>(null)
  const latest = React.useRef({ option, onReady })
  latest.current = { option, onReady }
  const descriptionId = React.useId()
  const [error, setError] = React.useState(false)

  React.useEffect(() => {
    const viewport = viewportRef.current
    if (!viewport) return

    let instance: ECharts | undefined
    let cleanupInteraction: void | (() => void)
    let themeSignature = ""
    let frame: number | undefined
    let visible = typeof IntersectionObserver === "undefined"
    let disposed = false
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)")

    const paint = () => {
      frame = undefined
      if (disposed || !visible || viewport.clientWidth === 0 || viewport.clientHeight === 0) return

      try {
        const theme = readEChartTheme(viewport, motion.matches)
        const nextSignature = JSON.stringify(theme)
        const viewState = instance ? readViewState(instance) : undefined
        cleanupInteraction?.()
        cleanupInteraction = undefined
        if (!instance || themeSignature !== nextSignature) {
          instance?.dispose()
          instance = init(viewport, createEChartTheme(theme), { renderer: "svg" })
          themeSignature = nextSignature
        }
        const requested = latest.current.option(theme)
        const base = createEChartBaseOption(theme)
        const series = requested.series
          ? (Array.isArray(requested.series) ? requested.series : [requested.series])
          : []
        const duration = theme.reducedMotion ? 0 : theme.duration
        const shadowlessTooltip = { shadowBlur: 0, shadowOffsetX: 0, shadowOffsetY: 0, extraCssText: "box-shadow: none;" }
        instance.setOption({
          ...base,
          ...requested,
          animation: theme.reducedMotion ? false : requested.animation ?? base.animation,
          animationDuration: duration,
          animationDurationUpdate: duration,
          // Native series have their own durations, which override global defaults.
          series: series.map((item) => ({
            ...item,
            animation: !theme.reducedMotion && requested.animation !== false && item.animation !== false,
            animationDuration: duration,
            animationDurationUpdate: duration,
            stateAnimation: { ...item.stateAnimation, duration },
          })),
          tooltip: requested.tooltip === undefined
            ? base.tooltip
            : Array.isArray(requested.tooltip)
              ? requested.tooltip.map((tooltip) => ({ ...base.tooltip, ...tooltip, ...shadowlessTooltip }))
              : { ...base.tooltip, ...requested.tooltip, ...shadowlessTooltip },
        }, { notMerge: true })
        if (viewState) instance.setOption(viewState, { silent: true })
        instance.resize()
        cleanupInteraction = latest.current.onReady?.(instance, theme)
        setError(false)
      } catch (cause) {
        instance?.dispose()
        instance = undefined
        setError(true)
        console.error("Unable to render Banhaten chart.", cause)
      }
    }
    const schedule = () => {
      if (!disposed && frame === undefined) frame = window.requestAnimationFrame(paint)
    }
    refreshRef.current = schedule

    const intersection = typeof IntersectionObserver === "undefined" ? undefined : new IntersectionObserver((entries) => {
      visible = entries.some((entry) => entry.isIntersecting)
      if (visible) schedule()
    })
    intersection?.observe(viewport)

    const resizeChart = () => { if (instance) instance.resize(); else schedule() }
    const resize = typeof ResizeObserver === "undefined" ? undefined : new ResizeObserver(resizeChart)
    resize?.observe(viewport)
    window.addEventListener("resize", resizeChart)
    motion.addEventListener("change", schedule)

    // Observe only this chart's ancestry, avoiding rerenders from SVG mutations.
    const mutations = new MutationObserver(schedule)
    let ancestor: HTMLElement | null = viewport.parentElement
    while (ancestor) {
      mutations.observe(ancestor, {
        attributes: true,
        attributeFilter: [
          "class", "style", "dir", "data-theme", "data-color-mode",
          "data-english-font", "data-arabic-font", "data-radius",
        ],
      })
      ancestor = ancestor.parentElement
    }
    document.fonts?.addEventListener("loadingdone", schedule)
    void document.fonts?.ready.then(schedule)
    schedule()

    return () => {
      disposed = true
      refreshRef.current = null
      if (frame !== undefined) window.cancelAnimationFrame(frame)
      intersection?.disconnect()
      resize?.disconnect()
      mutations.disconnect()
      window.removeEventListener("resize", resizeChart)
      motion.removeEventListener("change", schedule)
      document.fonts?.removeEventListener("loadingdone", schedule)
      cleanupInteraction?.()
      instance?.dispose()
    }
  }, [])

  React.useEffect(() => { refreshRef.current?.() }, [option, onReady])

  return (
    <div
      role="figure"
      aria-label={label}
      aria-describedby={description ? descriptionId : undefined}
      data-slot="echart"
      // Default height as a utility so a caller's h-* class replaces it (unlayered CSS would win over it).
      className={cn("bh-echart h-[var(--bh-space-17xl-288)]", className)}
      {...props}
    >
      <div ref={viewportRef} className="bh-echart__viewport" aria-hidden="true" />
      {description ? <span id={descriptionId} className="bh-echart__description">{description}</span> : null}
      {error ? <span className="bh-echart__status" role="status">Chart preview unavailable.</span> : null}
    </div>
  )
}

/** Theme refreshes retain the user's selected series and viewport. */
function readViewState(instance: ECharts): EChartsOption {
  const current = instance.getOption()
  const result: EChartsOption = {}
  if (Array.isArray(current.legend)) {
    result.legend = current.legend.map((legend: { selected?: Record<string, boolean> }) => ({ selected: legend.selected }))
  }
  if (Array.isArray(current.dataZoom)) {
    result.dataZoom = current.dataZoom.map((zoom: { start?: number; end?: number }) => ({ start: zoom.start, end: zoom.end }))
  }
  return result
}

export type { EChartTheme }
