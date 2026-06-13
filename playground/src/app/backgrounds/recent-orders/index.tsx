import { DownloadIcon } from "lucide-react"

import {
  React,
  Avatar,
  AvatarFallback,
  Badge,
  Button,
  ButtonGroup,
  ButtonGroupItem,
  CreditCardIcon,
  FilterIcon,
  Grid2X2Icon,
  Input,
  MoreHorizontalIcon,
  PlusIcon,
  SearchIcon,
  TruckIcon,
  cn,
  type BackgroundImplementationProps,
} from "../shared"
import "./styles.css"

type RecentOrdersCopy = {
  amount: string
  billingInformation: string
  createOrder: string
  customer: string
  customerInformation: string
  customers: string
  date: string
  dateValue: string
  declined: string
  dashboard: string
  details: string
  email: string
  export: string
  filter: string
  fulfilled: string
  intro: string
  month: string
  orderDate: string
  orderId: string
  orderTitle: string
  orders: string
  ordersDescription: string
  paymentInformation: string
  phone: string
  products: string
  refund: string
  sale: string
  sameBilling: string
  search: string
  settings: string
  shipping: string
  shippingInformation: string
  status: string
  statMonth: string
  statWeek: string
  subtotal: string
  tableTitle: string
  tax: string
  total: string
  trackOrder: string
  type: string
  visa: string
  week: string
  year: string
}

type OrderRow = {
  amount: string
  customer: string
  date: string
  email: string
  status: "declined" | "fulfilled"
  type: "refund" | "sale"
}

const ltrCopy: RecentOrdersCopy = {
  amount: "Amount",
  billingInformation: "Billing information",
  createOrder: "Create new order",
  customer: "Customer",
  customerInformation: "Customer information",
  customers: "Customers",
  date: "Date",
  dateValue: "2023-06-23",
  declined: "Declined",
  dashboard: "Dashboard",
  details: "Order Details",
  email: "Email",
  export: "Export",
  filter: "Filter",
  fulfilled: "Fulfilled",
  intro:
    "Introducing Our Dynamic Orders Dashboard for Seamless Management and Insightful Analysis.",
  month: "Month",
  orderDate: "Date: November 23, 2023",
  orderId: "Order ID: Oe31b70H",
  orderTitle: "Your orders",
  orders: "Orders",
  ordersDescription: "Recent orders for your store",
  paymentInformation: "Payment information",
  phone: "Phone",
  products: "Products",
  refund: "Refund",
  sale: "Sale",
  sameBilling: "Same as shipping address",
  search: "Search",
  settings: "Settings",
  shipping: "Shipping",
  shippingInformation: "Shipping information",
  status: "Status",
  statMonth: "+10% from last month",
  statWeek: "+25% from last week",
  subtotal: "Subtotal",
  tableTitle: "Recent orders",
  tax: "Tax",
  total: "Total",
  trackOrder: "Track order",
  type: "Type",
  visa: "Visa",
  week: "Week",
  year: "Year",
}

const rtlCopy: RecentOrdersCopy = {
  amount: "المبلغ",
  billingInformation: "معلومات الفوترة",
  createOrder: "إنشاء طلب جديد",
  customer: "العميل",
  customerInformation: "معلومات العميل",
  customers: "العملاء",
  date: "التاريخ",
  dateValue: "2023-06-23",
  declined: "مرفوض",
  dashboard: "لوحة التحكم",
  details: "تفاصيل الطلب",
  email: "البريد الإلكتروني",
  export: "تصدير",
  filter: "تصفية",
  fulfilled: "منفذ",
  intro: "لوحة طلبات ديناميكية لإدارة سلسة وتحليل واضح.",
  month: "شهر",
  orderDate: "التاريخ: 23 نوفمبر 2023",
  orderId: "معرف الطلب: Oe31b70H",
  orderTitle: "طلباتك",
  orders: "الطلبات",
  ordersDescription: "الطلبات الأخيرة لمتجرك",
  paymentInformation: "معلومات الدفع",
  phone: "الهاتف",
  products: "المنتجات",
  refund: "استرداد",
  sale: "بيع",
  sameBilling: "نفس عنوان الشحن",
  search: "بحث",
  settings: "الإعدادات",
  shipping: "الشحن",
  shippingInformation: "معلومات الشحن",
  status: "الحالة",
  statMonth: "+10% عن الشهر الماضي",
  statWeek: "+25% عن الأسبوع الماضي",
  subtotal: "الإجمالي الفرعي",
  tableTitle: "الطلبات الأخيرة",
  tax: "الضريبة",
  total: "الإجمالي",
  trackOrder: "تتبع الطلب",
  type: "النوع",
  visa: "فيزا",
  week: "أسبوع",
  year: "سنة",
}

