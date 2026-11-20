"use client"

import * as React from "react"
import * as SliderPrimitive from "@radix-ui/react-slider"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"
import { useControllableState } from "@/hooks/use-controllable-state"
import { useResolvedDirection, type Direction } from "@/hooks/use-direction"

type SliderTone = "brand" | "neutral" | "success" | "warning" | "danger"
type SliderSize = "sm" | "default" | "lg"
type SliderIndicator =
  | "none"
  | "lower-text"
  | "upper-text"
  | "lower-tooltip"
  | "upper-tooltip"
type SliderThumbLabel =
  | React.ReactNode
  | ((value: number, index: number, values: number[]) => React.ReactNode)

const sliderVariants = cva(
  [
    "group/slider relative flex touch-none select-none items-center",
    "data-[disabled]:pointer-events-none data-[disabled]:opacity-[var(--bh-opacity-60)]",
    "data-[orientation=horizontal]:w-[var(--bh-slider-width)] data-[orientation=horizontal]:max-w-full",
    "data-[orientation=vertical]:h-[var(--bh-slider-vertical-height)] data-[orientation=vertical]:w-fit data-[orientation=vertical]:flex-col",
    "[--bh-slider-track-size-current:var(--bh-slider-track-size-md)]",
    "[--bh-slider-thumb-size-current:var(--bh-slider-thumb-size-md)]",
    "[--bh-slider-thumb-ring-width-current:var(--bh-slider-thumb-ring-width-md)]",
    "[--bh-slider-track-bg:var(--bh-bg-neutral-soft)]",
    "[--bh-slider-range-bg:var(--bh-interactive-indicator-default)]",
    "[--bh-slider-thumb-bg:var(--bh-slider-range-bg)]",
    "[--bh-slider-thumb-ring-bg:var(--bh-bg-always-white)]",
    // Disabled fades the whole control, so the fill drops to the disabled
    // color with the thumb instead of staying full strength.
    "data-[disabled]:[--bh-slider-range-bg:var(--bh-content-disabled)]",
    // Indicators sit outside the 8px track, so reserve their space; otherwise
    // stacked sliders draw their labels and tooltips over each other.
    "[--bh-slider-thumb-overhang:calc((var(--bh-slider-thumb-size-current)_-_var(--bh-slider-track-size-current))/2)]",
    "[--bh-slider-indicator-text-space:calc(var(--bh-slider-thumb-overhang)_+_var(--bh-slider-indicator-gap)_+_var(--bh-text-body-2xs-regular-line-height))]",
    "[--bh-slider-indicator-tooltip-space:calc(var(--bh-slider-thumb-overhang)_+_var(--bh-slider-indicator-gap)_+_var(--bh-text-body-2xs-medium-line-height)_+_var(--bh-space-sm-6)*2)]",
    "data-[orientation=horizontal]:data-[indicator=upper-text]:mt-[var(--bh-slider-indicator-text-space)]",
    "data-[orientation=horizontal]:data-[indicator=lower-text]:mb-[var(--bh-slider-indicator-text-space)]",
    "data-[orientation=horizontal]:data-[indicator=upper-tooltip]:mt-[var(--bh-slider-indicator-tooltip-space)]",
    "data-[orientation=horizontal]:data-[indicator=lower-tooltip]:mb-[var(--bh-slider-indicator-tooltip-space)]",
  ],
  {
    variants: {
      size: {
        sm: [
          "[--bh-slider-track-size-current:var(--bh-slider-track-size-sm)]",
          "[--bh-slider-thumb-size-current:var(--bh-slider-thumb-size-sm)]",
          "[--bh-slider-thumb-ring-width-current:var(--bh-slider-thumb-ring-width-sm)]",
        ],
        default: [
          "[--bh-slider-track-size-current:var(--bh-slider-track-size-md)]",
          "[--bh-slider-thumb-size-current:var(--bh-slider-thumb-size-md)]",
          "[--bh-slider-thumb-ring-width-current:var(--bh-slider-thumb-ring-width-md)]",
        ],
        lg: [
          "[--bh-slider-track-size-current:var(--bh-slider-track-size-lg)]",
          "[--bh-slider-thumb-size-current:var(--bh-slider-thumb-size-lg)]",
          "[--bh-slider-thumb-ring-width-current:var(--bh-slider-thumb-ring-width-lg)]",
        ],
      },
      tone: {
        brand: "[--bh-slider-range-bg:var(--bh-interactive-indicator-default)]",
        neutral: "[--bh-slider-range-bg:var(--bh-bg-neutral-bold)]",
        success: "[--bh-slider-range-bg:var(--bh-bg-success-default)]",
        warning: "[--bh-slider-range-bg:var(--bh-bg-warning-default)]",
        danger: "[--bh-slider-range-bg:var(--bh-bg-danger-default)]",
      },
    },
    defaultVariants: {
      size: "default",
      tone: "brand",
    },
  }
)

