import * as React from "react"
import {
  AccountBalanceWallet as WalletIcon,
  ArrowOutward as ArrowOutwardIcon,
  AttachMoney as AttachMoneyIcon,
  BarChart as BarChartIcon,
  CheckCircle as CheckCircleIcon,
  ChevronRight as ChevronRightIcon,
  Dashboard as DashboardIcon,
  Group as GroupIcon,
  Help as HelpIcon,
  InventoryTwo as InventoryIcon,
  Search as SearchIcon,
  ShoppingBag as ShoppingBagIcon,
  ShowChart as ShowChartIcon,
  Tune as TuneIcon,
} from "@nine-thirty-five/material-symbols-react/sharp/500"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { DataChart, type DataChartProps } from "@/components/ui/data-chart"
import { Divider } from "@/components/ui/divider"
import {
  SidebarBody,
  SidebarFooter,
  SidebarFooterUser,
  SidebarGroup,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"
import { castPortrait } from "@/lib/portraits"
import { ResponsiveShell } from "../../shared/responsive-shell"
import { WorkspaceSidebar } from "../../shared/workspace-sidebar"

export const meta = {
  summary:
    "A theme shop's overview: revenue, risk, balance payouts, top customers, gross margin and subscriptions in two three-column cards.",
  components: ["Sidebar", "Avatar", "Button", "Badge", "Data chart", "Divider"],
}

const nav = [
  { label: "Overview", icon: <DashboardIcon />, active: true },
  { label: "Products", icon: <InventoryIcon /> },
  { label: "Customers", icon: <GroupIcon /> },
  { label: "Analytics", icon: <ShowChartIcon /> },
  { label: "Sales", icon: <ShoppingBagIcon /> },
  { label: "Finance", icon: <AttachMoneyIcon /> },
  { label: "Settings", icon: <TuneIcon /> },
]

const months = ["Jun", "Jul", "Aug", "Sep", "Oct", "Nov"]
const revenueData = [5200, 8600, 6700, 4900, 5900, 8100].map((value, i) => ({ month: months[i], value }))
const marginData = [58, 92, 72, 52, 62, 85].map((value, i) => ({ month: months[i], value }))

const payouts = [
  ["Oct 30, 2026", "$2,140"],
  ["Oct 19, 2026", "$1,980"],
  ["Oct 7, 2026", "$2,415"],
  ["Sep 30, 2026", "$1,760"],
  ["Sep 22, 2026", "$2,030"],
  ["Sep 3, 2026", "$2,515"],
]

const topCustomers = [
  ["Menna Adel · 4 orders", "$6,120"],
  ["Malek Fouad · 3 orders", "$4,480"],
  ["Laila Hassan · 1 order", "$3,950"],
  ["Wesam Nour · 1 order", "$3,790"],
  ["Salma Tarek · 1 order", "$2,310"],
]

const subscriptions = [
  ["New", "1"],
  ["Renewing this week", "14"],
  ["Cancelled", "0"],
]

function StoreSidebar() {
  return (
    <WorkspaceSidebar label="Banha Themes" showSearch>
      <SidebarBody className="flex flex-col">
        <SidebarGroup className="py-0">
          <SidebarMenu>
            {nav.map((item) => (
              <SidebarMenuItem key={item.label}>
                <SidebarMenuButton active={item.active} icon={item.icon}>
                  {item.label}
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroup>
        <div aria-hidden="true" className="max-h-[250px] flex-1 group-data-[collapsed=true]/sidebar:hidden" />
        <SidebarGroup className="py-0 @max-[640px]/block:pt-3">
          <div className="flex w-full flex-col gap-[var(--bh-space-xs-4)] rounded-[var(--bh-radius-xl-10)] border border-[var(--bh-border-default)] bg-[var(--bh-bg-default)] p-[var(--bh-space-xl-12)] group-data-[collapsed=true]/sidebar:hidden">
            <p className="m-0 bh-text-body-xs-medium text-[var(--bh-content-default)]">Introducing Banha Plans</p>
            <p className="m-0 bh-text-body-xs-regular text-[var(--bh-content-subtle)]">
              Get a lower fee with our subscription plans
            </p>
            <div className="flex">
              <Button inline size="sm" variant="link">
                Upgrade
              </Button>
            </div>
          </div>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton icon={<HelpIcon />}>Support</SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton icon={<ArrowOutwardIcon />}>Documentation</SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroup>
      </SidebarBody>
      <SidebarFooter>
        <SidebarFooterUser
          avatar={
            <Avatar aria-label="Ahmed Galal" className="size-full" size="sm">
              <AvatarImage alt="" src={castPortrait("Ahmed Galal")} />
              <AvatarFallback size="sm">AG</AvatarFallback>
            </Avatar>
          }
          name="Ahmed Galal"
          supportText="ahmed@ahmedgalal.com"
        />
      </SidebarFooter>
    </WorkspaceSidebar>
  )
}

function Panel({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section aria-label={title} className="flex min-w-0 flex-1 flex-col gap-[var(--bh-space-3xl-16)] p-[var(--bh-space-4xl-20)]">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <h2 className="m-0 bh-text-body-sm-medium text-[var(--bh-content-default)]">{title}</h2>
        <Button inline linkStyle="neutral" size="sm" variant="link">
          View all
          <ChevronRightIcon aria-hidden="true" data-icon="inline-end" />
        </Button>
      </div>
      {children}
    </section>
  )
}

function Metric({ value, note, badge }: { value: string; note?: string; badge?: React.ReactNode }) {
  return (
    <div className={`flex gap-[var(--bh-space-md-8)] ${badge ? "items-center" : "items-end"}`}>
      <span className="bh-text-heading-md-semibold text-[var(--bh-content-default)]">{value}</span>
      {badge}
      {note && <span className="bh-text-body-xs-regular text-[var(--bh-content-subtle)]">{note}</span>}
    </div>
  )
}

function Rows({ rows, check }: { rows: string[][]; check?: boolean }) {
  return (
    <dl className="m-0 flex flex-col">
      {rows.map(([label, value]) => (
        <div
          key={label}
          className="flex items-center justify-between border-t border-[var(--bh-border-subtle)] py-[var(--bh-space-md-8)]"
        >
          <dt className="bh-text-body-xs-regular text-[var(--bh-content-subtle)]">{label}</dt>
          <dd className="m-0 flex items-center gap-[var(--bh-space-md-8)] bh-text-body-xs-medium text-[var(--bh-content-default)]">
            {value}
            {check && (
              <CheckCircleIcon aria-label="Paid out" className="size-4 text-[var(--bh-content-success-default)]" role="img" />
            )}
          </dd>
        </div>
      ))}
    </dl>
  )
}

// The compact overview charts show month labels and keep the values in the tooltip.
const styleMiniBars: NonNullable<DataChartProps["onReady"]> = (chart, { space }) => {
  chart.setOption({
    grid: { left: space.xl, right: space.xl, top: space.xxl, bottom: space.xxl },
    yAxis: { show: false },
    series: [{ id: "value", type: "bar", barMaxWidth: 14 }],
  })
}

function MiniBars({ data, label }: { data: { month: string; value: number }[]; label: string }) {
  const spec = React.useMemo(
    () => ({ categoryKey: "month", data, family: "bar" as const, legend: false, series: [{ key: "value", label }] }),
    [data, label]
  )
  return <DataChart className="h-[200px] w-full" label={label} spec={spec} onReady={styleMiniBars} />
}

const cardRow =
  "flex rounded-[var(--bh-radius-3xl-16)] border border-[var(--bh-border-default)] bg-[var(--bh-bg-default)]"

export function Screen() {
  const [tool, setTool] = React.useState("search")

  return (
    <ResponsiveShell sidebar={<StoreSidebar />} className="overflow-hidden rounded-[var(--bh-radius-4xl-20)] border border-[var(--bh-border-default)] bg-[var(--bh-bg-subtle)]">
      <SidebarInset className="flex min-w-0 flex-1 flex-col bg-[var(--bh-bg-subtle)] py-[var(--bh-space-md-8)] pe-[var(--bh-space-md-8)] @max-[640px]/block:ps-2">
        <main className="flex flex-1 flex-col gap-[var(--bh-space-5xl-24)] rounded-[var(--bh-radius-2xl-12)] border border-[var(--bh-border-default)] bg-[var(--bh-bg-default)] px-[var(--bh-space-6xl-32)] py-[var(--bh-space-5xl-24)] min-w-0 @max-6xl/block:px-5 @max-[640px]/block:p-3">
          <div className="flex items-center gap-[var(--bh-space-xl-12)] flex-wrap @max-md/block:gap-1">
            <Avatar size="lg">
              <AvatarFallback size="lg">BT</AvatarFallback>
            </Avatar>
            <span className="flex-1 bh-text-body-sm-medium text-[var(--bh-content-default)]">Banha Themes</span>
            {[
              { id: "wallet", label: "Balance", icon: <WalletIcon aria-hidden="true" /> },
              { id: "stats", label: "Reports", icon: <BarChartIcon aria-hidden="true" /> },
              { id: "search", label: "Search", icon: <SearchIcon aria-hidden="true" /> },
            ].map((button) => (
              <Button
                key={button.id}
                aria-label={button.label}
                aria-pressed={tool === button.id}
                onClick={() => setTool(button.id)}
                size="icon-md"
                variant={tool === button.id ? "soft" : "ghost"}
              >
                {button.icon}
              </Button>
            ))}
          </div>

          <h1 className="m-0 bh-text-heading-md-medium text-[var(--bh-content-default)]">Overview</h1>

          <div className={`${cardRow} min-h-[368px] @max-6xl/block:flex-col @max-6xl/block:divide-y @max-6xl/block:divide-[var(--bh-border-subtle)]`}>
            <Panel title="Revenue">
              <Metric
                badge={
                  <Badge badgeStyle="light" color="green" size="sm" type="leading-icon">
                    <ArrowOutwardIcon aria-hidden="true" />
                    220%
                  </Badge>
                }
                note="November"
                value="$48,260"
              />
              <MiniBars data={revenueData} label="Revenue" />
            </Panel>
            <Divider className="h-auto self-stretch @max-6xl/block:hidden" direction="vertical" />
            <Panel title="At risk">
              <Metric value="$0" />
              <div className="flex-1" />
              <div className="flex flex-col gap-[var(--bh-space-xxs-2)]">
                <p className="m-0 bh-text-body-sm-medium text-[var(--bh-content-default)]">Nothing at risk</p>
                <p className="m-0 bh-text-body-xs-regular text-[var(--bh-content-subtle)]">
                  No payment issues or scheduled cancellations.
                </p>
              </div>
            </Panel>
            <Divider className="h-auto self-stretch @max-6xl/block:hidden" direction="vertical" />
            <Panel title="Available balance">
              <Metric value="$12,840.50" />
              <Rows check rows={payouts} />
            </Panel>
          </div>

          <div className={`${cardRow} min-h-[368px] @max-6xl/block:flex-col @max-6xl/block:divide-y @max-6xl/block:divide-[var(--bh-border-subtle)]`}>
            <Panel title="Top customers">
              <Metric note="of revenue" value="38%" />
              <Rows rows={topCustomers} />
            </Panel>
            <Divider className="h-auto self-stretch @max-6xl/block:hidden" direction="vertical" />
            <Panel title="Gross margin">
              <Metric note="Last 30 days" value="64%" />
              <MiniBars data={marginData} label="Gross margin" />
            </Panel>
            <Divider className="h-auto self-stretch @max-6xl/block:hidden" direction="vertical" />
            <Panel title="Subscriptions">
              <Metric note="active" value="126" />
              <div className="flex-1" />
              <Rows rows={subscriptions} />
            </Panel>
          </div>
        </main>
      </SidebarInset>
    </ResponsiveShell>
  )
}
