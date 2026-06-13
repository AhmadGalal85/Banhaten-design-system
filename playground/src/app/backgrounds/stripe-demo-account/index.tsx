import { SettingsIcon } from "lucide-react"

import {
  React,
  BarChart3Icon,
  Button,
  CreditCardIcon,
  DollarSignIcon,
  InfoIcon,
  Input,
  LayersIcon,
  LayoutDashboardIcon,
  LinkIcon,
  ListIcon,
  MoreHorizontalIcon,
  PlusIcon,
  SearchIcon,
  cn,
  type BackgroundImplementationProps,
} from "../shared"
import "./styles.css"

type StripeDemoCopy = {
  account: string
  accounts: string
  card: string
  cards: string
  connections: string
  createMetric: string
  dashboard: string
  help: string
  insights: string
  invoices: string
  metricName: string
  metrics: string
  metricsDescription: string
  paidOut: string
  payees: string
  payouts: string
  returns: string
  sales: string
  search: string
  settings: string
  spend: string
  spendGroups: string
  subscription: string
  test: string
  totalSale: string
  totalSpend: string
  transactions: string
  type: string
  user: string
}

const ltrCopy: StripeDemoCopy = {
  account: "Stripe Demo Account",
  accounts: "Accounts",
  card: "Card",
  cards: "Cards",
  connections: "Connections",
  createMetric: "Create metric",
  dashboard: "Dashboard",
  help: "Help",
  insights: "Insights",
  invoices: "Invoices",
  metricName: "Name",
  metrics: "Metrics",
  metricsDescription:
    "Ruby metrics help keep track of important KPIs or data points for your business",
  paidOut: "Paid out",
  payees: "Payees",
  payouts: "Payouts",
  returns: "Returns",
  sales: "Sales",
  search: "Search...",
  settings: "Settings",
  spend: "Spend",
  spendGroups: "Spend groups",
  subscription: "Subscription",
  test: "Test",
  totalSale: "Total Sale",
  totalSpend: "Total Spend",
  transactions: "Transactions",
  type: "Type",
  user: "Username",
}

const rtlCopy: StripeDemoCopy = {
  account: "حساب Stripe التجريبي",
  accounts: "الحسابات",
  card: "بطاقة",
  cards: "البطاقات",
  connections: "الاتصالات",
  createMetric: "إنشاء مقياس",
  dashboard: "لوحة التحكم",
  help: "المساعدة",
  insights: "الرؤى",
  invoices: "الفواتير",
  metricName: "الاسم",
  metrics: "المقاييس",
  metricsDescription:
    "تساعد مقاييس Ruby على تتبع مؤشرات الأداء المهمة أو نقاط البيانات لنشاطك",
  paidOut: "المدفوع",
  payees: "المستفيدون",
  payouts: "الدفعات",
  returns: "المرتجعات",
  sales: "المبيعات",
  search: "بحث...",
  settings: "الإعدادات",
  spend: "الإنفاق",
  spendGroups: "مجموعات الإنفاق",
  subscription: "الاشتراك",
  test: "اختبار",
  totalSale: "إجمالي المبيعات",
  totalSpend: "إجمالي الإنفاق",
  transactions: "المعاملات",
  type: "النوع",
  user: "اسم المستخدم",
}

const statValues = ["$3,245", "$3,245", "$3,245", "$0.00"]

const sidebarRows = [
  { icon: LayoutDashboardIcon, key: "dashboard", active: true },
  { icon: BarChart3Icon, key: "accounts" },
  { icon: CreditCardIcon, key: "cards" },
  { icon: DollarSignIcon, key: "transactions" },
  { icon: LayersIcon, key: "spendGroups" },
  { icon: BarChart3Icon, key: "insights" },
  { icon: ListIcon, key: "payees" },
  { icon: ListIcon, key: "invoices" },
  { icon: LinkIcon, key: "connections" },
] satisfies Array<{
  active?: boolean
  icon: React.ElementType
  key: keyof StripeDemoCopy
}>

const metricCards = [
  { initial: "C", key: "Customer Expenses", labelAr: "مصروفات العملاء" },
  { initial: "S", key: "Subscription", labelAr: "الاشتراك" },
  { initial: "T", key: "Test", labelAr: "اختبار" },
]

const salesRows = [
  { amount: "$170", fees: "$0", id: "HJ736JDYRHF7" },
  { amount: "$2,343", fees: "$10", id: "34GR553DYU5" },
  { amount: "$234", fees: "$0", id: "46GH453FHUT" },
  { amount: "$234", fees: "$0", id: "4535WTWEH34" },
]

const dateText = "Nov 02, 2023, 3:30 PM"

