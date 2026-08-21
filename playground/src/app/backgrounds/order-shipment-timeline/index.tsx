import {
  React,
  Badge,
  Button,
  CardSurface,
  CalendarIcon,
  CheckIcon,
  ChevronDownIcon,
  CircleDotIcon,
  HandPointerIcon,
  MapPinIcon,
  MoreHorizontalIcon,
  PackageIcon,
  PencilLineIcon,
  SendIcon,
  Table,
  Tag,
  Textarea,
  TruckIcon,
  Avatar,
  AvatarFallback,
  cn,
  type OrderLineRow,
  type TableColumn,
} from "../shared"
import "./styles.css"

const orderLineColumns: TableColumn<OrderLineRow>[] = [
  {
    id: "item",
    header: "",
    minWidth: 300,
    renderCell: (row) => (
      <span className="shipment-table-item-name">{row.item}</span>
    ),
    width: "fill",
  },
  {
    align: "center",
    id: "qty",
    header: "Qty",
    minWidth: 88,
    renderCell: (row) => row.qty,
  },
  {
    align: "end",
    id: "unit-price",
    header: "Unit Price",
    minWidth: 132,
    renderCell: (row) => row.unitPrice,
  },
  {
    align: "end",
    id: "discount",
    header: "Discount",
    minWidth: 120,
    renderCell: (row) => row.discount,
  },
  {
    align: "end",
    id: "line-total",
    header: "Line Total",
    minWidth: 132,
    renderCell: (row) => row.lineTotal,
  },
]

const orderLineRows: OrderLineRow[] = [
  {
    id: "banisher-health-supplement",
    discount: "0%",
    item: "Banisher Health Supplement",
    lineTotal: "£69.99",
    qty: "1",
    unitPrice: "£69.99",
  },
]

export function OrderShipmentTimelineBackgroundDetailed() {
  return (
    <div
      aria-label="Order Shipment Timeline Background"
      className="shipment-background-canvas"
      role="group"
    >
      <div
        aria-hidden="true"
        className="shipment-soft-fade shipment-soft-fade--top shipment-missing"
        data-gap-id="soft-viewport-fade"
      />
      <div
        aria-hidden="true"
        className="shipment-soft-fade shipment-soft-fade--bottom shipment-missing"
        data-gap-id="soft-viewport-fade"
      />
      <span
        aria-hidden="true"
        className="shipment-token-marker shipment-missing"
      />

      <section
        className="shipment-shell shipment-missing"
        data-gap-id="cropped-order-workspace-shell"
      >
        <header className="shipment-toolbar">
          <Badge badgeStyle="light" color="golden" size="lg">
            Open
          </Badge>
          <div className="shipment-toolbar-actions">
            <Button size="sm" variant="outline">
              <HandPointerIcon data-icon="inline-start" />
              Hold
            </Button>
            <Button size="sm" variant="outline">
              <PencilLineIcon data-icon="inline-start" />
              Edit
            </Button>
            <Button
              aria-label="More order actions"
              size="icon-sm"
              variant="outline"
            >
              <MoreHorizontalIcon />
            </Button>
          </div>
        </header>

        <div className="shipment-layout">
          <div className="shipment-order-column">
            <OrderSummaryPanel />
            <ShippingPanel />
            <FulfillmentPanel />
          </div>
          <ShipmentTimelinePanel />
        </div>
      </section>
    </div>
  )
}

function OrderSummaryPanel() {
  return (
    <article
      className="shipment-panel shipment-panel--order shipment-missing"
    >
      <PanelChevron />
      <div className="shipment-order-table">
        <Table columns={orderLineColumns} rows={orderLineRows} size="sm" />
      </div>
      <div className="shipment-totals">
        <ShipmentTotalRow label="Subtotal" value="£69.99" />
        <ShipmentTotalRow label="Discounts" value="£0.00" />
        <ShipmentTotalRow label="UK - Static - Royal Mail" value="£0.00" />
        <ShipmentTotalRow emphasized label="Order Total" value="£69.99" />
      </div>
    </article>
  )
}

function ShipmentTotalRow({
  emphasized = false,
  label,
  value,
}: {
  emphasized?: boolean
  label: string
  value: string
}) {
  return (
    <div
      className={cn(
        "shipment-total-row",
        emphasized && "shipment-total-row--emphasized"
      )}
    >
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  )
}

function ShippingPanel() {
  return (
    <article
      className="shipment-panel shipment-panel--shipping shipment-missing"
    >
      <PanelChevron />
      <div>
        <h3>Royal Mail</h3>
        <p>
          <span>Special Shipping</span>
          <span aria-hidden="true">·</span>
          <Tag icon={<TruckIcon />} size="md" type="icon">
            Service: Standard
          </Tag>
        </p>
      </div>
    </article>
  )
}

function FulfillmentPanel() {
  return (
    <article
      className="shipment-panel shipment-panel--fulfillment shipment-missing"
    >
      <PanelChevron />
      <div className="shipment-fulfillment-meta">
        <div>
          <span>Shipment Status</span>
          <Badge badgeStyle="light" color="golden">
            Waiting
          </Badge>
        </div>
        <div>
          <span>Fulfillment Location</span>
          <strong>
            <MapPinIcon aria-hidden="true" />
            Milton Keynes, UK
          </strong>
        </div>
        <div>
          <span>Fulfillment Service</span>
          <strong>
            <PackageIcon aria-hidden="true" />
            Standard
          </strong>
        </div>
        <div>
          <span>Date Shipped</span>
          <strong>
            <CalendarIcon aria-hidden="true" />
            Mar 10, 2026
          </strong>
        </div>
      </div>
      <div className="shipment-fulfillment-details">
        <div>
          <span>Shipment Method</span>
          <strong>-</strong>
        </div>
        <div>
          <span>Carrier Tracking</span>
          <strong>-</strong>
        </div>
        <div>
          <span>Estimated Delivery</span>
          <strong>-</strong>
        </div>
        <div
          aria-label="Missing shipment document preview asset"
          className="shipment-document-preview shipment-missing"
          data-gap-id="document-preview"
        />
      </div>
    </article>
  )
}

