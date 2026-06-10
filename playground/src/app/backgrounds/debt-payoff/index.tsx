import {
  BellIcon,
  Building2Icon,
  DownloadIcon,
  FlaskConicalIcon,
  LandmarkIcon,
  MoreVerticalIcon,
} from "lucide-react"

import {
  Badge,
  BriefcaseIcon,
  Button,
  ChevronDownIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  CreditCardIcon,
  DollarSignIcon,
  Grid2X2Icon,
  Input,
  MessageCircleIcon,
  PlusIcon,
  React,
  SearchIcon,
  SparklesIcon,
  TargetIcon,
  cn,
} from "../shared"
import "./styles.css"

type DebtPayoffBackgroundProps = {
  rtl?: boolean
}

type SidebarItem = {
  badge?: string
  icon: React.ElementType
  key: string
}

type DebtRow = {
  apr: string
  balance: string
  debt: "creditCard" | "mortgage" | "personalLoan"
  minimum: string
  priority: string
  status: "target" | "planned"
}

const sidebarItems: SidebarItem[] = [
  { icon: Grid2X2Icon, key: "overview" },
  { icon: CreditCardIcon, key: "accounts" },
  { badge: "10+", icon: MessageCircleIcon, key: "messages" },
  { icon: TargetIcon, key: "goals" },
  { icon: DollarSignIcon, key: "cashFlow" },
  { icon: LandmarkIcon, key: "debtPayoff" },
  { icon: BriefcaseIcon, key: "investments" },
  { icon: FlaskConicalIcon, key: "financialLab" },
  { icon: SparklesIcon, key: "aiChat" },
]

const debtRows: DebtRow[] = [
  {
    apr: "24.99%",
    balance: "$1,839",
    debt: "creditCard",
    minimum: "$75/mo",
    priority: "1",
    status: "target",
  },
  {
    apr: "24.99%",
    balance: "$1,953",
    debt: "creditCard",
    minimum: "$80/mo",
    priority: "1",
    status: "planned",
  },
  {
    apr: "8.0%",
    balance: "$350,000",
    debt: "mortgage",
    minimum: "$2,333/mo",
    priority: "1",
    status: "planned",
  },
  {
    apr: "8.0%",
    balance: "$22,300",
    debt: "personalLoan",
    minimum: "$446/mo",
    priority: "1",
    status: "planned",
  },
]