const navKeys = [
  "dashboard",
  "orders",
  "products",
  "customers",
  "settings",
] as const

const orderRows: OrderRow[] = [
  { customer: "Liam Jhonson", date: "2023-06-23", email: "liam@gmail.com", status: "fulfilled", type: "sale", amount: "$250.00" },
  { customer: "Liam Jhonson", date: "2023-06-23", email: "liam@gmail.com", status: "declined", type: "refund", amount: "$250.00" },
  { customer: "Liam Jhonson", date: "2023-06-23", email: "liam@gmail.com", status: "fulfilled", type: "sale", amount: "$250.00" },
  { customer: "Liam Jhonson", date: "2023-06-23", email: "liam@gmail.com", status: "fulfilled", type: "sale", amount: "$250.00" },
  { customer: "Liam Jhonson", date: "2023-06-23", email: "liam@gmail.com", status: "fulfilled", type: "sale", amount: "$250.00" },
  { customer: "Liam Jhonson", date: "2023-06-23", email: "liam@gmail.com", status: "declined", type: "refund", amount: "$250.00" },
  { customer: "Liam Jhonson", date: "2023-06-23", email: "liam@gmail.com", status: "fulfilled", type: "sale", amount: "$250.00" },
  { customer: "Liam Jhonson", date: "2023-06-23", email: "liam@gmail.com", status: "fulfilled", type: "sale", amount: "$250.00" },
]

const statCards = [
  { label: "This week", value: "$1,304", detailKey: "statWeek", progress: 50 },
  { label: "This week", value: "$6,304", detailKey: "statMonth", progress: 50 },
] satisfies Array<{
  detailKey: "statMonth" | "statWeek"
  label: string
  progress: number
  value: string
}>

export function RecentOrdersBackground({
  rtl = false,
}: BackgroundImplementationProps) {
  const copy = rtl ? rtlCopy : ltrCopy

  return (
    <div
      aria-label={rtl ? "خلفية الطلبات الأخيرة" : "Recent Orders Background"}
      className={cn("recent-orders-canvas", rtl && "is-rtl")}
      dir={rtl ? "rtl" : "ltr"}
      role="group"
    >
      <section
        className="recent-orders-shell recent-orders-gap"
        data-gap="layout/composition pattern"
        data-gap-id="recent-orders-workspace-shell"
      >
        <TopNavigation copy={copy} />

        <main className="recent-orders-main">
          <section className="recent-orders-content-column">
            <Breadcrumbs copy={copy} />
            <TopCards copy={copy} rtl={rtl} />
            <OrdersTable copy={copy} />
          </section>

          <OrderDetailPanel copy={copy} />
        </main>
      </section>
    </div>
  )
}

export function RecentOrdersRtlBackground() {
  return <RecentOrdersBackground rtl />
}

