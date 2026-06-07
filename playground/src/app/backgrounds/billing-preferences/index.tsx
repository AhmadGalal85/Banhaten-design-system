import {
  React,
  Badge,
  Button,
  ChevronDownIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  CreditCardIcon,
  Grid2X2Icon,
  Input,
  PanelLeftIcon,
  PlusIcon,
  SearchIcon,
  UsersIcon,
  cn,
  type BackgroundImplementationProps,
} from "../shared"
import {
  BoxesIcon,
  FunnelIcon,
  MonitorIcon,
  SettingsIcon,
  ShoppingBagIcon,
  StoreIcon,
} from "lucide-react"
import "./styles.css"

type BillingCopy = {
  amount: string
  billing: string
  company: string
  currentUsage: string
  date: string
  dovetail: string
  enterprisePlan: string
  funnels: string
  hubspot: string
  invoiceDate: string
  invoiceHistory: string
  jubelio: string
  mainMenu: string
  overview: string
  paymentMethods: string
  perUser: string
  preferences: string
  quickSearch: string
  revenue: string
  settings: string
  shopify: string
  stores: string
  subtitle: string
  team: string
  title: string
  usageLimit: string
  usageProcessed: string
  woocommerce: string
}

const ltrCopy: BillingCopy = {
  amount: "Amount",
  billing: "Billing",
  company: "Company",
  currentUsage: "Current usage",
  date: "Date",
  dovetail: "Dovetail",
  enterprisePlan: "Enterprise Plan",
  funnels: "Funnels",
  hubspot: "Hubspot",
  invoiceDate: "22 September 2025",
  invoiceHistory: "Invoice history",
  jubelio: "Jubelio",
  mainMenu: "Main Menu",
  overview: "Overview",
  paymentMethods: "Payment methods",
  perUser: "$12 per user / month",
  preferences: "Preferences",
  quickSearch: "Quick search...",
  revenue: "Revenue 2025",
  settings: "Settings",
  shopify: "Shopify",
  stores: "Stores",
  subtitle: "Manage your company and billing settings",
  team: "Team",
  title: "Preferences",
  usageLimit: "The usage limit this plan is up to 30,000 orders. Overages are billed monthly.",
  usageProcessed: "10,222 of 30,000 processed",
  woocommerce: "WooCommerce",
}

const rtlCopy: BillingCopy = {
  amount: "المبلغ",
  billing: "الفوترة",
  company: "الشركة",
  currentUsage: "الاستخدام الحالي",
  date: "التاريخ",
  dovetail: "دوفتيل",
  enterprisePlan: "خطة المؤسسات",
  funnels: "مسارات التحويل",
  hubspot: "هابسبوت",
  invoiceDate: "22 سبتمبر 2025",
  invoiceHistory: "سجل الفواتير",
  jubelio: "جوبيليو",
  mainMenu: "القائمة الرئيسية",
  overview: "نظرة عامة",
  paymentMethods: "طرق الدفع",
  perUser: "$12 لكل مستخدم / شهريا",
  preferences: "التفضيلات",
  quickSearch: "بحث سريع...",
  revenue: "إيرادات 2025",
  settings: "الإعدادات",
  shopify: "شوبيفاي",
  stores: "المتاجر",
  subtitle: "إدارة إعدادات الشركة والفوترة",
  team: "الفريق",
  title: "التفضيلات",
  usageLimit: "حد الاستخدام في هذه الخطة يصل إلى 30,000 طلب. تتم محاسبة الزيادات شهريا.",
  usageProcessed: "تمت معالجة 10,222 من 30,000",
  woocommerce: "ووكومرس",
}

const sidebarGroups = [
  {
    count: null,
    titleKey: "mainMenu",
    rows: [{ icon: Grid2X2Icon, key: "overview", logo: null }],
  },
  {
    count: "2",
    titleKey: "stores",
    rows: [
      { icon: ShoppingBagIcon, key: "shopify", logo: "shopify" },
      { icon: StoreIcon, key: "woocommerce", logo: "woo" },
    ],
  },
  {
    count: "3",
    titleKey: "funnels",
    rows: [
      { icon: FunnelIcon, key: "revenue", logo: "funnel" },
      { icon: BoxesIcon, key: "hubspot", logo: "hubspot" },
      { icon: MonitorIcon, key: "jubelio", logo: "jubelio" },
    ],
  },
] satisfies Array<{
  count: string | null
  rows: Array<{
    icon: React.ElementType
    key: keyof BillingCopy
    logo: string | null
  }>
  titleKey: keyof BillingCopy
}>