export function StripeDemoAccountBackground({
  rtl = false,
}: BackgroundImplementationProps) {
  const copy = rtl ? rtlCopy : ltrCopy

  return (
    <div
      aria-label={rtl ? "خلفية حساب Stripe التجريبي" : "Stripe Demo Account Background"}
      className={cn("stripe-demo-canvas", rtl && "is-rtl")}
      dir={rtl ? "rtl" : "ltr"}
      role="group"
    >
      <section
        className="stripe-demo-shell stripe-demo-gap"
        data-gap="layout/composition pattern"
        data-gap-id="payments-dashboard-shell"
      >
        <StripeSidebar copy={copy} />
        <main className="stripe-main">
          <header className="stripe-title-row">
            <span
              aria-hidden="true"
              className="stripe-brand-dot stripe-demo-gap"
              data-gap="icon asset"
              data-gap-id="stripe-brand-and-avatar-assets"
              data-gap-severity="approximation"
            >
              S
            </span>
            <h3>{copy.account}</h3>
          </header>

          <section
            aria-label="Account summary"
            className="stripe-stat-grid stripe-demo-gap"
            data-gap="component"
            data-gap-id="summary-kpi-cards"
            data-gap-severity="approximation"
          >
            {[copy.totalSale, copy.totalSpend, copy.paidOut, copy.returns].map(
              (label, index) => (
                <article className="stripe-stat-card" key={label}>
                  <p>{label}</p>
                  <strong>{statValues[index]}</strong>
                </article>
              )
            )}
          </section>

          <section className="stripe-metrics-heading">
            <div>
              <h3>{copy.metrics}</h3>
              <p>{copy.metricsDescription}</p>
            </div>
            <Button className="stripe-create-button" size="sm" type="button">
              <PlusIcon data-icon="inline-start" />
              {copy.createMetric}
            </Button>
          </section>

          <section
            aria-label={copy.metrics}
            className="stripe-metric-grid stripe-demo-gap"
            data-gap="component"
            data-gap-id="metric-table-cards"
            data-gap-severity="approximation"
          >
            {metricCards.map((card) => (
              <MetricCard
                copy={copy}
                initial={card.initial}
                key={card.key}
                title={rtl ? card.labelAr : card.key}
              />
            ))}
          </section>

          <section
            className="stripe-sales-area stripe-demo-gap"
            data-gap="component"
            data-gap-id="sales-tabs-and-table"
            data-gap-severity="approximation"
          >
            <nav aria-label="Sales data views" className="stripe-tabs">
              <span className="is-active">{copy.sales}</span>
              <span>{copy.payouts}</span>
            </nav>
            <SalesTable rtl={rtl} />
          </section>
        </main>
      </section>
    </div>
  )
}

export function StripeDemoAccountRtlBackground() {
  return <StripeDemoAccountBackground rtl />
}

function StripeSidebar({ copy }: { copy: StripeDemoCopy }) {
  return (
    <aside
      className="stripe-sidebar stripe-demo-gap"
      data-gap="component"
      data-gap-id="payments-sidebar-navigation"
    >
      <div className="stripe-profile-card">
        <span
          aria-hidden="true"
          className="stripe-user-photo stripe-demo-gap"
          data-gap="image asset"
          data-gap-id="stripe-brand-and-avatar-assets"
          data-gap-severity="approximation"
        />
        <div>
          <strong>{copy.user}</strong>
          <span>user@example.com</span>
        </div>
        <span className="stripe-sort-indicator" aria-hidden="true" />
      </div>

      <Input
        className="stripe-search [--bh-input-width:100%]"
        controlClassName="stripe-search-control"
        hasHelperText={false}
        hasInformationIcon={false}
        hasLabel={false}
        kind="shortcut"
        leadingIcon={<SearchIcon />}
        placeholder={copy.search}
        readOnly
        shortcut="/"
        size="md"
      />

      <nav className="stripe-sidebar-nav" aria-label="Stripe demo navigation">
        {sidebarRows.map(({ active, icon: Icon, key }) => (
          <span className={cn("stripe-nav-row", active && "is-active")} key={key}>
            <Icon aria-hidden="true" />
            <span>{copy[key]}</span>
          </span>
        ))}
      </nav>

      <div className="stripe-sidebar-footer">
        <span className="stripe-nav-row">
          <InfoIcon aria-hidden="true" />
          <span>{copy.help}</span>
        </span>
        <span className="stripe-nav-row">
          <SettingsIcon aria-hidden="true" />
          <span>{copy.settings}</span>
        </span>
      </div>
    </aside>
  )
}

function MetricCard({
  copy,
  initial,
  title,
}: {
  copy: StripeDemoCopy
  initial: string
  title: string
}) {
  return (
    <article className="stripe-metric-card">
      <header>
        <span className="stripe-metric-avatar" aria-hidden="true">
          {initial}
        </span>
        <h4>{title}</h4>
        <Button
          aria-label="Metric actions"
          className="stripe-menu-button"
          size="icon-sm"
          type="button"
          variant="outline"
        >
          <MoreHorizontalIcon />
        </Button>
      </header>

      <div className="stripe-metric-total">
        <span>{copy.totalSpend}</span>
        <strong>$3,243</strong>
      </div>

      <div className="stripe-mini-table">
        <div className="stripe-mini-head">
          <span>{copy.type}</span>
          <span>{copy.metricName}</span>
          <span>{copy.spend}</span>
        </div>
        {Array.from({ length: 3 }).map((_, index) => (
          <div className="stripe-mini-row" key={index}>
            <span>{copy.card}</span>
            <span>Expense 2</span>
            <span>$180</span>
          </div>
        ))}
      </div>
    </article>
  )
}

function SalesTable({ rtl }: { rtl: boolean }) {
  return (
    <div className="stripe-sales-table">
      <div className="stripe-sales-head">
        <span>{rtl ? "رقم الطلب" : "OrderId"}</span>
        <span>{rtl ? "التاريخ" : "Date"}</span>
        <span>{rtl ? "المبلغ" : "Amount"}</span>
        <span>{rtl ? "الرسوم" : "Frees"}</span>
      </div>
      {salesRows.map((row) => (
        <div className="stripe-sales-row" key={row.id}>
          <span>{row.id}</span>
          <span>{rtl ? "02 نوفمبر 2023، 3:30 م" : dateText}</span>
          <span>{row.amount}</span>
          <span>{row.fees}</span>
        </div>
      ))}
    </div>
  )
}
