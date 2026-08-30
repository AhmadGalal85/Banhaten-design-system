import { SettingsIcon, TablePropertiesIcon, TriangleAlertIcon } from "lucide-react"

import { DateRangePicker } from "@/components/ui/date-picker"
import { Pagination } from "@/components/ui/pagination"
import { Select, SelectMenuItem } from "@/components/ui/select"
import { Toolbar, ToolbarButton, ToolbarSection } from "@/components/ui/toolbar"
import {
  React,
  Badge,
  Button,
  ChevronDownIcon,
  CircleDotIcon,
  Grid2X2Icon,
  HandPointerIcon,
  Input,
  MapPinIcon,
  MoreHorizontalIcon,
  PackageIcon,
  PanelLeftIcon,
  PencilLineIcon,
  PlusIcon,
  SearchIcon,
  Sidebar,
  Table,
  TruckIcon,
  cn,
  type BackgroundImplementationProps,
  type TableColumn,
  type TableRowBase,
} from "../shared"
import "./styles.css"

type ShipmentListCopy = {
  addShipment: string
  advancedFilters: string
  allOrders: string
  allShipmentStatus: string
  arrived: string
  automation: string
  brand: string
  canceled: string
  carrier: string
  carrierIntegration: string
  customTrackingPage: string
  dateRange: string
  draft: string
  expectedArrived: string
  hide: string
  inProgress: string
  main: string
  manageTable: string
  newCount: string
  order: string
  orderList: string
  pending: string
  returnRefund: string
  search: string
  settings: string
  shipment: string
  shipmentEvent: string
  shipmentId: string
  shipmentStatusFilter: string
  showing: string
  status: string
  view: string
  viewSettings: string
}

const ltrCopy: ShipmentListCopy = {
  addShipment: "Add Shipment",
  advancedFilters: "Advanced Filters",
  allOrders: "All orders",
  allShipmentStatus: "All Shipments Status",
  arrived: "Arrived",
  automation: "Automation",
  brand: "Brand",
  canceled: "Canceled",
  carrier: "Carrier",
  carrierIntegration: "Carrier Integration",
  customTrackingPage: "Custom Tracking Page",
  dateRange: "2 Feb - 14 Apr",
  draft: "Draft",
  expectedArrived: "Expected Arrived",
  hide: "Hide",
  inProgress: "In progress",
  main: "Main",
  manageTable: "Manage table",
  newCount: "New 5",
  order: "Order",
  orderList: "Order List",
  pending: "Pending",
  returnRefund: "Return & Refund",
  search: "Search",
  settings: "Settings",
  shipment: "Shipment",
  shipmentEvent: "Shipment Event",
  shipmentId: "Shipment ID",
  shipmentStatusFilter: "Shipment status filter",
  showing: "Showing 1 to 10 of 20 results",
  status: "Status",
  view: "View",
  viewSettings: "View Settings",
}

const rtlCopy: ShipmentListCopy = {
  addShipment: "إضافة شحنة",
  advancedFilters: "فلاتر متقدمة",
  allOrders: "كل الطلبات",
  allShipmentStatus: "كل حالات الشحن",
  arrived: "وصلت",
  automation: "الأتمتة",
  brand: "العلامة",
  canceled: "ملغاة",
  carrier: "شركة الشحن",
  carrierIntegration: "تكامل شركات الشحن",
  customTrackingPage: "صفحة تتبع مخصصة",
  dateRange: "2 فبراير - 14 أبريل",
  draft: "مسودة",
  expectedArrived: "الوصول المتوقع",
  hide: "إخفاء",
  inProgress: "قيد التنفيذ",
  main: "الرئيسي",
  manageTable: "إدارة الجدول",
  newCount: "5 جديد",
  order: "الطلب",
  orderList: "قائمة الطلبات",
  pending: "معلق",
  returnRefund: "الإرجاع والاسترداد",
  search: "بحث",
  settings: "الإعدادات",
  shipment: "الشحنات",
  shipmentEvent: "حدث الشحنة",
  shipmentId: "معرف الشحنة",
  shipmentStatusFilter: "تصفية حسب حالة الشحنة",
  showing: "عرض 1 إلى 10 من 20 نتيجة",
  status: "الحالة",
  view: "عرض",
  viewSettings: "عرض الإعدادات",
}

type ShipmentStatus = "inProgress" | "draft" | "arrived" | "canceled"