type SliderProps = Omit<
  React.ComponentPropsWithoutRef<typeof SliderPrimitive.Root>,
  "children"
> &
  VariantProps<typeof sliderVariants> & {
    ariaLabels?: string[]
    ariaValueText?:
      | string
      | string[]
      | ((value: number, index: number, values: number[]) => string)
    indicator?: SliderIndicator
    showTicks?: boolean
    thumbLabel?: SliderThumbLabel
    thumbLabels?: React.ReactNode[]
    tickCount?: number
  }

function Slider({
  ariaLabels,
  ariaValueText,
  className,
  defaultValue,
  dir,
  indicator,
  max = 100,
  min = 0,
  onValueChange,
  orientation = "horizontal",
  showTicks = false,
  size,
  thumbLabel,
  thumbLabels,
  tickCount = 8,
  tone,
  value,
  ...props
}: SliderProps) {
  // Radix reads direction only from its own prop or provider, so resolve the
  // inherited dir here; otherwise arrow keys and the fill ignore an RTL parent.
  const rootRef = React.useRef<HTMLSpanElement>(null)
  const direction = useResolvedDirection(dir as Direction | undefined, rootRef)
  const isControlled = value !== undefined
  const initialValueRef = React.useRef(
    normalizeSliderValue(value ?? defaultValue ?? [min])
  )
  const [uncontrolledValue, setUncontrolledValue] = React.useState(
    initialValueRef.current
  )
  const values = normalizeSliderValue(isControlled ? value : uncontrolledValue)
  const hasExplicitThumbLabel =
    thumbLabel !== undefined || thumbLabels !== undefined
  const resolvedIndicator =
    indicator ?? (hasExplicitThumbLabel ? "lower-text" : "none")
  const showIndicator = resolvedIndicator !== "none"

  return (
    <SliderPrimitive.Root
      ref={rootRef}
      data-indicator={resolvedIndicator}
      data-slot="slider"
      dir={direction}
      defaultValue={isControlled ? undefined : initialValueRef.current}
      max={max}
      min={min}
      onValueChange={(nextValue) => {
        if (!isControlled) {
          setUncontrolledValue(nextValue)
        }
        onValueChange?.(nextValue)
      }}
      orientation={orientation}
      value={value}
      className={cn(sliderVariants({ size, tone }), className)}
      {...props}
    >
      <SliderPrimitive.Track
        data-slot="slider-track"
        className="relative isolate grow overflow-hidden rounded-[var(--bh-slider-track-radius)] bg-[var(--bh-slider-track-bg)] data-[orientation=horizontal]:h-[var(--bh-slider-track-size-current)] data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full data-[orientation=vertical]:w-[var(--bh-slider-track-size-current)]"
      >
        {showTicks ? (
          <span
            aria-hidden="true"
            data-orientation={orientation}
            data-slot="slider-ticks"
            className="pointer-events-none absolute inset-0 z-[var(--bh-z-base)] flex items-center justify-evenly gap-[var(--bh-slider-tick-gap)] px-[var(--bh-space-6xl-32)] data-[orientation=vertical]:flex-col data-[orientation=vertical]:px-0 data-[orientation=vertical]:py-[var(--bh-space-xl-12)]"
          >
            {Array.from({ length: tickCount }).map((_, index) => (
              <span
                key={index}
                className="block size-[var(--bh-slider-tick-size)] rounded-[var(--bh-radius-full)] bg-[var(--bh-slider-tick-bg)]"
              />
            ))}
          </span>
        ) : null}
        <SliderPrimitive.Range
          data-slot="slider-range"
          className="absolute z-[var(--bh-z-raised)] bg-[var(--bh-slider-range-bg)] data-[orientation=horizontal]:h-full data-[orientation=vertical]:w-full"
        />
      </SliderPrimitive.Track>

      {values.map((thumbValue, index) => {
        const label = getThumbLabel({
          index,
          thumbLabel,
          thumbLabels,
          value: thumbValue,
          values,
        })
        const indicatorLabel = hasRenderableContent(label)
          ? label
          : formatSliderValue(thumbValue)

        return (
          <SliderPrimitive.Thumb
            aria-label={getThumbAriaLabel({
              ariaLabels,
              index,
              values,
              fallback: props["aria-label"],
            })}
            aria-valuetext={getThumbAriaValueText({
              ariaValueText,
              index,
              value: thumbValue,
              values,
            })}
            data-has-indicator={showIndicator ? "true" : undefined}
            data-slot="slider-thumb"
            key={index}
            className="relative z-[var(--bh-z-popover)] flex size-[var(--bh-slider-thumb-size-current)] shrink-0 items-center justify-center rounded-[var(--bh-slider-thumb-radius)] border-[length:var(--bh-slider-thumb-ring-width-current)] border-[var(--bh-slider-thumb-ring-bg)] bg-[var(--bh-slider-thumb-bg)] text-[var(--bh-content-default)] shadow-[var(--elevation-slider-thumb)] outline-none transition-[background-color,border-color,box-shadow] focus-visible:shadow-[var(--elevation-slider-thumb-focus)] group-data-[disabled]/slider:border-[var(--bh-bg-default)] group-data-[disabled]/slider:bg-[var(--bh-content-disabled)] group-data-[disabled]/slider:text-[var(--bh-content-disabled)]"
          >
            {showIndicator ? (
              <SliderThumbIndicator
                indicator={resolvedIndicator as Exclude<SliderIndicator, "none">}
              >
                {indicatorLabel}
              </SliderThumbIndicator>
            ) : null}
          </SliderPrimitive.Thumb>
        )
      })}
    </SliderPrimitive.Root>
  )
}

