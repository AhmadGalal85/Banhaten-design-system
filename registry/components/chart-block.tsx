"use client"

import * as React from "react"
import type { EChartsOption, PieSeriesOption } from "echarts"
import { Bike, Gauge, Mountain, Zap } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "./button"
import { Progress } from "./progress"
import { EChart, type EChartTheme } from "./echart"
import { createChartOption, type ChartDatum, type ChartSpec } from "./chart-options"
import { attachChartInteractions } from "./chart-interactions"
import { chartBlockDefinitions, getChartBlockSpec, type ChartBlockDefinition, type ChartBlockId } from "./chart-block-data"
import "./chart-block.css"

export { chartBlocks, type ChartBlockId } from "./chart-block-data"
export type ChartBlockProps = React.ComponentProps<"article"> & { block: ChartBlockId }

const number = (value: number) => value.toLocaleString("en-US", { maximumFractionDigits: 1 })
const money = (value: number) => `$${number(value)}`
const numeric = (row: ChartDatum, key: string) => Number(row[key] ?? 0)
const total = (rows: ChartDatum[], key: string) => rows.reduce((sum, row) => sum + numeric(row, key), 0)
const delta = (current: number, previous: number) => previous ? (current - previous) / previous * 100 : 0
const signed = (value: number) => `${value >= 0 ? "+" : ""}${number(value)}%`
const colorTokens = [
  "--bh-chart-categorical-brand", "--bh-chart-categorical-success", "--bh-chart-categorical-warning",
  "--bh-chart-categorical-danger", "--bh-chart-categorical-information", "--bh-chart-categorical-purple",
  "--bh-chart-categorical-aqua", "--bh-chart-categorical-fuchsia",
]

function Swatch({ index }: { index: number }) {
  return <span className="bh-chart-block-swatch" aria-hidden="true" style={{ backgroundColor: `var(${colorTokens[index % colorTokens.length]})` }} />
}

function Stat({ label, value, detail, colorIndex }: { label: React.ReactNode; value: React.ReactNode; detail?: React.ReactNode; colorIndex?: number }) {
  return <div className="bh-chart-block-stat">
    <span className="bh-chart-block-stat-label">{colorIndex !== undefined && <Swatch index={colorIndex} />}{label}</span>
    <strong className="bh-chart-block-value">{value}</strong>
    {detail && <span className="bh-chart-block-detail">{detail}</span>}
  </div>
}

function BlockChart({ block, spec, selected, onSelect, className }: { block: ChartBlockId; spec: ChartSpec; selected?: string | null; onSelect?: (key: string) => void; className?: string }) {
  const option = React.useCallback((theme: EChartTheme): EChartsOption => {
    const visible = block === "latency" && selected ? { ...spec, series: spec.series?.filter((item) => item.key === selected) } : spec
    const result = createChartOption(theme, { ...visible, legend: visible.legend ?? false })
    if (block === "market-share") {
      const pie = (result.series as PieSeriesOption[])[0]
      result.series = [{ ...pie, selectedMode: "single", data: spec.data.map((row, index) => ({
        name: String(row.name), value: numeric(row, "value"), selected: row.name === selected,
        itemStyle: { color: theme.palette[index % theme.palette.length], opacity: !selected || row.name === selected ? 1 : theme.opacity.muted },
      })) }]
    }
    return result
  }, [block, selected, spec])
  const onReady = React.useCallback<NonNullable<React.ComponentProps<typeof EChart>["onReady"]>>((chart, theme) => {
    const cleanup = attachChartInteractions(chart, theme, spec)
    const click = (event: { name?: string; seriesId?: string }) => {
      const key = block === "latency" ? event.seriesId : event.name
      if (key) onSelect?.(key)
    }
    if (onSelect) chart.on("click", click)
    return () => { cleanup(); if (onSelect) chart.off("click", click) }
  }, [block, onSelect, spec])
  return <EChart className={cn("bh-chart-block-chart", className)} label={chartBlockDefinitions[block].title} option={option} onReady={onReady} />
}

