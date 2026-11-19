"use client"

import * as React from "react"
import { InfoIcon, LoaderCircleIcon } from "lucide-react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

type ProgressSize = "sm" | "lg"
type ProgressStatus = "loading" | "completed" | "error"
type ProgressHelperTone = "default" | "danger"
type ProgressLabelPosition = "top" | "bottom" | "none" | "inline"
type ProgressTone =
  | "default"
  | "green"
  | "golden"
  | "amber"
  | "red"
  | "purple"
  | "sky"
  | "neutral"

const progressVariants = cva(
  [
    "group/progress flex w-full min-w-0 text-[var(--bh-content-default)]",
    "[--bh-progress-track-height-current:var(--bh-space-md-8)]",
    "[--bh-progress-indicator-size:var(--bh-space-3xl-16)]",
    "[--bh-progress-gap:var(--bh-space-sm-6)]",
  ],
  {
    variants: {
      size: {
        sm: "[--bh-progress-track-height-current:var(--bh-space-xs-4)]",
        lg: "[--bh-progress-track-height-current:var(--bh-space-md-8)]",
      },
      labelPosition: {
        top: "flex-col items-start gap-[var(--bh-progress-gap)]",
        bottom: "flex-col items-start gap-[var(--bh-progress-gap)]",
        none: "flex-col items-start gap-[var(--bh-progress-gap)]",
        inline: "items-center gap-[var(--bh-progress-gap)]",
      },
    },
    defaultVariants: {
      size: "lg",
      labelPosition: "top",
    },
  }
)

const progressTrackVariants = cva(
  "relative w-full min-w-0 overflow-hidden rounded-[var(--bh-radius-full)] bg-[var(--bh-bg-neutral-soft)]",
  {
    variants: {
      size: {
        sm: "h-[var(--bh-space-xs-4)]",
        lg: "h-[var(--bh-space-md-8)]",
      },
    },
    defaultVariants: {
      size: "lg",
    },
  }
)

// Library _Progress line Color variants.
const progressFillVariants = cva(
  "absolute inset-y-0 start-0 block min-w-[var(--bh-progress-track-height-current)] rounded-[var(--bh-radius-full)]",
  {
    variants: {
      tone: {
        default: "bg-[var(--bh-interactive-indicator-default)]",
        green: "bg-[var(--bh-bg-success-default)]",
        golden: "bg-[var(--bh-bg-accent-golden-default)]",
        amber: "bg-[var(--bh-bg-accent-amber-default)]",
        red: "bg-[var(--bh-bg-danger-default)]",
        purple: "bg-[var(--bh-bg-accent-purple-default)]",
        sky: "bg-[var(--bh-bg-accent-sky-base)]",
        neutral: "bg-[var(--bh-bg-neutral-default)]",
      },
    },
    defaultVariants: {
      tone: "default",
    },
  }
)

type ProgressProps = Omit<React.ComponentPropsWithoutRef<"div">, "children"> &
  VariantProps<typeof progressVariants> & {
    getValueLabel?: (value: number, percent: number) => string
    helperText?: React.ReactNode
    /** Helper text color, matching the library _Progress helper text Danger variant. Defaults to danger when status is error. */
    helperTone?: ProgressHelperTone
    indicator?: React.ReactNode
    infoLabel?: string
    label?: React.ReactNode
    max?: number
    min?: number
    optional?: React.ReactNode
    showIndicator?: boolean
    showInfo?: boolean
    showSpinner?: boolean
    /** Icon after the indicator text, matching the library _Progress Indicator types: Loading, Completed, Error. */
    status?: ProgressStatus
    /** Custom icon after the indicator text (library Custom icon type). Overrides the status icon. */
    statusIcon?: React.ReactNode
    /** Fill color, matching the library _Progress line Color variants. Defaults to the brand indicator. */
    tone?: ProgressTone
    value?: number
  }

