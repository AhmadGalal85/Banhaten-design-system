import {
  React,
  Avatar,
  AvatarFallback,
  Badge,
  Button,
  CheckIcon,
  ChevronDownIcon,
  InfoIcon,
  MoreHorizontalIcon,
  RefreshCwIcon,
  XIcon,
  cn,
} from "../shared"
import { Slider } from "@/components/ui/slider"
import "./styles.css"

type MembershipMetric = {
  key: "variability" | "weight"
  label: string
  tone: "golden" | "amber"
}

type MembershipCopy = {
  action: string
  active: string
  detailRows: Array<{ label: string; value: string }>
  details: string
  email: string
  from: string
  goal: string
  helper: string
  metrics: MembershipMetric[]
  name: string
  nav: string[]
  next: string
  primaryMetric: string
  quickActions: string
  selectGoal: string
  selectMetrics: string
  setTargets: string
  statusTags: Array<{ label: string; tone: "purple" | "golden" }>
  target: string
  to: string
  unit: string
}

const englishCopy: MembershipCopy = {
  action: "Action",
  active: "Active",
  details: "Details",
  email: "johndoe@mail.com",
  from: "From",
  goal: "Experimenting with food & glucose",
  helper: "This is current user's goal, can be modified at any time",
  metrics: [
    { key: "variability", label: "Variability", tone: "golden" },
    { key: "weight", label: "Weight", tone: "amber" },
  ],
  name: "John Doe",
  nav: ["Dashboard", "Events", "Goals", "Notes", "Settings"],
  next: "Next: Jun 25, 2026",
  primaryMetric: "Primary Metric",
  quickActions: "Quick Actions",
  selectGoal: "Select user goal",
  selectMetrics: "Select primary metrics",
  setTargets: "Set targets",
  statusTags: [
    { label: "Membership", tone: "purple" },
    { label: "Other tags", tone: "golden" },
  ],
  target: "Target",
  to: "To",
  unit: "(in mg/dL)",
  detailRows: [
    { label: "Age", value: "48 y/o" },
    { label: "Location", value: "New York" },
    { label: "Sex", value: "Male" },
    { label: "Occupation", value: "Banking Sales" },
    { label: "Active Sensor", value: "Libre 3" },
    { label: "Research Status", value: "Entered Eligible Plan" },
  ],
}

const arabicCopy: MembershipCopy = {
  action: "إجراء",
  active: "نشط",
  details: "التفاصيل",
  email: "johndoe@mail.com",
  from: "من",
  goal: "تجربة الطعام والجلوكوز",
  helper: "هذا هو هدف المستخدم الحالي، ويمكن تعديله في أي وقت",
  metrics: [
    { key: "variability", label: "التباين", tone: "golden" },
    { key: "weight", label: "الوزن", tone: "amber" },
  ],
  name: "جون دو",
  nav: ["لوحة التحكم", "الفعاليات", "الأهداف", "الملاحظات", "الإعدادات"],
  next: "التالي: 25 يونيو 2026",
  primaryMetric: "المقياس الأساسي",
  quickActions: "إجراءات سريعة",
  selectGoal: "اختر هدف المستخدم",
  selectMetrics: "اختر المقاييس الأساسية",
  setTargets: "تحديد الأهداف",
  statusTags: [
    { label: "عضوية", tone: "purple" },
    { label: "وسوم أخرى", tone: "golden" },
  ],
  target: "الهدف",
  to: "إلى",
  unit: "(ملغم/دل)",
  detailRows: [
    { label: "العمر", value: "48 سنة" },
    { label: "الموقع", value: "نيويورك" },
    { label: "الجنس", value: "ذكر" },
    { label: "المهنة", value: "مبيعات مصرفية" },
    { label: "المستشعر النشط", value: "Libre 3" },
    { label: "حالة البحث", value: "دخل الخطة المؤهلة" },
  ],
}

export function MembershipGoalsBackground() {
  return <MembershipGoalsScene copy={englishCopy} dir="ltr" />
}

export function MembershipGoalsRtlBackground() {
  return <MembershipGoalsScene copy={arabicCopy} dir="rtl" />
}