function TimeSeriesBlock({ block, spec, selected, onSelect }: {
  block: ChartBlockId; spec: ChartSpec; selected: string | null; onSelect: (key: string) => void
}) {
  const data = spec.data
  const latest = data.at(-1)!
  let statistics: React.ReactNode
  if (block === "latency") {
    statistics = <div className="bh-chart-block-stats" data-columns="4">{spec.series?.map((item) => <button
      key={item.key} className="bh-chart-block-stat-button" type="button" aria-pressed={selected === item.key}
      data-muted={selected !== null && selected !== item.key} onClick={() => onSelect(item.key)}
    ><Stat label={item.label?.replace(" (ms)", "")} value={<>{number(numeric(latest, item.key))}<small>ms</small></>} colorIndex={item.colorIndex} detail="Latest sample" /></button>)}</div>
  } else if (block === "portfolio") {
    statistics = <div className="bh-chart-block-stats">{spec.series?.map((item) => {
      const first = numeric(data[0], item.key)
      const last = numeric(latest, item.key)
      return <Stat key={item.key} label={item.label?.replace(" (USD)", "")} colorIndex={item.colorIndex}
        value={signed(delta(last, first))} detail={`${last >= first ? "+" : "−"}${money(Math.abs(last - first))} over selected period`} />
    })}</div>
  } else if (block === "benchmark") {
    statistics = <Stat label="Latest weekly signups" value={number(numeric(latest, "actual"))}
      detail={`${signed(delta(numeric(latest, "actual"), numeric(latest, "target")))} vs target of ${number(numeric(latest, "target"))}`} />
  } else if (block === "audience") {
    statistics = <div className="bh-chart-block-stats"><Stat label="Total listener-months" value={number(total(data, "listeners"))} detail="Sum across the selected months" />
      <Stat label="Latest month" value={number(numeric(latest, "listeners"))} detail={`${signed(delta(numeric(latest, "listeners"), numeric(data[0], "listeners")))} over selected period`} /></div>
  } else if (block === "payouts") {
    statistics = <div className="bh-chart-block-stats"><Stat label="Paid" colorIndex={2} value={money(total(data, "payouts"))} detail="Selected period" />
      <Stat label="Pending" colorIndex={4} value={money(total(data, "pending"))} detail="Selected period" /></div>
  } else if (block === "shipments") {
    statistics = <Stat label="Orders shipped" value={number(total(data, "current"))}
      detail={`${signed(delta(total(data, "current"), total(data, "previous")))} vs the same slots last week`} />
  } else if (block === "peak") {
    const peak = data.reduce((best, row) => numeric(row, "organic") + numeric(row, "paid") > numeric(best, "organic") + numeric(best, "paid") ? row : best)
    statistics = <Stat label="Best week" value={number(numeric(peak, "organic") + numeric(peak, "paid"))} detail={`Signups in ${peak.name}`} />
  } else {
    const key = block === "grid" ? "sessions" : "sales"
    const peak = data.reduce((best, row) => numeric(row, key) > numeric(best, key) ? row : best)
    statistics = <div className="bh-chart-block-stats"><Stat label={block === "grid" ? "Total sessions" : "Total sales"}
      value={block === "grid" ? number(total(data, key)) : money(total(data, key))} />
      <Stat label={block === "grid" ? "Peak hour" : "Top month"} value={String(peak.name)} detail={`${number(numeric(peak, key))} ${key}`} /></div>
  }
  const chart = <BlockChart block={block} spec={spec} selected={selected} onSelect={block === "latency" ? onSelect : undefined} />
  return <>{block === "payouts" ? <>{chart}{statistics}</> : <>{statistics}{chart}</>}</>
}

function ValueList({ data, format, columns = false, selected, onSelect }: {
  data: ChartDatum[]; format: (row: ChartDatum) => string; columns?: boolean; selected?: string | null; onSelect?: (key: string) => void
}) {
  return <div className="bh-chart-block-list" data-columns={columns ? "2" : undefined}>{data.map((row, index) => {
    const content = <><Swatch index={index} /><span>{String(row.name)}</span><strong>{format(row)}</strong></>
    return onSelect ? <button key={String(row.name)} className="bh-chart-block-list-row" type="button" aria-pressed={selected === row.name}
      data-muted={Boolean(selected && selected !== row.name)} onClick={() => onSelect(String(row.name))}>{content}</button>
      : <div key={String(row.name)} className="bh-chart-block-list-row">{content}</div>
  })}</div>
}

