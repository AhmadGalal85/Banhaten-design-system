import { AttributeItem, AttributeList } from "@/components/ui/attribute"
import { Card } from "@/components/ui/card"
import {
  ArrowUpRightIcon,
  ChevronDownIcon,
  ChevronUpIcon,
  ExternalLinkIcon,
  HistoryIcon,
} from "lucide-react"

import {
  React,
  Badge,
  BarChart3Icon,
  Button,
  ButtonGroup,
  ButtonGroupItem,
  ChevronRightIcon,
  ClockIcon,
  DatabaseIcon,
  LinkIcon,
  RefreshCwIcon,
  cn,
  type BackgroundImplementationProps,
} from "../shared"
import "./styles.css"

type Locale = "en" | "ar"
type MetricTone = "danger" | "green"
type TrendDirection = "down" | "up"

type NodeMetric = {
  change: string
  direction: TrendDirection
  label: keyof NodeCopy["metrics"]
  tone: MetricTone
  value: string
}

type QuickAction = {
  icon: React.ElementType
  label: keyof NodeCopy["actions"]
}

type NodeCopy = {
  activeNodes: string
  actions: {
    alerts: string
    console: string
    history: string
    metrics: string
  }
  aiModel: string
  keyMetrics: string
  metadata: string
  metrics: {
    errorRate: string
    latency: string
    throughput: string
    tokens: string
  }
  nodeId: string
  normal: string
  overview: string
  preprocess: string
  provider: string
  providerValue: string
  publish: string
  quickActions: string
  status: string
  tabs: {
    connections: string
    overview: string
    traces: string
  }
  title: string
  updated: string
  updatedValue: string
  vectorStore: string
}

const copy = {
  en: {
    activeNodes: "6 Active Nodes",
    actions: {
      alerts: "Configure alerts",
      console: "Open in provider console",
      history: "Show historical data",
      metrics: "View metrics dashboard",
    },
    aiModel: "AI Model",
    metadata: "Metadata",
    keyMetrics: "Key Metrics",
    metrics: {
      errorRate: "Error Rate",
      latency: "Latency",
      throughput: "Throughput",
      tokens: "Tokens",
    },
    nodeId: "Node ID",
    normal: "Normal",
    overview: "Overview",
    preprocess: "Preprocess",
    provider: "Provider",
    providerValue: "Banhaten AI",
    publish: "Publish",
    quickActions: "Quick Actions",
    status: "Warning",
    tabs: {
      connections: "Connections",
      overview: "Overview",
      traces: "Traces",
    },
    title: "Embedding v3",
    updated: "Updated",
    updatedValue: "14m ago",
    vectorStore: "Vector store",
  },
  ar: {
    activeNodes: "6 عقد نشطة",
    actions: {
      alerts: "إعداد التنبيهات",
      console: "فتح في وحدة تحكم المزود",
      history: "عرض البيانات التاريخية",
      metrics: "عرض لوحة المقاييس",
    },
    aiModel: "نموذج ذكاء اصطناعي",
    metadata: "البيانات الوصفية",
    keyMetrics: "المقاييس الرئيسية",
    metrics: {
      errorRate: "معدل الخطأ",
      latency: "زمن الاستجابة",
      throughput: "الإنتاجية",
      tokens: "الرموز",
    },
    nodeId: "معرف العقدة",
    normal: "طبيعي",
    overview: "نظرة عامة",
    preprocess: "المعالجة المسبقة",
    provider: "المزود",
    providerValue: "ذكاء Banhaten",
    publish: "نشر",
    quickActions: "إجراءات سريعة",
    status: "تحذير",
    tabs: {
      connections: "الاتصالات",
      overview: "نظرة عامة",
      traces: "التتبعات",
    },
    title: "التضمين v3",
    updated: "آخر تحديث",
    updatedValue: "قبل 14 دقيقة",
    vectorStore: "مخزن المتجهات",
  },
} satisfies Record<Locale, NodeCopy>

const metrics: NodeMetric[] = [
  {
    change: "892ms",
    direction: "down",
    label: "latency",
    tone: "green",
    value: "245ms",
  },
  {
    change: "18.9k/h",
    direction: "down",
    label: "throughput",
    tone: "danger",
    value: "12.4k/h",
  },
  {
    change: "0.36%",
    direction: "down",
    label: "errorRate",
    tone: "green",
    value: "0.12%",
  },
  {
    change: "2.1M",
    direction: "up",
    label: "tokens",
    tone: "green",
    value: "2.4M",
  },
]

