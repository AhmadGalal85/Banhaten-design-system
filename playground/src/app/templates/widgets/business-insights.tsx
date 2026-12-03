import * as React from "react"
import {
  ArrowOutward as ArrowOutwardIcon,
  ArrowUpward as ArrowUpwardIcon,
  PieChart as PieChartIcon,
  SouthEast as SouthEastIcon,
  StarsTwo as StarsTwoIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"
import { CartesianGrid, Line, LineChart, XAxis, YAxis } from "recharts"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { Input } from "@/components/ui/input"
import { Select, SelectMenuItem } from "@/components/ui/select"
import { chartSpace } from "./chart-tokens"
import { businessPeriods, getBusinessSeries, getBusinessSnapshot, type BusinessPeriod } from "./business-data"
import { formatMoney, WidgetCard, WidgetStats } from "./shared"

function BusinessPeriodPicker({ label, value, onChange }: { label: string; value: BusinessPeriod; onChange: (value: BusinessPeriod) => void }) {
  return <Select className="bh-business__period" aria-label={label} hasLabel={false} selectValue={value} value={value} onValueChange={(next) => { if (next === "Last 30 days" || next === "Last 7 days") onChange(next) }}>{businessPeriods.map((period) => <SelectMenuItem key={period} label={period} value={period} />)}</Select>
}

export function BusinessRevenueWidget() {
  const [period, setPeriod] = React.useState<BusinessPeriod>("Last 30 days")
  const snapshot = getBusinessSnapshot(period)
  return <WidgetCard label="Service revenue trends" tone="blue">
    <header className="bh-business__header"><h2>Revenue</h2><BusinessPeriodPicker label="Business revenue period" value={period} onChange={setPeriod} /></header>
    <div className="bh-widget__body">
      <div className="bh-widget__row"><div><span className="bh-widget__label">Total collected</span><strong className="bh-widget__number" aria-live="polite">{formatMoney(snapshot.revenue)}</strong></div><Badge color="neutral" badgeStyle="light" type="leading-icon"><ArrowOutwardIcon aria-hidden="true" />{snapshot.growth.toFixed(0)}%</Badge></div>
      <div className="bh-widget__legend"><span><i />Current period</span><span><i className="bh-widget__legend-previous" />Previous period</span><span>EGP</span></div>
      <ChartContainer className="bh-business__chart" aria-label={`Revenue ${formatMoney(snapshot.revenue)}, compared with ${formatMoney(snapshot.previous)} in the previous period`} config={{ current: { color: "var(--bh-chart-categorical-information)", label: "Current period" }, previous: { color: "var(--bh-content-muted)", label: "Previous period" } }}>
        <LineChart data={getBusinessSeries(period)} margin={{ top: chartSpace.inset, right: chartSpace.inset, bottom: chartSpace.none, left: chartSpace.none }} accessibilityLayer>
          <CartesianGrid vertical={false} />
          <XAxis dataKey="label" axisLine={false} tickLine={false} tickMargin={chartSpace.tick} minTickGap={chartSpace.tick} fontSize="var(--bh-text-body-3xs-regular-font-size)" />
          <YAxis width={chartSpace.axis} axisLine={false} tickLine={false} tickFormatter={(value: number) => `${value / 1000}k`} fontSize="var(--bh-text-body-3xs-regular-font-size)" />
          <ChartTooltip content={<ChartTooltipContent />} formatter={(value) => formatMoney(Number(value))} />
          <Line dataKey="previous" name="Previous period" type="linear" dot={false} stroke="var(--color-previous)" strokeDasharray="var(--bh-space-xs-4) var(--bh-space-xs-4)" strokeWidth="var(--bh-border-width-strong)" isAnimationActive={false} />
          <Line dataKey="current" name="Current period" type="linear" dot={false} stroke="var(--color-current)" strokeWidth="var(--bh-border-width-strong)" isAnimationActive={false} />
        </LineChart>
      </ChartContainer>
      <WidgetStats items={[{ label: "Previous period", value: formatMoney(snapshot.previous) }, { label: "Completed jobs", value: String(snapshot.jobs) }, { label: "Average ticket", value: formatMoney(snapshot.average) }]} />
    </div>
    <footer className="bh-business__footnote">Sample business data · Period ending Aug 31, 2026</footer>
  </WidgetCard>
}

export function BusinessSummaryWidget() {
  const [period, setPeriod] = React.useState<BusinessPeriod>("Last 30 days")
  const [question, setQuestion] = React.useState("")
  const [answer, setAnswer] = React.useState("")
  const snapshot = getBusinessSnapshot(period)
  function ask(event: React.FormEvent) {
    event.preventDefault()
    const query = question.trim().toLowerCase()
    if (!query) return
    if (/sprint|design|service|package/.test(query)) setAnswer(`Design sprints generated ${snapshot.share}% of revenue (${formatMoney(snapshot.revenue * snapshot.share / 100)}). Higher-value packages are the biggest contributor in this snapshot.`)
    else if (/job|ticket|average/.test(query)) setAnswer(`${snapshot.jobs} jobs were completed, ${snapshot.fewerJobs} fewer than the previous period. Average ticket rose ${snapshot.ticketGrowth.toFixed(1)}% to ${formatMoney(snapshot.average)}.`)
    else if (/revenue|growth|money|sales/.test(query)) setAnswer(`Revenue grew from ${formatMoney(snapshot.previous)} to ${formatMoney(snapshot.revenue)} — an increase of ${formatMoney(snapshot.revenue - snapshot.previous)} (${snapshot.growth.toFixed(0)}%).`)
    else setAnswer("This sample summary can explain revenue, completed jobs, average ticket, and design sprints. Try “What drove revenue growth?”")
  }
  return <WidgetCard label="Business AI summary" tone="blue">
    <header className="bh-business__header"><h2>AI summary</h2><BusinessPeriodPicker label="Business summary period" value={period} onChange={(next) => { setPeriod(next); setAnswer("") }} /></header>
    <div className="bh-widget__body">
      <div className="bh-business-summary__intro"><StarsTwoIcon aria-hidden="true" /><p>Your revenue is up <strong>{snapshot.growth.toFixed(0)}%</strong> despite completing fewer jobs. Higher-value design sprint packages helped lift your average ticket.</p></div>
      <ul className="bh-business-summary__signals">
        <li><ArrowOutwardIcon aria-hidden="true" className="bh-business__success" /><span>Average ticket increased <strong>{snapshot.ticketGrowth.toFixed(1)}%</strong></span></li>
        <li><SouthEastIcon aria-hidden="true" className="bh-business__danger" /><span><strong>{snapshot.fewerJobs} fewer jobs</strong> completed</span></li>
        <li><PieChartIcon aria-hidden="true" /><span>Sprints generated <strong>{snapshot.share}%</strong> of revenue</span></li>
      </ul>
      <form className="bh-business-summary__ask" onSubmit={ask}><Input aria-label="Ask about this business summary" hasLabel={false} placeholder="Ask about your business" value={question} onChange={(event) => setQuestion(event.target.value)} /><Button variant="secondary" size="icon-xl" type="submit" aria-label="Ask summary" disabled={!question.trim()}><ArrowUpwardIcon aria-hidden="true" /></Button></form>
      {answer && <p className="bh-business__notice" role="status">{answer}</p>}
    </div>
    <footer className="bh-business__footnote">Sample insights · Based on the revenue snapshot</footer>
  </WidgetCard>
}