function MembershipGoalsScene({
  copy,
  dir,
}: {
  copy: MembershipCopy
  dir: "ltr" | "rtl"
}) {
  const activeNavLabel = dir === "rtl" ? "الأهداف" : "Goals"

  return (
    <div
      aria-label="Membership goals background"
      className="membership-goals-canvas"
      data-dir={dir}
      dir={dir}
      role="group"
    >
      <aside
        aria-label="Member summary"
        className="membership-profile-panel membership-goals-gap membership-goals-gap--purple"
        data-gap="layout/composition pattern"
        data-gap-id="profile-membership-side-rail"
        data-gap-tone="composed"
      >
        <header className="membership-profile-header">
          <Avatar className="membership-avatar" size="lg">
            <AvatarFallback className="membership-avatar__fallback" size="lg">
              JD
            </AvatarFallback>
          </Avatar>
          <div className="membership-profile-copy">
            <h3>{copy.name}</h3>
            <p>{copy.email}</p>
          </div>
          <Button
            aria-label="More profile actions"
            className="membership-icon-button"
            size="icon-sm"
            variant="ghost"
          >
            <MoreHorizontalIcon aria-hidden="true" />
          </Button>
        </header>

        <div className="membership-tags">
          {copy.statusTags.map((tag) => (
            <Badge
              badgeStyle="light"
              className="membership-status-tag"
              color={tag.tone === "purple" ? "purple" : "golden"}
              key={tag.label}
              size="lg"
            >
              {tag.label}
            </Badge>
          ))}
        </div>

        <div className="membership-plan-strip">
          <span className="membership-active-pill">
            <CheckIcon aria-hidden="true" />
            <span>{copy.active}</span>
          </span>
          <span>{copy.next}</span>
        </div>

        <section className="membership-actions-section">
          <h4>{copy.quickActions}</h4>
          <div
            className="membership-action-grid membership-goals-gap membership-goals-gap--purple"
            data-gap="component"
            data-gap-id="quick-action-grid"
            data-gap-tone="composed"
          >
            {Array.from({ length: 6 }).map((_, index) => (
              <Button key={index} size="lg" variant="outline">
                {copy.action}
              </Button>
            ))}
          </div>
        </section>

        <section className="membership-details-section">
          <h4>{copy.details}</h4>
          <dl>
            {copy.detailRows.map((row) => (
              <div key={row.label}>
                <dt>{row.label}</dt>
                <dd>{row.value}</dd>
              </div>
            ))}
          </dl>
        </section>
      </aside>

      <main className="membership-main-panel">
        <nav
          aria-label="Member sections"
          className="membership-tabs membership-goals-gap membership-goals-gap--purple"
          data-gap="component"
          data-gap-id="segmented-section-tabs"
          data-gap-tone="composed"
        >
          {copy.nav.map((item) => (
            <button
              aria-current={item === activeNavLabel ? "page" : undefined}
              className={cn("membership-tab", item === activeNavLabel && "is-active")}
              key={item}
              type="button"
            >
              {item}
            </button>
          ))}
        </nav>

        <Button
          aria-label="More goals actions"
          className="membership-more-main"
          size="icon-sm"
          variant="ghost"
        >
          <MoreHorizontalIcon aria-hidden="true" />
        </Button>

        <section className="membership-goals-form" aria-label={copy.setTargets}>
          <h2>{activeNavLabel}</h2>

          <div className="membership-field-block">
            <label>{copy.selectGoal}</label>
            <div className="membership-select-field">
              <span>{copy.goal}</span>
              <ChevronDownIcon aria-hidden="true" />
            </div>
            <p className="membership-helper-text">
              <InfoIcon aria-hidden="true" />
              <span>{copy.helper}</span>
            </p>
          </div>

          <div className="membership-field-block">
            <label>{copy.selectMetrics}</label>
            <div
              className="membership-metric-field membership-goals-gap membership-goals-gap--purple"
              data-gap="component"
              data-gap-id="metric-token-multiselect"
              data-gap-tone="composed"
            >
              <span className="membership-metric-chips">
                {copy.metrics.map((metric) => (
                  <MetricChip key={metric.key} metric={metric} />
                ))}
              </span>
              <InfoIcon aria-hidden="true" />
            </div>
          </div>

          <section className="membership-targets-section">
            <h3>{copy.setTargets}</h3>
            <div className="membership-target-grid">
              {copy.metrics.map((metric) => (
                <MetricTargetCard
                  copy={copy}
                  key={metric.key}
                  metric={metric}
                />
              ))}
            </div>
          </section>
        </section>
      </main>
    </div>
  )
}

function MetricChip({ metric }: { metric: MembershipMetric }) {
  return (
    <span className={cn("membership-metric-chip", `is-${metric.tone}`)}>
      {metric.label}
    </span>
  )
}

function MetricTargetCard({
  copy,
  metric,
}: {
  copy: MembershipCopy
  metric: MembershipMetric
}) {
  return (
    <article
      className="membership-target-card membership-goals-gap membership-goals-gap--purple"
      data-gap="component"
      data-gap-id="metric-target-card"
      data-gap-tone="composed"
    >
      <header>
        <div>
          <p>{copy.primaryMetric}</p>
          <MetricChip metric={metric} />
        </div>
        <div className="membership-card-actions">
          <Button
            aria-label="Remove metric"
            className="membership-card-action"
            size="icon-lg"
            variant="outline"
          >
            <XIcon aria-hidden="true" />
          </Button>
          <Button
            aria-label="Reset metric"
            className="membership-card-action"
            size="icon-lg"
            variant="outline"
          >
            <RefreshCwIcon aria-hidden="true" />
          </Button>
        </div>
      </header>

      <div className="membership-target-row">
        <span>
          {copy.target}
          <InfoIcon aria-hidden="true" />
        </span>
        <span>{copy.unit}</span>
      </div>

      <div
        className="membership-range-control membership-goals-gap"
        data-gap="component"
        data-gap-id="dual-handle-target-range"
      >
        <span>1</span>
        <Slider
          aria-label={copy.target}
          ariaLabels={["Target minimum", "Target maximum"]}
          className="membership-range-slider"
          defaultValue={[34, 67]}
          max={100}
          min={1}
          minStepsBetweenThumbs={4}
          tone="neutral"
        />
        <span>100</span>
      </div>

      <div className="membership-target-inputs">
        <div>{copy.from}</div>
        <div>{copy.to}</div>
      </div>
    </article>
  )
}