function SliderThumbIndicator({
  children,
  indicator,
}: {
  children: React.ReactNode
  indicator: Exclude<SliderIndicator, "none">
}) {
  const isTooltip = indicator.endsWith("tooltip")
  const isUpper = indicator.startsWith("upper")

  return (
    <span
      data-indicator={indicator}
      data-slot="slider-thumb-indicator"
      dir="auto"
      className={cn(
        "pointer-events-none absolute left-1/2 z-[var(--bh-z-overlay)] -translate-x-1/2 whitespace-nowrap text-center",
        isUpper
          ? "bottom-[calc(100%+var(--bh-slider-indicator-gap))]"
          : "top-[calc(100%+var(--bh-slider-indicator-gap))]",
        isTooltip
          ? "rounded-[var(--bh-radius-md-6)] outline-solid outline-[length:var(--bh-border-width-default)] outline-offset-[calc(var(--bh-border-width-default)*-1)] outline-transparent bg-[var(--bh-bg-raised)] px-[var(--bh-space-md-8)] py-[var(--bh-space-sm-6)] text-[length:var(--bh-text-body-2xs-medium-font-size)] leading-[var(--bh-text-body-2xs-medium-line-height)] font-[var(--bh-text-body-2xs-medium-font-weight)] tracking-[var(--bh-text-body-2xs-medium-letter-spacing)] text-[var(--bh-content-default)] shadow-[var(--elevation-slider-tooltip)]"
          : "text-[length:var(--bh-text-body-2xs-regular-font-size)] leading-[var(--bh-text-body-2xs-regular-line-height)] font-[var(--bh-text-body-2xs-regular-font-weight)] tracking-[var(--bh-text-body-2xs-regular-letter-spacing)] text-[var(--bh-content-subtle)]"
      )}
    >
      {children}
    </span>
  )
}