const copy = {
  en: {
    accountSearch: "Search any debt account...",
    addDebt: "Add Debt",
    addPayment: "Add Additional Payment",
    addPlan: "Add new Plan",
    aiChat: "AI Chat",
    accounts: "Accounts",
    apr: "APR",
    avalanche: "Avalanche",
    balance: "Balance",
    basedOnPlan: "Based on your current payoff plan",
    brand: "Logoipsum",
    breadcrumb: ["Planning", "Debt Payoff", "Plan 1"],
    buildPlan:
      "Build a personalized payoff plan, compare strategies, and see the fastest path to becoming debt-free.",
    cashFlow: "Cash Flow",
    compareDescription:
      "Choose a payoff approach and see how extra payments can reduce interest and shorten your debt-free timeline.",
    compareTitle: "Compare Payoff Strategies",
    creditCard: "Credit Card",
    debt: "Debt",
    debtFreeDate: "Debt-Free Date",
    debtPayoff: "Debt Payoff",
    financialLab: "Financial Lab",
    goals: "Goals",
    import: "Import",
    interestPaid: "Interest Paid:",
    investments: "Investments",
    impactTitle: "Impact of Your Plan",
    minimumPayment: "Minimum Payment",
    minimumSpread: "Minimum Spread",
    minimumSpreadDescription:
      "Roll freed cash from dropping minimums into extra payments",
    messages: "Messages",
    mortgage: "Mortgage",
    overview: "Overview",
    payoffMethod: "Payoff Method",
    payoffStatus: "Payoff Status",
    personalLoan: "Personal Loan",
    planStatus:
      "Your current plan is projected to pay off all debts in 5 years and 10 months, with an estimated $83,274 paid in interest.",
    planned: "Planned",
    planning: "Planning",
    projectedInterest: "Projected Interest",
    priority: "Priority",
    reviewDebts: "Review the debts included in your payoff plan.",
    search: "Search anything",
    showing: "Showing",
    snowball: "Snowball",
    tableTitle: "Your Debts",
    target: "Target",
    title: "Debt Payoff",
    totalDebt: "Total Debt",
    acrossDebts: "Across 4 active debts",
    totalPayments: "Total Payments",
    track: "You're on track to be debt-free by April 2031.",
  },
  ar: {
    accountSearch: "ابحث في أي حساب دين...",
    addDebt: "إضافة دين",
    addPayment: "إضافة دفعة إضافية",
    addPlan: "إضافة خطة جديدة",
    aiChat: "مساعد الذكاء",
    accounts: "الحسابات",
    apr: "الفائدة",
    avalanche: "الأعلى فائدة",
    balance: "الرصيد",
    basedOnPlan: "بناء على خطة السداد الحالية",
    brand: "لوجويبسم",
    breadcrumb: ["التخطيط", "سداد الديون", "الخطة 1"],
    buildPlan:
      "أنشئ خطة سداد مخصصة، وقارن الاستراتيجيات، وشاهد أسرع طريق لتصبح بلا ديون.",
    cashFlow: "التدفق النقدي",
    compareDescription:
      "اختر طريقة السداد وشاهد كيف تخفض الدفعات الإضافية الفائدة وتقصر مدة الوصول إلى بلا ديون.",
    compareTitle: "مقارنة استراتيجيات السداد",
    creditCard: "بطاقة ائتمان",
    debt: "الدين",
    debtFreeDate: "تاريخ الخلو من الديون",
    debtPayoff: "سداد الديون",
    financialLab: "المعمل المالي",
    goals: "الأهداف",
    import: "استيراد",
    interestPaid: "الفائدة المدفوعة:",
    investments: "الاستثمارات",
    impactTitle: "تأثير خطتك",
    minimumPayment: "الحد الأدنى للدفع",
    minimumSpread: "توزيع الحد الأدنى",
    minimumSpreadDescription:
      "تحويل النقد المحرر من انخفاض الحدود الدنيا إلى دفعات إضافية",
    messages: "الرسائل",
    mortgage: "الرهن العقاري",
    overview: "نظرة عامة",
    payoffMethod: "طريقة السداد",
    payoffStatus: "حالة السداد",
    personalLoan: "قرض شخصي",
    planStatus:
      "الخطة الحالية متوقعة لسداد جميع الديون خلال 5 سنوات و10 أشهر، مع فائدة تقديرية قدرها $83,274.",
    planned: "مخطط",
    planning: "التخطيط",
    projectedInterest: "الفائدة المتوقعة",
    priority: "الأولوية",
    reviewDebts: "راجع الديون المضمنة في خطة السداد.",
    search: "ابحث عن أي شيء",
    showing: "عرض",
    snowball: "الأصغر رصيدا",
    tableTitle: "ديونك",
    target: "مستهدف",
    title: "سداد الديون",
    totalDebt: "إجمالي الدين",
    acrossDebts: "عبر 4 ديون نشطة",
    totalPayments: "إجمالي المدفوعات",
    track: "أنت على المسار لتصبح بلا ديون بحلول أبريل 2031.",
  },
} as const

const metricValues = [
  { key: "totalDebt", value: "$376,092", supportingKey: "acrossDebts" },
  { key: "debtFreeDate", value: "Apr 2031", supportingKey: "basedOnPlan" },
  { key: "projectedInterest", value: "$83,274", supportingKey: "basedOnPlan" },
] as const