const Progress = React.forwardRef<HTMLDivElement, ProgressProps>(function Progress({
  "aria-describedby": ariaDescribedBy,
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledBy,
  className,
  getValueLabel,
  helperText,
  helperTone,
  indicator,
  infoLabel = "More information",
  label,
  labelPosition,
  max = 100,
  min = 0,
  optional,
  showIndicator,
  showInfo = false,
  showSpinner = false,
  size,
  status,
  statusIcon,
  tone = "default",
  value = 0,
  ...props
}, ref) {
  const selectedLabelPosition = labelPosition ?? "top"
  const selectedSize = size ?? "lg"
  const labelId = React.useId()
  const helperId = React.useId()
  const { clampedValue, maxValue, minValue, percent } = getProgressValue({
    max,
    min,
    value,
  })
  const roundedPercent = Math.round(percent)
  const valueLabel = getValueLabel?.(clampedValue, percent)
  const shouldShowIndicator =
    showIndicator ?? selectedLabelPosition !== "none"
  const visibleIndicator = indicator ?? `${roundedPercent}%`
  const resolvedStatus: ProgressStatus | undefined =
    status ?? (showSpinner ? "loading" : undefined)
  const resolvedHelperTone =
    helperTone ?? (resolvedStatus === "error" ? "danger" : "default")
  const indicatorProps = {
    indicator: visibleIndicator,
    status: resolvedStatus,
    statusIcon,
  }
  const hasLabel = hasRenderableContent(label)
  const hasOptional = hasRenderableContent(optional)
  const hasHelperText = hasRenderableContent(helperText)
  const hasHeader =
    selectedLabelPosition !== "none" &&
    selectedLabelPosition !== "inline" &&
    (hasLabel || hasOptional || showInfo || shouldShowIndicator)
  // Only point at the label when it is on screen: the inline and none
  // positions don't render it, so a plain-text label becomes the name instead.
  const labelRendered = hasHeader && hasLabel
  const labelledBy =
    ariaLabelledBy ?? (labelRendered && !ariaLabel ? labelId : undefined)
  const accessibleLabel =
    ariaLabel ??
    (!labelRendered && !ariaLabelledBy && typeof label === "string"
      ? label
      : undefined)
  const describedBy =
    [ariaDescribedBy, hasHelperText ? helperId : undefined]
      .filter(Boolean)
      .join(" ") || undefined

  return (
    <div
      data-label-position={selectedLabelPosition}
      data-size={selectedSize}
      data-slot="progress"
      data-status={resolvedStatus}
      data-tone={tone}
      ref={ref}
      className={cn(
        progressVariants({
          labelPosition: selectedLabelPosition,
          size: selectedSize,
        }),
        className
      )}
      {...props}
    >
      {selectedLabelPosition === "top" && hasHeader ? (
        <ProgressHeader
          {...indicatorProps}
          infoLabel={infoLabel}
          label={label}
          labelId={labelId}
          optional={optional}
          showIndicator={shouldShowIndicator}
          showInfo={showInfo}
        />
      ) : null}

      <ProgressTrack
        ariaDescribedBy={describedBy}
        ariaLabel={accessibleLabel}
        ariaLabelledBy={labelledBy}
        max={maxValue}
        min={minValue}
        percent={percent}
        size={selectedSize}
        tone={tone}
        value={clampedValue}
        valueLabel={valueLabel}
      />

      {selectedLabelPosition === "bottom" && hasHeader ? (
        <ProgressHeader
          {...indicatorProps}
          infoLabel={infoLabel}
          label={label}
          labelId={labelId}
          optional={optional}
          showIndicator={shouldShowIndicator}
          showInfo={showInfo}
        />
      ) : null}

      {selectedLabelPosition === "inline" && shouldShowIndicator ? (
        <ProgressIndicator {...indicatorProps} />
      ) : null}

      {hasHelperText ? (
        <p
          data-slot="progress-helper-text"
          data-tone={resolvedHelperTone}
          dir="auto"
          id={helperId}
          className={cn(
            "m-0 w-full text-start text-[length:var(--bh-text-body-2xs-regular-font-size)] font-[var(--bh-text-body-2xs-regular-font-weight)] leading-[var(--bh-text-body-2xs-regular-line-height)] tracking-[var(--bh-text-body-2xs-regular-letter-spacing)]",
            resolvedHelperTone === "danger"
              ? "text-[var(--bh-content-danger-default)]"
              : "text-[var(--bh-content-subtle)]"
          )}
        >
          {helperText}
        </p>
      ) : null}
    </div>
  )
})

