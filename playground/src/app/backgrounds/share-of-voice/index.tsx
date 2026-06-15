import { Card } from "@/components/ui/card"

import {
  React,
  Badge,
  BadgeCheckIcon,
  Button,
  ChevronRightIcon,
  InfoIcon,
  Select,
  SelectMenuItem,
  Table,
  cn,
  type BackgroundImplementationProps,
  type TableColumn,
  type TableRowBase,
} from "../shared"
import "./styles.css"

type ShareOfVoiceCopy = {
  basedOn: string
  byNiche: string
  keyword: string
  niche: string
  shareOfVoice: string
  sov: string
  trend: string
  value: string
  viewAll: string
}

type ShareOfVoiceTone = "purple" | "rose" | "amber" | "blue" | "neutral"

type ShareOfVoiceRow = TableRowBase & {
  keyword: string
  label: string
  sov: string
  tone: ShareOfVoiceTone
}

const ltrCopy: ShareOfVoiceCopy = {
  basedOn: "Based on 616 keywords",
  byNiche: "By niche",
  keyword: "Keyword",
  niche: "Niche",
  shareOfVoice: "Share of Voice",
  sov: "SoV",
  trend: "+ 5.4%",
  value: "11.2K",
  viewAll: "View All",
}

const rtlCopy: ShareOfVoiceCopy = {
  basedOn: "بناء على 616 كلمة مفتاحية",
  byNiche: "حسب المجال",
  keyword: "الكلمات",
  niche: "المجال",
  shareOfVoice: "الحصة الصوتية",
  sov: "حصة الصوت",
  trend: "+ 5.4%",
  value: "11.2K",
  viewAll: "عرض الكل",
}

const shareRows = [
  {
    id: "credit-cards",
    keyword: "242",
    label: "Credit Cards",
    labelAr: "بطاقات الائتمان",
    sov: "4.5K",
    tone: "purple",
  },
  {
    id: "personal-banking",
    keyword: "185",
    label: "Personal Banking",
    labelAr: "الخدمات المصرفية الشخصية",
    sov: "2.7K",
    tone: "rose",
  },
  {
    id: "credit-monitoring",
    keyword: "110",
    label: "Credit Monitoring",
    labelAr: "مراقبة الائتمان",
    sov: "1.5K",
    tone: "amber",
  },
  {
    id: "commercial-banking",
    keyword: "55",
    label: "Commercial Banking",
    labelAr: "الخدمات المصرفية التجارية",
    sov: "1.3K",
    tone: "blue",
  },
  {
    id: "others",
    keyword: "24",
    label: "Others",
    labelAr: "أخرى",
    sov: "1.2K",
    tone: "neutral",
  },
] satisfies Array<
  ShareOfVoiceRow & {
    labelAr: string
  }
>

const shareSegments = [
  { tone: "purple", value: 41 },
  { tone: "rose", value: 25 },
  { tone: "amber", value: 15 },
  { tone: "blue", value: 10 },
  { tone: "neutral", value: 9 },
] satisfies Array<{ tone: ShareOfVoiceTone; value: number }>

