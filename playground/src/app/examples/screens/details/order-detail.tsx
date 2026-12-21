import * as React from "react"
import {
  Bolt as BoltIcon,
  CheckCircle as CheckCircleIcon,
  ChevronRight as ChevronRightIcon,
  Dashboard as DashboardIcon,
  Edit as EditIcon,
  Event as EventIcon,
  Hub as HubIcon,
  InsertChart as InsertChartIcon,
  InventoryTwo as Inventory2Icon,
  KeyboardArrowDown as KeyboardArrowDownIcon,
  ListAltCheck as ListAltCheckIcon,
  LocalShipping as LocalShippingIcon,
  LocationCity as LocationCityIcon,
  LocationOn as LocationOnIcon,
  MoreHoriz as MoreHorizIcon,
  PackageTwo as Package2Icon,
  Pause as PauseIcon,
  Payments as PaymentsIcon,
  Person as PersonIcon,
  ReceiptLong as ReceiptLongIcon,
  Refresh as RefreshIcon,
  Science as ScienceIcon,
  Search as SearchIcon,
  Storefront as StorefrontIcon,
  Undo as UndoIcon,
} from "@nine-thirty-five/material-symbols-react/sharp/500"
import { Sell as SellFilledIcon } from "@nine-thirty-five/material-symbols-react/sharp/500/filled"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Divider } from "@/components/ui/divider"
import { Breadcrumbs } from "@/components/ui/expanded/Breadcrumbs"
import type { TableColumn, TableRowBase } from "@/components/ui/expanded/Table"
import { RecordTable } from "../../shared/record-table"
import { Input } from "@/components/ui/input"
import { Item, ItemActions, ItemContent, ItemDescription, ItemMedia, ItemTitle } from "@/components/ui/item"
import { Progress } from "@/components/ui/progress"
import {
  SidebarBody,
  SidebarGroup,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
} from "@/components/ui/sidebar"
import { TabsList, TabsRoot, TabsTrigger } from "@/components/ui/tabs"
import { castPortrait } from "@/lib/portraits"

import { ExampleAppShell } from "../../shared/app-shell"
import { WorkspaceSidebar } from "../../shared/workspace-sidebar"

export const meta = {
  summary:
    "One open Shopify order: fulfillment progress, five line items with totals, and the customer and order properties beside them.",
  components: [
    "Sidebar",
    "Input",
    "Breadcrumbs",
    "Button",
    "Badge",
    "Item",
    "Progress",
    "Divider",
    "Table",
    "Tabs",
    "Avatar",
  ],
}

const topItems = [
  { label: "Dashboard", icon: <DashboardIcon /> },
  { label: "Products", icon: <SellFilledIcon /> },
  { label: "Supply", icon: <LocalShippingIcon /> },
  { label: "Return", icon: <UndoIcon /> },
  { label: "Inventory", icon: <Inventory2Icon /> },
]
const salesItems = ["Orders", "Listings", "Channels", "Fulfillments", "Customers"]
const bottomItems = [
  { label: "Analytics", icon: <InsertChartIcon /> },
  { label: "Automation", icon: <BoltIcon /> },
  { label: "Integrations", icon: <HubIcon /> },
  { label: "Simulations", icon: <ScienceIcon /> },
]