Progress.displayName = "Progress"

function ProgressHeader({
  indicator,
  infoLabel,
  label,
  labelId,
  optional,
  showIndicator,
  showInfo,
  status,
  statusIcon,
}: {
  indicator: React.ReactNode
  infoLabel: string
  label: React.ReactNode
  labelId: string
  optional: React.ReactNode
  showIndicator: boolean
  showInfo: boolean
  status?: ProgressStatus
  statusIcon?: React.ReactNode
}) {
  return (
    <div
      data-slot="progress-header"
      className="flex w-full min-w-0 items-center gap-[var(--bh-space-md-8)]"
    >
      <span
        data-slot="progress-label-group"
        className="flex min-w-0 flex-1 items-center gap-[var(--bh-space-xs-4)]"
      >
        {hasRenderableContent(label) ? (
          <span
            data-slot="progress-label"
            dir="auto"
            id={labelId}
            className="min-w-0 truncate text-start text-[length:var(--bh-text-body-xs-medium-font-size)] font-[var(--bh-text-body-xs-medium-font-weight)] leading-[var(--bh-text-body-xs-medium-line-height)] tracking-[var(--bh-text-body-xs-medium-letter-spacing)] text-[var(--bh-content-default)]"
          >
            {label}
          </span>
        ) : null}
        {hasRenderableContent(optional) ? (
          <span
            data-slot="progress-optional"
            dir="auto"
            className="order-2 min-w-0 truncate text-start text-[length:var(--bh-text-body-xs-regular-font-size)] font-[var(--bh-text-body-xs-regular-font-weight)] leading-[var(--bh-text-body-xs-regular-line-height)] tracking-[var(--bh-text-body-xs-regular-letter-spacing)] text-[var(--bh-content-subtle)] rtl:order-3"
          >
            {optional}
          </span>
        ) : null}
        {showInfo ? (
          <span
            aria-label={infoLabel}
            data-slot="progress-info"
            role="img"
            title={infoLabel}
            className="order-3 inline-flex size-[var(--bh-progress-indicator-size)] shrink-0 items-center justify-center text-[var(--bh-content-muted)] rtl:order-2 [&_svg]:size-[var(--bh-progress-indicator-size)]"
          >
            <InfoIcon aria-hidden="true" />
          </span>
        ) : null}
      </span>

      {showIndicator ? (
        <ProgressIndicator
          indicator={indicator}
          status={status}
          statusIcon={statusIcon}
        />
      ) : null}
    </div>
  )
}

function ProgressTrack({
  ariaDescribedBy,
  ariaLabel,
  ariaLabelledBy,
  max,
  min,
  percent,
  size,
  tone,
  value,
  valueLabel,
}: {
  ariaDescribedBy?: string
  ariaLabel?: string
  ariaLabelledBy?: string
  max: number
  min: number
  percent: number
  size: ProgressSize
  tone: ProgressTone
  value: number
  valueLabel?: string
}) {
  return (
    <div
      aria-describedby={ariaDescribedBy}
      aria-label={ariaLabel}
      aria-labelledby={ariaLabelledBy}
      aria-valuemax={max}
      aria-valuemin={min}
      aria-valuenow={value}
      aria-valuetext={valueLabel}
      data-slot="progress-track"
      role="progressbar"
      className={progressTrackVariants({ size })}
    >
      <span
        data-slot="progress-fill"
        className={progressFillVariants({ tone })}
        style={{ inlineSize: `${percent}%` }}
      />
    </div>
  )
}

