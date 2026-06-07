import {
  React,
  ActivityIcon,
  Badge,
  BriefcaseIcon,
  Button,
  CalendarIcon,
  ChevronDownIcon,
  DatabaseIcon,
  FolderIcon,
  Grid2X2Icon,
  HomeIcon,
  MailIcon,
  PanelLeftIcon,
  PlusIcon,
  SearchIcon,
  SendIcon,
  SparklesIcon,
  UserCheckIcon,
  UsersIcon,
  cn,
} from "../shared"
import "./styles.css"

const aiGrowthPrimaryNav = [
  { icon: MailIcon, label: "Inboxes", count: "99+" },
  { icon: UserCheckIcon, label: "Assigned to me", count: "12", active: true },
]

const aiGrowthGeneralNav = [
  { icon: SparklesIcon, label: "Agents" },
  { icon: DatabaseIcon, label: "Drafts" },
  { icon: CalendarIcon, label: "Schedule" },
  { icon: UsersIcon, label: "Customers" },
  { icon: BriefcaseIcon, label: "Companies" },
  { icon: MailIcon, label: "Emails" },
  { icon: ActivityIcon, label: "Report", active: true },
]

const aiGrowthFavorites = [
  { label: "Apple", type: "Company", tone: "neutral" },
  { label: "Google", type: "Company", tone: "google" },
  { label: "ClickUp", type: "Company", tone: "clickup" },
  { label: "Rico", type: "Investor", tone: "blue" },
  { label: "Mehdi", type: "Investor", tone: "avatar" },
]

const aiGrowthSearches = [
  { label: "Customer Success", tone: "amber" },
  { label: "Outsourcing", tone: "aqua" },
  { label: "Fundraising", tone: "rose" },
  { label: "Recruiting", tone: "blue" },
]

const aiGrowthProviderStats = [
  { icon: SparklesIcon, label: "ChatGPT", value: "213", trend: "12.5%", trendTone: "danger" },
  { icon: SparklesIcon, label: "Gemini", value: "32", trend: "12.5%", trendTone: "danger" },
  { icon: ActivityIcon, label: "Perplexity", value: "22", trend: "+25%", trendTone: "success" },
  { icon: SparklesIcon, label: "Claude", value: "12", trend: "+25%", trendTone: "success" },
] satisfies Array<{
  icon: React.ElementType
  label: string
  trend: string
  trendTone: "danger" | "success"
  value: string
}>

const aiGrowthVisitorBars = [
  52, 70, 64, 78, 72, 84, 92, 79, 88, 76, 67, 70, 75, 96, 91, 90, 93, 97, 76,
  88, 99, 77, 72, 89, 101, 78, 98, 83, 94, 79,
]

const aiGrowthReferralBars = [36, 14, 39, 51, 66, 103, 18, 94, 35, 66, 47, 65]

const aiGrowthRankRows = [
  { label: "Ace", share: "9.4%", total: "212", tone: "sky", owned: true },
  { label: "Deel", share: "7.8%", total: "102", tone: "purple" },
  { label: "Ramp", share: "6.4%", total: "86", tone: "golden" },
  { label: "Rippling", share: "3.2%", total: "22", tone: "amber" },
  { label: "Attentive", share: "1.7%", total: "12", tone: "lime" },
]

