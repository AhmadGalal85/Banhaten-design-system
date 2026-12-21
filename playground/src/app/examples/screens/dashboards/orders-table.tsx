import * as React from "react"
import {
  Add as AddIcon,
  ArrowBack as ArrowBackIcon,
  ArrowForward as ArrowForwardIcon,
  BarChart as BarChartIcon,
  Campaign as CampaignIcon,
  DockToRight as DockToRightIcon,
  Draft as DraftIcon,
  FilterList as FilterListIcon,
  Group as GroupIcon,
  Home as HomeIcon,
  InventoryTwo as InventoryIcon,
  MoreHoriz as MoreHorizIcon,
  Payments as PaymentsIcon,
  Receipt as ReceiptIcon,
  ReceiptLong as ReceiptLongIcon,
  Repeat as RepeatIcon,
  Search as SearchIcon,
  ShoppingBag as ShoppingBagIcon,
  Storefront as StorefrontIcon,
} from "@nine-thirty-five/material-symbols-react/sharp/500"
import { Sell as SellFilledIcon } from "@nine-thirty-five/material-symbols-react/sharp/500/filled"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import type { TableColumn, TableRowBase } from "@/components/ui/expanded/Table"
import { RecordTable } from "../../shared/record-table"
import { Input } from "@/components/ui/input"
import {
  SidebarBody,
  SidebarFooter,
  SidebarFooterUser,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"
import { TabsList, TabsRoot, TabsTrigger } from "@/components/ui/tabs"
import { castPortrait } from "@/lib/portraits"

import { ExampleAppShell } from "../../shared/app-shell"
import { blockClass } from "../../shared/block"
import { WorkspaceSidebar } from "../../shared/workspace-sidebar"

export const meta = {
  summary:
    "A store's order list: four order KPIs, quick filters and a selectable orders table with payment, fulfillment and shipping badges.",
  components: ["Tabs", "Sidebar", "Button", "Input", "Table", "Badge", "Checkbox", "Avatar"],
}

type Tone = "blue" | "amber" | "success" | "neutral" | "danger"

type OrderRow = TableRowBase & {
  order: string
  date: string
  customer: string
  items: number
  total: string
  payment: string
  fulfillment: string
  shipping: string
}

const orders: OrderRow[] = [
  { id: "10428", order: "#10428", date: "Jul 23, 2026", customer: "Menna Adel", items: 1, total: "$128.50", payment: "Paid", fulfillment: "Fulfilled", shipping: "Delivered" },
  { id: "10427", order: "#10427", date: "Jul 23, 2026", customer: "Malek Fouad", items: 2, total: "$64.90", payment: "Paid", fulfillment: "Fulfilled", shipping: "In transit" },
  { id: "10426", order: "#10426", date: "Jul 23, 2026", customer: "Laila Hassan", items: 2, total: "$212.30", payment: "Pending", fulfillment: "Unfulfilled", shipping: "Label created" },
  { id: "10425", order: "#10425", date: "Jul 23, 2026", customer: "Wesam Nour", items: 3, total: "$89.99", payment: "Paid", fulfillment: "Unfulfilled", shipping: "–" },
  { id: "10424", order: "#10424", date: "Jul 23, 2026", customer: "Salma Tarek", items: 3, total: "$45.00", payment: "Refunded", fulfillment: "Cancelled", shipping: "Cancelled" },
  { id: "10423", order: "#10423", date: "Jul 23, 2026", customer: "Naguib Samir", items: 3, total: "$356.75", payment: "Paid", fulfillment: "Fulfilled", shipping: "Delivered" },
  { id: "10422", order: "#10422", date: "Jul 23, 2026", customer: "Zeina Kamal", items: 3, total: "$73.20", payment: "Paid", fulfillment: "Fulfilled", shipping: "Delivered" },
  { id: "10421", order: "#10421", date: "Jul 23, 2026", customer: "Seif Mansour", items: 3, total: "$159.95", payment: "Paid", fulfillment: "Fulfilled", shipping: "Delivered" },
  { id: "10420", order: "#10420", date: "Jul 23, 2026", customer: "Farida Nabil", items: 3, total: "$29.99", payment: "Paid", fulfillment: "Fulfilled", shipping: "Delivered" },
  { id: "10419", order: "#10419", date: "Jul 23, 2026", customer: "Ahmed Galal", items: 3, total: "$92.15", payment: "Paid", fulfillment: "Fulfilled", shipping: "Departed transit" },
  { id: "10418", order: "#10418", date: "Jul 23, 2026", customer: "Menna Adel", items: 3, total: "$73.20", payment: "Paid", fulfillment: "Unfulfilled", shipping: "–" },
]

const tones: Record<string, Tone> = {
  Cancelled: "danger",
  Delivered: "success",
  "Departed transit": "amber",
  Fulfilled: "success",
  "In transit": "amber",
  "Label created": "blue",
  Paid: "blue",
  Pending: "amber",
  Refunded: "amber",
  Unfulfilled: "neutral",
}

function statusItem(label: string) {
  if (label === "–") return { type: "text" as const, value: label }
  return { type: "badges" as const, items: [{ label, tone: tones[label] }] }
}

const columns: TableColumn<OrderRow>[] = [
  { id: "select", kind: "selection", width: 48 },
  { id: "order", header: "Order ID", item: (row) => ({ type: "text", value: row.order, weight: "medium" }), width: 104 },
  { id: "date", header: "Date", item: (row) => ({ type: "text", value: row.date }), width: 112 },
  { id: "customer", header: "Customer", item: (row) => ({ type: "text", value: row.customer }), width: "fill" },
  { id: "items", header: "Items", item: (row) => ({ type: "text", value: String(row.items) }), width: 80 },
  { id: "total", header: "Total", item: (row) => ({ type: "text", value: row.total }), width: 100 },
  { id: "payment", header: "Payment status", item: (row) => statusItem(row.payment), width: 136 },
  { id: "fulfillment", header: "Fulfillment", item: (row) => statusItem(row.fulfillment), width: 129 },
  { id: "shipping", header: "Shipping status", item: (row) => statusItem(row.shipping), width: 142 },
]

const kpis: { title: string; caption: string; value: string; change?: string; note: string }[] = [
  { title: "Total orders", caption: "Total orders received", value: "2,341", change: "+56", note: "vs last month" },
  { title: "Revenue", caption: "Total sales from orders", value: "$124,560", change: "+$1,234", note: "vs last month" },
  { title: "Average order value", caption: "Average revenue per order", value: "$53.20", change: "+$12", note: "vs last month" },
  { title: "Unfulfilled orders", caption: "Orders awaiting fulfillment", value: "43", note: "43 orders pending" },
]

const quickFilters = ["All", "Unfulfilled", "Unpaid", "Delivered"]

const stripIcon = "size-[var(--bh-space-3xl-16)] shrink-0 text-[var(--bh-content-subtle)]"
const tabLabel = "inline-flex items-center gap-[var(--bh-space-md-8)]"
const cardClass =
  "rounded-[var(--bh-radius-2xl-12)] border border-[var(--bh-border-default)] bg-[var(--bh-bg-default)]"

function StoreSidebar() {
  const items: { label: string; icon: React.ReactNode; level2?: boolean; active?: boolean }[] = [
    { label: "Dashboard", icon: <HomeIcon /> },
    { label: "Orders", icon: <InventoryIcon /> },
    { label: "All orders", icon: <ReceiptLongIcon />, level2: true, active: true },
    { label: "Draft orders", icon: <DraftIcon />, level2: true },
    { label: "Returns & exchanges", icon: <RepeatIcon />, level2: true },
    { label: "Abandoned carts", icon: <ShoppingBagIcon />, level2: true },
    { label: "Product", icon: <SellFilledIcon /> },
    { label: "Customers", icon: <GroupIcon /> },
    { label: "Finances", icon: <PaymentsIcon /> },
    { label: "Marketing", icon: <CampaignIcon /> },
    { label: "Analytics", icon: <BarChartIcon /> },
    { label: "Sales channels", icon: <StorefrontIcon /> },
  ]

  return (
    <WorkspaceSidebar label="Banha Store">
      <SidebarBody>
        <SidebarMenu>
          {items.map((item) => (
            <SidebarMenuItem key={item.label}>
              <SidebarMenuButton active={item.active} icon={item.icon} variant={item.level2 ? "level2-line" : "default"}>
                {item.label}
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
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

export function Screen() {
  const [tab, setTab] = React.useState("all-orders")
  const [filter, setFilter] = React.useState("All")
  const [selected, setSelected] = React.useState<string[]>([])

  return (
    <div className={`${blockClass} flex flex-1 flex-col bg-[var(--bh-bg-subtle)]`}>
      <div className="flex items-center gap-[var(--bh-space-md-8)] px-[var(--bh-space-xl-12)] py-[var(--bh-space-md-8)] min-w-0 [&>div]:min-w-0">
        <DockToRightIcon aria-hidden="true" className={stripIcon} />
        <SearchIcon aria-hidden="true" className={stripIcon} />
        <ArrowBackIcon aria-hidden="true" className={stripIcon} />
        <ArrowForwardIcon aria-hidden="true" className={stripIcon} />
        <TabsRoot onValueChange={setTab} value={tab}>
          <TabsList aria-label="Open pages" size="sm" variant="pill">
            {[
              { value: "all-orders", label: "All orders", icon: <ReceiptLongIcon aria-hidden="true" className={stripIcon} /> },
              { value: "322324", label: "Order #322324", icon: <ReceiptIcon aria-hidden="true" className={stripIcon} /> },
              { value: "232435", label: "Order #232435", icon: <ReceiptIcon aria-hidden="true" className={stripIcon} /> },
              { value: "tshirt", label: "Summer T-shirt", icon: <SellFilledIcon aria-hidden="true" className={stripIcon} /> },
            ].map((page) => (
              <TabsTrigger className="w-[200px] justify-start" key={page.value} value={page.value}>
                <span className={tabLabel}>
                  {page.icon}
                  {page.label}
                </span>
              </TabsTrigger>
            ))}
          </TabsList>
        </TabsRoot>
        <AddIcon aria-hidden="true" className={stripIcon} />
      </div>

      <ExampleAppShell sidebar={<StoreSidebar />}>
        <div className="flex flex-1 flex-col bg-[var(--bh-bg-subtle)] pe-[var(--bh-space-md-8)] pb-[var(--bh-space-md-8)] min-w-0 @max-[640px]/block:ps-2">
          <main className={`${cardClass} flex flex-1 flex-col gap-[var(--bh-space-4xl-20)] p-[var(--bh-space-5xl-24)] min-w-0 @max-[640px]/block:p-3`}>
            <header className="flex gap-[var(--bh-space-md-8)] flex-wrap">
              <div className="flex flex-1 flex-col gap-[var(--bh-space-xxs-2)] min-w-[220px] @max-[640px]/block:basis-full">
                <h1 className="m-0 bh-text-heading-sm-medium text-[var(--bh-content-default)]">All orders</h1>
                <p className="m-0 bh-text-body-sm-regular text-[var(--bh-content-subtle)]">
                  Track and manage your customer orders.
                </p>
              </div>
              <Button size="sm" variant="secondary">
                Export
              </Button>
              <Button size="sm">Create order</Button>
              <Button aria-label="More actions" size="icon-sm" variant="secondary">
                <MoreHorizIcon aria-hidden="true" />
              </Button>
            </header>

            <section aria-label="Order totals" className="grid grid-cols-4 gap-[var(--bh-space-xl-12)] @max-5xl/block:grid-cols-2 @max-sm/block:gap-2">
              {kpis.map((kpi) => (
                <div key={kpi.title} className={`${cardClass} flex flex-col gap-[var(--bh-space-xl-12)] p-[var(--bh-space-3xl-16)] @max-md/block:p-3`}>
                  <div className="flex flex-col">
                    <p className="m-0 bh-text-body-sm-medium text-[var(--bh-content-default)]">{kpi.title}</p>
                    <p className="m-0 bh-text-body-xs-regular text-[var(--bh-content-subtle)]">{kpi.caption}</p>
                  </div>
                  <div className="flex flex-col gap-[var(--bh-space-xxs-2)]">
                    <p className="m-0 bh-text-heading-xs-semibold text-[var(--bh-content-default)]">{kpi.value}</p>
                    <p className="m-0 flex items-center gap-[var(--bh-space-xs-4)] flex-wrap">
                      {kpi.change ? (
                        <span className="bh-text-body-xs-medium text-[var(--bh-content-success-default)]">{kpi.change}</span>
                      ) : null}
                      <span className="bh-text-body-xs-regular text-[var(--bh-content-subtle)]">{kpi.note}</span>
                    </p>
                  </div>
                </div>
              ))}
            </section>

            <section aria-label="Orders" className={`${cardClass} flex flex-1 flex-col overflow-hidden`}>
              <div className="flex items-center gap-[var(--bh-space-md-8)] border-b border-[var(--bh-border-default)] p-[var(--bh-space-xl-12)] flex-wrap">
                {quickFilters.map((name) => (
                  <Button
                    aria-pressed={filter === name}
                    key={name}
                    onClick={() => setFilter(name)}
                    size="sm"
                    variant={filter === name ? "soft" : "secondary"}
                  >
                    {name}
                  </Button>
                ))}
                <Button aria-label="Add filter" size="icon-sm" variant="ghost">
                  <AddIcon aria-hidden="true" />
                </Button>
                <span className="flex-1" />
                <Button aria-label="Filter" size="icon-sm" variant="secondary">
                  <FilterListIcon aria-hidden="true" />
                </Button>
                <Input
                  aria-label="Search orders"
                  className="w-[280px] @max-[640px]/block:w-full max-w-full"
                  hasLabel={false}
                  leadingIcon={<SearchIcon aria-hidden="true" />}
                  placeholder="Search orders, customers…"
                  size="sm"
                  type="search"
                />
              </div>
              <RecordTable
                columns={columns}
                framed={false}
                onSelectedRowIdsChange={setSelected}
                rows={orders}
                selectedRowIds={selected}
                size="sm"
                summarize={(row) => ({
                  title: row.order,
                  caption: row.customer,
                  value: row.total,
                  details: [["Date", row.date], ["Items", row.items], ["Payment", row.payment], ["Fulfillment", row.fulfillment], ["Shipping", row.shipping]],
                })}
              />
            </section>
          </main>
        </div>
      </ExampleAppShell>
    </div>
  )
}