function normalizeSliderValue(value: number[] | readonly number[] | undefined) {
  return Array.isArray(value) && value.length > 0 ? [...value] : [0]
}

function formatSliderValue(value: number) {
  return `${Number.isInteger(value) ? value : value.toFixed(1)}%`
}

function hasRenderableContent(value: React.ReactNode) {
  return value !== undefined && value !== null && value !== false && value !== ""
}

function getThumbLabel({
  index,
  thumbLabel,
  thumbLabels,
  value,
  values,
}: {
  index: number
  thumbLabel?: SliderThumbLabel
  thumbLabels?: React.ReactNode[]
  value: number
  values: number[]
}) {
  if (thumbLabels?.[index] !== undefined) return thumbLabels[index]
  if (typeof thumbLabel === "function") return thumbLabel(value, index, values)
  return thumbLabel
}

function getThumbAriaLabel({
  ariaLabels,
  fallback,
  index,
  values,
}: {
  ariaLabels?: string[]
  fallback?: string
  index: number
  values: number[]
}) {
  if (ariaLabels?.[index]) return ariaLabels[index]
  if (fallback && values.length > 1) return `${fallback} ${index + 1}`
  return fallback
}

function getThumbAriaValueText({
  ariaValueText,
  index,
  value,
  values,
}: {
  ariaValueText?: SliderProps["ariaValueText"]
  index: number
  value: number
  values: number[]
}) {
  if (typeof ariaValueText === "function") {
    return ariaValueText(value, index, values)
  }
  if (Array.isArray(ariaValueText)) return ariaValueText[index]
  return ariaValueText
}

type SteppedSliderProps = Omit<
  React.ComponentPropsWithoutRef<typeof SliderPrimitive.Root>,
  | "children"
  | "defaultValue"
  | "dir"
  | "inverted"
  | "max"
  | "min"
  | "minStepsBetweenThumbs"
  | "onValueChange"
  | "onValueCommit"
  | "orientation"
  | "step"
  | "value"
> & {
  /** Accessible value text, such as "High effort", for the current step. */
  ariaValueText?: string | ((step: number, steps: number) => string)
  /** Uncontrolled starting step, from 1 to `steps`. */
  defaultValue?: number
  dir?: Direction
  /** Label after the track, such as "Smarter". */
  endLabel?: React.ReactNode
  /** Draws this step's mark as a dash, for a default or recommended step. */
  markerStep?: number
  onValueChange?: (step: number) => void
  onValueCommit?: (step: number) => void
  /** Shows a dot on the thumb. */
  showGrip?: boolean
  /** Label before the track, such as "Faster". */
  startLabel?: React.ReactNode
  /** Number of steps, at least 2. */
  steps: number
  /** Controlled step, from 1 to `steps`. */
  value?: number
}

