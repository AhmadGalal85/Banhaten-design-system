import * as React from "react"
import {
  Cancel as CancelIcon,
  CheckCircle as CheckCircleIcon,
  Checklist as ChecklistIcon,
  Database as DatabaseIcon,
  DockToRight as DockToRightIcon,
  Forum as ForumIcon,
  GridView as GridViewIcon,
  Inbox as InboxIcon,
  InventoryTwo as InventoryIcon,
  Language as LanguageIcon,
  List as ListIcon,
  Logout as LogoutIcon,
  Notifications as NotificationsIcon,
  Pending as PendingIcon,
  ProgressActivity as ProgressIcon,
  Repeat as RepeatIcon,
  Search as SearchIcon,
  Settings as SettingsIcon,
  TrendingDown as TrendingDownIcon,
  TrendingUp as TrendingUpIcon,
  UnfoldMore as UnfoldMoreIcon,
  WebTraffic as WebTrafficIcon,
} from "@nine-thirty-five/material-symbols-react/sharp/500"

import { Avatar, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { CompanyLogo } from "@/components/ui/company-logo"
import type { TableColumn, TableRowBase } from "@/components/ui/expanded/Table"
import { RecordTable } from "../../shared/record-table"
import { Input } from "@/components/ui/input"
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemMedia,
  ItemTitle,
} from "@/components/ui/item"
import {
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
} from "@/components/ui/sidebar"
import { TabsList, TabsRoot, TabsTrigger } from "@/components/ui/tabs"
import { castPortrait } from "@/lib/portraits"
import { blockClass } from "../../shared/block"

export const meta = {
  summary:
    "An order operations inbox: status and range filters, five order counters and a table of orders that need approval, are processing or failed.",
  components: ["Company Logo", "Tabs", "Button", "Sidebar", "Item", "Avatar", "Input", "Badge", "Table"],
}

const nav = [
  { label: "Domains", icon: <LanguageIcon />, badge: "860" },
  { label: "Inventory", icon: <DatabaseIcon />, badge: "105" },
  { label: "Subscriptions", icon: <InventoryIcon /> },
  { label: "Pending action", icon: <ChecklistIcon />, badge: "14", active: true },
]

const sparkBars = [8, 10, 9, 13, 12, 16, 20, 24, 19]

const counters = [
  { label: "Successful orders", value: "24", bars: true },
  { label: "Processing orders", value: "06", change: "0.5%", up: false },
  { label: "Needs review", value: "02", change: "0.5%", up: false },
  { label: "Successful order", value: "10", change: "5%", up: true },
  { label: "Failed orders", value: "04", change: "0.5%", up: true },
]

type Status = "Needs approval" | "Completed" | "Processing" | "Failed"
type Action = "New order" | "Domain swap"

type OrderRow = TableRowBase & { status: Status; action: Action; order: string; date: string }

const statusBadge: Record<Status, { color: "neutral" | "green" | "amber" | "danger"; icon: React.ReactNode }> = {
  Completed: { color: "green", icon: <CheckCircleIcon aria-hidden="true" /> },
  Failed: { color: "danger", icon: <CancelIcon aria-hidden="true" /> },
  "Needs approval": { color: "neutral", icon: <PendingIcon aria-hidden="true" /> },
  Processing: { color: "amber", icon: <ProgressIcon aria-hidden="true" /> },
}

const orderId = "31819a82-2f49-4d77-b2f1-38f63348363c"

const orders: OrderRow[] = (
  [
    ["Needs approval", "New order", "24th Jan, 2026"],
    ["Needs approval", "Domain swap", "24th Jan, 2026"],
    ["Completed", "Domain swap", "28th Jan, 2026"],
    ["Completed", "New order", "24th Jan, 2026"],
    ["Processing", "Domain swap", "29th Jan, 2026"],
    ["Processing", "Domain swap", "23rd Jan, 2026"],
    ["Failed", "New order", "24th Jan, 2026"],
    ["Completed", "New order", "24th Jan, 2026"],
    ["Failed", "New order", "24th Jan, 2026"],
    ["Failed", "New order", "24th Jan, 2026"],
    ["Completed", "New order", "24th Jan, 2026"],
  ] as [Status, Action, string][]
).map(([status, action, date], index) => ({ id: `o${index}`, status, action, order: orderId, date }))