function TopNavigation({ copy }: { copy: RecentOrdersCopy }) {
  return (
    <header className="recent-orders-topbar">
      <span
        aria-hidden="true"
        className="recent-orders-brand-mark recent-orders-gap"
        data-gap="icon asset"
        data-gap-id="recent-orders-brand-avatar-assets"
        data-gap-severity="approximation"
      >
        <Grid2X2Icon />
      </span>

      <nav className="recent-orders-nav" aria-label={copy.dashboard}>
        {navKeys.map((key) => (
          <a
            aria-current={key === "orders" ? "page" : undefined}
            className={cn(key === "orders" && "is-active")}
            href="#background-recent-orders"
            key={key}
          >
            {copy[key]}
          </a>
        ))}
      </nav>

      <Input
        className="recent-orders-search"
        controlClassName="recent-orders-search-control"
        hasHelperText={false}
        hasInformationIcon={false}
        hasLabel={false}
        leadingIcon={<SearchIcon />}
        placeholder={copy.search}
        readOnly
        size="md"
      />

      <Avatar
        className="recent-orders-avatar recent-orders-gap"
        data-gap="image asset"
        data-gap-id="recent-orders-brand-avatar-assets"
        data-gap-severity="approximation"
        size="sm"
      >
        <AvatarFallback className="recent-orders-avatar-fallback" size="sm">
          LJ
        </AvatarFallback>
      </Avatar>
    </header>
  )
}

function Breadcrumbs({ copy }: { copy: RecentOrdersCopy }) {
  return (
    <nav className="recent-orders-breadcrumbs" aria-label={copy.tableTitle}>
      <span>{copy.dashboard}</span>
      <span aria-hidden="true">/</span>
      <span>{copy.orders}</span>
      <span aria-hidden="true">/</span>
      <strong>{copy.tableTitle}</strong>
    </nav>
  )
}

function TopCards({
  copy,
  rtl,
}: {
  copy: RecentOrdersCopy
  rtl: boolean
}) {
  return (
    <section
      className="recent-orders-card-grid recent-orders-gap"
      data-gap="component"
      data-gap-id="orders-dashboard-stat-cards"
      data-gap-severity="approximation"
    >
      <article className="recent-orders-intro-card">
        <h3>{copy.orderTitle}</h3>
        <p>{copy.intro}</p>
        <Button className="recent-orders-create-button" size="sm" type="button">
          <PlusIcon data-icon="inline-start" />
          {copy.createOrder}
        </Button>
      </article>

      {statCards.map((stat) => (
        <article className="recent-orders-stat-card" key={stat.value}>
          <p>{rtl ? "هذا الأسبوع" : stat.label}</p>
          <strong>{stat.value}</strong>
          <span>{copy[stat.detailKey]}</span>
          <span className="recent-orders-progress" aria-hidden="true">
            <span style={{ inlineSize: `${stat.progress}%` }} />
          </span>
        </article>
      ))}
    </section>
  )
}