function OrderSidebar() {
  return (
    <WorkspaceSidebar
      label="Banha Ops"
      searchField={
        <Input
          aria-label="Search"
          className="w-full"
          hasLabel={false}
          leadingIcon={<SearchIcon aria-hidden="true" />}
          placeholder="Search"
          size="sm"
          variant="soft"
        />
      }
    >
      <SidebarBody>
        <SidebarGroup className="py-0">
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton
                className="font-medium text-[var(--bh-content-default)]"
                icon={
                  <Avatar size="xs">
                    <AvatarFallback>Happy Mammoth</AvatarFallback>
                  </Avatar>
                }
                trailingIcon={<KeyboardArrowDownIcon />}
              >
                Happy Mammoth
              </SidebarMenuButton>
            </SidebarMenuItem>
            {topItems.map((item) => (
              <SidebarMenuItem key={item.label}>
                <SidebarMenuButton icon={item.icon}>{item.label}</SidebarMenuButton>
              </SidebarMenuItem>
            ))}
            <SidebarMenuItem>
              <SidebarMenuButton icon={<StorefrontIcon />}>Sales</SidebarMenuButton>
              <SidebarMenuSub>
                {salesItems.map((label) => (
                  <SidebarMenuItem key={label}>
                    <SidebarMenuSubButton active={label === "Orders"} className="[&_[data-slot=sidebar-menu-label]]:ps-7" showLine>
                      {label}
                    </SidebarMenuSubButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenuSub>
            </SidebarMenuItem>
            {bottomItems.map((item) => (
              <SidebarMenuItem key={item.label}>
                <SidebarMenuButton icon={item.icon}>{item.label}</SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroup>
      </SidebarBody>
    </WorkspaceSidebar>
  )
}

type LineRow = TableRowBase & { sku: string; name: string }

const lineRows: LineRow[] = [
  { id: "UK_SFSG1", sku: "UK_SFSG1", name: "Zenith Vitality Softgels" },
  { id: "UK_DSMC1", sku: "UK_DSMC1", name: "Radiant Revive Daily Capsules" },
  { id: "UK_HHC1", sku: "UK_HHC1", name: "Equilibrium Essence Elixir" },
  { id: "UK_PBC1", sku: "UK_PBC1", name: "Clarity Peak Brain Boost" },
  { id: "UK_CBR1", sku: "UK_CBR1", name: "NovaGlow Skin Renewal" },
]

const lineColumns: TableColumn<LineRow>[] = [
  {
    id: "sku",
    header: "SKU / description",
    renderCell: (row) => (
      <span className="flex items-center gap-[var(--bh-space-md-8)]">
        <Badge badgeStyle="light" color="blue" size="sm">
          {row.sku}
        </Badge>
        <span className="bh-text-body-xs-medium text-[var(--bh-content-default)]">{row.name}</span>
      </span>
    ),
    width: "fill",
  },
  { id: "qty", header: "Qty", align: "end", item: () => ({ type: "text", value: "1" }), width: 70 },
  { id: "unit", header: "Unit cost", align: "end", item: () => ({ type: "text", value: "£69.99" }), width: 110 },
  { id: "discount", header: "Discount", align: "end", item: () => ({ type: "text", value: "0%" }), width: 100 },
  {
    id: "total",
    header: "Line total",
    align: "end",
    item: () => ({ type: "text", value: "£69.99", weight: "medium" }),
    width: 110,
  },
]

const steps = [
  { icon: Inventory2Icon, done: true },
  { icon: ListAltCheckIcon, done: false },
  { icon: Package2Icon, done: false },
  { icon: LocalShippingIcon, done: false },
]

function Field({
  icon: Icon,
  label,
  children,
}: {
  icon: typeof PersonIcon
  label: string
  children: React.ReactNode
}) {
  return (
    <div className="flex flex-col gap-[var(--bh-space-xxs-2)]">
      <span className="flex items-center gap-[var(--bh-space-sm-6)]">
        <Icon aria-hidden="true" className="size-[var(--bh-space-3xl-16)] text-[var(--bh-content-muted)]" />
        <span className="bh-text-body-2xs-regular text-[var(--bh-content-subtle)]">{label}</span>
      </span>
      {children}
    </div>
  )
}

const valueClass = "bh-text-body-xs-medium text-[var(--bh-content-default)]"

function TotalRow({
  label,
  note,
  value,
  strong,
}: {
  label: string
  note?: string
  value: string
  strong?: boolean
}) {
  return (
    <div className="flex items-center gap-[var(--bh-space-md-8)]">
      <span className={`${strong ? "bh-text-body-xs-semibold" : "bh-text-body-xs-medium"} text-[var(--bh-content-default)]`}>
        {label}
      </span>
      {note && <span className="bh-text-body-xs-regular text-[var(--bh-content-subtle)]">{note}</span>}
      <span
        className={`ms-auto ${strong ? "bh-text-body-xs-semibold" : "bh-text-body-xs-regular"} text-[var(--bh-content-default)]`}
      >
        {value}
      </span>
    </div>
  )
}

export function Screen() {
  const [tab, setTab] = React.useState("details")

  return (
    <ExampleAppShell sidebar={<OrderSidebar />}>
      <div className="flex flex-1 flex-col bg-[var(--bh-bg-subtle)] py-[var(--bh-space-md-8)] pe-[var(--bh-space-md-8)]">
        <main className="flex flex-1 flex-col overflow-hidden rounded-[var(--bh-radius-2xl-12)] border border-[var(--bh-border-default)] bg-[var(--bh-bg-default)]">
          <div className="flex items-center justify-between gap-[var(--bh-space-md-8)] border-b border-[var(--bh-border-subtle)] px-[var(--bh-space-5xl-24)] py-[var(--bh-space-xl-12)] flex-wrap @max-[40rem]/block:px-4">
            <div className="flex items-center gap-[var(--bh-space-md-8)]">
              <ReceiptLongIcon aria-hidden="true" className="size-[18px] text-[var(--bh-content-subtle)]" />
              <Breadcrumbs
                items={[
                  { label: "Orders" },
                  { label: "UK#2337", current: true },
                ]}
                separator="chevron"
              />
            </div>
            <div className="flex items-center gap-[var(--bh-space-md-8)] flex-wrap">
              <Button aria-label="More actions" size="icon-sm" variant="ghost">
                <MoreHorizIcon />
              </Button>
              <Button aria-label="Refresh" size="icon-sm" variant="ghost">
                <RefreshIcon />
              </Button>
              <Button size="sm" variant="secondary">
                <UndoIcon aria-hidden="true" />
                Revert to draft
              </Button>
              <Button size="sm" variant="secondary">
                <PauseIcon aria-hidden="true" />
                Hold
              </Button>
              <Button size="sm" variant="secondary">
                <EditIcon aria-hidden="true" />
                Edit
              </Button>
            </div>
          </div>

          <div className="flex gap-[var(--bh-space-8xl-48)] px-[var(--bh-space-6xl-32)] py-[var(--bh-space-5xl-24)] @max-6xl/block:flex-col @max-6xl/block:gap-6 @max-[40rem]/block:p-4">
            <div className="flex min-w-0 flex-1 flex-col gap-[var(--bh-space-5xl-24)]">
              <div className="flex flex-col gap-[var(--bh-space-xs-4)]">
                <div className="flex items-center gap-[var(--bh-space-md-8)]">
                  <h1 className="m-0 bh-text-heading-sm-semibold text-[var(--bh-content-default)]">UK#2337</h1>
                  <Badge badgeStyle="light" color="amber" size="sm">
                    Open
                  </Badge>
                </div>
                <p className="m-0 bh-text-body-xs-regular text-[var(--bh-content-subtle)]">
                  Jun 18, 2026, 2:44 pm · UK · Shopify
                </p>
              </div>

              <section aria-label="Fulfillment" className="flex flex-col gap-[var(--bh-space-xl-12)]">
                <h2 className="m-0 bh-text-body-xs-semibold text-[var(--bh-content-default)]">Fulfillment</h2>
                <Item className="p-[var(--bh-space-none)]" size="md">
                  <ItemMedia variant="tile">
                    <ListAltCheckIcon />
                  </ItemMedia>
                  <ItemContent>
                    <ItemTitle>Address validation pending</ItemTitle>
                    <ItemDescription>1 of 3 checks complete · ETA Mar 8, 10:18 AM</ItemDescription>
                  </ItemContent>
                  <ItemActions>
                    <ChevronRightIcon aria-hidden="true" className="size-[18px] text-[var(--bh-content-subtle)]" />
                  </ItemActions>
                </Item>
                <div className="flex items-center gap-[var(--bh-space-md-8)]">
                  {steps.map((step, index) => (
                    <React.Fragment key={index}>
                      <step.icon
                        aria-hidden="true"
                        className={`size-[var(--bh-space-3xl-16)] shrink-0 ${
                          step.done ? "text-[var(--bh-content-success-default)]" : "text-[var(--bh-content-muted)]"
                        }`}
                      />
                      <div className="min-w-0 flex-1">
                        <Progress
                          aria-label={`Fulfillment step ${index + 1}`}
                          labelPosition="none"
                          size="sm"
                          tone={step.done ? "green" : "default"}
                          value={step.done ? 100 : 0}
                        />
                      </div>
                    </React.Fragment>
                  ))}
                  <CheckCircleIcon aria-hidden="true" className="size-[var(--bh-space-3xl-16)] shrink-0 text-[var(--bh-content-muted)]" />
                </div>
              </section>

              <Divider className="w-full" />

              <section aria-label="Items" className="flex flex-col gap-[var(--bh-space-md-8)]">
                <div className="flex items-center gap-[var(--bh-space-md-8)] flex-wrap">
                  <h2 className="m-0 bh-text-body-xs-semibold text-[var(--bh-content-default)]">Items</h2>
                  <Badge badgeStyle="light" color="neutral" size="sm">
                    5
                  </Badge>
                </div>
                <RecordTable
                  columns={lineColumns}
                  compact
                  framed={false}
                  rows={lineRows}
                  size="sm"
                  summarize={(row) => ({
                    title: row.name,
                    caption: row.sku,
                    value: "£69.99",
                    details: [["Quantity", 1], ["Unit cost", "£69.99"], ["Discount", "0%"]],
                  })}
                />
              </section>

              <div className="flex flex-col gap-[var(--bh-space-md-8)] px-[var(--bh-space-xl-12)]">
                <TotalRow label="Subtotal" note="5 items" value="£349.95" />
                <TotalRow label="Discounts" value="£0.00" />
                <TotalRow label="Shipping" note="UK standard shipping" value="£9.99" />
                <Divider className="w-full" />
                <TotalRow label="Order total" strong value="£359.94" />
              </div>
            </div>

            <aside aria-label="Order details" className="flex w-[300px] shrink-0 flex-col gap-[var(--bh-space-4xl-20)] @max-6xl/block:w-full">
              <TabsRoot className="self-start max-w-full" onValueChange={setTab} value={tab}>
                <TabsList aria-label="Order panels" size="sm" variant="segment">
                  <TabsTrigger value="details">Details</TabsTrigger>
                  <TabsTrigger value="timeline">Timeline</TabsTrigger>
                  <TabsTrigger value="notes">Notes</TabsTrigger>
                </TabsList>
              </TabsRoot>

              <section aria-label="Customer" className="flex flex-col gap-[var(--bh-space-3xl-16)]">
                <h2 className="m-0 bh-text-body-xs-semibold text-[var(--bh-content-default)]">Customer</h2>
                <Field icon={PersonIcon} label="Name">
                  <span className="flex items-center gap-[var(--bh-space-md-8)]">
                    <Avatar size="xs">
                      <AvatarImage alt="" src={castPortrait("Salma Nabil")} />
                    </Avatar>
                    <span className={valueClass}>Salma Tarek</span>
                  </span>
                  <span className="bh-text-body-xs-regular text-[var(--bh-content-subtle)]">salma@happymammoth.co</span>
                  <span className="bh-text-body-xs-regular text-[var(--bh-content-subtle)]">+20 100 555 0141</span>
                </Field>
                <Field icon={LocationOnIcon} label="Shipping address">
                  <span className={valueClass}>
                    Unit 2C, Viking Industrial Estate, Hudson Rd, Bedford MK41 0HR, United Kingdom
                  </span>
                </Field>
                <Field icon={ReceiptLongIcon} label="Billing address">
                  <span className={valueClass}>Same as shipping address</span>
                </Field>
              </section>

              <Divider className="w-full" />

              <section aria-label="Properties" className="flex flex-col gap-[var(--bh-space-3xl-16)]">
                <h2 className="m-0 bh-text-body-xs-semibold text-[var(--bh-content-default)]">Properties</h2>
                <Field icon={EventIcon} label="Order placed">
                  <span className={valueClass}>Mar 8, 2026</span>
                </Field>
                <Field icon={HubIcon} label="Channel">
                  <span className={valueClass}>UK · Shopify</span>
                </Field>
                <Field icon={PaymentsIcon} label="Currency">
                  <span className={valueClass}>GBP</span>
                </Field>
                <Field icon={Package2Icon} label="Partial fulfillment">
                  <span className={valueClass}>Enabled</span>
                </Field>
                <Field icon={LocationCityIcon} label="Fulfillment profile">
                  <span className={valueClass}>Milton Keynes, UK</span>
                </Field>
              </section>
            </aside>
          </div>
        </main>
      </div>
    </ExampleAppShell>
  )
}