const columns: TableColumn<OrderRow>[] = [
  {
    id: "status",
    header: "Status",
    sortable: true,
    sortValue: (row) => row.status,
    renderCell: (row) => (
      <span className="flex items-center gap-[var(--bh-space-md-8)]">
        <Badge badgeStyle="light" color={statusBadge[row.status].color} size="sm" type="leading-icon">
          {statusBadge[row.status].icon}
          {row.status}
        </Badge>
        {row.status === "Needs approval" && (
          <>
            <Button aria-label="Approve" className="text-[var(--bh-content-success-default)]" size="icon-xs" variant="ghost">
              <CheckCircleIcon aria-hidden="true" />
            </Button>
            <Button aria-label="Reject" className="text-[var(--bh-content-danger-default)]" size="icon-xs" variant="ghost">
              <CancelIcon aria-hidden="true" />
            </Button>
          </>
        )}
      </span>
    ),
    width: 248,
  },
  {
    id: "action",
    header: "Action type",
    renderCell: (row) => (
      <Badge badgeStyle="light" color={row.action === "New order" ? "blue" : "purple"} size="sm" type="leading-icon">
        {row.action === "New order" ? <CheckCircleIcon aria-hidden="true" /> : <RepeatIcon aria-hidden="true" />}
        {row.action}
      </Badge>
    ),
    width: 240,
  },
  { id: "order", header: "Order ID", item: (row) => ({ type: "text", value: row.order }), width: "fill" },
  {
    id: "date",
    header: "Date",
    item: (row) => ({ type: "text", value: row.date }),
    sortable: true,
    sortValue: (row) => row.date,
    width: 200,
  },
]

