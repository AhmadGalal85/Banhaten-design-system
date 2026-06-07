import {
  BrainIcon,
  CheckCheckIcon,
  CircleDollarSignIcon,
  InfoIcon,
  SparklesIcon,
} from "lucide-react"

import { Button, React, cn } from "../shared"
import "./styles.css"

type PlanReviewCostBackgroundProps = {
  rtl?: boolean
}

const planRows = [
  {
    icon: BrainIcon,
    label: "Analysis",
    rtlLabel: "التحليل",
    value: "Standard",
    rtlValue: "قياسي",
  },
  {
    icon: CheckCheckIcon,
    label: "Clauses",
    rtlLabel: "البنود",
    value: "~120",
    rtlValue: "~١٢٠",
  },
  {
    icon: CircleDollarSignIcon,
    label: "Tokens",
    rtlLabel: "الرموز",
    value: "480",
    rtlValue: "٤٨٠",
    info: true,
  },
]

export function PlanReviewCostBackground({
  rtl = false,
}: PlanReviewCostBackgroundProps) {
  return (
    <div
      aria-label={rtl ? "خلفية تكلفة مراجعة الخطة" : "Plan Review Cost Background"}
      className="plan-review-canvas"
      data-rtl={rtl ? "true" : "false"}
      dir={rtl ? "rtl" : "ltr"}
      role="group"
    >
      <section
        className="plan-review-message plan-review-gap plan-review-gap--composed"
        data-gap="approximation"
        data-gap-id="assistant-plan-notice"
      >
        <span
          className="plan-review-bot-mark"
          aria-hidden="true"
        >
          <SparklesIcon />
        </span>
        <p>{rtl ? "بدون رسوم — مشمول في خطتك 👍" : "No charge — included in your plan 👍"}</p>
      </section>

      <article
        className="plan-review-card plan-review-gap plan-review-gap--composed"
        data-gap="approximation"
        data-gap-id="plan-analysis-summary-card"
      >
        <div className="plan-review-row-list">
          {planRows.map((row) => (
            <PlanReviewRow key={row.label} row={row} rtl={rtl} />
          ))}
        </div>

        <div className="plan-review-total-row">
          <span>{rtl ? "إجمالي التكلفة" : "Total Cost"}</span>
          <span className="plan-review-price" dir="ltr">
            <s>{rtl ? "$٠٫٠٤" : "$0.04"}</s>
            <strong>{rtl ? "$٠٫٠٠" : "$0.00"}</strong>
          </span>
        </div>
      </article>

      <Button
        className="plan-review-button plan-review-gap plan-review-gap--composed"
        data-gap="approximation"
        data-gap-id="plan-review-primary-action"
        size="xl"
      >
        {rtl ? "بدء المراجعة" : "Start Review"}
      </Button>

      <footer
        className="plan-review-footer plan-review-gap plan-review-gap--composed"
        data-gap="approximation"
        data-gap-id="plan-review-footer-link"
      >
        <span>{rtl ? "مشمول في خطتك" : "Included in your plan"}</span>
        <span aria-hidden="true">·</span>
        <a href="#background-plan-review-cost">
          {rtl ? "الترقية لاستخدام غير محدود" : "Upgrade for unlimited"}
        </a>
      </footer>
    </div>
  )
}

export function PlanReviewCostBackgroundRtl() {
  return <PlanReviewCostBackground rtl />
}

function PlanReviewRow({
  row,
  rtl,
}: {
  row: (typeof planRows)[number]
  rtl: boolean
}) {
  const Icon = row.icon

  return (
    <div className="plan-review-row">
      <Icon aria-hidden="true" />
      <span>{rtl ? row.rtlLabel : row.label}</span>
      <strong className={cn(row.info && "has-info")}>
        {rtl ? row.rtlValue : row.value}
        {row.info ? <InfoIcon aria-hidden="true" /> : null}
      </strong>
    </div>
  )
}