export function ShareOfVoiceBackground({
  rtl = false,
}: BackgroundImplementationProps) {
  const copy = rtl ? rtlCopy : ltrCopy
  const rows = getRows(rtl)
  const columns = getColumns(copy)

  return (
    <div
      aria-label={
        rtl ? "خلفية اختبار الحصة الصوتية" : "Share of Voice Background"
      }
      className={cn("share-of-voice-canvas dark", rtl && "is-rtl")}
      dir={rtl ? "rtl" : "ltr"}
      role="group"
    >
      <div
        aria-hidden="true"
        className="share-of-voice-backdrop share-of-voice-gap"
        data-gap="layout/composition pattern"
        data-gap-id="share-of-voice-presentation-shell"
      >
        <span className="share-of-voice-grid-line share-of-voice-grid-line--left" />
        <span className="share-of-voice-grid-line share-of-voice-grid-line--right" />
        <span className="share-of-voice-grid-line share-of-voice-grid-line--top" />
        <span className="share-of-voice-grid-line share-of-voice-grid-line--bottom" />
        <span className="share-of-voice-arc share-of-voice-arc--left-top" />
        <span className="share-of-voice-arc share-of-voice-arc--right-top" />
        <span className="share-of-voice-arc share-of-voice-arc--left-bottom" />
        <span className="share-of-voice-arc share-of-voice-arc--right-bottom" />
      </div>

      <section
        aria-label={copy.shareOfVoice}
        className="share-of-voice-panel"
      >
        <Card
          className="share-of-voice-card share-of-voice-gap"
          data-gap="component"
          data-gap-id="share-of-voice-analytics-card"
          data-gap-severity="approximation"
          footer={
            <ShareOfVoiceCardBody columns={columns} copy={copy} rows={rows} />
          }
          showDescription={false}
          showFooter
          showImage={false}
          showMoreButton={false}
          showSubtitle={false}
          title={
            <span className="share-of-voice-title">
              {copy.shareOfVoice}
              <InfoIcon aria-hidden="true" />
            </span>
          }
        />

        <footer
          className="share-of-voice-footer share-of-voice-gap"
          data-gap="token"
          data-gap-id="share-of-voice-dark-elevation"
          data-gap-severity="approximation"
        >
          <div className="share-of-voice-keywords">
            <BadgeCheckIcon aria-hidden="true" />
            <span>{copy.basedOn}</span>
          </div>
          <Button
            className="share-of-voice-view-button"
            size="sm"
            type="button"
            variant="ghost"
          >
            {copy.viewAll}
            <ChevronRightIcon data-icon="inline-end" data-rtl-flip="true" />
          </Button>
        </footer>
      </section>
    </div>
  )
}

export function ShareOfVoiceRtlBackground() {
  return <ShareOfVoiceBackground rtl />
}

function ShareOfVoiceCardBody({
  columns,
  copy,
  rows,
}: {
  columns: TableColumn<ShareOfVoiceRow>[]
  copy: ShareOfVoiceCopy
  rows: ShareOfVoiceRow[]
}) {
  return (
    <div className="share-of-voice-card-body">
      <div
        className="share-of-voice-summary share-of-voice-gap"
        data-gap="component"
        data-gap-id="share-of-voice-chart-summary"
        data-gap-severity="approximation"
      >
        <div className="share-of-voice-metric">
          <strong>{copy.value}</strong>
          <Badge
            badgeStyle="light"
            className="share-of-voice-trend"
            color="green"
            size="lg"
          >
            {copy.trend}
          </Badge>
        </div>

        <Select
          className="share-of-voice-select"
          defaultSelectValue="niche"
          hasHelperText={false}
          hasInformationIcon={false}
          hasLabel={false}
          hasLeadingIcon={false}
          size="lg"
          triggerProps={{ "aria-label": copy.byNiche }}
          value={copy.byNiche}
        >
          <SelectMenuItem label={copy.byNiche} selected value="niche" />
        </Select>
      </div>

      <div
        aria-label={copy.shareOfVoice}
        className="share-of-voice-stack share-of-voice-gap"
        data-gap="component"
        data-gap-id="share-of-voice-chart-summary"
        data-gap-severity="approximation"
        role="img"
      >
        {shareSegments.map((segment) => (
          <span
            data-tone={segment.tone}
            key={segment.tone}
            style={
              {
                "--share-of-voice-segment": segment.value,
              } as React.CSSProperties
            }
          />
        ))}
      </div>

      <div
        className="share-of-voice-table share-of-voice-gap"
        data-gap="component"
        data-gap-id="share-of-voice-analytics-table"
        data-gap-severity="approximation"
      >
        <Table columns={columns} rows={rows} size="lg" />
      </div>
    </div>
  )
}

function getRows(rtl: boolean): ShareOfVoiceRow[] {
  return shareRows.map(({ label, labelAr, ...row }) => ({
    ...row,
    label: rtl ? labelAr : label,
  }))
}

function getColumns(copy: ShareOfVoiceCopy): TableColumn<ShareOfVoiceRow>[] {
  return [
    {
      header: copy.niche,
      id: "niche",
      minWidth: 300,
      renderCell: (row) => (
        <span className="share-of-voice-niche-cell">
          <span aria-hidden="true" data-tone={row.tone} />
          <span>{row.label}</span>
        </span>
      ),
      width: "fill",
    },
    {
      align: "end",
      header: copy.keyword,
      id: "keyword",
      item: (row) => ({ type: "text", value: row.keyword }),
      width: 160,
    },
    {
      align: "end",
      header: copy.sov,
      id: "sov",
      item: (row) => ({ type: "text", value: row.sov }),
      width: 120,
    },
  ]
}
