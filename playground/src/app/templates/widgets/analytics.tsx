import * as React from "react"
import {
  ArrowOutward as ArrowOutwardIcon,
  FilterAlt as FilterAltIcon,
  Lightbulb as LightbulbIcon,
  Monitoring as MonitoringIcon,
  SouthEast as SouthEastIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts"
import { Badge } from "@/components/ui/badge"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { Progress } from "@/components/ui/progress"
import { formatMoney, WidgetCard, WidgetFooter, WidgetHeader, WidgetStats, WidgetSwitch } from "./shared"

import { chartSpace } from "./chart-tokens"

const revenue = [17920, 21640, 19480, 26720, 28440, 32880, 37160]
const previousRevenue = [16000, 19800, 18200, 23320, 25280, 28340, 32400]
const periods = ["This month", "Last month"] as const

export function RevenueWidget() {
  const [period, setPeriod] = React.useState<string>(periods[0])
  const [expanded, setExpanded] = React.useState(false)
  const detailsId = React.useId()
  const isCurrent = period === periods[0]
  const points = (isCurrent ? revenue : previousRevenue).map((value, index) => ({
    date: `${isCurrent ? "Aug" : "Jul"} ${1 + index * 5}`,
    revenue: value,
    previous: isCurrent ? previousRevenue[index] : Math.round(previousRevenue[index] / 1.09),
  }))
  const total = points.reduce((sum, point) => sum + point.revenue, 0)
  const baseline = points.reduce((sum, point) => sum + point.previous, 0)
  const change = ((total / baseline - 1) * 100).toFixed(1)

  return (
    <WidgetCard label="Revenue overview">
      <WidgetHeader icon={<MonitoringIcon aria-hidden="true" />} title="Revenue overview" subtitle="Corner Pharmacy · Banha" />
      <div className="bh-widget__body">
        <div className="bh-widget__row"><span className="bh-widget__label">Total revenue</span><WidgetSwitch label="Revenue period" options={periods} value={period} onChange={setPeriod} /></div>
        <div className="bh-widget__hero" aria-live="polite">
          <strong className="bh-widget__number" dir="ltr">{formatMoney(total)}</strong>
          <div className="bh-widget__trend"><Badge badgeStyle="light" color="neutral" type="leading-icon"><ArrowOutwardIcon aria-hidden="true" />{change}%</Badge><span className="bh-widget__muted">vs. previous month</span></div>
        </div>
        <div className="bh-widget__legend"><span><i />{isCurrent ? "August" : "July"}</span><span><i className="bh-widget__legend-previous" />{isCurrent ? "July" : "June"}</span><span className="bh-widget__muted">EGP</span></div>
        <ChartContainer className="bh-widget__chart" aria-label={`${period}: ${formatMoney(total)}, compared with ${formatMoney(baseline)}`} config={{ revenue: { color: "var(--bh-content-accent-blue-default)" }, previous: { color: "var(--bh-content-muted)" } }}>
          <BarChart data={points} barGap={chartSpace.gap} margin={{ top: chartSpace.inset, right: chartSpace.none, bottom: chartSpace.none, left: chartSpace.none }} accessibilityLayer>
            <CartesianGrid vertical={false} strokeDasharray="var(--bh-space-xs-4) var(--bh-space-xs-4)" />
            <XAxis dataKey="date" axisLine={false} tickLine={false} tickMargin={chartSpace.tick} minTickGap={chartSpace.inset} fontSize="var(--bh-text-body-3xs-regular-font-size)" />
            <YAxis width={chartSpace.axis} axisLine={false} tickLine={false} tickFormatter={(value: number) => `${value / 1000}k`} ticks={[0, 20000, 40000]} domain={[0, 40000]} fontSize="var(--bh-text-body-3xs-regular-font-size)" />
            <ChartTooltip content={<ChartTooltipContent />} formatter={(value) => formatMoney(Number(value))} />
            <Bar dataKey="previous" name="Previous month" fill="var(--color-previous)" radius={chartSpace.none} maxBarSize={chartSpace.bar} isAnimationActive={false} />
            <Bar dataKey="revenue" name="Revenue" fill="var(--color-revenue)" radius={chartSpace.none} maxBarSize={chartSpace.bar} isAnimationActive={false} />
          </BarChart>
        </ChartContainer>
        <WidgetStats items={[{ label: "Previous month", value: formatMoney(baseline) }, { label: "Monthly target", value: "EGP 200,000" }, { label: "Target reached", value: `${Math.round(total / 200000 * 100)}%` }]} />
        <div id={detailsId} hidden={!expanded} className="bh-widget__insight"><MonitoringIcon aria-hidden="true" /><p><strong>{formatMoney(total - baseline)} more revenue.</strong> You’re {formatMoney(200000 - total)} away from your monthly target.</p></div>
      </div>
      <WidgetFooter action={expanded ? "Close insights" : "Revenue insights"} controls={detailsId} expanded={expanded} onAction={() => setExpanded(!expanded)}>Monthly performance</WidgetFooter>
    </WidgetCard>
  )
}

const funnels = {
  Signup: [{ label: "Visitors", value: 12000 }, { label: "Signups", value: 4800 }, { label: "Activated", value: 2210 }],
  Checkout: [{ label: "Product views", value: 8400 }, { label: "Added to cart", value: 2940 }, { label: "Purchased", value: 1764 }],
} as const

export function FunnelWidget() {
  const [funnel, setFunnel] = React.useState<string>("Signup")
  const [expanded, setExpanded] = React.useState(false)
  const detailsId = React.useId()
  const stages = funnels[funnel as keyof typeof funnels]
  const conversion = (stages[2].value / stages[0].value * 100).toFixed(1)
  const dropoff = Math.round((1 - stages[1].value / stages[0].value) * 100)

  return (
    <WidgetCard label="Conversion funnel">
      <WidgetHeader icon={<FilterAltIcon aria-hidden="true" />} title="Conversion funnel" subtitle="Aug 1 – 31, 2026" action={<Badge color="neutral" badgeStyle="outline">30 days</Badge>} />
      <div className="bh-widget__body">
        <WidgetSwitch label="Funnel journey" options={["Signup", "Checkout"]} value={funnel} onChange={setFunnel} />
        <div className="bh-widget__row bh-widget__hero" aria-live="polite"><div><span className="bh-widget__label">Overall conversion</span><strong className="bh-widget__number">{conversion}<span className="bh-widget__number-unit">%</span></strong></div><div className="bh-widget__end"><strong>{stages[2].value.toLocaleString("en-US")}</strong><p className="bh-widget__muted">of {stages[0].value.toLocaleString("en-US")} visitors</p></div></div>
        <ol className="bh-widget__funnel">
          {stages.map((stage, index) => <li key={stage.label}>
            <div className="bh-widget__row"><div className="bh-widget__identity"><span className="bh-widget__step">0{index + 1}</span><strong>{stage.label}</strong></div><span><strong>{stage.value.toLocaleString("en-US")}</strong><span className="bh-widget__stage-percent">{(stage.value / stages[0].value * 100).toFixed(index === 2 ? 1 : 0)}%</span></span></div>
            <Progress aria-label={`${stage.label} share of visitors`} labelPosition="none" size="lg" value={stage.value / stages[0].value * 100} />
          </li>)}
        </ol>
        <div className="bh-widget__insight bh-widget__insight--warning"><LightbulbIcon aria-hidden="true" /><p><strong>Your biggest opportunity</strong>{dropoff}% of visitors leave before {funnel === "Signup" ? "creating an account" : "adding to cart"}.</p></div>
        <div id={detailsId} hidden={!expanded} className="bh-widget__detail-list">
          {stages.slice(1).map((stage, index) => <div className="bh-widget__row" key={stage.label}><span>{stages[index].label} → {stage.label}</span><span className="bh-widget__muted"><SouthEastIcon aria-hidden="true" />{(stages[index].value - stage.value).toLocaleString("en-US")} left</span></div>)}
        </div>
      </div>
      <WidgetFooter action={expanded ? "Hide breakdown" : "Explore drop-off"} controls={detailsId} expanded={expanded} onAction={() => setExpanded(!expanded)}>Unique visitors · All devices</WidgetFooter>
    </WidgetCard>
  )
}
