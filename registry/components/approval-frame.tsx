"use client"

import * as React from "react"
import {
  KeyboardReturn as KeyboardReturnIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

import "./approval-card.css"

/** Tint of the header's icon tile. */
type ApprovalTone = "info" | "warning" | "success"

/** Props every ready-made approval card shares. */
type ApprovalCardBaseProps = Omit<
  React.ComponentProps<"div">,
  "children" | "title"
> & {
  /** Primary action label. Each card has its own default. */
  approveLabel?: string
  /** Header copy. Each card has its own default. */
  title?: React.ReactNode
}

type ApprovalFrameProps = Omit<React.ComponentProps<"div">, "title"> & {
  /** Keeps the primary action disabled until the decision is complete. */
  approveDisabled?: boolean
  approveLabel: string
  /** Start of the action row, such as a step counter or a countdown. */
  footerStart?: React.ReactNode
  /** Controls at the end of the header, such as download or expand. */
  headerActions?: React.ReactNode
  /** Header glyph, shown in a tile tinted by `tone`. */
  icon: React.ReactNode
  onApprove: () => void
  onSecondary: () => void
  secondaryLabel: string
  title: React.ReactNode
  tone: ApprovalTone
}

/**
 * Layout every approval card shares: a tinted icon header, the body, and an
 * action row with a secondary and a primary action. The ready-made cards
 * compose it; compose it yourself for another kind of decision.
 */
const ApprovalFrame = React.forwardRef<HTMLDivElement, ApprovalFrameProps>(
  function ApprovalFrame(
    {
      approveDisabled = false,
      approveLabel,
      children,
      className,
      footerStart,
      headerActions,
      icon,
      onApprove,
      onSecondary,
      secondaryLabel,
      title,
      tone,
      ...props
    },
    ref
  ) {
    return (
      <div
        data-slot="approval-card"
        ref={ref}
        className={cn(
          "relative flex min-w-0 max-w-full flex-col",
          className
        )}
        {...props}
      >
        <div data-slot="approval-card-header">
          <span aria-hidden="true" className="bh-smooth-icon" data-slot="approval-card-icon" data-tone={tone}>
            {icon}
          </span>
          <div data-slot="approval-card-title" dir="auto">
            {title}
          </div>
          {headerActions ? (
            <div data-slot="approval-card-header-actions">{headerActions}</div>
          ) : null}
        </div>

        {children}

        <div data-slot="approval-card-actions">
          {/* Without a start slot, a spacer keeps the buttons at the end. */}
          {footerStart ?? (
            <span aria-hidden="true" data-slot="approval-card-spacer" />
          )}
          <div data-slot="approval-card-buttons">
            <Button onClick={onSecondary} size="md" variant="soft">
              {secondaryLabel}
            </Button>
            <Button disabled={approveDisabled} onClick={onApprove} size="md">
              {approveLabel}
              <KeyboardReturnIcon data-icon="inline-end" data-rtl-flip="true" />
            </Button>
          </div>
        </div>
      </div>
    )
  }
)

export { ApprovalFrame }
export type { ApprovalCardBaseProps, ApprovalFrameProps, ApprovalTone }