const impactRows = [
  {
    before: "Apr 2031",
    after: "Feb 2030",
    badge: "14 months faster",
    key: "debtFreeDate",
  },
  {
    before: "$83,274",
    after: "$74,821",
    badge: "$8,453 saved",
    key: "interestPaid",
  },
  {
    before: "$459,366",
    after: "$450,913",
    badge: "14 months faster",
    key: "totalPayments",
  },
] as const

export function DebtPayoffBackground({ rtl = false }: DebtPayoffBackgroundProps) {
  const t = rtl ? copy.ar : copy.en

  return (
    <div
      aria-label={rtl ? "خلفية سداد الديون" : "Debt Payoff Background"}
      className="debt-payoff-canvas"
      data-inspection-skip="true"
      data-rtl={rtl ? "true" : "false"}
      dir={rtl ? "rtl" : "ltr"}
      role="group"
    >
      <div
        className="debt-payoff-shell debt-payoff-gap debt-payoff-gap--missing"
        data-gap="layout/composition pattern"
        data-gap-id="finance-workspace-shell"
      >
        <DebtSidebar copy={t} rtl={rtl} />
        <section className="debt-main">
          <DebtTopbar copy={t} rtl={rtl} />
          <main className="debt-content">
            <DebtPageHeader copy={t} />
            <DebtMetrics copy={t} />
            <DebtStatus copy={t} />
            <DebtTable copy={t} rtl={rtl} />
            <DebtStrategies copy={t} />
          </main>
        </section>
      </div>
    </div>
  )
}

export function DebtPayoffRtlBackground() {
  return <DebtPayoffBackground rtl />
}

function DebtSidebar({
  copy: t,
  rtl,
}: {
  copy: typeof copy.en | typeof copy.ar
  rtl: boolean
}) {
  return (
    <aside className="debt-sidebar">
      <div
        className="debt-sidebar__annotation debt-payoff-gap debt-payoff-gap--missing"
        data-gap="component"
        data-gap-id="planning-sidebar-navigation"
      >
        <header className="debt-sidebar__brand">
          <span
            className="debt-brand-mark debt-payoff-gap debt-payoff-gap--composed"
            data-gap="icon asset"
            data-gap-id="finance-brand-glyphs"
            aria-hidden="true"
          />
          <strong>{t.brand}</strong>
          <PanelToggleIcon />
        </header>

        <div className="debt-sidebar__search">
          <Input
            className="debt-sidebar-search-input"
            hasHelperText={false}
            hasInformationIcon={false}
            hasLabel={false}
            kind="shortcut"
            leadingIcon={<SearchIcon aria-hidden="true" />}
            placeholder={t.search}
            readOnly
            dir={rtl ? "rtl" : "ltr"}
            shortcut="⌘ K"
            size="md"
          />
        </div>

        <nav className="debt-sidebar__nav" aria-label={t.planning}>
          <div className="debt-sidebar__group">
            {sidebarItems.slice(0, 3).map((item) => (
              <DebtNavItem copy={t} item={item} key={item.key} />
            ))}
          </div>
          <p className="debt-sidebar__section-label">{t.planning}</p>
          <div className="debt-sidebar__group">
            {sidebarItems.slice(3).map((item) => (
              <DebtNavItem copy={t} item={item} key={item.key} />
            ))}
          </div>
        </nav>
      </div>
    </aside>
  )
}

function DebtNavItem({
  copy: t,
  item,
}: {
  copy: typeof copy.en | typeof copy.ar
  item: SidebarItem
}) {
  const Icon = item.icon
  const active = item.key === "debtPayoff"

  return (
    <a
      aria-current={active ? "page" : undefined}
      className={cn("debt-nav-item", active && "is-active")}
      href="#background-debt-payoff"
    >
      <Icon aria-hidden="true" />
      <span>{t[item.key as keyof typeof t]}</span>
      {item.badge ? <em>{item.badge}</em> : null}
    </a>
  )
}