export function AiGrowthMarketingBackground() {
  return (
    <div
      aria-label="AI Growth Marketing Background"
      className="ai-growth-canvas dark"
      data-gap-id="scenic-meadow-backdrop"
      role="group"
    >
      <div
        aria-hidden="true"
        className="ai-growth-landscape ai-growth-gap"
        data-gap="image asset"
      >
        <span className="ai-growth-star-field" />
        <span className="ai-growth-cloud" />
        <span className="ai-growth-mountain" />
        <span className="ai-growth-flower-field" />
      </div>

      <article
        className="ai-growth-window ai-growth-gap"
        data-gap="layout"
        data-gap-id="floating-report-dashboard-scene"
      >
        <span
          aria-hidden="true"
          className="ai-growth-token-marker ai-growth-gap"
          data-gap="token"
          data-gap-id="near-black-overlay-and-chart-glow"
        />

        <aside
          className="ai-growth-sidebar ai-growth-gap"
          data-gap="component"
          data-gap-id="report-sidebar-navigation"
        >
          <div className="ai-growth-sidebar__top">
            <div className="ai-growth-workspace-row">
              <span
                aria-hidden="true"
                className="ai-growth-acme-mark ai-growth-gap ai-growth-gap--quiet"
                data-gap="icon asset"
              >
                <span />
                <span />
                <span />
              </span>
              <span>Acme Tech</span>
              <ChevronDownIcon aria-hidden="true" />
              <PanelLeftIcon aria-hidden="true" className="ai-growth-sidebar-toggle" />
            </div>

            <nav aria-label="Primary report navigation" className="ai-growth-nav-stack">
              {aiGrowthPrimaryNav.map((item) => (
                <AiGrowthSidebarItem {...item} key={item.label} />
              ))}
            </nav>

            <AiGrowthSidebarSection title="General">
              {aiGrowthGeneralNav.map((item) => (
                <AiGrowthSidebarItem {...item} key={item.label} />
              ))}
            </AiGrowthSidebarSection>

            <AiGrowthSidebarSection action title="Favorites">
              {aiGrowthFavorites.map((item) => (
                <div className="ai-growth-brand-row" key={item.label}>
                  <span
                    aria-hidden="true"
                    className="ai-growth-brand-dot ai-growth-gap ai-growth-gap--quiet"
                    data-gap="icon asset"
                    data-tone={item.tone}
                  />
                  <span>{item.label}</span>
                  <small>{item.type}</small>
                </div>
              ))}
            </AiGrowthSidebarSection>

            <AiGrowthSidebarSection action title="Searches">
              {aiGrowthSearches.map((item) => (
                <div className="ai-growth-brand-row" key={item.label}>
                  <span
                    aria-hidden="true"
                    className="ai-growth-brand-dot"
                    data-tone={item.tone}
                  />
                  <span>{item.label}</span>
                </div>
              ))}
              <div className="ai-growth-new-search">
                <PlusIcon aria-hidden="true" />
                <span>New searches</span>
              </div>
            </AiGrowthSidebarSection>
          </div>
        </aside>

        <main className="ai-growth-main">
          <header className="ai-growth-topbar">
            <div className="ai-growth-breadcrumb">
              <span>Report</span>
              <span>/</span>
              <strong>AI Growth Marketing</strong>
            </div>
            <Button className="ai-growth-ask-button" size="xs" variant="soft">
              <SparklesIcon data-icon="inline-start" />
              Ask about this &quot;Report&quot;
            </Button>
          </header>

          <section className="ai-growth-report">
            <div className="ai-growth-report-header">
              <h3>AI Growth Marketing</h3>
              <div className="ai-growth-actions">
                <Button aria-label="Search reports" size="icon-xs" variant="soft">
                  <SearchIcon />
                </Button>
                <Button className="ai-growth-date-button" size="xs" variant="soft">
                  <CalendarIcon data-icon="inline-start" />
                  1 Oct - 30 Oct, 2025
                </Button>
                <Button size="xs" variant="soft">
                  <SendIcon data-icon="inline-start" />
                  Add to Attio
                </Button>
                <Button size="xs" variant="default">
                  <PlusIcon data-icon="inline-start" />
                  New Report
                </Button>
              </div>
            </div>

            <div
              className="ai-growth-provider-grid"
              data-gap-id="ai-provider-and-company-marks"
            >
              {aiGrowthProviderStats.map((stat) => (
                <AiGrowthProviderCard {...stat} key={stat.label} />
              ))}
            </div>

            <div
              className="ai-growth-dashboard-grid ai-growth-gap"
              data-gap="component"
              data-gap-id="ai-report-dashboard-cards"
            >
              <AiGrowthChartCard
                className="ai-growth-card--visitors"
                eyebrow="Unique Visitors"
                metric="8,451"
                trend="12.5%"
              >
                <AiGrowthBarChart bars={aiGrowthVisitorBars} />
              </AiGrowthChartCard>

              <AiGrowthRankCard />

              <AiGrowthChartCard
                eyebrow="AI Visibility Score"
                metric="32.1%"
                trend="12.5%"
              >
                <AiGrowthLineChart />
              </AiGrowthChartCard>

              <AiGrowthChartCard
                eyebrow="AI Referral Visits"
                metric="13,421"
                trend="12.5%"
              >
                <AiGrowthBarChart bars={aiGrowthReferralBars} compact />
              </AiGrowthChartCard>
            </div>
          </section>
        </main>
      </article>
    </div>
  )
}

function AiGrowthSidebarSection({
  action = false,
  children,
  title,
}: {
  action?: boolean
  children: React.ReactNode
  title: string
}) {
  return (
    <section className="ai-growth-sidebar-section">
      <div className="ai-growth-sidebar-section__header">
        <span>{title}</span>
        {action ? (
          <Button aria-label={`Add ${title}`} size="icon-xs" variant="ghost">
            <PlusIcon />
          </Button>
        ) : null}
      </div>
      <div className="ai-growth-nav-stack">{children}</div>
    </section>
  )
}

function AiGrowthSidebarItem({
  active = false,
  count,
  icon: Icon,
  label,
}: {
  active?: boolean
  count?: string
  icon: React.ElementType
  label: string
}) {
  return (
    <div className={cn("ai-growth-sidebar-item", active && "is-active")}>
      <Icon aria-hidden="true" />
      <span>{label}</span>
      {count ? <small>{count}</small> : null}
    </div>
  )
}

