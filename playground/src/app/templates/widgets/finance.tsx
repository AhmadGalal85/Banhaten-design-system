import * as React from "react"
import {
  AccountBalance as AccountBalanceIcon,
  AccountBalanceWallet as AccountBalanceWalletIcon,
  ArrowOutward as ArrowOutwardIcon,
  Check as CheckIcon,
  Cloud as CloudIcon,
  Coffee as CoffeeIcon,
  Flight as FlightIcon,
  Hotel as HotelIcon,
  Notifications as NotificationsIcon,
  Palette as PaletteIcon,
  Public as PublicIcon,
  SouthEast as SouthEastIcon,
  SouthWest as SouthWestIcon,
  SwapHoriz as SwapHorizIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"
import { Line, LineChart, CartesianGrid, XAxis, YAxis } from "recharts"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { Input } from "@/components/ui/input"
import { formatMoney, WidgetCard, WidgetFooter, WidgetHeader, WidgetSwitch } from "./shared"

import { chartSpace } from "./chart-tokens"

const rateSeries = {
  "1D": [48.51, 48.48, 48.44, 48.49, 48.55, 48.53, 48.59, 48.56, 48.64, 48.60, 48.68, 48.62],
  "1W": [48.22, 48.28, 48.26, 48.41, 48.38, 48.53, 48.47, 48.56, 48.50, 48.64, 48.60, 48.62],
  "1M": [47.94, 48.02, 47.97, 48.12, 48.22, 48.16, 48.34, 48.27, 48.45, 48.38, 48.55, 48.62],
} as const
const quote = 48.62

export function ExchangeWidget() {
  const [period, setPeriod] = React.useState<string>("1D")
  const [amount, setAmount] = React.useState("1000")
  const [reversed, setReversed] = React.useState(false)
  const [alertSet, setAlertSet] = React.useState(false)
  const rate = reversed ? 1 / quote : quote
  const from = reversed ? "EGP" : "USD"
  const to = reversed ? "USD" : "EGP"
  const selectedSeries = rateSeries[period as keyof typeof rateSeries]
  const points = selectedSeries.map((value, index) => ({
    label: period === "1D" ? `${String(index * 2).padStart(2, "0")}:00` : period === "1W" ? `Day ${(index / 2 + 1).toFixed(0)}` : index < 6 ? `Oct ${20 + index * 2}` : `Nov ${1 + (index - 6) * 3}`,
    rate: reversed ? 1 / value : value,
  }))
  const change = (points[points.length - 1].rate / points[0].rate - 1) * 100
  const parsedAmount = Number(amount)
  const validAmount = amount.trim() !== "" && Number.isFinite(parsedAmount) && parsedAmount >= 0
  const converted = validAmount ? (parsedAmount * rate).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : "—"

  return (
    <WidgetCard label="Currency converter" tone="aqua">
      <WidgetHeader icon={<PublicIcon aria-hidden="true" />} title="Currency converter" subtitle="A little clarity across currencies" action={<Badge color="neutral" badgeStyle="outline">Sample rate</Badge>} />
      <div className="bh-widget__body">
        <div className="bh-widget__row"><span className="bh-widget__label">1 {from} equals</span><WidgetSwitch label="Exchange rate period" options={["1D", "1W", "1M"]} value={period} onChange={setPeriod} /></div>
        <div className="bh-widget__hero" aria-live="polite"><strong className="bh-widget__number" dir="ltr">{rate.toFixed(reversed ? 4 : 2)}<span className="bh-widget__number-unit"> {to}</span></strong><span className="bh-widget__rate-change">{change >= 0 ? <ArrowOutwardIcon aria-hidden="true" /> : <SouthEastIcon aria-hidden="true" />}{change > 0 ? "+" : ""}{change.toFixed(2)}% <span className="bh-widget__muted">over {period === "1D" ? "24 hours" : period === "1W" ? "7 days" : "30 days"}</span></span></div>
        <ChartContainer className="bh-widget__chart bh-widget__chart--rate" aria-label={`${from} to ${to} exchange rate over ${period}`}>
          <LineChart data={points} margin={{ top: chartSpace.inset, right: chartSpace.none, bottom: chartSpace.none, left: chartSpace.none }} accessibilityLayer>
            <CartesianGrid vertical={false} strokeDasharray="var(--bh-space-xs-4) var(--bh-space-xs-4)" />
            <XAxis dataKey="label" hide /><YAxis hide domain={["dataMin - 0.0001", "dataMax + 0.0001"]} />
            <ChartTooltip content={<ChartTooltipContent />} />
            <Line dot={false} type="monotone" name={`${to} per ${from}`} dataKey="rate" stroke="var(--bh-content-accent-aqua-default)" strokeWidth="var(--bh-border-width-strong)" isAnimationActive={false} />
          </LineChart>
        </ChartContainer>
        <div className="bh-widget__row bh-widget__muted bh-widget__rate-range"><span>Low <strong>{Math.min(...points.map((point) => point.rate)).toFixed(reversed ? 4 : 2)}</strong></span><span>High <strong>{Math.max(...points.map((point) => point.rate)).toFixed(reversed ? 4 : 2)}</strong></span></div>
        <div className="bh-widget__converter">
          <Input aria-label={`Amount in ${from}`} hasLabel={false} kind="inline-add-on" inlineLeadingAddon={from} inputMode="decimal" type="number" min="0" step="any" value={amount} onChange={(event) => setAmount(event.currentTarget.value)} />
          <Button aria-label="Swap currencies" className="bh-widget__swap" size="icon-md" variant="secondary" onClick={() => setReversed(!reversed)}><SwapHorizIcon aria-hidden="true" /></Button>
          <div className="bh-widget__conversion-result"><span>{to}</span><output aria-label={`Converted amount in ${to}`} dir="ltr">{converted}</output></div>
        </div>
      </div>
      <footer className="bh-widget__footer"><span className="bh-widget__muted" role="status">{alertSet ? "Demo alert · USD/EGP at 49.00" : "Nov 16 · 10:42 UTC"}</span><Button aria-pressed={alertSet} size="md" variant="ghost" onClick={() => setAlertSet(!alertSet)}>{alertSet ? <CheckIcon aria-hidden="true" /> : <NotificationsIcon aria-hidden="true" />}{alertSet ? "Alert set" : "Set rate alert"}</Button></footer>
    </WidgetCard>
  )
}

const transactions = [
  { name: "Seaside Hotel", category: "Travel & accommodation", amount: -6400, date: "Today", icon: HotelIcon, tone: "purple", status: "Completed" },
  { name: "Cloud Hosting", category: "Software & services", amount: -3150, date: "Today", icon: CloudIcon, tone: "blue", status: "Pending" },
  { name: "City Bookshop", category: "Refund received", amount: 640, date: "Yesterday", icon: SouthWestIcon, tone: "green", status: "Completed" },
  { name: "Design Studio", category: "Software & services", amount: -1450, date: "Yesterday", icon: PaletteIcon, tone: "purple", status: "Completed" },
  { name: "Corner Café", category: "Team meals", amount: -740, date: "Nov 14", icon: CoffeeIcon, tone: "neutral", status: "Completed" },
  { name: "Workspace rent", category: "Office & operations", amount: -15000, date: "Nov 13", icon: AccountBalanceIcon, tone: "blue", status: "Completed" },
  { name: "Flights to Aswan", category: "Travel & accommodation", amount: -9600, date: "Nov 12", icon: FlightIcon, tone: "neutral", status: "Completed" },
]

export function TransactionsWidget() {
  const [filter, setFilter] = React.useState<string>("All activity")
  const [expanded, setExpanded] = React.useState(false)
  const listId = React.useId()
  const matching = transactions.filter((transaction) => filter === "All activity" || (filter === "Money in" ? transaction.amount > 0 : transaction.amount < 0))
  const spent = -transactions.filter((transaction) => transaction.amount < 0).reduce((sum, transaction) => sum + transaction.amount, 0)

  return (
    <WidgetCard label="Recent transactions" tone="neutral">
      <WidgetHeader icon={<AccountBalanceWalletIcon aria-hidden="true" />} title="Recent transactions" subtitle="Operations account · 4829" action={<Badge color="neutral" badgeStyle="outline">This week</Badge>} />
      <div className="bh-widget__body">
        <div className="bh-widget__row bh-widget__hero"><div><span className="bh-widget__label">Money out</span><strong className="bh-widget__number" dir="ltr">{formatMoney(spent)}<span className="bh-widget__number-unit">.00</span></strong></div><div className="bh-widget__end"><Badge color="neutral" badgeStyle="light" type="leading-icon"><SouthWestIcon aria-hidden="true" />EGP 640.00</Badge><p className="bh-widget__muted">Money in</p></div></div>
        <WidgetSwitch label="Transaction filter" options={["All activity", "Money out", "Money in"]} value={filter} onChange={(value) => { setFilter(value); setExpanded(false) }} />
        <ul className="bh-widget__transactions" id={listId} aria-label="Transactions">
          {matching.map((transaction, index) => <li key={transaction.name} hidden={!expanded && index > 3}>
            <span className="bh-widget__merchant" data-tone={transaction.tone}><transaction.icon aria-hidden="true" /></span>
            <div className="bh-widget__transaction-copy"><strong>{transaction.name}</strong><span>{transaction.category}</span></div>
            <div className="bh-widget__transaction-amount"><strong data-credit={transaction.amount > 0} dir="ltr">{transaction.amount > 0 ? "+" : "−"}{formatMoney(Math.abs(transaction.amount))}.00</strong><span data-pending={transaction.status === "Pending"}>{transaction.status === "Pending" ? "Pending" : transaction.date}</span></div>
          </li>)}
        </ul>
      </div>
      <WidgetFooter action={expanded ? "Show recent" : "View all activity"} expanded={expanded} controls={listId} onAction={() => { if (matching.length <= 4 && filter !== "All activity") { setFilter("All activity"); setExpanded(true) } else setExpanded(!expanded) }}>{expanded ? matching.length : Math.min(4, matching.length)} of {matching.length} transactions</WidgetFooter>
    </WidgetCard>
  )
}