function SteppedSlider({
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledBy,
  ariaValueText,
  className,
  defaultValue = 1,
  dir,
  disabled,
  endLabel,
  markerStep,
  onValueChange,
  onValueCommit,
  showGrip = false,
  startLabel,
  steps,
  value,
  ...props
}: SteppedSliderProps) {
  const rootRef = React.useRef<HTMLDivElement>(null)
  const direction = useResolvedDirection(dir, rootRef)
  const stepCount = Math.max(2, Math.round(steps))
  const [currentValue, setCurrentValue] = useControllableState({
    defaultValue: clampStep(defaultValue, stepCount),
    onChange: onValueChange,
    value: value === undefined ? undefined : clampStep(value, stepCount),
  })
  const fraction = (currentValue - 1) / (stepCount - 1)
  const valueText =
    typeof ariaValueText === "function"
      ? ariaValueText(currentValue, stepCount)
      : ariaValueText
  const hasLabels =
    hasRenderableContent(startLabel) || hasRenderableContent(endLabel)

  return (
    <div
      ref={rootRef}
      data-disabled={disabled ? "" : undefined}
      data-slot="stepped-slider"
      dir={direction}
      className={cn(
        "flex w-[var(--bh-stepped-slider-width)] max-w-full flex-col gap-[var(--bh-stepped-slider-gap)] data-[disabled]:opacity-[var(--bh-stepped-slider-disabled-opacity)]",
        className
      )}
    >
      {hasLabels ? (
        <div
          aria-hidden="true"
          data-slot="stepped-slider-labels"
          className="flex items-center justify-between gap-[var(--bh-space-md-8)] text-[length:var(--bh-text-body-sm-regular-font-size)] leading-[var(--bh-text-body-sm-regular-line-height)] font-[var(--bh-text-body-sm-regular-font-weight)] tracking-[var(--bh-text-body-sm-regular-letter-spacing)] text-[var(--bh-stepped-slider-label-content)]"
        >
          <span className="min-w-0 truncate">{startLabel}</span>
          <span className="min-w-0 truncate">{endLabel}</span>
        </div>
      ) : null}
      <SliderPrimitive.Root
        data-slot="stepped-slider-control"
        dir={direction}
        disabled={disabled}
        max={stepCount}
        min={1}
        onValueChange={([next]) => setCurrentValue(next)}
        onValueCommit={([next]) => onValueCommit?.(next)}
        step={1}
        value={[currentValue]}
        className="relative flex h-[var(--bh-stepped-slider-track-height)] w-full touch-none select-none items-center data-[disabled]:pointer-events-none"
        {...props}
      >
        <SliderPrimitive.Track
          data-slot="stepped-slider-track"
          className="relative h-full w-full overflow-hidden rounded-[var(--bh-stepped-slider-radius)] bg-[var(--bh-stepped-slider-track-bg)]"
        >
          <span
            aria-hidden="true"
            data-slot="stepped-slider-indicator"
            className="absolute inset-y-0 start-0 rounded-[var(--bh-stepped-slider-radius)] bg-[var(--bh-stepped-slider-indicator-bg)]"
            style={{
              inlineSize: `calc(var(--bh-stepped-slider-thumb-width) + (100% - var(--bh-stepped-slider-thumb-width)) * ${fraction})`,
            }}
          />
          <span
            aria-hidden="true"
            data-slot="stepped-slider-marks"
            className="pointer-events-none absolute inset-0 flex items-center justify-between px-[var(--bh-stepped-slider-mark-inset)]"
          >
            {Array.from({ length: stepCount }, (_, index) => {
              const isMarker = markerStep === index + 1
              return (
                <span
                  key={index}
                  data-mark={isMarker ? "dash" : "dot"}
                  className="flex h-[var(--bh-stepped-slider-mark-height)] w-[var(--bh-stepped-slider-mark-width)] shrink-0 items-center justify-center"
                >
                  {isMarker ? (
                    <span className="block h-full w-[var(--bh-stepped-slider-dash-width)] rounded-[var(--bh-radius-full)] bg-[var(--bh-stepped-slider-dash-bg)]" />
                  ) : (
                    <span className="block size-[var(--bh-stepped-slider-dot-size)] rounded-[var(--bh-radius-full)] bg-[var(--bh-stepped-slider-dot-bg)]" />
                  )}
                </span>
              )
            })}
          </span>
        </SliderPrimitive.Track>
        <SliderPrimitive.Thumb
          aria-label={ariaLabel}
          aria-labelledby={ariaLabelledBy}
          aria-valuetext={valueText}
          data-slot="stepped-slider-thumb"
          className="flex h-[var(--bh-stepped-slider-track-height)] w-[var(--bh-stepped-slider-thumb-width)] items-center justify-center overflow-hidden rounded-[var(--bh-stepped-slider-radius)] bg-[var(--bh-stepped-slider-thumb-bg)] shadow-[var(--elevation-stepped-slider-thumb)] outline-none transition-[box-shadow] focus-visible:shadow-[var(--elevation-stepped-slider-thumb-focus)] data-[disabled]:shadow-none"
        >
          {showGrip ? (
            <span
              aria-hidden="true"
              data-slot="stepped-slider-grip"
              className="block size-[var(--bh-stepped-slider-grip-size)] rounded-[var(--bh-radius-full)] bg-[var(--bh-stepped-slider-grip-bg)]"
            />
          ) : null}
        </SliderPrimitive.Thumb>
      </SliderPrimitive.Root>
    </div>
  )
}