type ShipmentRow = TableRowBase & {
  date: string
  eventProgress: number
  muted?: boolean
  order: string
  shipmentId: string
  status: ShipmentStatus
}

const shipmentRows: ShipmentRow[] = [
  { date: "04 Feb 2024", eventProgress: 2, id: "shipment-1", order: "Order-12567", shipmentId: "SHP-5574", status: "inProgress" },
  { date: "04 Feb 2024", eventProgress: 0, id: "shipment-2", order: "Order-12567", shipmentId: "SHP-5574", status: "draft", muted: true },
  { date: "04 Feb 2024", eventProgress: 4, id: "shipment-3", order: "Order-12567", shipmentId: "SHP-5574", status: "arrived" },
  { date: "04 Feb 2024", eventProgress: 0, id: "shipment-4", order: "Order-12567", shipmentId: "SHP-5574", status: "canceled", muted: true },
  { date: "04 Feb 2024", eventProgress: 3, id: "shipment-5", order: "Order-12567", shipmentId: "SHP-5574", status: "inProgress" },
  { date: "04 Feb 2024", eventProgress: 0, id: "shipment-6", order: "Order-12567", shipmentId: "SHP-5574", status: "draft", muted: true },
  { date: "04 Feb 2024", eventProgress: 4, id: "shipment-7", order: "Order-12567", shipmentId: "SHP-5574", status: "arrived" },
  { date: "04 Feb 2024", eventProgress: 0, id: "shipment-8", order: "Order-12567", shipmentId: "SHP-5574", status: "canceled", muted: true },
  { date: "04 Feb 2024", eventProgress: 1, id: "shipment-9", order: "Order-12567", shipmentId: "SHP-5574", status: "inProgress" },
  { date: "04 Feb 2024", eventProgress: 4, id: "shipment-10", order: "Order-12567", shipmentId: "SHP-5574", status: "arrived" },
  { date: "04 Feb 2024", eventProgress: 0, id: "shipment-11", order: "Order-12567", shipmentId: "SHP-5574", status: "draft", muted: true },
  { date: "04 Feb 2024", eventProgress: 4, id: "shipment-12", order: "Order-12567", shipmentId: "SHP-5574", status: "arrived" },
]

const sidebarPrimary: Array<keyof ShipmentListCopy> = [
  "orderList",
  "shipment",
  "returnRefund",
]

const sidebarSettings: Array<keyof ShipmentListCopy> = [
  "customTrackingPage",
  "carrierIntegration",
  "automation",
]

const stepIcons = [PackageIcon, HandPointerIcon, TruckIcon, MapPinIcon]

export function ShipmentListBackground({
  rtl = false,
}: BackgroundImplementationProps) {
  const copy = rtl ? rtlCopy : ltrCopy

  return (
    <div
      aria-label={rtl ? "خلفية قائمة الشحنات" : "Shipment List Background"}
      className={cn("shipment-list-canvas", rtl && "is-rtl")}
      dir={rtl ? "rtl" : "ltr"}
      role="group"
    >
      <section
        className="shipment-list-shell shipment-list-gap"
        data-gap="layout/composition pattern"
        data-gap-id="shipment-list-workspace-shell"
      >
        <ShipmentSidebar copy={copy} />
        <main className="shipment-list-main">
          <header className="shipment-list-topbar">
            <div className="shipment-list-title-row">
              <h3>{copy.shipment}</h3>
              <MoreHorizontalIcon aria-hidden="true" />
            </div>
            <div className="shipment-list-actions">
              <Button
                className="shipment-list-settings-button"
                size="sm"
                type="button"
                variant="soft"
              >
                <SettingsIcon data-icon="inline-start" />
                {copy.viewSettings}
              </Button>
              <Button className="shipment-list-add-button" size="sm" type="button">
                <PlusIcon data-icon="inline-start" />
                {copy.addShipment}
              </Button>
            </div>
          </header>

          <nav className="shipment-list-tabs" aria-label={copy.shipment}>
            <span className="is-active">
              <PackageIcon aria-hidden="true" />
              {copy.allOrders}
            </span>
            <span>
              <TriangleAlertIcon aria-hidden="true" />
              {copy.pending}
            </span>
            <span>
              <MapPinIcon aria-hidden="true" />
              {copy.arrived}
            </span>
            <span>
              <PlusIcon aria-hidden="true" />
              {copy.view}
            </span>
          </nav>

          <ShipmentFilters copy={copy} />
          <ShipmentTable copy={copy} />
        </main>
      </section>
    </div>
  )
}

