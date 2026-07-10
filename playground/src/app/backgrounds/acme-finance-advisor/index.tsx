import {
  ArrowDownIcon,
  ArrowUpIcon,
  AtSignIcon,
  HelpCircleIcon,
  SettingsIcon,
} from "lucide-react"

import { Card } from "@/components/ui/card"
import {
  Badge,
  Button,
  ChartLineIcon,
  ChevronDownIcon,
  ChevronRightIcon,
  ClockIcon,
  CreditCardIcon,
  Grid2X2Icon,
  LayoutDashboardIcon,
  MenuPreview,
  MenuItem,
  MenuItemIcon,
  MenuItemText,
  MenuItemTitle,
  MessageCircleIcon,
  MicIcon,
  PanelLeftIcon,
  PlusIcon,
  React,
  SendIcon,
  Textarea,
  UsersIcon,
  cn,
  type BackgroundImplementationProps,
} from "../shared"
import "./styles.css"

type MetricTone = "positive" | "negative" | "neutral"

type AcmeMetric = {
  comparison: string
  id: string
  label: string
  tone: MetricTone
  trend?: string
  value: string
}

type AcmeAction = {
  icon: React.ElementType
  label: string
}

type AcmeNavItem = {
  active?: boolean
  icon: React.ElementType
  label: string
}

type AcmeCopy = {
  account: string
  advisor: string
  buildPrompt: string
  date: string
  greeting: string
  help: string
  knowledge: string
  metrics: AcmeMetric[]
  navigation: string
  newReport: string
  overview: string
  reportActions: AcmeAction[]
  reports: string
  settings: string
  subheading: string
  summary: string
  summaryParts: {
    burn: string
    burnBadge: string
    cash: string
    cashBadge: string
    downgrade: string
    expenseBadge: string
    expenses: string
    intro: string
    mrr: string
    mrrBadge: string
    payroll: string
    profit: string
    software: string
  }
}

const ltrCopy: AcmeCopy = {
  account: "Acme Inc",
  advisor: "Advisor",
  buildPrompt: "Build a revenue projections report for Q4 ...",
  date: "FRI 25 JUL · Q3 2025",
  greeting: "Morning, Travis",
  help: "Help & support",
  knowledge: "Knowledge",
  metrics: [
    {
      comparison: "vs Jun '25",
      id: "cash",
      label: "Cash",
      tone: "positive",
      trend: "$46k",
      value: "$415,224",
    },
    {
      comparison: "vs Jun '25",
      id: "revenue",
      label: "Revenue",
      tone: "negative",
      trend: "$1.1k",
      value: "$38,551",
    },
    {
      comparison: "Until 25 Oct 2030",
      id: "runway",
      label: "Runway",
      tone: "neutral",
      value: "5y 3m",
    },
    {
      comparison: "vs Jun '25",
      id: "expenses",
      label: "Expenses",
      tone: "negative",
      trend: "$1.2k",
      value: "$32,311",
    },
    {
      comparison: "vs Jun '25",
      id: "burn",
      label: "Burn",
      tone: "positive",
      trend: "$382",
      value: "-$1,800",
    },
    {
      comparison: "vs Jun '25",
      id: "pl",
      label: "Monthly P&L",
      tone: "positive",
      trend: "$812",
      value: "+$6,240",
    },
  ],
  navigation: "Acme workspace navigation",
  newReport: "New report",
  overview: "Overview",
  reportActions: [
    { icon: UsersIcon, label: "Hiring Plan" },
    { icon: ChartLineIcon, label: "Churn Analysis" },
    { icon: ClockIcon, label: "Burn Breakdown" },
    { icon: CreditCardIcon, label: "Pricing Analysis" },
  ],
  reports: "Reports",
  settings: "Settings",
  subheading: "Here is what's happening this month",
  summary: "SUMMARY",
  summaryParts: {
    burn: "burn",
    burnBadge: "$382",
    cash: "cash",
    cashBadge: "$46k",
    downgrade: "from operational surplus.",
    expenseBadge: "$1.2k",
    expenses: "expenses",
    intro: "This month,",
    mrr: "MRR",
    mrrBadge: "$1.1k",
    payroll: "Payroll +6%",
    profit: "$6.2k profit",
    software: "Software +8%",
  },
}