function DebtTopbar({
  copy: t,
  rtl,
}: {
  copy: typeof copy.en | typeof copy.ar
  rtl: boolean
}) {
  const Chevron = rtl ? ChevronLeftIcon : ChevronRightIcon

  return (
    <header className="debt-topbar">
      <div className="debt-breadcrumb" aria-label={t.planning}>
        {t.breadcrumb.map((item, index) => (
          <React.Fragment key={item}>
            {index > 0 ? <Chevron aria-hidden="true" /> : null}
            <span className={index === t.breadcrumb.length - 1 ? "is-current" : ""}>
              {item}
            </span>
          </React.Fragment>
        ))}
        <ChevronDownIcon aria-hidden="true" />
      </div>
      <IconButton label="Notifications">
        <BellIcon />
      </IconButton>
    </header>
  )
}

function DebtPageHeader({ copy: t }: { copy: typeof copy.en | typeof copy.ar }) {
  return (
    <section className="debt-page-header">
      <div>
        <h1>{t.title}</h1>
        <p>{t.buildPlan}</p>
      </div>
      <div className="debt-page-actions">
        <Button className="debt-action-button" size="sm" variant="outline">
          <PlusIcon aria-hidden="true" />
          {t.addPlan}
          <ChevronDownIcon aria-hidden="true" />
        </Button>
        <Button className="debt-action-button" size="sm" variant="secondary">
          <DownloadIcon aria-hidden="true" />
          {t.import}
        </Button>
        <Button className="debt-action-button debt-action-button--primary" size="sm">
          <PlusIcon aria-hidden="true" />
          {t.addDebt}
        </Button>
      </div>
    </section>
  )
}

function DebtMetrics({ copy: t }: { copy: typeof copy.en | typeof copy.ar }) {
  return (
    <section className="debt-metrics" aria-label={t.title}>
      {metricValues.map((metric) => (
        <article className="debt-metric" key={metric.key}>
          <strong>{metric.value}</strong>
          <span>{t[metric.key]}</span>
          <p>{t[metric.supportingKey]}</p>
        </article>
      ))}
    </section>
  )
}

function DebtStatus({ copy: t }: { copy: typeof copy.en | typeof copy.ar }) {
  return (
    <section className="debt-status-callout">
      <SparklesIcon aria-hidden="true" />
      <div>
        <strong>{t.track}</strong>
        <p>{t.planStatus}</p>
      </div>
    </section>
  )
}