function AiGrowthProviderCard({
  icon: Icon,
  label,
  trend,
  trendTone,
  value,
}: {
  icon: React.ElementType
  label: string
  trend: string
  trendTone: "danger" | "success"
  value: string
}) {
  return (
    <article className="ai-growth-provider-card">
      <div className="ai-growth-provider-name">
        <span
          aria-hidden="true"
          className="ai-growth-provider-mark ai-growth-gap ai-growth-gap--quiet"
          data-gap="icon asset"
        >
          <Icon />
        </span>
        <span>{label}</span>
      </div>
      <strong>{value}</strong>
      <div className="ai-growth-card-meta">
        <span>last 30 days</span>
        <span data-tone={trendTone}>{trend}</span>
      </div>
    </article>
  )
}

function AiGrowthChartCard({
  children,
  className,
  eyebrow,
  metric,
  trend,
}: {
  children: React.ReactNode
  className?: string
  eyebrow: string
  metric: string
  trend: string
}) {
  return (
    <article className={cn("ai-growth-chart-card", className)}>
      <div className="ai-growth-card-heading">
        <span>{eyebrow}</span>
        <strong>{metric}</strong>
        <p>
          <span>{trend}</span>
          last 30 days
        </p>
      </div>
      {children}
    </article>
  )
}

function AiGrowthBarChart({
  bars,
  compact = false,
}: {
  bars: number[]
  compact?: boolean
}) {
  return (
    <div
      aria-hidden="true"
      className={cn("ai-growth-bar-chart", compact && "is-compact")}
    >
      <div className="ai-growth-bar-chart__bars">
        {bars.map((value, index) => (
          <span
            key={`${value}-${index}`}
            style={{ "--ai-growth-bar": `${value}px` } as React.CSSProperties}
          />
        ))}
      </div>
      {!compact ? (
        <div className="ai-growth-chart-axis">
          <span>1</span>
          <span>6</span>
          <span>11</span>
          <span>16</span>
          <span>21</span>
          <span>26</span>
          <span>30</span>
        </div>
      ) : null}
    </div>
  )
}

function AiGrowthLineChart() {
  return (
    <svg
      aria-hidden="true"
      className="ai-growth-line-chart"
      focusable="false"
      viewBox="0 0 360 128"
    >
      <polyline
        fill="none"
        points="0,66 5,82 10,55 18,70 24,48 34,54 42,50 55,61 68,66 75,80 88,74 96,88 106,78 118,84 130,82 142,79 154,88 166,92 178,78 190,96 202,61 210,58 218,32 226,54 236,70 248,62 260,60 274,42 286,47 300,38 312,43 326,35 338,54 350,48 360,20"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.7"
      />
    </svg>
  )
}

function AiGrowthRankCard() {
  return (
    <article className="ai-growth-chart-card ai-growth-rank-card">
      <div className="ai-growth-card-heading">
        <span>Citation Rank</span>
        <strong>#1</strong>
      </div>
      <div className="ai-growth-rank-bars" aria-hidden="true">
        <span data-tone="sky" />
        <span data-tone="amber" />
        <span data-tone="golden" />
        <span data-tone="aqua" />
        <span data-tone="lime" />
      </div>
      <div className="ai-growth-rank-legend" aria-hidden="true">
        {["Ace", "Deel", "Ramp", "Rippling", "Attentive"].map((item, index) => (
          <span key={item}>
            <i data-index={index} />
            {item}
          </span>
        ))}
      </div>
      <div className="ai-growth-rank-table">
        <div className="ai-growth-rank-table__header">
          <span>Domain</span>
          <span>Share</span>
          <span>Total</span>
        </div>
        {aiGrowthRankRows.map((row) => (
          <div className="ai-growth-rank-row" key={row.label}>
            <span>
              <i
                aria-hidden="true"
                className="ai-growth-rank-logo ai-growth-gap ai-growth-gap--quiet"
                data-gap="icon asset"
                data-tone={row.tone}
              />
              {row.label}
              {row.owned ? (
                <Badge badgeStyle="light" color="green" size="xs">
                  Owned
                </Badge>
              ) : null}
            </span>
            <span>{row.share}</span>
            <span>{row.total}</span>
          </div>
        ))}
      </div>
    </article>
  )
}

const dataSourceNavItems = [
  { icon: HomeIcon, label: "Home" },
  { icon: Grid2X2Icon, label: "Projects" },
  { icon: DatabaseIcon, label: "Data" },
]

const dataSourcePinnedItems = [
  "Global sales by region",
  "Quarterly P&L",
  "Create new analysis",
  "North America sales",
  "Refresh main dashboard",
  "EMEA sales this week",
  "APAC weekly sales",
]

const dataSourceRecentItems = [
  { icon: DatabaseIcon, label: "Redshift-TPCH500" },
  { icon: FolderIcon, label: "Quarterly P&L", active: true },
  { icon: DatabaseIcon, label: "BigQuery-TPCH1000" },
  { icon: DatabaseIcon, label: "Databricks-TPCH50" },
]

const dataSourceDatasetRows = [
  { label: "CUSTOMER", description: "No description" },
  { label: "LINEITEM", description: "Line items per order with quantity and pricing." },
  { label: "PART", description: "Product catalog with part specs and categories." },
]