function OrdersTable({ copy }: { copy: RecentOrdersCopy }) {
  return (
    <section className="recent-orders-table-section">
      <div className="recent-orders-controls">
        <ButtonGroup
          aria-label="Order period"
          className="recent-orders-period-tabs"
          size="sm"
        >
          {[copy.week, copy.month, copy.year].map((label, index) => (
            <ButtonGroupItem
              aria-pressed={index === 0}
              key={label}
              onMouseDown={(event) => event.preventDefault()}
            >
              {label}
            </ButtonGroupItem>
          ))}
        </ButtonGroup>

        <div className="recent-orders-action-buttons">
          <Button size="sm" type="button" variant="outline">
            <FilterIcon data-icon="inline-start" />
            {copy.filter}
          </Button>
          <Button size="sm" type="button" variant="outline">
            <DownloadIcon data-icon="inline-start" />
            {copy.export}
          </Button>
        </div>
      </div>

      <article
        className="recent-orders-table-card recent-orders-gap"
        data-gap="component"
        data-gap-id="orders-table-region"
        data-gap-severity="approximation"
      >
        <header>
          <h3>{copy.orders}</h3>
          <p>{copy.ordersDescription}</p>
        </header>

        <div className="recent-orders-table" role="table">
          <div className="recent-orders-table-head" role="row">
            <span role="columnheader">{copy.customer}</span>
            <span role="columnheader">{copy.type}</span>
            <span role="columnheader">{copy.status}</span>
            <span role="columnheader">{copy.date}</span>
            <span role="columnheader">{copy.amount}</span>
          </div>

          {orderRows.map((row, index) => (
            <div className="recent-orders-table-row" role="row" key={index}>
              <span className="recent-orders-customer-cell" role="cell">
                <strong>{row.customer}</strong>
                <small>{row.email}</small>
              </span>
              <span role="cell">{row.type === "refund" ? copy.refund : copy.sale}</span>
              <span role="cell">
                <Badge
                  badgeStyle="light"
                  color={row.status === "fulfilled" ? "neutral" : "danger"}
                  size="sm"
                >
                  {row.status === "fulfilled" ? copy.fulfilled : copy.declined}
                </Badge>
              </span>
              <span role="cell">{copy.dateValue}</span>
              <span role="cell">{row.amount}</span>
            </div>
          ))}
        </div>
      </article>
    </section>
  )
}

function OrderDetailPanel({ copy }: { copy: RecentOrdersCopy }) {
  return (
    <aside
      className="recent-orders-detail-panel recent-orders-gap"
      data-gap="component"
      data-gap-id="order-detail-panel"
    >
      <header className="recent-orders-detail-header">
        <div>
          <h3>{copy.orderId}</h3>
          <p>{copy.orderDate}</p>
        </div>
        <div className="recent-orders-detail-actions">
          <Button className="recent-orders-track-button" size="sm" type="button">
            <TruckIcon data-icon="inline-start" />
            {copy.trackOrder}
          </Button>
          <Button
            aria-label="Order actions"
            className="recent-orders-more-button"
            size="icon-sm"
            type="button"
            variant="outline"
          >
            <MoreHorizontalIcon />
          </Button>
        </div>
      </header>

      <div className="recent-orders-detail-body">
        <section className="recent-orders-detail-block">
          <h4>{copy.details}</h4>
          <DetailRow label="Glimmer Lamps x 2" value="$250.00" />
          <DetailRow label="Glimmer Lamps x 2" value="$250.00" />
        </section>

        <section className="recent-orders-totals">
          <DetailRow label={copy.subtotal} value="$250.00" />
          <DetailRow label={copy.shipping} value="$250.00" />
          <DetailRow label={copy.tax} value="$250.00" />
          <DetailRow label={copy.total} strong value="$250.00" />
        </section>

        <section className="recent-orders-address-grid">
          <div>
            <h4>{copy.shippingInformation}</h4>
            <p>Liam Jhonson 1234 Main St. Anytown, CA 12345</p>
          </div>
          <div>
            <h4>{copy.billingInformation}</h4>
            <p>{copy.sameBilling}</p>
          </div>
        </section>

        <section className="recent-orders-info-list">
          <h4>{copy.customerInformation}</h4>
          <DetailRow label={copy.customer} value="Liam Jhonson" />
          <DetailRow label={copy.email} value="liam@gmail.com" />
          <DetailRow label={copy.phone} value="+1 234 567 890" />
        </section>

        <section className="recent-orders-payment">
          <h4>{copy.paymentInformation}</h4>
          <div>
            <span>
              <CreditCardIcon aria-hidden="true" />
              {copy.visa}
            </span>
            <span>*** *** *** 323</span>
          </div>
        </section>
      </div>
    </aside>
  )
}

function DetailRow({
  label,
  strong = false,
  value,
}: {
  label: string
  strong?: boolean
  value: string
}) {
  return (
    <div className={cn("recent-orders-detail-row", strong && "is-strong")}>
      <span>{label}</span>
      <span>{value}</span>
    </div>
  )
}