const tabs = ["company", "billing", "paymentMethods", "preferences"] as const

export function BillingPreferencesBackground({
  rtl = false,
}: BackgroundImplementationProps) {
  const copy = rtl ? rtlCopy : ltrCopy

  return (
    <div
      aria-label={rtl ? "خلفية تفضيلات الفوترة" : "Billing Preferences Background"}
      className={cn("billing-preferences-canvas", rtl && "is-rtl")}
      dir={rtl ? "rtl" : "ltr"}
      role="group"
    >
      <section
        className="billing-window-shell billing-gap"
        data-gap="layout/composition pattern"
        data-gap-id="desktop-preferences-window-shell"
      >
        <BrowserToolbar />
        <div className="billing-window-body">
          <BillingSidebar copy={copy} />
          <main className="billing-main">
            <header className="billing-page-header">
              <h3>{copy.title}</h3>
              <p>{copy.subtitle}</p>
            </header>

            <nav
              aria-label={rtl ? "تبويبات التفضيلات" : "Preferences tabs"}
              className="billing-tabs billing-gap"
              data-gap="component"
              data-gap-id="settings-tabs-composition"
              data-gap-severity="approximation"
            >
              {tabs.map((tab) => (
                <span className={tab === "billing" ? "is-active" : ""} key={tab}>
                  {copy[tab]}
                </span>
              ))}
            </nav>

            <section className="billing-content-stack">
              <section
                className="billing-plan-section billing-gap"
                data-gap="component"
                data-gap-id="billing-plan-and-usage-cards"
                data-gap-severity="approximation"
              >
                <h4>{copy.billing}</h4>
                <article className="billing-plan-card">
                  <h5>{copy.enterprisePlan}</h5>
                  <p>{copy.perUser}</p>
                </article>
              </section>

              <section
                className="billing-usage-section billing-gap"
                data-gap="component"
                data-gap-id="usage-meter-composition"
                data-gap-severity="approximation"
              >
                <h4>{copy.currentUsage}</h4>
                <p>{copy.usageLimit}</p>
                <article className="billing-usage-card">
                  <span className="billing-progress-track">
                    <span className="billing-progress-value" />
                  </span>
                  <strong>{copy.usageProcessed}</strong>
                </article>
              </section>

              <section
                className="billing-invoice-section billing-gap"
                data-gap="component"
                data-gap-id="invoice-history-table"
                data-gap-severity="approximation"
              >
                <h4>{copy.invoiceHistory}</h4>
                <div className="billing-invoice-table">
                  <div className="billing-invoice-head">
                    <span>
                      {copy.date}
                      <ChevronSortIcon />
                    </span>
                    <span>{copy.amount}</span>
                  </div>
                  <div className="billing-invoice-row">
                    <span>{copy.invoiceDate}</span>
                    <strong>$144.00</strong>
                  </div>
                  <div className="billing-invoice-row">
                    <span>{rtl ? "22 أغسطس 2025" : "22 August 2025"}</span>
                    <strong>$144.00</strong>
                  </div>
                </div>
              </section>
            </section>
          </main>
        </div>
      </section>
    </div>
  )
}

export function BillingPreferencesRtlBackground() {
  return <BillingPreferencesBackground rtl />
}

function BrowserToolbar() {
  return (
    <div
      className="billing-browser-toolbar billing-gap"
      data-gap="token"
      data-gap-id="browser-chrome-density-and-elevation"
    >
      <div className="billing-window-controls" aria-hidden="true">
        <span className="billing-window-dot billing-window-dot--red" />
        <span className="billing-window-dot billing-window-dot--yellow" />
        <span className="billing-window-dot billing-window-dot--green" />
      </div>

      <button className="billing-toolbar-pill" type="button">
        <PanelLeftIcon aria-hidden="true" />
        <ChevronDownIcon aria-hidden="true" />
      </button>

      <div className="billing-history-pill" aria-hidden="true">
        <ChevronLeftIcon />
        <span />
        <ChevronRightIcon />
      </div>

      <div className="billing-address-pill" aria-hidden="true">
        <MonitorIcon />
      </div>
    </div>
  )
}