function Ring({ label, value, max = 100, index, dotted = false, children }: {
  label: string; value: number; max?: number; index: number; dotted?: boolean; children?: React.ReactNode
}) {
  const option = React.useCallback((theme: EChartTheme): EChartsOption => {
    const result = createChartOption(theme, { family: "radial", data: [{ name: label, value }], max, legend: false, series: [{ key: "value", colorIndex: index }] })
    if (!dotted) return { ...result, polar: (Array.isArray(result.polar) ? result.polar : [result.polar]).map((polar) => ({ ...polar, radius: ["65%", "87%"], center: ["50%", "50%"] })) }
    const filled = Math.round(value / max * 40)
    return { ...result, tooltip: { show: false }, series: [{
      type: "pie", radius: ["83%", "91%"], center: ["50%", "50%"], silent: true, animation: false,
      label: { show: false }, labelLine: { show: false }, emphasis: { disabled: true },
      data: Array.from({ length: 80 }, (_, position) => ({ value: 1, itemStyle: {
        color: position % 2 ? "transparent" : position / 2 < filled ? theme.palette[index] : theme.neutral,
        borderWidth: 0, borderRadius: theme.markRadius, shadowBlur: 0,
      } })),
    }] }
  }, [dotted, index, label, max, value])
  return <div className="bh-chart-block-ring"><EChart option={option} label={`${label}: ${number(value)} of ${number(max)}`} />
    <div className="bh-chart-block-ring-center">{children ?? <strong>{number(value)}%</strong>}</div></div>
}

function PieBlock({ block, spec, selected, onSelect }: { block: ChartBlockId; spec: ChartSpec; selected: string | null; onSelect: (key: string) => void }) {
  if (block === "progress-rings") return <div className="bh-chart-block-research-rings">{spec.data.map((row, index) => <div key={String(row.name)}>
    <Ring label={String(row.name)} value={numeric(row, "value")} index={index} dotted><strong>{row.value}%</strong><span>{row.name}</span></Ring>
  </div>)}</div>
  const revenue = block === "revenue-mix"
  const amount = total(spec.data, "value")
  return <div className={revenue ? "bh-chart-block-split" : "bh-chart-block-donut-layout"}>
    <div className="bh-chart-block-donut"><BlockChart block={block} spec={spec} selected={selected} onSelect={revenue ? undefined : onSelect} />
      <div className="bh-chart-block-ring-center"><strong>{revenue ? money(amount / 1000) + "k" : money(amount) + "B"}</strong><span>{revenue ? "Total revenue" : "Ecosystem value"}</span></div>
    </div>
    <ValueList data={spec.data} columns={!revenue} selected={selected} onSelect={revenue ? undefined : onSelect}
      format={(row) => revenue ? money(numeric(row, "value")) : `${money(numeric(row, "value"))}B · ${number(numeric(row, "value") / amount * 100)}%`} />
  </div>
}

function ReliabilityBlock({ spec }: { spec: ChartSpec }) {
  const bandColors = [3, 2, 4, 1]
  const option = React.useCallback((theme: EChartTheme): EChartsOption => ({
    ...createChartOption(theme, { ...spec, legend: false }), tooltip: { show: false }, series: [{
      type: "pie", radius: ["69%", "87%"], startAngle: 210, endAngle: -30, clockwise: true,
      padAngle: 4, silent: true, label: { show: false }, labelLine: { show: false },
      itemStyle: { borderRadius: theme.markRadius, shadowBlur: 0 },
      data: spec.data.map((row, index) => ({ name: String(row.name), value: numeric(row, "value"), itemStyle: { color: theme.palette[bandColors[index]] } })),
    }],
  }), [spec])
  return <><div className="bh-chart-block-score"><EChart option={option} label="Reliability score 842 of 1000, excellent" />
    <div className="bh-chart-block-ring-center"><strong>842</strong><span>out of 1,000</span></div></div>
    <p className="bh-chart-block-score-caption">Reliability is <strong>excellent</strong></p>
    <div className="bh-chart-block-range">{spec.data.map((row, index) => <div key={String(row.name)} style={{ flexGrow: numeric(row, "value") }}>
      <span>{row.from}</span><i style={{ backgroundColor: `var(${colorTokens[bandColors[index]]})` }} /><span>{row.name}</span>
    </div>)}<span>1,000</span></div>
  </>
}