export function ShipmentListRtlBackground() {
  return <ShipmentListBackground rtl />
}

function ShipmentSidebar({ copy }: { copy: ShipmentListCopy }) {
  return (
    <Sidebar className="shipment-list-sidebar">
      <div className="shipment-list-brand">
        <span className="shipment-list-brand-icon" aria-hidden="true">
          <Grid2X2Icon />
        </span>
        <strong>Banhaten</strong>
        <PanelLeftIcon aria-hidden="true" />
      </div>

      <nav className="shipment-list-sidebar-nav" aria-label={copy.main}>
        <span className="shipment-list-sidebar-label">{copy.main}</span>
        {sidebarPrimary.map((key) => (
          <span
            className={cn(
              "shipment-list-sidebar-item",
              key === "shipment" && "is-active"
            )}
            key={key}
          >
            <span>{copy[key]}</span>
            {key === "shipment" ? (
              <span className="shipment-list-sidebar-count">{copy.newCount}</span>
            ) : null}
          </span>
        ))}
      </nav>

      <nav className="shipment-list-sidebar-nav" aria-label={copy.settings}>
        <span className="shipment-list-sidebar-label">{copy.settings}</span>
        {sidebarSettings.map((key) => (
          <span className="shipment-list-sidebar-item" key={key}>
            <span>{copy[key]}</span>
          </span>
        ))}
      </nav>
    </Sidebar>
  )
}

function ShipmentFilters({ copy }: { copy: ShipmentListCopy }) {
  return (
    <Toolbar className="shipment-list-filters" layout="split">
      <ToolbarSection className="shipment-list-filter-row" grow>
        <Input
          className="shipment-list-search-input"
          controlClassName="shipment-list-search-control"
          hasHelperText={false}
          hasInformationIcon={false}
          hasLabel={false}
          leadingIcon={<SearchIcon />}
          placeholder={copy.search}
          readOnly
          size="md"
        />
        <DateRangePicker
          className="shipment-list-date-range"
          dir={copy === rtlCopy ? "rtl" : "ltr"}
          icon={<ChevronDownIcon />}
          placeholder={copy.dateRange}
          triggerClassName="shipment-list-date-trigger"
          type="single"
        />
        <ShipmentSelect
          ariaLabel={copy.shipmentStatusFilter}
          copy={copy}
          options={[copy.allShipmentStatus, copy.inProgress, copy.arrived, copy.draft]}
          value={copy.allShipmentStatus}
          width="status"
        />
        <ShipmentSelect
          ariaLabel={copy.advancedFilters}
          copy={copy}
          options={[copy.advancedFilters, copy.carrier, copy.expectedArrived, copy.order]}
          value={copy.advancedFilters}
          width="advanced"
        />
        <a href="#background-shipment-list">{copy.hide}</a>
      </ToolbarSection>

      <ToolbarButton
        className="shipment-list-manage-button"
        size="sm"
        type="button"
        variant="outline"
      >
        <TablePropertiesIcon data-icon="inline-start" />
        {copy.manageTable}
      </ToolbarButton>
    </Toolbar>
  )
}

function ShipmentSelect({
  ariaLabel,
  copy,
  options,
  value,
  width,
}: {
  ariaLabel: string
  copy: ShipmentListCopy
  options: string[]
  value: string
  width: "advanced" | "status"
}) {
  return (
    <Select
      aria-label={ariaLabel}
      className={cn("shipment-list-select", `shipment-list-select--${width}`)}
      dir={copy === rtlCopy ? "rtl" : "ltr"}
      hasLeadingIcon={false}
      hasLabel={false}
      hasTrailingIcon={false}
      size="md"
      triggerClassName="shipment-list-select-trigger"
      value={value}
    >
      {options.map((option, index) => (
        <SelectMenuItem
          key={option}
          label={option}
          media={false}
          selected={index === 0}
        />
      ))}
    </Select>
  )
}