const rtlCopy: AcmeCopy = {
  account: "شركة Acme",
  advisor: "المستشار",
  buildPrompt: "أنشئ تقرير توقعات الإيرادات للربع الرابع ...",
  date: "الجمعة 25 يوليو · الربع الثالث 2025",
  greeting: "صباح الخير، ترافيس",
  help: "المساعدة والدعم",
  knowledge: "المعرفة",
  metrics: [
    {
      comparison: "مقارنة بيونيو '25",
      id: "cash",
      label: "النقد",
      tone: "positive",
      trend: "$46k",
      value: "$415,224",
    },
    {
      comparison: "مقارنة بيونيو '25",
      id: "revenue",
      label: "الإيراد",
      tone: "negative",
      trend: "$1.1k",
      value: "$38,551",
    },
    {
      comparison: "حتى 25 أكتوبر 2030",
      id: "runway",
      label: "المدى",
      tone: "neutral",
      value: "5y 3m",
    },
    {
      comparison: "مقارنة بيونيو '25",
      id: "expenses",
      label: "المصاريف",
      tone: "negative",
      trend: "$1.2k",
      value: "$32,311",
    },
    {
      comparison: "مقارنة بيونيو '25",
      id: "burn",
      label: "الحرق",
      tone: "positive",
      trend: "$382",
      value: "-$1,800",
    },
    {
      comparison: "مقارنة بيونيو '25",
      id: "pl",
      label: "الربح والخسارة الشهرية",
      tone: "positive",
      trend: "$812",
      value: "+$6,240",
    },
  ],
  navigation: "تنقل مساحة عمل Acme",
  newReport: "تقرير جديد",
  overview: "نظرة عامة",
  reportActions: [
    { icon: UsersIcon, label: "خطة التوظيف" },
    { icon: ChartLineIcon, label: "تحليل التسرب" },
    { icon: ClockIcon, label: "تفصيل الحرق" },
    { icon: CreditCardIcon, label: "تحليل الأسعار" },
  ],
  reports: "التقارير",
  settings: "الإعدادات",
  subheading: "إليك ما يحدث هذا الشهر",
  summary: "ملخص",
  summaryParts: {
    burn: "الحرق",
    burnBadge: "$382",
    cash: "النقد",
    cashBadge: "$46k",
    downgrade: "من الفائض التشغيلي.",
    expenseBadge: "$1.2k",
    expenses: "المصاريف",
    intro: "هذا الشهر،",
    mrr: "الإيراد المتكرر",
    mrrBadge: "$1.1k",
    payroll: "الرواتب +6%",
    profit: "ربح $6.2k",
    software: "البرمجيات +8%",
  },
}

const logoSrc = "/references/acme-finance-advisor-logo.png"

