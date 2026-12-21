import * as React from "react"
import {
  ArrowForward as ArrowForwardIcon,
  ArrowOutward as ArrowOutwardIcon,
  BarChart as BarChartIcon,
  CalendarMonth as CalendarMonthIcon,
  Help as HelpIcon,
  KeyboardArrowDown as KeyboardArrowDownIcon,
  Notifications as NotificationsIcon,
  OpenInNew as OpenInNewIcon,
  ShowChart as ShowChartIcon,
  SouthEast as SouthEastIcon,
} from "@nine-thirty-five/material-symbols-react/sharp/500"

import {
  AppHeader,
  AppHeaderAction,
  AppHeaderBrand,
  AppHeaderEnd,
  AppHeaderMenuButton,
  AppHeaderNav,
  AppHeaderNavItem,
  AppHeaderStart,
} from "@/components/ui/app-header"
import { Avatar, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { DataChart } from "@/components/ui/data-chart"
import { castPortrait } from "@/lib/portraits"
import { blockClass } from "../../shared/block"

export const meta = {
  summary:
    "A grocery store's week: visits, orders and revenue over a switchable line or bar chart, the live order log, orders by category and channel, and top customers.",
  components: ["App Header", "Button", "Badge", "Data chart", "Avatar"],
}

const sections = ["Dashboard", "Orders", "Products", "Customers", "Reports"]

const stats = [
  { label: "Visits", value: "18,420", change: "6%", up: true },
  { label: "Orders", value: "1,236", change: "4%", up: false },
  { label: "Revenue", value: "EGP 412K", change: "12%", up: true },
]

const chartData = [
  { month: "Jan", thisWeek: 185, lastWeek: 80 },
  { month: "Feb", thisWeek: 305, lastWeek: 200 },
  { month: "Mar", thisWeek: 237, lastWeek: 120 },
  { month: "Apr", thisWeek: 173, lastWeek: 190 },
  { month: "May", thisWeek: 209, lastWeek: 130 },
  { month: "Jun", thisWeek: 285, lastWeek: 140 },
]

const orderLog = [
  { id: "#ORD-2271", status: "Delivered", time: "6 min ago" },
  { id: "#ORD-2270", status: "Out for delivery", time: "14 min ago" },
  { id: "#ORD-2269", status: "Packed", time: "22 min ago" },
  { id: "#ORD-2268", status: "Paid", time: "31 min ago" },
  { id: "#ORD-2267", status: "Paid", time: "45 min ago" },
  { id: "#ORD-2266", status: "Refunded", time: "1 hour ago" },
  { id: "#ORD-2265", status: "Delivered", time: "2 hours ago" },
]

// Bar widths are the Figma widths out of the 492px row.
const categories = [
  { label: "Bakery", value: "1,230", width: 340 },
  { label: "Dairy", value: "930", width: 300, share: "24%" },
  { label: "Fruit", value: "820", width: 256 },
  { label: "Drinks", value: "620", width: 208 },
  { label: "Snacks", value: "520", width: 150 },
  { label: "Frozen", value: "310", width: 90 },
  { label: "Gifts", value: "12", width: 40 },
]

const channels = [
  { label: "Mobile app", value: "612", width: 374 },
  { label: "Website", value: "398", width: 290 },
  { label: "WhatsApp", value: "164", width: 252 },
  { label: "Phone", value: "62", width: 200 },
]

const customers = [
  { name: "Laila Mansour", short: "Laila", orders: "24 orders", total: "EGP 9,820" },
  { name: "Seif Mahmoud", short: "Seif", orders: "19 orders", total: "EGP 7,640" },
  { name: "Zeina Farouk", short: "Zeina", orders: "16 orders", total: "EGP 6,110" },
  { name: "Malek Adel", short: "Malek", orders: "14 orders", total: "EGP 5,480" },
  { name: "Salma Nabil", short: "Salma", orders: "12 orders", total: "EGP 4,930" },
  { name: "Wesam Tarek", short: "Wesam", orders: "11 orders", total: "EGP 4,270" },
]

const cardClass =
  "flex min-w-0 flex-col @min-4xl/block:min-h-[512px] @max-md/block:p-3 gap-[var(--bh-space-4xl-20)] rounded-[var(--bh-radius-3xl-16)] border border-[var(--bh-border-default)] bg-[var(--bh-bg-default)] p-[var(--bh-space-3xl-16)]"

function CardHeading({ title }: { title: string }) {
  return (
    <div className="flex items-center justify-between">
      <h2 className="m-0 bh-text-body-md-medium text-[var(--bh-content-default)]">{title}</h2>
      <HelpIcon aria-label={`About ${title}`} className="size-[18px] text-[var(--bh-content-muted)]" role="img" />
    </div>
  )
}

function BarList({
  rows,
  tone,
}: {
  rows: { label: string; value: string; width: number; share?: string }[]
  tone: "sky" | "purple"
}) {
  const bar =
    tone === "sky"
      ? "bg-[var(--bh-bg-accent-sky-subtle)] text-[var(--bh-content-accent-sky-strong)]"
      : "bg-[var(--bh-bg-accent-purple-subtle)] text-[var(--bh-content-accent-purple-strong)]"
  return (
    <ul className="m-0 flex list-none flex-col gap-[var(--bh-space-sm-6)] p-0">
      {rows.map((row) => (
        <li key={row.label} className="flex items-center justify-between gap-2 pe-[var(--bh-space-xl-12)]">
          <span
            className={`flex min-w-max items-center rounded-[var(--bh-radius-lg-8)] px-[var(--bh-space-xl-12)] py-[var(--bh-space-md-8)] bh-text-body-md-regular ${bar}`}
            style={{ width: `${(row.width / 492) * 100}%` }}
          >
            {row.label}
          </span>
          <span className="flex shrink-0 items-center gap-[var(--bh-space-xl-12)]">
            {row.share && <span className="bh-text-body-xs-regular text-[var(--bh-content-muted)]">{row.share}</span>}
            <span className="bh-text-body-md-medium text-[var(--bh-content-default)]">{row.value}</span>
          </span>
        </li>
      ))}
    </ul>
  )
}

export function Screen() {
  const [family, setFamily] = React.useState<"line" | "bar">("line")
  const [stat, setStat] = React.useState("Visits")
  const spec = React.useMemo(
    () => ({
      categoryKey: "month",
      data: chartData,
      family,
      legend: true,
      series: [
        { key: "thisWeek", label: "This week" },
        { key: "lastWeek", label: "Last week" },
      ],
    }),
    [family]
  )

  return (
    <StoreDashboard
      family={family}
      stat={stat}
      onFamilyChange={setFamily}
      onStatChange={setStat}
      chart={<DataChart className="h-[300px] w-full" label={`${stat} this week and last week`} spec={spec} />}
    />
  )
}

export function StoreDashboard({
  family, stat, statValue, onFamilyChange, onStatChange, chart,
}: {
  family: "line" | "bar"
  stat: string
  statValue?: React.ReactNode
  onFamilyChange?: (family: "line" | "bar") => void
  onStatChange?: (label: string) => void
  chart: React.ReactNode
}) {
  const [menuOpen, setMenuOpen] = React.useState(false)
  const [sectionName, setSectionName] = React.useState(sections[0])
  return (
    <div className={`${blockClass} flex flex-1 flex-col overflow-hidden rounded-[var(--bh-radius-4xl-20)] border border-[var(--bh-border-default)] bg-[var(--bh-bg-default)]`}>
      <AppHeader>
        <AppHeaderStart className="min-w-0">
          <AppHeaderMenuButton aria-label="Store navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)} />
          <AppHeaderBrand>
            <img alt="Banhaten" className="size-8" src={new URL("../../../../../../Logo/Banhaten logo.png", import.meta.url).href} />
          </AppHeaderBrand>
          <AppHeaderNav aria-label="Sections">
            {sections.map((section) => (
              <AppHeaderNavItem
                current={sectionName === section}
                href={`#${section.toLowerCase()}`}
                onClick={(event) => { event.preventDefault(); setSectionName(section) }}
                key={section}
              >
                {section}
              </AppHeaderNavItem>
            ))}
          </AppHeaderNav>
        </AppHeaderStart>
        <AppHeaderEnd>
          <AppHeaderAction aria-label="Notifications, 3 unread" count={3} icon={<NotificationsIcon />} />
          <Avatar aria-label="Ahmed Galal" size="md">
            <AvatarImage alt="" src={castPortrait("Ahmed Galal")} />
          </Avatar>
        </AppHeaderEnd>
      </AppHeader>
      {menuOpen && (
        <nav className="flex flex-wrap gap-1 border-b border-[var(--bh-border-subtle)] p-2 @min-2xl/block:hidden" aria-label="Store sections">
          {sections.map((section) => (
            <Button key={section} variant={sectionName === section ? "soft" : "ghost"} size="sm"
              onClick={() => { setSectionName(section); setMenuOpen(false) }}>
              {section}
            </Button>
          ))}
        </nav>
      )}

      <main className="flex flex-1 justify-center p-[var(--bh-space-8xl-48)] min-w-0 @max-6xl/block:p-6 @max-[40rem]/block:p-4">
        <div className="flex w-[1072px] flex-col gap-[var(--bh-space-4xl-20)] max-w-full">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <Button size="lg" variant="secondary">
              <CalendarMonthIcon aria-hidden="true" />
              This week · 8 Mar
              <KeyboardArrowDownIcon aria-hidden="true" />
            </Button>
            <Button size="lg" variant="secondary">
              Open store
              <OpenInNewIcon aria-hidden="true" />
            </Button>
          </div>

          <section
            aria-label="This week"
            className="flex flex-col gap-[var(--bh-space-5xl-24)] rounded-[var(--bh-radius-3xl-16)] border border-[var(--bh-border-default)] bg-[var(--bh-bg-default)] p-[var(--bh-space-3xl-16)] @max-md/block:p-3"
          >
            <div className="flex justify-between flex-wrap gap-3 @max-5xl/block:flex-col">
              <div className="flex items-center gap-[var(--bh-space-3xl-16)] @max-5xl/block:grid @max-5xl/block:grid-cols-3 @max-[40rem]/block:grid-cols-1 @max-[40rem]/block:gap-1">
                {stats.map((item) => {
                  const active = stat === item.label
                  return (
                    <button
                      key={item.label}
                      aria-pressed={active}
                      className={`flex w-[224px] cursor-pointer gap-[var(--bh-space-lg-10)] rounded-[var(--bh-radius-lg-8)] border-0 p-[var(--bh-space-3xl-16)] text-start ${active ? "bg-[var(--bh-bg-subtle)]" : "bg-transparent"} @max-5xl/block:w-full @max-5xl/block:p-2`}
                      onClick={() => onStatChange?.(item.label)}
                      type="button"
                    >
                      {active && (
                        <span
                          aria-hidden="true"
                          className="w-[3px] self-stretch rounded-[var(--bh-radius-full)] bg-[var(--bh-bg-brand-default)]"
                        />
                      )}
                      <span className="flex flex-col gap-[var(--bh-space-xl-12)] @max-[40rem]/block:flex-1 @max-[40rem]/block:flex-row @max-[40rem]/block:flex-wrap @max-[40rem]/block:items-center @max-[40rem]/block:justify-between">
                        <span className="bh-text-body-xs-regular text-[var(--bh-content-subtle)]">{item.label}</span>
                        <span className="flex items-center gap-[var(--bh-space-md-8)] flex-wrap">
                          <span className="bh-text-heading-md-medium text-[var(--bh-content-default)]">
                            {active ? statValue ?? item.value : item.value}
                          </span>
                          <Badge badgeStyle="light" color={item.up ? "green" : "danger"} size="sm" type="leading-icon">
                            {item.up ? <ArrowOutwardIcon aria-hidden="true" /> : <SouthEastIcon aria-hidden="true" />}
                            {item.change}
                          </Badge>
                        </span>
                      </span>
                    </button>
                  )
                })}
              </div>
              <div className="flex items-center gap-[var(--bh-space-md-8)] @max-5xl/block:self-end">
                <Button
                  aria-label="Bar chart"
                  aria-pressed={family === "bar"}
                  onClick={() => onFamilyChange?.("bar")}
                  size="icon-md"
                  variant={family === "bar" ? "soft" : "ghost"}
                >
                  <BarChartIcon aria-hidden="true" />
                </Button>
                <Button
                  aria-label="Line chart"
                  aria-pressed={family === "line"}
                  onClick={() => onFamilyChange?.("line")}
                  size="icon-md"
                  variant={family === "line" ? "soft" : "ghost"}
                >
                  <ShowChartIcon aria-hidden="true" />
                </Button>
              </div>
            </div>
            {chart}
          </section>

          <div className="grid grid-cols-2 gap-[var(--bh-space-4xl-20)] @max-4xl/block:grid-cols-1">
            <section aria-label="Order log" className={cardClass}>
              <div className="flex items-center justify-between">
                <Button size="sm" variant="secondary">
                  Order log - All
                  <KeyboardArrowDownIcon aria-hidden="true" />
                </Button>
                <HelpIcon aria-label="About the order log" className="size-[18px] text-[var(--bh-content-muted)]" role="img" />
              </div>
              <ul className="m-0 flex list-none flex-col gap-[var(--bh-space-sm-6)] p-0">
                {orderLog.map((order, index) => (
                  <li
                    key={order.id}
                    className={`flex items-center justify-between rounded-[var(--bh-radius-lg-8)] p-[var(--bh-space-xl-12)] ${index === 0 ? "bg-[var(--bh-bg-subtle)]" : ""} flex-wrap gap-1 @max-md/block:p-2`}
                  >
                    <span className="flex items-center gap-[var(--bh-space-md-8)] bh-text-body-md-regular @max-md/block:flex-col @max-md/block:items-start @max-md/block:gap-0">
                      <span className="text-[var(--bh-content-subtle)]">{order.id}</span>
                      <ArrowForwardIcon aria-hidden="true" className="size-4 text-[var(--bh-content-subtle)] @max-md/block:hidden" />
                      <span className="text-[var(--bh-content-link)]">{order.status}</span>
                    </span>
                    <span className="bh-text-body-md-medium text-[var(--bh-content-subtle)]">{order.time}</span>
                  </li>
                ))}
              </ul>
              <div className="flex-1" />
              <Button className="w-full" size="md" variant="secondary">
                View all
              </Button>
            </section>

            <section aria-label="Orders by category" className={cardClass}>
              <CardHeading title="Orders by category" />
              <BarList rows={categories} tone="sky" />
              <div className="flex-1" />
              <Button className="w-full" size="md" variant="secondary">
                View all
              </Button>
            </section>
          </div>

          <div className="grid grid-cols-2 gap-[var(--bh-space-4xl-20)] @max-4xl/block:grid-cols-1">
            <section aria-label="Orders by channel" className={cardClass}>
              <CardHeading title="Orders by channel" />
              <BarList rows={channels} tone="purple" />
              <div className="flex-1" />
              <Button className="w-full" size="md" variant="secondary">
                View all
              </Button>
            </section>

            <section aria-label="Top customers" className={cardClass}>
              <CardHeading title="Top customers" />
              <ol className="m-0 flex list-none flex-col gap-[var(--bh-space-sm-6)] p-0">
                {customers.map((customer, index) => (
                  <li
                    key={customer.name}
                    className={`flex items-center justify-between rounded-[var(--bh-radius-lg-8)] p-[var(--bh-space-xl-12)] ${index === 0 ? "bg-[var(--bh-bg-subtle)]" : ""} flex-wrap gap-1 @max-md/block:p-2`}
                  >
                    <span className="flex items-center gap-[var(--bh-space-md-8)]">
                      <Badge badgeStyle="light" color="purple" size="sm">
                        #{index + 1}
                      </Badge>
                      <Avatar size="md">
                        <AvatarImage alt="" src={castPortrait(customer.name)} />
                      </Avatar>
                      <span className="flex items-center gap-2 @max-md/block:flex-col @max-md/block:items-start @max-md/block:gap-1">
                        <span className="bh-text-body-md-regular text-[var(--bh-content-default)]">{customer.short}</span>
                        <Badge badgeStyle="light" color="neutral" size="sm">
                          {customer.orders}
                        </Badge>
                      </span>
                    </span>
                    <span className="bh-text-body-md-medium text-[var(--bh-content-default)]">{customer.total}</span>
                  </li>
                ))}
              </ol>
              <div className="flex-1" />
              <Button className="w-full" size="md" variant="secondary">
                View all
              </Button>
            </section>
          </div>
        </div>
      </main>
    </div>
  )
}