const quickActions: QuickAction[] = [
  { icon: BarChart3Icon, label: "metrics" },
  { icon: HistoryIcon, label: "history" },
  { icon: ClockIcon, label: "alerts" },
  { icon: ExternalLinkIcon, label: "console" },
]

export function AiNodeDetailBackground({
  rtl = false,
}: BackgroundImplementationProps) {
  return <AiNodeDetailScene locale={rtl ? "ar" : "en"} />
}

export function AiNodeDetailRtlBackground() {
  return <AiNodeDetailScene locale="ar" />
}

function AiNodeDetailScene({ locale }: { locale: Locale }) {
  const isRtl = locale === "ar"
  const t = copy[locale]

  return (
    <div
      aria-label={isRtl ? "خلفية تفاصيل عقدة ذكاء اصطناعي" : "AI Node Detail Background"}
      className={cn("ai-node-detail-canvas", isRtl && "is-rtl")}
      dir={isRtl ? "rtl" : "ltr"}
      role="group"
    >
      <div
        className="ai-node-app-shell ai-node-detail-gap"
        data-gap="layout/composition pattern"
        data-gap-id="node-graph-workspace-shell"
      >
        <header className="ai-node-topbar">
          <div
            className="ai-node-active-count ai-node-detail-gap"
            data-gap="approximation"
            data-gap-id="node-directional-provider-icons"
          >
            <DatabaseIcon aria-hidden="true" />
            <span>{t.activeNodes}</span>
          </div>
          <Button className="ai-node-publish" size="lg" type="button">
            <ArrowUpRightIcon
              aria-hidden="true"
              data-icon="inline-start"
              data-rtl-flip="true"
            />
            {t.publish}
          </Button>
        </header>

        <div
          className="ai-node-graph-canvas ai-node-detail-gap"
          data-gap="component"
          data-gap-id="node-graph-canvas-and-nodes"
        >
          <GraphBackdrop copy={t} />
        </div>
      </div>

      <aside
        aria-label={t.title}
        className="ai-node-detail-panel ai-node-detail-gap"
        data-gap="component"
        data-gap-id="node-detail-panel-composition"
        data-gap-severity="approximation"
      >
        <header className="ai-node-panel-header">
          <div className="ai-node-panel-title">
            <h3>{t.title}</h3>
            <p>{t.aiModel}</p>
          </div>
          <Badge
            badgeStyle="light"
            className="ai-node-warning-badge"
            color="danger"
            size="lg"
            type="dot"
          >
            {t.status}
          </Badge>
        </header>

        <ButtonGroup
          aria-label={t.overview}
          className="ai-node-tabs"
          role="tablist"
          size="sm"
        >
          <ButtonGroupItem aria-pressed="true" role="tab">
            {t.tabs.overview}
          </ButtonGroupItem>
          <ButtonGroupItem aria-pressed="false" role="tab">
            {t.tabs.traces}
          </ButtonGroupItem>
          <ButtonGroupItem aria-pressed="false" role="tab">
            {t.tabs.connections}
          </ButtonGroupItem>
        </ButtonGroup>

        <PanelSection
          targetId="node-detail-metric-and-action-sections"
          title={t.keyMetrics}
        >
          <div className="ai-node-metric-grid">
            {metrics.map((metric) => (
              <MetricTile copy={t} key={metric.label} metric={metric} />
            ))}
          </div>
        </PanelSection>

        <PanelSection
          targetId="node-detail-metric-and-action-sections"
          title={t.quickActions}
        >
          <div className="ai-node-action-list">
            {quickActions.map((action) => (
              <QuickActionRow action={action} copy={t} key={action.label} />
            ))}
          </div>
        </PanelSection>

        <PanelSection
          className="ai-node-metadata-section"
          gapKind="layout/composition pattern"
          gapSeverity="inferred"
          targetId="node-metadata-cropped-continuation"
          title={t.metadata}
        >
          <AttributeList
            className="ai-node-attribute-list"
            density="compact"
            dividers
            labelWidth="1fr"
          >
            <AttributeItem
              label={t.nodeId}
              value="3"
              valueAlign="stretch"
              valueClassName="ai-node-attribute-value"
            />
            <AttributeItem
              label={t.provider}
              value={t.providerValue}
              valueAlign="stretch"
              valueClassName="ai-node-attribute-value"
            />
            <AttributeItem
              label={t.updated}
              value={t.updatedValue}
              valueAlign="stretch"
              valueClassName="ai-node-attribute-value"
            />
          </AttributeList>
        </PanelSection>
      </aside>
    </div>
  )
}