function ShipmentTable({ copy }: { copy: ShipmentListCopy }) {
  const columns: TableColumn<ShipmentRow>[] = [
    {
      header: copy.shipmentId,
      id: "shipmentId",
      renderCell: (row) => <span className="shipment-list-id">{row.shipmentId}</span>,
      sortValue: (row) => row.shipmentId,
      sortable: true,
      width: 145,
    },
    {
      header: copy.shipmentEvent,
      id: "shipmentEvent",
      renderCell: (row) => (
        <ShipmentEventTrack muted={row.muted} progress={row.eventProgress} />
      ),
      sortValue: (row) => row.eventProgress,
      sortable: true,
      width: 280,
    },
    {
      header: copy.status,
      id: "status",
      renderCell: (row) => <ShipmentStatusBadge copy={copy} status={row.status} />,
      sortValue: (row) => row.status,
      sortable: true,
      width: 138,
    },
    {
      header: copy.expectedArrived,
      id: "expectedArrived",
      renderCell: (row) => (
        <span className="shipment-list-date">
          {copy === rtlCopy ? "04 ÙØ¨Ø±Ø§ÙŠØ± 2024" : row.date}
        </span>
      ),
      sortValue: (row) => row.date,
      sortable: true,
      width: 180,
    },
    {
      header: copy.order,
      id: "order",
      renderCell: (row) => <strong className="shipment-list-order">{row.order}</strong>,
      sortValue: (row) => row.order,
      sortable: true,
      width: 145,
    },
    {
      header: copy.carrier,
      id: "carrier",
      renderCell: () => <CarrierBadge copy={copy} />,
      sortValue: () => copy.brand,
      sortable: true,
      width: 142,
    },
    {
      id: "actions",
      kind: "actions",
      renderCell: () => (
        <Button
          aria-label="Shipment actions"
          className="shipment-list-menu-button"
          size="icon-sm"
          type="button"
          variant="ghost"
        >
          <MoreHorizontalIcon />
        </Button>
      ),
      width: 32,
    },
  ]

  return (
    <section
      className="shipment-list-table-shell"
      aria-label={copy.shipment}
    >
      <Table
        columns={columns}
        dir={copy === rtlCopy ? "rtl" : "ltr"}
        rows={shipmentRows}
        size="sm"
      />
      <footer className="shipment-list-pagination">
        <Pagination
          className="shipment-list-pagination-control"
          caption={copy.showing}
          dir={copy === rtlCopy ? "rtl" : "ltr"}
          page={2}
          pages={[1, 2, 3, 4, "ellipsis", 10]}
          type="numeric"
          variant="soft"
        />
      </footer>
    </section>
  )
}

function ShipmentEventTrack({
  muted = false,
  progress,
}: {
  muted?: boolean
  progress: number
}) {
  return (
    <div className="shipment-list-event-track" aria-hidden="true">
      {stepIcons.map((Icon, index) => {
        const active = !muted && index < progress
        const nextActive = !muted && index + 1 < progress

        return (
          <React.Fragment key={index}>
            <span
              className={cn(
                "shipment-list-event-node",
                active && "is-active",
                muted && "is-muted"
              )}
            >
              <Icon />
            </span>
            {index < stepIcons.length - 1 ? (
              <span
                className={cn(
                  "shipment-list-event-line",
                  nextActive && "is-active",
                  muted && "is-muted"
                )}
              />
            ) : null}
          </React.Fragment>
        )
      })}
    </div>
  )
}

function ShipmentStatusBadge({
  copy,
  status,
}: {
  copy: ShipmentListCopy
  status: ShipmentStatus
}) {
  const meta = {
    arrived: {
      color: "green" as const,
      icon: <MapPinIcon aria-hidden="true" />,
      label: copy.arrived,
    },
    canceled: {
      color: "danger" as const,
      icon: <CircleDotIcon aria-hidden="true" />,
      label: copy.canceled,
    },
    draft: {
      color: "neutral" as const,
      icon: <PencilLineIcon aria-hidden="true" />,
      label: copy.draft,
    },
    inProgress: {
      color: "blue" as const,
      icon: <CircleDotIcon aria-hidden="true" />,
      label: copy.inProgress,
    },
  }[status]

  return (
    <Badge
      badgeStyle="light"
      className="shipment-list-status"
      color={meta.color}
      size="sm"
      type="leading-icon"
    >
      {meta.icon}
      {meta.label}
    </Badge>
  )
}

function CarrierBadge({ copy }: { copy: ShipmentListCopy }) {
  return (
    <span
      className="shipment-list-carrier-badge shipment-list-gap"
      data-gap="icon asset"
      data-gap-id="shipment-carrier-brand-mark"
      data-gap-severity="approximation"
    >
      <span className="shipment-list-carrier-mark" aria-hidden="true" />
      <span>{copy.brand}</span>
    </span>
  )
}