function BudgetBlock({ spec }: { spec: ChartSpec }) {
  return <><Stat label="Monthly allocation" value={money(total(spec.data, "amount"))} />
    <div className="bh-chart-block-budget-rings">{spec.data.map((row, index) => <div key={String(row.name)}>
      <Ring label={String(row.name)} value={numeric(row, "value")} index={index} /><span>{row.name}</span>
    </div>)}</div><ValueList data={spec.data} format={(row) => `${row.value}% · ${money(numeric(row, "amount"))}`} /></>
}

function RideBlock({ spec }: { spec: ChartSpec }) {
  const [distance, ...metrics] = spec.data
  const icons = [Mountain, Zap, Gauge]
  return <div className="bh-chart-block-ride"><div className="bh-chart-block-ride-main">
    <div className="bh-chart-block-ride-distance"><Bike aria-hidden="true" /><Stat label="Distance ridden" value={<>{distance.value}<small>km</small></>} detail={`Goal: ${distance.goal} km`} /></div>
    <Progress aria-label="Distance goal" value={numeric(distance, "value")} max={numeric(distance, "goal")} labelPosition="none" showIndicator={false} />
    <div className="bh-chart-block-metric-rings">{metrics.map((row, index) => {
      const Icon = icons[index]
      return <div key={String(row.name)}><Ring label={String(row.name)} value={numeric(row, "value")} max={numeric(row, "goal")} index={index + 1}><Icon aria-hidden="true" /></Ring>
        <strong>{row.value} <span>{row.unit}</span></strong><span>{row.name}</span><small>Goal {row.goal} {row.unit}</small></div>
    })}</div>
  </div><div className="bh-chart-block-ride-splits"><Stat label="Sprints" value="7" detail="efforts" /><Stat label="Recovery" value="46" detail="minutes" /></div></div>
}

function CacheBlock({ spec }: { spec: ChartSpec }) {
  return <><div className="bh-chart-block-split"><BlockChart block="cache-tiers" spec={spec} />
    <div className="bh-chart-block-stats" data-columns="2"><Stat label="Served warm" value="9,150" /><Stat label="Revalidated" value="1,280" /><Stat label="Evictions" value="412" /><Stat label="Purges" value="96" /></div>
  </div><ValueList data={spec.data} columns format={(row) => `${number(numeric(row, "count"))}/1,000 · ${row.value}%`} /></>
}

function FlowBlock({ block, spec }: { block: "allocation" | "pipeline"; spec: ChartSpec }) {
  const amount = spec.links!.filter((link) => block === "pipeline" ? link.target === 4 : link.source === 0).reduce((sum, link) => sum + link.value, 0)
  return <><div className="bh-chart-block-flow-viewport" tabIndex={0} role="region" aria-label={`${chartBlockDefinitions[block].title} flow diagram`}>
    <div className={cn("bh-chart-block-flow-canvas", block === "pipeline" && "bh-chart-block-pipeline")}>
    <BlockChart block={block} spec={spec} />
    {block === "pipeline" && <div className="bh-chart-block-flow-total"><Stat label="Total booked" value={money(amount)} detail="4 sources · 4 routes" /></div>}
    </div></div>
    {block === "allocation" && <div className="bh-chart-block-stats" data-columns="3"><Stat label="Total inflow" value={money(amount) + "k"} />
      <Stat label="Asset classes" value="3" /><Stat label="Destinations" value="3" /></div>}
  </>
}

