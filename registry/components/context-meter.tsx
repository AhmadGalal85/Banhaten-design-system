"use client"

import * as React from "react"

import { cn } from "@/lib/utils"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"

import "./context-meter.css"

type ContextMeterLevel = "low" | "medium" | "high"

type ContextMeterProps = Omit<React.HTMLAttributes<HTMLElement>, "children"> & {
  /** From this value the ring turns danger. */
  dangerAt?: number
  disabled?: boolean
  /** Accessible name, built from the rounded percentage. */
  label?: (percent: number) => string
  /** Shows the percentage next to the ring. */
  showValue?: boolean
  /**
   * Text shown on hover and on focus. Left out, the meter shows its accessible
   * name whenever the percentage is not visible. `true` always shows that
   * name, `false` turns the tooltip off, and any other node replaces it.
   */
  tooltip?: React.ReactNode
  /** Share of the context in use, from 0 to 100. */
  value: number
  /** From this value the ring turns warning. */
  warningAt?: number
}

const defaultLabel = (percent: number) => `${percent}% of context used`

function levelOf(percent: number, warningAt: number, dangerAt: number): ContextMeterLevel {
  if (percent >= dangerAt) return "high"
  return percent >= warningAt ? "medium" : "low"
}

/**
 * A small ring that shows how full the chat context is. Hovering or focusing
 * it states the number in a tooltip. It is a meter by default and becomes a
 * button when it gets an `onClick`, for example as the trigger of a Popover
 * holding a Context Window.
 */
const ContextMeter = React.forwardRef<HTMLElement, ContextMeterProps>(
  function ContextMeter(
    {
      className,
      dangerAt = 90,
      disabled = false,
      label = defaultLabel,
      showValue = false,
      tooltip,
      value,
      warningAt = 70,
      ...props
    },
    ref
  ) {
    const percent = Math.round(Math.min(100, Math.max(0, value)))
    const level = levelOf(percent, warningAt, dangerAt)
    const content = (
      <>
        <svg aria-hidden="true" data-slot="context-meter-ring" viewBox="0 0 18 18">
          <circle cx="9" cy="9" data-slot="context-meter-track" r="7.5" />
          <circle
            cx="9"
            cy="9"
            data-slot="context-meter-value"
            pathLength={100}
            r="7.5"
            strokeDasharray={`${percent} 100`}
          />
        </svg>
        {showValue ? (
          <span aria-hidden="true" data-slot="context-meter-label">
            {percent}%
          </span>
        ) : null}
      </>
    )
    const name = label(percent)
    const tip =
      disabled || tooltip === false
        ? null
        : tooltip === undefined
          ? showValue
            ? null
            : name
          : tooltip === true
            ? name
            : tooltip
    const hasTip = tip !== null && tip !== ""
    // A Popover trigger passes aria-expanded: its panel replaces the tooltip.
    const expanded = String(props["aria-expanded"]) === "true"
    const [tipOpen, setTipOpen] = React.useState(false)
    const shared = {
      "aria-label": name,
      "data-level": level,
      "data-slot": "context-meter",
      className: cn("min-w-0", className),
    }
    // The tooltip repeats the name, so it must not also become a description.
    const describedBy =
      hasTip && tip === name
        ? { "aria-describedby": props["aria-describedby"] }
        : null

    // A trigger (Popover) or a click handler makes it a real button.
    const element =
      props.onClick !== undefined ? (
        <button
          disabled={disabled}
          ref={ref as React.Ref<HTMLButtonElement>}
          type="button"
          {...shared}
          {...(props as React.ButtonHTMLAttributes<HTMLButtonElement>)}
          {...describedBy}
        >
          {content}
        </button>
      ) : (
        <span
          aria-valuemax={100}
          aria-valuemin={0}
          aria-valuenow={percent}
          ref={ref as React.Ref<HTMLSpanElement>}
          role="meter"
          // Focusable, so the tooltip is reachable without a pointer.
          tabIndex={hasTip ? 0 : undefined}
          {...shared}
          {...props}
          {...describedBy}
        >
          {content}
        </span>
      )

    if (!hasTip) return element

    return (
      <TooltipProvider>
        <Tooltip onOpenChange={setTipOpen} open={tipOpen && !expanded}>
          <TooltipTrigger asChild>{element}</TooltipTrigger>
          <TooltipContent pointerPosition="bottom-center" showShortcut={false}>
            {tip}
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
    )
  }
)

export { ContextMeter }
export type { ContextMeterLevel, ContextMeterProps }