function clampStep(step: number, steps: number) {
  return Math.min(steps, Math.max(1, Math.round(step)))
}

const scrubberVariants = cva(
  [
    "group/scrubber relative flex w-[var(--bh-scrubber-width)] max-w-full touch-none select-none items-center overflow-hidden bg-[var(--bh-scrubber-bg)] text-[var(--bh-scrubber-content)] outline-none",
    "hover:text-[var(--bh-scrubber-content-hover)] active:text-[var(--bh-scrubber-content-hover)]",
    "has-[[data-slot=scrubber-thumb]:focus-visible]:shadow-[var(--elevation-component-focus-ring)]",
    "data-[disabled]:pointer-events-none data-[disabled]:opacity-[var(--bh-scrubber-disabled-opacity)]",
  ],
  {
    variants: {
      size: {
        sm: "h-[var(--bh-scrubber-height-sm)] rounded-[var(--bh-scrubber-radius-sm)]",
        md: "h-[var(--bh-scrubber-height-md)] rounded-[var(--bh-scrubber-radius-md)]",
      },
      tone: {
        neutral: [
          "[--bh-scrubber-indicator-current:var(--bh-scrubber-indicator-bg)]",
          "[--bh-scrubber-indicator-hover-current:var(--bh-scrubber-indicator-bg-hover)]",
          "[--bh-scrubber-handle-current:var(--bh-scrubber-handle-bg)]",
          "[--bh-scrubber-handle-hover-current:var(--bh-scrubber-handle-bg-hover)]",
          "[--bh-scrubber-handle-active-current:var(--bh-scrubber-handle-bg-active)]",
        ],
        brand: [
          "[--bh-scrubber-indicator-current:var(--bh-scrubber-brand-indicator-bg)]",
          "[--bh-scrubber-indicator-hover-current:var(--bh-scrubber-brand-indicator-bg-hover)]",
          "[--bh-scrubber-handle-current:var(--bh-scrubber-brand-handle-bg)]",
          "[--bh-scrubber-handle-hover-current:var(--bh-scrubber-brand-handle-bg)]",
          "[--bh-scrubber-handle-active-current:var(--bh-scrubber-brand-handle-bg-active)]",
        ],
      },
    },
    defaultVariants: {
      size: "md",
      tone: "neutral",
    },
  }
)

type ScrubberProps = Omit<
  React.ComponentPropsWithoutRef<typeof SliderPrimitive.Root>,
  | "children"
  | "defaultValue"
  | "dir"
  | "inverted"
  | "minStepsBetweenThumbs"
  | "onValueChange"
  | "onValueCommit"
  | "orientation"
  | "value"
> &
  VariantProps<typeof scrubberVariants> & {
    ariaValueText?: string | ((value: number) => string)
    defaultValue?: number
    dir?: Direction
    /** Formats the value shown at the end. Defaults to a whole percentage. */
    formatValue?: (value: number, min: number, max: number) => React.ReactNode
    /** Text at the start of the bar, such as "Brightness". */
    label?: React.ReactNode
    onValueChange?: (value: number) => void
    onValueCommit?: (value: number) => void
    showHandle?: boolean
    showValue?: boolean
    value?: number
  }

