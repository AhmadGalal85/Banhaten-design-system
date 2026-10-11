"use client"

import * as React from "react"
import { EChart, type EChartProps, type EChartTheme } from "./echart"
import { createChartOption, type ChartSpec } from "./chart-options"
import { attachChartInteractions } from "./chart-interactions"
import { cn } from "@/lib/utils"

export type DataChartProps = Omit<EChartProps, "option"> & {
  spec: ChartSpec
  loading?: boolean
  loadingLabel?: string
  emptyLabel?: string
}

/** The ready-to-use Banhaten chart surface, including the source interactions. */
export function DataChart({ spec, label, description, loading = false, loadingLabel = "Loading chart…", emptyLabel = "No data available", onReady, className, ...props }: DataChartProps) {
  const option = React.useCallback((theme: EChartTheme) => createChartOption(theme, spec), [spec])
  const setup = React.useCallback<NonNullable<EChartProps["onReady"]>>((chart, theme) => {
    const cleanup = attachChartInteractions(chart, theme, spec)
    const cleanupConsumer = onReady?.(chart, theme)
    return () => { cleanup(); cleanupConsumer?.() }
  }, [spec, onReady])
  const empty = spec.family === "sankey" ? !((spec.nodes?.length ?? spec.data.length) && spec.links?.length) : spec.data.length === 0
  if (loading || empty) {
    return (
      <div
        {...props}
        role="status"
        aria-label={label}
        aria-busy={loading}
        data-slot="data-chart-state"
        className={cn("flex h-[var(--bh-space-19xl-384)] w-full items-center justify-center rounded-[var(--bh-radius-lg-8)] bg-[var(--bh-bg-neutral-subtle)] text-[length:var(--bh-text-body-xs-regular-font-size)] font-[var(--bh-text-body-xs-regular-font-weight)] leading-[var(--bh-text-body-xs-regular-line-height)] tracking-[var(--bh-text-body-xs-regular-letter-spacing)] text-[var(--bh-content-muted)]", className)}
      >
        {loading ? loadingLabel : emptyLabel}
      </div>
    )
  }
  return <EChart {...props} label={label} description={description} className={className} option={option} onReady={setup} />
}
