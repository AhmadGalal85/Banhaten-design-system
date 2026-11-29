import * as React from "react"

import { cn } from "@/lib/utils"
import { Progress, type ProgressTone } from "@/components/ui/progress"

import "./usage-card.css"

type UsageCardItem = {
  /** One line under the bar, such as when the limit resets. */
  hint?: React.ReactNode
  id: string
  label: React.ReactNode
  /** Largest value of the bar. */
  max?: number
  /** Fill color of the bar. */
  tone?: ProgressTone
  /** How much has been used, from 0 to `max`. */
  value: number
  /** Text at the end of the row, such as "62% used". Count what is used on every row. */
  valueLabel?: React.ReactNode
}

type UsageCardProps = Omit<React.ComponentProps<"div">, "title"> & {
  /** Shown beside the title, such as a Badge naming the plan. */
  badge?: React.ReactNode
  /** Under a hairline at the bottom, such as a "See plans" Button. */
  footer?: React.ReactNode
  items: readonly UsageCardItem[]
  title?: React.ReactNode
}

function UsageCardRow({ item }: { item: UsageCardItem }) {
  const labelId = React.useId()

  return (
    <li data-slot="usage-card-item">
      <div data-slot="usage-card-item-header">
        <span data-slot="usage-card-item-label" dir="auto" id={labelId}>
          {item.label}
        </span>
        {item.valueLabel === undefined || item.valueLabel === null ? null : (
          <span data-slot="usage-card-item-value">{item.valueLabel}</span>
        )}
      </div>
      <Progress
        aria-labelledby={labelId}
        labelPosition="none"
        max={item.max ?? 100}
        size="sm"
        tone={item.tone}
        value={item.value}
      />
      {item.hint ? <p data-slot="usage-card-item-hint">{item.hint}</p> : null}
    </li>
  )
}

/**
 * Plan limits that reset on a date: one row per limit with a label, what has
 * been used, a bar, and when it resets.
 */
const UsageCard = React.forwardRef<HTMLDivElement, UsageCardProps>(
  function UsageCard({ badge, className, footer, items, title = "Usage", ...props }, ref) {
    const titleId = React.useId()

    return (
      <div
        aria-labelledby={titleId}
        data-slot="usage-card"
        ref={ref}
        role="group"
        className={cn("min-w-0", className)}
        {...props}
      >
        <div data-slot="usage-card-header">
          <span data-slot="usage-card-title" dir="auto" id={titleId}>
            {title}
          </span>
          {badge}
        </div>
        <ul aria-labelledby={titleId} data-slot="usage-card-items">
          {items.map((item) => (
            <UsageCardRow item={item} key={item.id} />
          ))}
        </ul>
        {footer ? <div data-slot="usage-card-footer">{footer}</div> : null}
      </div>
    )
  }
)

export { UsageCard }
export type { UsageCardItem, UsageCardProps }