function PanelChevron() {
  return (
    <span aria-hidden="true" className="shipment-panel-chevron">
      <ChevronDownIcon />
    </span>
  )
}

function ShipmentTimelinePanel() {
  return (
    <aside className="shipment-timeline-panel">
      <h3>Timeline</h3>
      <div className="shipment-selector-row">
        <Button
          aria-pressed="true"
          className="shipment-selector-card shipment-missing"
          size="lg"
          type="button"
          variant="outline"
        >
          <strong>All</strong>
          <span>2 shipments</span>
        </Button>
        <Button
          className="shipment-selector-card shipment-missing"
          size="lg"
          type="button"
          variant="outline"
        >
          <strong>Shipment 1</strong>
          <span>Est. dispatch: Today</span>
        </Button>
        <Button
          className="shipment-selector-card shipment-missing"
          size="lg"
          type="button"
          variant="outline"
        >
          <strong>Shipment 2</strong>
          <span>Est. dispatch: Tomorrow</span>
        </Button>
      </div>

      <CardSurface className="shipment-note-shell">
        <Textarea
          aria-label="Add shipment note"
          className="shipment-note-textarea-root"
          hasHelperText={false}
          hasLabel={false}
          placeholder="Add note..."
          readOnly
          rows={2}
          state="placeholder"
          textareaClassName="shipment-note-textarea"
        />
        <Button aria-label="Send note" size="icon-sm" variant="soft">
          <SendIcon />
        </Button>
      </CardSurface>

      <div
        className="shipment-timeline shipment-missing"
        data-gap-id="vertical-shipment-timeline"
      >
        <TimelineSectionLabel>IN-PROGRESS</TimelineSectionLabel>
        <TimelineEvent
          icon={<TruckIcon aria-hidden="true" />}
          tone="brand"
          time="Just now"
        >
          <div className="shipment-event-heading">
            <strong>Shipment</strong>
            <Badge badgeStyle="light" color="blue" size="lg">
              In-Progress
            </Badge>
          </div>
          <div className="shipment-event-copy">
            <span>Delivery by:</span>
            <CarrierMark />
            <strong>Royal Mail (Standard)</strong>
          </div>
          <p>Estimated dispatch: Today</p>
          <p>Estimated delivery: 2-3 business days</p>
          <NestedShipmentBlock />
        </TimelineEvent>

        <TimelineSectionLabel>COMPLETED</TimelineSectionLabel>
        <TimelineHiddenRow />
        <TimelineEvent
          icon={<CheckIcon aria-hidden="true" />}
          tone="success"
          time="Mar 10, 2026 · 10:20 am"
        >
          <div className="shipment-event-heading">
            <strong>Order created</strong>
          </div>
          <p>UK#2337 created via Shopify</p>
        </TimelineEvent>
      </div>

      <section className="shipment-customer-card" aria-label="Customer">
        <h3>Customer</h3>
        <p>
          <Avatar size="sm">
            <AvatarFallback size="sm">E</AvatarFallback>
          </Avatar>
          Elaine Fernandez
        </p>
        <p>mariana@happymammoth.co</p>
      </section>
    </aside>
  )
}

function TimelineSectionLabel({ children }: { children: React.ReactNode }) {
  return <div className="shipment-timeline-section-label">{children}</div>
}

function TimelineEvent({
  children,
  icon,
  time,
  tone,
}: {
  children: React.ReactNode
  icon: React.ReactNode
  time: string
  tone: "brand" | "success"
}) {
  return (
    <article className="shipment-timeline-event">
      <span
        aria-hidden="true"
        className={cn("shipment-timeline-node", `shipment-timeline-node--${tone}`)}
      >
        {icon}
      </span>
      <div className="shipment-event-body">{children}</div>
      <time>{time}</time>
    </article>
  )
}

function TimelineHiddenRow() {
  return (
    <div className="shipment-hidden-row">
      <span aria-hidden="true" />
      <a href="#background-order-shipment-timeline">6 items hidden</a>
    </div>
  )
}

function CarrierMark() {
  return (
    <span
      aria-label="Missing Royal Mail carrier mark"
      className="shipment-carrier-mark shipment-missing"
      data-gap-id="carrier-mark"
      role="img"
    >
      <PackageIcon aria-hidden="true" />
    </span>
  )
}

function NestedShipmentBlock() {
  return (
    <div className="shipment-nested-block">
      <div className="shipment-nested-heading">
        <TruckIcon aria-hidden="true" />
        <strong>Shipment 1</strong>
      </div>
      <ShipmentStep checked label="Carrier: Royal Mail (Standard)" muted />
      <ShipmentStep checked label="Shipping label generated" muted />
      <ShipmentStep label="Packing in progress" />
      <div className="shipment-nested-heading shipment-nested-heading--second">
        <TruckIcon aria-hidden="true" />
        <strong>Shipment 2</strong>
      </div>
    </div>
  )
}

function ShipmentStep({
  checked = false,
  label,
  muted = false,
}: {
  checked?: boolean
  label: string
  muted?: boolean
}) {
  return (
    <div className={cn("shipment-step", muted && "shipment-step--muted")}>
      <span aria-hidden="true">
        {checked ? <CheckIcon /> : <CircleDotIcon />}
      </span>
      <span>{label}</span>
    </div>
  )
}