function DebtTable({
  copy: t,
  rtl,
}: {
  copy: typeof copy.en | typeof copy.ar
  rtl: boolean
}) {
  return (
    <section className="debt-table-section">
      <header className="debt-section-header">
        <h2>{t.tableTitle}</h2>
        <p>{t.reviewDebts}</p>
      </header>

      <Input
        className="debt-account-search"
        hasHelperText={false}
        hasInformationIcon={false}
        hasLabel={false}
        leadingIcon={<SearchIcon aria-hidden="true" />}
        placeholder={t.accountSearch}
        readOnly
        dir={rtl ? "rtl" : "ltr"}
        size="md"
      />

      <div
        className="debt-table-card debt-payoff-gap debt-payoff-gap--composed"
        data-gap="component"
        data-gap-id="debt-table-and-pagination"
      >
        <table className="debt-table">
          <thead>
            <tr>
              <th>{t.priority}</th>
              <th>{t.debt}</th>
              <th>{t.balance}</th>
              <th>{t.apr}</th>
              <th>{t.minimumPayment}</th>
              <th>{t.payoffStatus}</th>
              <th aria-label="Actions" />
            </tr>
          </thead>
          <tbody>
            {debtRows.map((row, index) => (
              <tr key={`${row.debt}-${index}`}>
                <td>{row.priority}</td>
                <td>{t[row.debt]}</td>
                <td dir="ltr">{row.balance}</td>
                <td>
                  <span className={row.apr === "24.99%" ? "is-high-apr" : "is-low-apr"}>
                    {row.apr}
                  </span>
                </td>
                <td dir="ltr">{row.minimum}</td>
                <td>
                  <DebtStatusBadge copy={t} status={row.status} />
                </td>
                <td>
                  <IconButton label="More">
                    <MoreVerticalIcon />
                  </IconButton>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <footer className="debt-table-footer">
          <span>
            {t.showing} <strong>4 of 4</strong>
            <ChevronDownIcon aria-hidden="true" />
          </span>
          <div className="debt-pagination">
            <button type="button" disabled>
              <ChevronLeftIcon aria-hidden="true" />
              Prev
            </button>
            <strong>1</strong>
            <button type="button">
              Next
              <ChevronRightIcon aria-hidden="true" />
            </button>
          </div>
        </footer>
      </div>
    </section>
  )
}

function DebtStatusBadge({
  copy: t,
  status,
}: {
  copy: typeof copy.en | typeof copy.ar
  status: DebtRow["status"]
}) {
  return (
    <Badge
      badgeStyle="outline"
      className="debt-status-badge"
      color={status === "target" ? "green" : "amber"}
    >
      {status === "target" ? t.target : t.planned}
    </Badge>
  )
}

function DebtStrategies({ copy: t }: { copy: typeof copy.en | typeof copy.ar }) {
  return (
    <section
      className="debt-strategies debt-payoff-gap debt-payoff-gap--composed"
      data-gap="component"
      data-gap-id="strategy-comparison-controls"
    >
      <div className="debt-strategy-main">
        <header className="debt-section-header">
          <h2>{t.compareTitle}</h2>
          <p>{t.compareDescription}</p>
        </header>

        <div className="debt-strategy-grid">
          <div className="debt-methods">
            <h3>
              {t.payoffMethod}
              <InfoDot />
            </h3>
            <StrategyOption
              active
              date="Apr 2031"
              interest="$83,274"
              label={t.avalanche}
              t={t}
            />
            <StrategyOption
              date="Jul 2031"
              interest="$87,112"
              label={t.snowball}
              t={t}
            />
          </div>

          <div className="debt-spread-control">
            <h3>{t.minimumSpread}</h3>
            <p>{t.minimumSpreadDescription}</p>
            <button aria-pressed="true" className="debt-switch" type="button">
              <span />
            </button>
            <Button className="debt-add-payment-button" size="sm" variant="secondary">
              <PlusIcon aria-hidden="true" />
              {t.addPayment}
            </Button>
          </div>
        </div>
      </div>

      <aside className="debt-impact-card">
        <h3>{t.impactTitle}</h3>
        <div>
          {impactRows.map((row) => (
            <article key={row.key}>
              <p>
                <span dir="ltr">{row.before}</span>
                <ChevronRightIcon aria-hidden="true" />
                <strong dir="ltr">{row.after}</strong>
                <Badge badgeStyle="light" color="green">
                  {row.badge}
                </Badge>
              </p>
              <span>{t[row.key]}</span>
            </article>
          ))}
        </div>
      </aside>
    </section>
  )
}

function StrategyOption({
  active = false,
  date,
  interest,
  label,
  t,
}: {
  active?: boolean
  date: string
  interest: string
  label: string
  t: typeof copy.en | typeof copy.ar
}) {
  return (
    <label className="debt-strategy-option">
      <span className="debt-radio" data-active={active ? "true" : "false"} />
      <span>
        <strong>
          {label}
          <InfoDot />
        </strong>
        <small>
          {t.debtFreeDate}: <span dir="ltr">{date}</span>
        </small>
        <small>
          {t.interestPaid} <span dir="ltr">{interest}</span>
        </small>
      </span>
    </label>
  )
}

function IconButton({
  children,
  label,
}: {
  children: React.ReactNode
  label: string
}) {
  return (
    <button aria-label={label} className="debt-icon-button" type="button">
      {children}
    </button>
  )
}

function InfoDot() {
  return (
    <span className="debt-info-dot" aria-hidden="true">
      i
    </span>
  )
}

function PanelToggleIcon() {
  return (
    <span className="debt-panel-toggle" aria-hidden="true">
      <Building2Icon />
    </span>
  )
}