function BlockDataTable({ block, spec, period }: { block: ChartBlockId; spec: ChartSpec; period: string }) {
  const rows: ChartDatum[] = spec.family === "sankey" ? spec.links!.map((link) => ({
    source: typeof link.source === "number" ? spec.nodes![link.source].name : link.source,
    target: typeof link.target === "number" ? spec.nodes![link.target].name : link.target,
    value: link.value,
  })) : spec.data
  const keys = Object.keys(rows[0] ?? {})
  const labels: Record<string, string> = { name: "Category / time", value: "Value", goal: "Goal", unit: "Unit", from: "Band starts at", amount: "Amount (USD)", count: "Requests", source: "Source", target: "Target" }
  spec.series?.forEach((item) => { labels[item.key] = item.label ?? item.key })
  if (spec.family === "sankey") labels.value = block === "allocation" ? "Amount (USD thousands)" : "Amount (USD)"
  return <details className="bh-chart-block-data"><summary>View data table</summary><div className="bh-chart-block-table-scroll" tabIndex={0} role="region" aria-label={`${chartBlockDefinitions[block].title} data`}>
    <table><caption>{chartBlockDefinitions[block].title} · {period === "All" ? "All available samples" : period} · Illustrative data</caption>
      <thead><tr>{keys.map((key) => <th key={key} scope="col">{labels[key] ?? key}</th>)}</tr></thead>
      <tbody>{rows.map((row, index) => <tr key={index}>{keys.map((key, column) => column === 0 ? <th scope="row" key={key}>{row[key]}</th> : <td key={key}>{typeof row[key] === "number" ? number(row[key]) : row[key]}</td>)}</tr>)}</tbody>
    </table>
  </div></details>
}

/** Ready-made examples: shared chart behavior, Banhaten tokens, and inspectable data. */
export function ChartBlock({ block, className, ...props }: ChartBlockProps) {
  const definition: ChartBlockDefinition = chartBlockDefinitions[block]
  const [period, setPeriod] = React.useState("All")
  const [selection, setSelection] = React.useState<{ block: ChartBlockId; key: string } | null>(null)
  const selected = selection?.block === block ? selection.key : null
  const effectivePeriod = definition.periods?.some((entry) => entry.label === period) ? period : "All"
  const spec = React.useMemo(() => getChartBlockSpec(block, effectivePeriod), [block, effectivePeriod])
  const titleId = React.useId()
  const select = (key: string) => setSelection(selected === key ? null : { block, key })
  let content: React.ReactNode
  if (definition.periods) content = <TimeSeriesBlock block={block} spec={spec} selected={selected} onSelect={select} />
  else if (block === "reliability-score") content = <ReliabilityBlock spec={spec} />
  else if (spec.family === "pie") content = <PieBlock block={block} spec={spec} selected={selected} onSelect={select} />
  else if (block === "budget") content = <BudgetBlock spec={spec} />
  else if (block === "ride") content = <RideBlock spec={spec} />
  else if (block === "cache-tiers") content = <CacheBlock spec={spec} />
  else if (block === "allocation" || block === "pipeline") content = <FlowBlock block={block} spec={spec} />
  return <article className={cn("bh-chart-block", className)} data-slot="chart-block" data-block={block} aria-labelledby={titleId} {...props}>
    <header className="bh-chart-block-header"><div><h3 id={titleId}>{definition.title}</h3><p>{definition.description}</p></div>
      {definition.periods && <div className="bh-chart-block-periods" role="group" aria-label={`${definition.title} period`}>{definition.periods.map((entry) =>
        <Button key={entry.label} type="button" size="xs" variant={effectivePeriod === entry.label ? "soft" : "ghost"} aria-pressed={effectivePeriod === entry.label} onClick={() => setPeriod(entry.label)}>{entry.label}</Button>)}</div>}
    </header>
    <div className="bh-chart-block-body">{content}</div>
    <footer className="bh-chart-block-footer"><span>Illustrative data</span><BlockDataTable block={block} spec={spec} period={effectivePeriod} /></footer>
  </article>
}