export function AcmeFinanceAdvisorBackground({
  rtl = false,
}: BackgroundImplementationProps) {
  const copy = rtl ? rtlCopy : ltrCopy

  return (
    <div
      aria-label={rtl ? "خلفية مستشار Acme المالي" : "Acme Finance Advisor Background"}
      className={cn("acme-finance-canvas", rtl && "is-rtl")}
      dir={rtl ? "rtl" : "ltr"}
      role="group"
    >
      <section
        className="acme-shell acme-gap"
        data-gap="layout/composition pattern"
        data-gap-id="acme-finance-workspace-shell"
      >
        <AcmeSidebar copy={copy} />

        <main className="acme-main">
          <div className="acme-main-panel">
            <section className="acme-report" aria-label={copy.greeting}>
              <header className="acme-report-header">
                <p>{copy.date}</p>
                <h1>{copy.greeting}</h1>
                <span>{copy.subheading}</span>
              </header>

              <section
                aria-label={rtl ? "مؤشرات Acme المالية" : "Acme financial metrics"}
                className="acme-kpi-grid acme-gap"
                data-gap="component"
                data-gap-id="acme-kpi-card-grid"
                data-gap-severity="approximation"
              >
                {copy.metrics.map((metric) => (
                  <MetricCard key={metric.id} metric={metric} />
                ))}
              </section>

              <SummaryBlock copy={copy} />
            </section>

            <section
              aria-label={rtl ? "مؤلف المستشار" : "Advisor composer"}
              className="acme-advisor acme-gap"
              data-gap="component"
              data-gap-id="acme-advisor-composer"
              data-gap-severity="approximation"
            >
              <div
                className="acme-action-pills acme-gap"
                data-gap="component"
                data-gap-id="acme-advisor-action-pills"
                data-gap-severity="approximation"
              >
                {copy.reportActions.map(({ icon: Icon, label }) => (
                  <Badge
                    badgeStyle="outline"
                    color="neutral"
                    key={label}
                    size="xs"
                    type="leading-icon"
                  >
                    <Icon aria-hidden="true" data-icon="inline-start" />
                    {label}
                  </Badge>
                ))}
              </div>

              <div className="acme-composer">
                <Textarea
                  aria-label={copy.buildPrompt}
                  className="acme-composer-textarea"
                  hasHelperText={false}
                  hasInformationIcon={false}
                  hasLabel={false}
                  placeholder={copy.buildPrompt}
                  readOnly
                  rows={2}
                  state="placeholder"
                  surfaceClassName="acme-composer-surface"
                  textareaClassName="acme-composer-control"
                />
                <div className="acme-composer-tools" aria-hidden="true">
                  <span>
                    <Button size="icon-xs" tabIndex={-1} type="button" variant="ghost">
                      <PlusIcon />
                    </Button>
                    <Button size="icon-xs" tabIndex={-1} type="button" variant="ghost">
                      <AtSignIcon />
                    </Button>
                  </span>
                  <span>
                    <Button size="icon-xs" tabIndex={-1} type="button" variant="ghost">
                      <MicIcon />
                    </Button>
                    <Button
                      className="acme-send-button"
                      size="icon-sm"
                      tabIndex={-1}
                      type="button"
                      variant="soft"
                    >
                      <SendIcon />
                    </Button>
                  </span>
                </div>
              </div>
            </section>
          </div>
        </main>
      </section>
    </div>
  )
}

export function AcmeFinanceAdvisorRtlBackground() {
  return <AcmeFinanceAdvisorBackground rtl />
}

function AcmeSidebar({ copy }: { copy: AcmeCopy }) {
  const primaryNav: AcmeNavItem[] = [
    { active: true, icon: LayoutDashboardIcon, label: copy.overview },
    { icon: Grid2X2Icon, label: copy.knowledge },
    { icon: MessageCircleIcon, label: copy.advisor },
  ]
  const footerNav: AcmeNavItem[] = [
    { icon: SettingsIcon, label: copy.settings },
    { icon: HelpCircleIcon, label: copy.help },
  ]

  return (
    <aside
      className="acme-sidebar acme-gap"
      data-gap="component"
      data-gap-id="acme-sidebar-navigation"
    >
      <header className="acme-sidebar-brand">
        <span className="acme-brand-lockup">
          <img alt="" src={logoSrc} />
          <strong>{copy.account}</strong>
          <ChevronDownIcon aria-hidden="true" />
        </span>
        <Button
          aria-label="Collapse sidebar"
          className="acme-sidebar-toggle"
          size="icon-xs"
          type="button"
          variant="ghost"
        >
          <PanelLeftIcon />
        </Button>
      </header>

      <Button className="acme-new-report" size="sm" type="button" variant="secondary">
        <PlusIcon data-icon="inline-start" />
        {copy.newReport}
      </Button>

      <MenuPreview
        aria-label={copy.navigation}
        className="acme-sidebar-menu"
        role="navigation"
        width="auto"
      >
        {primaryNav.map((item) => (
          <SidebarMenuItem item={item} key={item.label} />
        ))}
      </MenuPreview>

      <div className="acme-report-row">
        <ChevronRightIcon aria-hidden="true" data-rtl-flip="true" />
        <span>{copy.reports}</span>
      </div>

      <MenuPreview className="acme-sidebar-menu acme-sidebar-footer" role="navigation" width="auto">
        {footerNav.map((item) => (
          <SidebarMenuItem item={item} key={item.label} />
        ))}
      </MenuPreview>
    </aside>
  )
}