function PanelSection({
  children,
  className,
  gapKind = "component",
  gapSeverity = "approximation",
  targetId,
  title,
}: {
  children: React.ReactNode
  className?: string
  gapKind?: "component" | "layout/composition pattern"
  gapSeverity?: "approximation" | "inferred"
  targetId: string
  title: string
}) {
  return (
    <Card
      className={cn("ai-node-section-card ai-node-detail-gap", className)}
      data-gap={gapKind}
      data-gap-id={targetId}
      data-gap-severity={gapSeverity}
      footer={<div className="ai-node-section-body">{children}</div>}
      showDescription={false}
      showFooter
      showImage={false}
      showMoreButton={false}
      showSubtitle={false}
      title={<span>{title}</span>}
    />
  )
}

function MetricTile({
  copy: t,
  metric,
}: {
  copy: NodeCopy
  metric: NodeMetric
}) {
  return (
    <article className="ai-node-metric-tile">
      <span className="ai-node-metric-label">{t.metrics[metric.label]}</span>
      <strong>{metric.value}</strong>
      <Badge
        badgeStyle="light"
        className="ai-node-trend-badge"
        color={metric.tone}
        size="lg"
        type="leading-icon"
      >
        {metric.direction === "up" ? (
          <ChevronUpIcon aria-hidden="true" />
        ) : (
          <ChevronDownIcon aria-hidden="true" />
        )}
        {metric.change}
      </Badge>
    </article>
  )
}

function QuickActionRow({
  action,
  copy: t,
}: {
  action: QuickAction
  copy: NodeCopy
}) {
  const Icon = action.icon

  return (
    <div className="ai-node-action-item">
      <Button className="ai-node-action-button" size="lg" type="button" variant="ghost">
        <Icon aria-hidden="true" data-icon="inline-start" />
        {t.actions[action.label]}
        <ChevronRightIcon
          aria-hidden="true"
          className="ai-node-action-chevron"
          data-icon="inline-end"
          data-rtl-flip="true"
        />
      </Button>
    </div>
  )
}

function GraphBackdrop({ copy: t }: { copy: NodeCopy }) {
  return (
    <>
      <span className="ai-node-connector ai-node-connector--top" />
      <span className="ai-node-connector ai-node-connector--middle" />
      <span className="ai-node-connector ai-node-connector--bottom" />

      <GraphNode
        className="ai-node-graph-card--left"
        label={t.preprocess}
        status={t.normal}
      />
      <GraphNode
        active
        className="ai-node-graph-card--active"
        label={t.title}
        status={t.status}
      />
      <GraphNode
        className="ai-node-graph-card--lower"
        label={t.vectorStore}
        status={t.normal}
      />
    </>
  )
}

function GraphNode({
  active = false,
  className,
  label,
  status,
}: {
  active?: boolean
  className?: string
  label: string
  status: string
}) {
  return (
    <div
      className={cn(
        "ai-node-graph-card ai-node-detail-gap",
        active && "is-active",
        className
      )}
      data-gap="component"
      data-gap-id="node-graph-canvas-and-nodes"
    >
      <span
        className="ai-node-graph-icon ai-node-detail-gap"
        data-gap="icon asset"
        data-gap-id="node-directional-provider-icons"
      >
        {active ? <LinkIcon aria-hidden="true" /> : <DatabaseIcon aria-hidden="true" />}
      </span>
      <div>
        <strong>{label}</strong>
        <Badge
          badgeStyle="light"
          color={active ? "danger" : "blue"}
          size="sm"
          type="dot"
        >
          {status}
        </Badge>
      </div>
    </div>
  )
}