function BillingSidebar({ copy }: { copy: BillingCopy }) {
  return (
    <aside
      className="billing-sidebar billing-gap"
      data-gap="component"
      data-gap-id="workspace-sidebar-navigation"
    >
      <div className="billing-workspace-switcher">
        <BrandMark />
        <strong>{copy.dovetail}</strong>
        <ChevronDownIcon aria-hidden="true" />
        <Badge badgeStyle="light" color="neutral" number="12" showNumber>
          12
        </Badge>
        <PanelLeftIcon aria-hidden="true" />
      </div>

      <Input
        className="billing-search [--bh-input-width:100%]"
        controlClassName="billing-search-control"
        hasHelperText={false}
        hasLabel={false}
        kind="shortcut"
        leadingIcon={<SearchIcon />}
        placeholder={copy.quickSearch}
        readOnly
        shortcut="/"
        size="lg"
      />

      <div className="billing-sidebar-content">
        {sidebarGroups.map((group) => (
          <SidebarGroup
            copy={copy}
            count={group.count}
            key={group.titleKey}
            rows={group.rows}
            titleKey={group.titleKey}
          />
        ))}

        <section className="billing-sidebar-section">
          <h4>{copy.settings}</h4>
          <SidebarRow
            active
            copy={copy}
            icon={SettingsIcon}
            labelKey="preferences"
          />
          <SidebarRow copy={copy} icon={UsersIcon} labelKey="team" />
        </section>
      </div>
    </aside>
  )
}

function SidebarGroup({
  copy,
  count,
  rows,
  titleKey,
}: {
  copy: BillingCopy
  count: string | null
  rows: Array<{
    icon: React.ElementType
    key: keyof BillingCopy
    logo: string | null
  }>
  titleKey: keyof BillingCopy
}) {
  return (
    <section className="billing-sidebar-section">
      <header>
        <h4>{copy[titleKey]}</h4>
        {count ? (
          <Badge badgeStyle="light" color="neutral" number={count} showNumber>
            {count}
          </Badge>
        ) : null}
        {count ? (
          <Button
            aria-label="Add item"
            className="billing-section-add"
            size="icon-xs"
            variant="outline"
          >
            <PlusIcon />
          </Button>
        ) : null}
      </header>

      <div className="billing-sidebar-rows">
        {rows.map((row) => (
          <SidebarRow
            copy={copy}
            icon={row.icon}
            key={row.key}
            labelKey={row.key}
            logo={row.logo}
          />
        ))}
      </div>
    </section>
  )
}

function SidebarRow({
  active = false,
  copy,
  icon: Icon,
  labelKey,
  logo,
}: {
  active?: boolean
  copy: BillingCopy
  icon: React.ElementType
  labelKey: keyof BillingCopy
  logo?: string | null
}) {
  return (
    <div className={cn("billing-sidebar-row", active && "is-active")}>
      <span
        className={cn(
          "billing-row-icon",
          logo && "billing-gap",
          logo && "billing-row-icon--brand"
        )}
        data-gap={logo ? "icon asset" : undefined}
        data-gap-id={logo ? "dovetail-and-integration-glyphs" : undefined}
        data-gap-severity={logo ? "approximation" : undefined}
        data-logo={logo || undefined}
      >
        <Icon aria-hidden="true" />
      </span>
      <span>{copy[labelKey]}</span>
    </div>
  )
}

function BrandMark() {
  return (
    <span
      aria-hidden="true"
      className="billing-brand-mark billing-gap"
      data-gap="icon asset"
      data-gap-id="dovetail-and-integration-glyphs"
      data-gap-severity="approximation"
    >
      <span />
      <span />
      <span />
    </span>
  )
}

function ChevronSortIcon() {
  return (
    <span className="billing-sort-icon" aria-hidden="true">
      <ChevronDownIcon />
      <ChevronDownIcon />
    </span>
  )
}