function Scrubber({
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledBy,
  ariaValueText,
  className,
  defaultValue,
  dir,
  disabled,
  formatValue = formatScrubberPercent,
  label,
  max = 100,
  min = 0,
  onValueChange,
  onValueCommit,
  showHandle = true,
  showValue = true,
  size,
  step = 1,
  tone,
  value,
  ...props
}: ScrubberProps) {
  const rootRef = React.useRef<HTMLSpanElement>(null)
  const direction = useResolvedDirection(dir, rootRef)
  const [currentValue, setCurrentValue] = useControllableState({
    defaultValue: defaultValue ?? min,
    onChange: onValueChange,
    value,
  })
  const valueText =
    typeof ariaValueText === "function"
      ? ariaValueText(currentValue)
      : ariaValueText
  const accessibleName =
    ariaLabel ?? (ariaLabelledBy || typeof label !== "string" ? undefined : label)

  return (
    <SliderPrimitive.Root
      ref={rootRef}
      data-size={size ?? "md"}
      data-slot="scrubber"
      data-tone={tone ?? "neutral"}
      dir={direction}
      disabled={disabled}
      max={max}
      min={min}
      onValueChange={([next]) => setCurrentValue(next)}
      onValueCommit={([next]) => onValueCommit?.(next)}
      step={step}
      value={[currentValue]}
      className={cn(scrubberVariants({ size, tone }), className)}
      {...props}
    >
      <SliderPrimitive.Track
        data-slot="scrubber-track"
        className="absolute inset-0 bg-transparent"
      >
        <SliderPrimitive.Range
          data-slot="scrubber-indicator"
          className="absolute inset-y-0 bg-[var(--bh-scrubber-indicator-current)] group-hover/scrubber:bg-[var(--bh-scrubber-indicator-hover-current)] group-active/scrubber:bg-[var(--bh-scrubber-indicator-hover-current)]"
        />
      </SliderPrimitive.Track>
      <span
        aria-hidden="true"
        data-slot="scrubber-content"
        className="pointer-events-none absolute inset-0 flex items-center justify-between gap-[var(--bh-space-md-8)] px-[var(--bh-scrubber-padding-x)] text-[length:var(--bh-text-body-sm-regular-font-size)] leading-[var(--bh-text-body-sm-regular-line-height)] font-[var(--bh-text-body-sm-regular-font-weight)] tracking-[var(--bh-text-body-sm-regular-letter-spacing)]"
      >
        <span data-slot="scrubber-label" className="min-w-0 truncate">
          {label}
        </span>
        {showValue ? (
          <span
            data-slot="scrubber-value"
            className="shrink-0 tabular-nums"
          >
            {formatValue(currentValue, min, max)}
          </span>
        ) : null}
      </span>
      <SliderPrimitive.Thumb
        aria-label={accessibleName}
        aria-labelledby={ariaLabelledBy}
        aria-valuetext={valueText}
        data-handle={showHandle ? "visible" : "hidden"}
        data-slot="scrubber-thumb"
        className="block h-[var(--bh-scrubber-handle-height)] w-[var(--bh-scrubber-handle-width)] rounded-[var(--bh-radius-full)] bg-[var(--bh-scrubber-handle-current)] outline-none transition-[height,width,background-color] group-hover/scrubber:h-[var(--bh-scrubber-handle-height-hover)] group-hover/scrubber:bg-[var(--bh-scrubber-handle-hover-current)] group-active/scrubber:h-[var(--bh-scrubber-handle-height-active)] group-active/scrubber:w-[var(--bh-scrubber-handle-width-active)] group-active/scrubber:bg-[var(--bh-scrubber-handle-active-current)] data-[handle=hidden]:opacity-[var(--bh-opacity-0)] data-[disabled]:opacity-[var(--bh-opacity-0)] motion-reduce:transition-none"
      />
    </SliderPrimitive.Root>
  )
}

function formatScrubberPercent(value: number, min: number, max: number) {
  const span = max - min
  const percent = span === 0 ? 0 : ((value - min) / span) * 100
  return `${Math.round(percent)}%`
}

export { Scrubber, Slider, SteppedSlider, scrubberVariants, sliderVariants }
export type {
  ScrubberProps,
  SliderIndicator,
  SliderProps,
  SliderSize,
  SliderThumbLabel,
  SliderTone,
  SteppedSliderProps,
}
