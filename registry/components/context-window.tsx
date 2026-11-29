import * as React from "react"

import { cn } from "@/lib/utils"

import "./context-window.css"

type ContextWindowTone =
  | "brand"
  | "purple"
  | "sky"
  | "amber"
  | "green"
  | "golden"
  | "red"
  | "neutral"

type ContextWindowSegment = {
  id: string
  label: React.ReactNode
  /** Color of the segment and its legend dot. Defaults to a fixed order. */
  tone?: ContextWindowTone
  /** Size of the segment, in the same unit as `total`. */
  value: number
  /** Text shown for the value, for example "12k". Defaults to the number. */
  valueLabel?: React.ReactNode
}

type ContextWindowLabels = {
  /** Accessible name of the bar, built from the rounded percentage. */
  bar: (percent: number) => string
}

type ContextWindowProps = Omit<React.ComponentProps<"div">, "title"> & {
  /** Buttons under the note, such as "Compact now" and "New chat". */
  actions?: React.ReactNode
  labels?: Partial<ContextWindowLabels>
  /** Small print above the actions, such as when the chat compacts on its own. */
  note?: React.ReactNode
  /** What fills the context. Without segments the bar shows `used` as one fill. */
  segments?: readonly ContextWindowSegment[]
  /** One line under the title, such as "84k of 200k tokens used in this chat". */
  summary?: React.ReactNode
  /** `card` draws its own raised surface; `plain` leaves it to a Popover. */
  surface?: "card" | "plain"
  title?: React.ReactNode
  /** Size of the whole context. */
  total: number
  /** How much of it is in use. */
  used: number
}

const defaultLabels: ContextWindowLabels = {
  bar: (percent) => `${percent}% of context used`,
}

const toneOrder: readonly ContextWindowTone[] = ["purple", "sky", "amber", "brand", "green", "golden"]

const share = (value: number, total: number) =>
  total > 0 ? Math.min(100, Math.max(0, (value / total) * 100)) : 0

/**
 * The detail behind a Context Meter: how full the chat context is, what fills
 * it, when it compacts, and what the person can do about it.
 */
const ContextWindow = React.forwardRef<HTMLDivElement, ContextWindowProps>(
  function ContextWindow(
    {
      actions,
      className,
      labels: labelOverrides,
      note,
      segments,
      summary,
      surface = "card",
      title = "Context window",
      total,
      used,
      ...props
    },
    ref
  ) {
    const labels = { ...defaultLabels, ...labelOverrides }
    const titleId = React.useId()
    const percent = Math.round(share(used, total))
    const parts =
      segments && segments.length > 0
        ? segments.map((segment, index) => ({
            ...segment,
            tone: segment.tone ?? toneOrder[index % toneOrder.length],
          }))
        : null

    return (
      <div
        aria-labelledby={titleId}
        data-slot="context-window"
        data-surface={surface}
        ref={ref}
        role="group"
        className={cn("min-w-0", className)}
        {...props}
      >
        <div data-slot="context-window-header">
          <span data-slot="context-window-title" dir="auto" id={titleId}>
            {title}
          </span>
          <span data-slot="context-window-percent">{percent}%</span>
        </div>
        {summary ? <p data-slot="context-window-summary">{summary}</p> : null}
        <div aria-label={labels.bar(percent)} data-slot="context-window-bar" role="img">
          {parts ? (
            parts.map((segment) => (
              <span
                data-slot="context-window-segment"
                data-tone={segment.tone}
                key={segment.id}
                style={{ inlineSize: `${share(segment.value, total)}%` }}
              />
            ))
          ) : (
            <span
              data-slot="context-window-segment"
              data-tone="brand"
              style={{ inlineSize: `${share(used, total)}%` }}
            />
          )}
        </div>
        {parts ? (
          <dl data-slot="context-window-legend">
            {parts.map((segment) => (
              <div data-slot="context-window-legend-item" key={segment.id}>
                <dt>
                  <span aria-hidden="true" data-slot="context-window-dot" data-tone={segment.tone} />
                  <span dir="auto">{segment.label}</span>
                </dt>
                <dd>{segment.valueLabel ?? segment.value}</dd>
              </div>
            ))}
          </dl>
        ) : null}
        {note ? <p data-slot="context-window-note">{note}</p> : null}
        {actions ? <div data-slot="context-window-actions">{actions}</div> : null}
      </div>
    )
  }
)

export { ContextWindow }
export type {
  ContextWindowLabels,
  ContextWindowProps,
  ContextWindowSegment,
  ContextWindowTone,
}