export function Screen() {
  const [section, setSection] = React.useState("inboxes")
  const [status, setStatus] = React.useState("all")
  const [range, setRange] = React.useState("3d")
  const [query, setQuery] = React.useState("")

  const rows = orders.filter(
    (row) =>
      (status === "all" || row.status.toLowerCase() === status) &&
      `${row.status} ${row.action} ${row.order} ${row.date}`.toLowerCase().includes(query.trim().toLowerCase())
  )

  return (
    <div className={`${blockClass} flex flex-1 flex-col overflow-hidden rounded-[var(--bh-radius-4xl-20)] border border-[var(--bh-border-default)] bg-[var(--bh-bg-subtle)]`}>
      <header className="flex items-center gap-[var(--bh-space-md-8)] border-b border-[var(--bh-border-default)] bg-[var(--bh-bg-default)] px-[var(--bh-space-3xl-16)] pt-[var(--bh-space-md-8)] flex-wrap @max-5xl/block:[&>div]:max-w-full">
        <div className="flex flex-1 items-center gap-[var(--bh-space-md-8)] pb-[var(--bh-space-md-8)] min-w-[160px]">
          <CompanyLogo logo="logo03" size="lg" />
          <span className="bh-text-body-sm-medium text-[var(--bh-content-default)]">Banha main workspace</span>
          <UnfoldMoreIcon aria-hidden="true" className="size-4 text-[var(--bh-content-subtle)]" />
        </div>
        <TabsRoot onValueChange={setSection} value={section}>
          <TabsList aria-label="Sections" size="md" variant="underline">
            <TabsTrigger value="dashboard">
              <GridViewIcon aria-hidden="true" />
              Dashboard
            </TabsTrigger>
            <TabsTrigger value="scrape">
              <WebTrafficIcon aria-hidden="true" />
              Scrape
            </TabsTrigger>
            <TabsTrigger value="lists">
              <ListIcon aria-hidden="true" />
              Lists
            </TabsTrigger>
            <TabsTrigger value="inboxes">
              <InboxIcon aria-hidden="true" />
              Inboxes
            </TabsTrigger>
          </TabsList>
        </TabsRoot>
        <div className="flex flex-1 items-center justify-end gap-[var(--bh-space-md-8)] pb-[var(--bh-space-md-8)] @max-lg/block:justify-start">
          <Button aria-label="Settings" size="icon-sm" variant="secondary">
            <SettingsIcon aria-hidden="true" />
          </Button>
          <Button aria-label="Messages" size="icon-sm" variant="secondary">
            <ForumIcon aria-hidden="true" />
          </Button>
          <Button aria-label="Notifications" size="icon-sm" variant="secondary">
            <NotificationsIcon aria-hidden="true" />
          </Button>
        </div>
      </header>

      <div className="flex flex-1 gap-[var(--bh-space-md-8)] p-[var(--bh-space-md-8)] @max-5xl/block:flex-col">
        <nav
          aria-label="Inbox sections"
          className="flex w-[220px] shrink-0 flex-col rounded-[var(--bh-radius-2xl-12)] border border-[var(--bh-border-default)] bg-[var(--bh-bg-default)] p-[var(--bh-space-md-8)] @max-5xl/block:w-full"
        >
          <SidebarProvider className="flex flex-1 flex-col">
            <SidebarMenu>
              {nav.map((item) => (
                <SidebarMenuItem key={item.label}>
                  <SidebarMenuButton
                    active={item.active}
                    badge={item.badge ? <SidebarMenuBadge>{item.badge}</SidebarMenuBadge> : undefined}
                    icon={item.icon}
                  >
                    {item.label}
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
            <div className="flex-1" />
            <Item size="sm">
              <ItemMedia variant="default">
                <Avatar size="md">
                  <AvatarImage alt="" src={castPortrait("Ahmed Galal")} />
                </Avatar>
              </ItemMedia>
              <ItemContent>
                <ItemTitle>Ahmed Galal</ItemTitle>
                <ItemDescription>ahmed@banha.io</ItemDescription>
              </ItemContent>
              <ItemActions>
                <Button aria-label="Sign out" size="icon-xs" variant="ghost">
                  <LogoutIcon aria-hidden="true" />
                </Button>
              </ItemActions>
            </Item>
          </SidebarProvider>
        </nav>

        <section className="flex min-w-0 flex-1 flex-col rounded-[var(--bh-radius-2xl-12)] border border-[var(--bh-border-default)] bg-[var(--bh-bg-default)]">
          <div className="flex items-center gap-[var(--bh-space-md-8)] border-b border-[var(--bh-border-subtle)] px-[var(--bh-space-3xl-16)] py-[var(--bh-space-xl-12)] flex-wrap">
            <DockToRightIcon aria-hidden="true" className="size-[18px] text-[var(--bh-content-subtle)]" />
            <h1 className="m-0 bh-text-body-sm-medium text-[var(--bh-content-default)]">Pending actions</h1>
          </div>

          <div className="flex flex-col gap-[var(--bh-space-4xl-20)] p-[var(--bh-space-4xl-20)] @max-[640px]/block:p-4">
            <div className="flex flex-col gap-[var(--bh-space-xxs-2)]">
              <h2 className="m-0 bh-text-body-sm-semibold text-[var(--bh-content-default)]">Orders · Action needed</h2>
              <p className="m-0 bh-text-body-xs-regular text-[var(--bh-content-subtle)]">
                Control all your orders that need action
              </p>
            </div>

            <div className="flex items-center gap-[var(--bh-space-3xl-16)] flex-wrap [&>div]:max-w-full">
              <Input
                aria-label="Search orders"
                className="w-[320px] @max-[640px]/block:w-full max-w-full"
                hasLabel={false}
                leadingIcon={<SearchIcon />}
                onChange={(event) => setQuery(event.currentTarget.value)}
                placeholder="Search…"
                size="sm"
                value={query}
              />
              <span className="bh-text-body-xs-medium text-[var(--bh-content-default)]">Status:</span>
              <TabsRoot onValueChange={setStatus} value={status}>
                <TabsList aria-label="Status" size="sm" variant="segment">
                  <TabsTrigger value="all">All</TabsTrigger>
                  <TabsTrigger value="completed">Completed</TabsTrigger>
                  <TabsTrigger value="failed">Failed</TabsTrigger>
                  <TabsTrigger value="processing">Processing</TabsTrigger>
                </TabsList>
              </TabsRoot>
              <span className="flex-1" />
              <span className="bh-text-body-xs-medium text-[var(--bh-content-default)]">Show data:</span>
              <TabsRoot onValueChange={setRange} value={range}>
                <TabsList aria-label="Show data" size="sm" variant="segment">
                  {["3D", "7D", "14D", "1M", "All"].map((value) => (
                    <TabsTrigger key={value} value={value.toLowerCase()}>
                      {value}
                    </TabsTrigger>
                  ))}
                </TabsList>
              </TabsRoot>
            </div>

            <div className="flex gap-[var(--bh-space-xl-12)] @max-3xl/block:grid @max-3xl/block:grid-cols-2 @max-sm/block:grid-cols-1">
              {counters.map((counter) => (
                <div
                  key={counter.label}
                  className="flex min-w-0 flex-1 flex-col gap-[var(--bh-space-md-8)] rounded-[var(--bh-radius-2xl-12)] border border-[var(--bh-border-default)] bg-[var(--bh-bg-default)] p-[var(--bh-space-3xl-16)]"
                >
                  <p className="m-0 bh-text-body-xs-regular text-[var(--bh-content-subtle)]">{counter.label}</p>
                  <div className="flex items-end justify-between flex-wrap gap-2">
                    <span className="bh-text-heading-sm-semibold text-[var(--bh-content-default)]">{counter.value}</span>
                    {counter.bars ? (
                      <span aria-hidden="true" className="flex h-6 items-end gap-[var(--bh-space-xxs-2)]">
                        {sparkBars.map((height, index) => (
                          <span
                            key={index}
                            className="w-[6px] rounded-[var(--bh-radius-xs-2)] bg-[var(--bh-bg-accent-amber-soft)]"
                            style={{ height }}
                          />
                        ))}
                      </span>
                    ) : (
                      <Badge badgeStyle="light" color={counter.up ? "green" : "danger"} size="sm" type="leading-icon">
                        {counter.up ? <TrendingUpIcon aria-hidden="true" /> : <TrendingDownIcon aria-hidden="true" />}
                        {counter.change}
                      </Badge>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <RecordTable
              columns={columns}
              rows={rows}
              size="sm"
              summarize={(row) => ({
                title: row.action,
                caption: row.date,
                value: <Badge badgeStyle="light" color={statusBadge[row.status].color} size="sm">{row.status}</Badge>,
                details: [["Order ID", row.order]],
                actions: row.status === "Needs approval" && (
                  <>
                    <Button size="sm" variant="secondary">Reject</Button>
                    <Button size="sm">Approve</Button>
                  </>
                ),
              })}
            />
          </div>
        </section>
      </div>
    </div>
  )
}