function ProgressIndicator({
  indicator,
  status,
  statusIcon,
}: {
  indicator: React.ReactNode
  status?: ProgressStatus
  statusIcon?: React.ReactNode
}) {
  const hasCustomIcon = hasRenderableContent(statusIcon)

  return (
    <span
      aria-hidden="true"
      data-slot="progress-indicator"
      className="flex shrink-0 items-center gap-[var(--bh-space-xxs-2)] text-[length:var(--bh-text-body-2xs-regular-font-size)] font-[var(--bh-text-body-2xs-regular-font-weight)] leading-[var(--bh-text-body-2xs-regular-line-height)] tracking-[var(--bh-text-body-2xs-regular-letter-spacing)] text-[var(--bh-content-subtle)]"
    >
      {hasRenderableContent(indicator) ? (
        <span data-slot="progress-indicator-value" dir="auto">
          {indicator}
        </span>
      ) : null}
      {hasCustomIcon ? (
        <span
          data-slot="progress-indicator-icon"
          className="inline-flex size-[var(--bh-progress-indicator-size)] shrink-0 items-center justify-center text-[var(--bh-content-muted)] [&_svg:not([class*='size-'])]:size-[var(--bh-progress-indicator-size)]"
        >
          {statusIcon}
        </span>
      ) : status === "loading" ? (
        <LoaderCircleIcon
          data-slot="progress-indicator-spinner"
          className="size-[var(--bh-progress-indicator-size)] animate-spin text-[var(--bh-content-muted)]"
        />
      ) : status === "completed" ? (
        <ProgressStatusFillIcon
          data-slot="progress-indicator-icon"
          path={checkboxCircleFillPath}
          className="text-[var(--bh-content-success-default)]"
        />
      ) : status === "error" ? (
        <ProgressStatusFillIcon
          data-slot="progress-indicator-icon"
          path={closeCircleFillPath}
          className="text-[var(--bh-content-danger-default)]"
        />
      ) : null}
    </span>
  )
}

// Remix checkbox-circle-fill and close-circle-fill, the library _Progress Indicator icons.
const checkboxCircleFillPath =
  "M12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12C22 17.5228 17.5228 22 12 22ZM11.0026 16L18.0737 8.92893L16.6595 7.51472L11.0026 13.1716L8.17421 10.3431L6.75999 11.7574L11.0026 16Z"
const closeCircleFillPath =
  "M12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12C22 17.5228 17.5228 22 12 22ZM12 10.5858L9.17157 7.75736L7.75736 9.17157L10.5858 12L7.75736 14.8284L9.17157 16.2426L12 13.4142L14.8284 16.2426L16.2426 14.8284L13.4142 12L16.2426 9.17157L14.8284 7.75736L12 10.5858Z"

function ProgressStatusFillIcon({
  className,
  path,
  ...props
}: React.ComponentProps<"svg"> & { path: string }) {
  return (
    <svg
      aria-hidden="true"
      fill="none"
      focusable="false"
      viewBox="0 0 24 24"
      className={cn("size-[var(--bh-progress-indicator-size)] shrink-0", className)}
      {...props}
    >
      <path d={path} fill="currentColor" />
    </svg>
  )
}

function getProgressValue({
  max,
  min,
  value,
}: {
  max: number
  min: number
  value: number
}) {
  const minValue = Number.isFinite(min) ? Number(min) : 0
  const resolvedMax = Number.isFinite(max) ? Number(max) : 100
  const maxValue = resolvedMax > minValue ? resolvedMax : minValue + 100
  const numericValue = Number.isFinite(value) ? Number(value) : minValue
  const clampedValue = Math.min(maxValue, Math.max(minValue, numericValue))
  const percent = ((clampedValue - minValue) / (maxValue - minValue)) * 100

  return {
    clampedValue,
    maxValue,
    minValue,
    percent: Math.min(100, Math.max(0, percent)),
  }
}

function hasRenderableContent(content: React.ReactNode) {
  return (
    content !== undefined &&
    content !== null &&
    content !== false &&
    content !== ""
  )
}

export {
  Progress,
  progressFillVariants,
  progressTrackVariants,
  progressVariants,
}
export type {
  ProgressHelperTone,
  ProgressLabelPosition,
  ProgressProps,
  ProgressSize,
  ProgressStatus,
  ProgressTone,
}