function SidebarMenuItem({ item }: { item: AcmeNavItem }) {
  const Icon = item.icon

  return (
    <MenuItem
      aria-current={item.active ? "page" : undefined}
      className={cn("acme-sidebar-menu-item", item.active && "is-active")}
      role="link"
      tabIndex={-1}
    >
      <MenuItemIcon>
        <Icon aria-hidden="true" />
      </MenuItemIcon>
      <MenuItemText>
        <MenuItemTitle>{item.label}</MenuItemTitle>
      </MenuItemText>
    </MenuItem>
  )
}

function MetricCard({ metric }: { metric: AcmeMetric }) {
  return (
    <Card
      className="acme-kpi-card"
      footer={<strong className="acme-kpi-value">{metric.value}</strong>}
      showDescription={false}
      showFooter
      showImage={false}
      showMoreButton={false}
      showSubtitle={false}
      title={
        <span className="acme-kpi-heading">
          <span>{metric.label}</span>
          <MetricTrend metric={metric} />
        </span>
      }
    />
  )
}

function MetricTrend({ metric }: { metric: AcmeMetric }) {
  if (!metric.trend) {
    return <span className="acme-kpi-comparison">{metric.comparison}</span>
  }

  const positive = metric.tone === "positive"

  return (
    <span className="acme-kpi-trend" data-tone={metric.tone}>
      <Badge
        badgeStyle="light"
        color={positive ? "green" : "danger"}
        size="xs"
        type="leading-icon"
      >
        {positive ? <ArrowUpIcon aria-hidden="true" /> : <ArrowDownIcon aria-hidden="true" />}
        {metric.trend}
      </Badge>
      <span>{metric.comparison}</span>
    </span>
  )
}

function SummaryBlock({ copy }: { copy: AcmeCopy }) {
  return (
    <section
      aria-label={copy.summary}
      className="acme-summary acme-gap"
      data-gap="component"
      data-gap-id="acme-summary-narrative"
      data-gap-severity="approximation"
    >
      <div className="acme-summary-rule">
        <span>{copy.summary}</span>
      </div>
      <p>
        <span>{copy.summaryParts.intro}</span>{" "}
        <img alt="" src={logoSrc} />
        <strong>{copy.account.replace("شركة ", "")}</strong>{" "}
        <Badge badgeStyle="light" color="neutral" size="xs">
          {copy.summaryParts.profit}
        </Badge>{" "}
        <span>{copy.summaryParts.cash}</span>{" "}
        <Badge badgeStyle="light" color="green" size="xs" type="leading-icon">
          <ArrowUpIcon aria-hidden="true" />
          {copy.summaryParts.cashBadge}
        </Badge>{" "}
        <span>{copy.summaryParts.burn}</span>{" "}
        <Badge badgeStyle="light" color="green" size="xs" type="leading-icon">
          <ArrowDownIcon aria-hidden="true" />
          {copy.summaryParts.burnBadge}
        </Badge>{" "}
        <span>{copy.summaryParts.mrr}</span>{" "}
        <Badge badgeStyle="light" color="danger" size="xs" type="leading-icon">
          <ArrowDownIcon aria-hidden="true" />
          {copy.summaryParts.mrrBadge}
        </Badge>{" "}
        <span>{copy.summaryParts.expenses}</span>{" "}
        <Badge badgeStyle="light" color="danger" size="xs" type="leading-icon">
          <ArrowUpIcon aria-hidden="true" />
          {copy.summaryParts.expenseBadge}
        </Badge>{" "}
        <span>{copy.summaryParts.software}</span>{" "}
        <Badge badgeStyle="light" color="neutral" size="xs">
          {copy.summaryParts.payroll}
        </Badge>
      </p>
    </section>
  )
}
