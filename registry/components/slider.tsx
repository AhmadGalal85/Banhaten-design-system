"use client"

import * as React from "react"
import * as SliderPrimitive from "@radix-ui/react-slider"
import { cva, type VariantProps } from "class-variance-authority"

import { useInteractionSound } from "@/hooks/use-interaction-sound"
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

/** Pointer travel (px) before a press counts as a drag rather than a click. */
const SLIDER_CLICK_THRESHOLD = 3
/** Steps at least this wide (px) glide during a drag; finer ones track the pointer. */
const SLIDER_GLIDE_MIN_STEP = 8
/** The most a slider stretches past an end, and the pull (px) that gets it halfway. */
const SLIDER_STRETCH_MAX = 12
const SLIDER_STRETCH_HALF = 36

type SliderRootProps = React.ComponentPropsWithoutRef<typeof SliderPrimitive.Root>

/**
 * Lengthens a slider toward the pointer once a drag passes one of its ends. The
 * bar really gets longer instead of being scaled, so its text and thumb stay sharp.
 */
function useSliderStretch(style: React.CSSProperties | undefined, held = { end: true, start: true }) {
  // Signed length to add: negative is past the left or top end.
  const [added, setAdded] = React.useState(0)
  const start = held.start ? Math.max(0, -added) : 0
  const end = held.end ? Math.max(0, added) : 0

  /** `past` is the signed distance beyond an end: negative is left or top. */
  const pull = (past: number) => {
    const distance = Math.abs(past)
    const length = (SLIDER_STRETCH_MAX * distance) / (distance + SLIDER_STRETCH_HALF)
    setAdded(Math.sign(past) * Number(length.toFixed(2)))
  }

  return {
    pull,
    stretchProps: {
      "data-stretch": start || end ? "" : undefined,
      style: {
        "--bh-slider-stretch-end": `${end}px`,
        "--bh-slider-stretch-start": `${start}px`,
        ...style,
      } as React.CSSProperties,
    },
  }
}

/**
 * Focuses a thumb for a drag. A thumb the keyboard left focused would keep its
 * focus ring on after the pointer lets go, so that focus is given up first.
 */
function focusForDrag(thumb: HTMLElement | null) {
  if (thumb?.matches(":focus-visible")) thumb.blur()
  thumb?.focus({ focusVisible: false, preventScroll: true } as FocusOptions)
}

/**
 * Adds the shared motion to a slider whose dragging Radix handles: the thumb
 * glides between steps, and the bar stretches when pulled past an end.
 */
function useSliderMotion({
  held,
  onFocus,
  onPointerCancel,
  onPointerDown,
  onPointerMove,
  onPointerUp,
  orientation = "horizontal",
  stepCount,
  style,
}: Pick<
  SliderRootProps,
  | "onFocus"
  | "onPointerCancel"
  | "onPointerDown"
  | "onPointerMove"
  | "onPointerUp"
  | "orientation"
  | "style"
> & {
  /** Which physical ends a thumb rests against; only those can be pulled. */
  held: { end: boolean; start: boolean }
  stepCount: number
}) {
  const pressRef = React.useRef<{
    dragged: boolean
    rect: DOMRect
    x: number
    y: number
  } | null>(null)
  // Radix nudges the thumbs into place after mount, so nothing glides until used.
  const [used, setUsed] = React.useState(false)
  const [tracking, setTracking] = React.useState(false)
  const { pull, stretchProps } = useSliderStretch(style, held)
  const vertical = orientation === "vertical"

  const endPress = () => {
    pressRef.current = null
    setTracking(false)
    pull(0)
  }

  return {
    ...stretchProps,
    "data-glide": used && !tracking ? "" : undefined,
    onFocus: (event: React.FocusEvent<HTMLDivElement>) => {
      onFocus?.(event)
      setUsed(true)
    },
    onPointerCancel: (event: React.PointerEvent<HTMLDivElement>) => {
      onPointerCancel?.(event)
      endPress()
    },
    onPointerDown: (event: React.PointerEvent<HTMLDivElement>) => {
      onPointerDown?.(event)
      if (event.defaultPrevented) return
      focusForDrag(event.currentTarget.querySelector<HTMLElement>("[role=slider]:focus-visible"))
      setUsed(true)
      pressRef.current = {
        dragged: false,
        rect: event.currentTarget.getBoundingClientRect(),
        x: event.clientX,
        y: event.clientY,
      }
    },
    onPointerMove: (event: React.PointerEvent<HTMLDivElement>) => {
      onPointerMove?.(event)
      const press = pressRef.current
      if (!press) return
      const { rect } = press
      const size = vertical ? rect.height : rect.width
      if (
        !press.dragged &&
        Math.hypot(event.clientX - press.x, event.clientY - press.y) > SLIDER_CLICK_THRESHOLD
      ) {
        press.dragged = true
        setTracking(size / Math.max(1, stepCount) < SLIDER_GLIDE_MIN_STEP)
      }
      if (!press.dragged) return
      const at = vertical ? event.clientY - rect.top : event.clientX - rect.left
      pull(at < 0 ? at : Math.max(0, at - size))
    },
    onPointerUp: (event: React.PointerEvent<HTMLDivElement>) => {
      onPointerUp?.(event)
      endPress()
    },
  }
}

const sliderVariants = cva(
  [
    "group/slider relative flex touch-none select-none items-center",
    // Clicks, keys and wide steps glide.
    "[&>span:has(>[data-slot=slider-thumb])]:transition-none data-[glide]:[&>span:has(>[data-slot=slider-thumb])]:transition-[left,right,top,bottom] [&>span:has(>[data-slot=slider-thumb])]:duration-[var(--bh-slider-glide-duration)] [&>span:has(>[data-slot=slider-thumb])]:ease-[var(--bh-slider-glide-easing)] motion-reduce:[&>span:has(>[data-slot=slider-thumb])]:transition-none!",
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
  inverted,
  max = 100,
  min = 0,
  onFocus,
  onPointerCancel,
  onPointerDown,
  onPointerMove,
  onPointerUp,
  onValueChange,
  orientation = "horizontal",
  showTicks = false,
  size,
  step = 1,
  style,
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
  const play = useInteractionSound()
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
  // The maximum sits at the right or bottom end, unless direction or `inverted` flips it.
  const maxAtEnd =
    orientation === "vertical" ? Boolean(inverted) : (direction === "ltr") !== Boolean(inverted)
  const atMax = values.includes(max)
  const atMin = values.includes(min)
  const motion = useSliderMotion({
    held: { end: maxAtEnd ? atMax : atMin, start: maxAtEnd ? atMin : atMax },
    onFocus,
    onPointerCancel,
    onPointerDown,
    onPointerMove,
    onPointerUp,
    orientation,
    stepCount: (max - min) / step,
    style,
  })

  return (
    <SliderPrimitive.Root
      ref={rootRef}
      data-indicator={resolvedIndicator}
      data-slot="slider"
      dir={direction}
      inverted={inverted}
      defaultValue={isControlled ? undefined : initialValueRef.current}
      max={max}
      min={min}
      onValueChange={(nextValue) => {
        if (!isControlled) {
          setUncontrolledValue(nextValue)
        }
        const changed = nextValue.find((next, index) => next !== values[index])
        if (changed !== undefined && max > min) play?.("slider", (changed - min) / (max - min))
        onValueChange?.(nextValue)
      }}
      orientation={orientation}
      step={step}
      value={value}
      className={cn(sliderVariants({ size, tone }), className)}
      {...motion}
      {...props}
    >
      <SliderPrimitive.Track
        data-slot="slider-track"
        className="relative isolate grow overflow-hidden data-[orientation=horizontal]:mr-[calc(var(--bh-slider-stretch-end)*-1)] data-[orientation=horizontal]:ml-[calc(var(--bh-slider-stretch-start)*-1)] data-[orientation=vertical]:mt-[calc(var(--bh-slider-stretch-start)*-1)] data-[orientation=vertical]:mb-[calc(var(--bh-slider-stretch-end)*-1)] transition-[margin] duration-[var(--bh-slider-glide-duration)] ease-[var(--bh-slider-glide-easing)] group-data-[stretch]/slider:transition-none motion-reduce:m-0! motion-reduce:transition-none rounded-[var(--bh-slider-track-radius)] bg-[var(--bh-slider-track-bg)] data-[orientation=horizontal]:h-[var(--bh-slider-track-size-current)] data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full data-[orientation=vertical]:w-[var(--bh-slider-track-size-current)]"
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
          className="absolute z-[var(--bh-z-raised)] bg-[var(--bh-slider-range-bg)] data-[orientation=horizontal]:h-full data-[orientation=vertical]:w-full transition-none group-data-[glide]/slider:transition-[left,right,top,bottom] duration-[var(--bh-slider-glide-duration)] ease-[var(--bh-slider-glide-easing)] motion-reduce:transition-none!"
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
            data-pull={
              thumbValue === max
                ? maxAtEnd ? "end" : "start"
                : thumbValue === min
                  ? maxAtEnd ? "start" : "end"
                  : undefined
            }
            data-slot="slider-thumb"
            key={index}
            className="relative z-[var(--bh-z-popover)] flex size-[var(--bh-slider-thumb-size-current)] shrink-0 items-center justify-center rounded-[var(--bh-slider-thumb-radius)] border-[length:var(--bh-slider-thumb-ring-width-current)] border-[var(--bh-slider-thumb-ring-bg)] bg-[var(--bh-slider-thumb-bg)] text-[var(--bh-content-default)] shadow-[var(--elevation-slider-thumb-shadow)] bh-surface-ring [--bh-surface-ring:var(--elevation-slider-thumb-ring)] data-[pull=end]:data-[orientation=horizontal]:left-[var(--bh-slider-stretch-end)] data-[pull=start]:data-[orientation=horizontal]:left-[calc(var(--bh-slider-stretch-start)*-1)] data-[pull=end]:data-[orientation=vertical]:top-[var(--bh-slider-stretch-end)] data-[pull=start]:data-[orientation=vertical]:top-[calc(var(--bh-slider-stretch-start)*-1)] transition-[background-color,left,top] duration-[var(--bh-slider-glide-duration)] ease-[var(--bh-slider-glide-easing)] group-data-[stretch]/slider:transition-none motion-reduce:inset-0! motion-reduce:transition-none focus-visible:[--bh-surface-ring:transparent] focus-visible:shadow-[var(--elevation-component-focus-ring),var(--elevation-slider-thumb-shadow)] group-data-[disabled]/slider:border-[var(--bh-bg-default)] group-data-[disabled]/slider:bg-[var(--bh-content-disabled)] group-data-[disabled]/slider:text-[var(--bh-content-disabled)]"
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
          ? "rounded-[var(--bh-radius-md-6)] bh-surface-ring [--bh-surface-ring:var(--elevation-slider-tooltip-ring)] bg-[var(--bh-bg-raised)] px-[var(--bh-space-md-8)] py-[var(--bh-space-sm-6)] text-[length:var(--bh-text-body-2xs-medium-font-size)] leading-[var(--bh-text-body-2xs-medium-line-height)] font-[var(--bh-text-body-2xs-medium-font-weight)] tracking-[var(--bh-text-body-2xs-medium-letter-spacing)] text-[var(--bh-content-default)] shadow-[var(--elevation-slider-tooltip-shadow)]"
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
  onFocus,
  onPointerCancel,
  onPointerDown,
  onPointerMove,
  onPointerUp,
  onValueChange,
  onValueCommit,
  showGrip = false,
  startLabel,
  steps,
  style,
  value,
  ...props
}: SteppedSliderProps) {
  const rootRef = React.useRef<HTMLDivElement>(null)
  const direction = useResolvedDirection(dir, rootRef)
  const play = useInteractionSound()
  const stepCount = Math.max(2, Math.round(steps))
  const [currentValue, setCurrentValue] = useControllableState({
    defaultValue: clampStep(defaultValue, stepCount),
    onChange: (next) => {
      play?.("slider", (next - 1) / (stepCount - 1))
      onValueChange?.(next)
    },
    value: value === undefined ? undefined : clampStep(value, stepCount),
  })
  const fraction = (currentValue - 1) / (stepCount - 1)
  const valueText =
    typeof ariaValueText === "function"
      ? ariaValueText(currentValue, stepCount)
      : ariaValueText
  const hasLabels =
    hasRenderableContent(startLabel) || hasRenderableContent(endLabel)
  const maxAtEnd = direction === "ltr"
  const atMax = currentValue === stepCount
  const atMin = currentValue === 1
  const motion = useSliderMotion({
    held: { end: maxAtEnd ? atMax : atMin, start: maxAtEnd ? atMin : atMax },
    onFocus,
    onPointerCancel,
    onPointerDown,
    onPointerMove,
    onPointerUp,
    stepCount: stepCount - 1,
    style,
  })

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
        className={cn(
          "group/stepped-slider relative flex h-[var(--bh-stepped-slider-track-height)] w-full touch-none select-none items-center data-[disabled]:pointer-events-none",
          "[&>span:has(>[data-slot=stepped-slider-thumb])]:transition-none data-[glide]:[&>span:has(>[data-slot=stepped-slider-thumb])]:transition-[left,right] [&>span:has(>[data-slot=stepped-slider-thumb])]:duration-[var(--bh-slider-glide-duration)] [&>span:has(>[data-slot=stepped-slider-thumb])]:ease-[var(--bh-slider-glide-easing)] motion-reduce:[&>span:has(>[data-slot=stepped-slider-thumb])]:transition-none!"
        )}
        {...motion}
        {...props}
      >
        <SliderPrimitive.Track
          data-slot="stepped-slider-track"
          className="relative h-full w-full grow overflow-hidden rounded-[var(--bh-stepped-slider-radius)] bg-[var(--bh-stepped-slider-track-bg)] mr-[calc(var(--bh-slider-stretch-end)*-1)] ml-[calc(var(--bh-slider-stretch-start)*-1)] transition-[margin] duration-[var(--bh-slider-glide-duration)] ease-[var(--bh-slider-glide-easing)] group-data-[stretch]/stepped-slider:transition-none motion-reduce:m-0! motion-reduce:transition-none"
        >
          <span
            aria-hidden="true"
            data-slot="stepped-slider-indicator"
            className="absolute inset-y-0 start-0 rounded-[var(--bh-stepped-slider-radius)] bg-[var(--bh-stepped-slider-indicator-bg)] transition-none group-data-[glide]/stepped-slider:transition-[width] duration-[var(--bh-slider-glide-duration)] ease-[var(--bh-slider-glide-easing)] motion-reduce:transition-none!"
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
          data-pull={atMax ? (maxAtEnd ? "end" : "start") : atMin ? (maxAtEnd ? "start" : "end") : undefined}
          data-slot="stepped-slider-thumb"
          className="flex h-[var(--bh-stepped-slider-track-height)] w-[var(--bh-stepped-slider-thumb-width)] items-center justify-center overflow-hidden rounded-[var(--bh-stepped-slider-radius)] bg-[var(--bh-stepped-slider-thumb-bg)] shadow-[var(--elevation-stepped-slider-thumb-shadow)] bh-surface-ring [--bh-surface-ring:var(--elevation-stepped-slider-thumb-ring)] relative data-[pull=end]:left-[var(--bh-slider-stretch-end)] data-[pull=start]:left-[calc(var(--bh-slider-stretch-start)*-1)] transition-[left] duration-[var(--bh-slider-glide-duration)] ease-[var(--bh-slider-glide-easing)] group-data-[stretch]/stepped-slider:transition-none motion-reduce:left-0! motion-reduce:transition-none focus-visible:shadow-[inset_0_0_0_var(--bh-border-width-strong)_var(--bh-border-focus),var(--elevation-stepped-slider-thumb-shadow)] data-[disabled]:shadow-none data-[disabled]:[--bh-surface-ring:transparent]"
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
    "group/scrubber relative flex w-[var(--bh-scrubber-width)] max-w-full cursor-ew-resize touch-none select-none items-center text-[var(--bh-scrubber-content)] outline-none",
    "hover:text-[var(--bh-scrubber-content-hover)] data-[pressed]:text-[var(--bh-scrubber-content-hover)]",
    "has-[[data-slot=scrubber-thumb]:focus-visible]:shadow-[var(--elevation-component-focus-ring)] has-[[data-slot=scrubber-thumb]:focus-visible]:text-[var(--bh-scrubber-content-hover)]",
    "data-[disabled]:pointer-events-none data-[disabled]:opacity-[var(--bh-scrubber-disabled-opacity)]",
    "transition-[color] duration-[var(--bh-scrubber-glide-duration)] ease-[var(--bh-scrubber-glide-easing)] motion-reduce:transition-none",
  ],
  {
    variants: {
      size: {
        sm: "h-[var(--bh-scrubber-height-sm)] rounded-[var(--bh-scrubber-radius-sm)] [--bh-scrubber-radius-current:var(--bh-scrubber-radius-sm)]",
        md: "h-[var(--bh-scrubber-height-md)] rounded-[var(--bh-scrubber-radius-md)] [--bh-scrubber-radius-current:var(--bh-scrubber-radius-md)]",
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
          "[--bh-scrubber-handle-hover-current:var(--bh-scrubber-brand-handle-bg-hover)]",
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

/** Behind the label or value the handle fades to this, over this distance (px). */
const SCRUBBER_HANDLE_FADE = 0.15
const SCRUBBER_HANDLE_FADE_RANGE = 20
/** Ticks are gone this close (px) to the text, and full strength this much farther out. */
const SCRUBBER_TICK_CLEARANCE = 4
const SCRUBBER_TICK_FADE_RANGE = 24
/** Hover time on the value before it can be clicked to type. */
const SCRUBBER_EDIT_DELAY = 800

/** Fill width at a fraction. It never gets too short to hold the handle. */
const scrubberFill = (fraction: number) =>
  `var(--bh-scrubber-fill-min) + (100% - var(--bh-scrubber-fill-min)) * ${Number(fraction.toFixed(5))}`
/** Start edge of the handle at a fraction, just inside the end of the fill. */
const scrubberHandleStart = (fraction: number) =>
  `${scrubberFill(fraction)} - var(--bh-scrubber-handle-gap) - var(--bh-scrubber-handle-width)`

type ScrubberLayout = {
  /** Center of the handle at the minimum, from the start edge. */
  origin: number
  /** Start and end of the label and the value, from the start edge. */
  text: [start: number, end: number][]
  /** Distance the handle covers from the minimum to the maximum. */
  travel: number
}

function measureScrubber(
  root: HTMLElement,
  texts: (HTMLElement | null)[],
  direction: Direction
): ScrubberLayout {
  const styles = getComputedStyle(root)
  const px = (name: string) => Number.parseFloat(styles.getPropertyValue(name)) || 0
  const width = root.offsetWidth
  const fillMin = px("--bh-scrubber-fill-min")

  return {
    origin: fillMin - px("--bh-scrubber-handle-gap") - px("--bh-scrubber-handle-width") / 2,
    text: texts.flatMap((node): [number, number][] => {
      if (!node?.offsetWidth) return []
      const start =
        direction === "rtl" ? width - node.offsetLeft - node.offsetWidth : node.offsetLeft
      return [[start, start + node.offsetWidth]]
    }),
    travel: Math.max(0, width - fillMin),
  }
}

/** Distance from the handle's place at a fraction to the nearest text; 0 behind it. */
function distanceToText(layout: ScrubberLayout | null, fraction: number) {
  if (!layout) return Number.POSITIVE_INFINITY
  const at = layout.origin + layout.travel * fraction
  return Math.min(
    ...layout.text.map(([start, end]) => Math.max(0, start - at, at - end)),
    Number.POSITIVE_INFINITY
  )
}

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
    /**
     * Lets people type an exact value: hover the value until it underlines and
     * click it, or press Enter on the focused bar. Defaults to true.
     */
    editableValue?: boolean
    /** Formats the value shown at the end. Defaults to a whole percentage. */
    formatValue?: (value: number, min: number, max: number) => React.ReactNode
    /** Text at the start of the bar, such as "Brightness". */
    label?: React.ReactNode
    onValueChange?: (value: number) => void
    onValueCommit?: (value: number) => void
    /**
     * Shows the handle just inside the end of the fill. It gets stronger on
     * hover and press, and fades behind the label or value.
     */
    showHandle?: boolean
    /**
     * Shows tick marks ahead of the fill, and behind it too while the bar is
     * pressed or focused: one per step when there are 10 steps or fewer,
     * otherwise one every 10%. A click snaps to the nearest one. Defaults to true.
     */
    showTicks?: boolean
    showValue?: boolean
    value?: number
    /** Accessible name of the value field. Defaults to the bar's name plus " value". */
    valueInputLabel?: string
  }

function Scrubber({
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledBy,
  ariaValueText,
  className,
  defaultValue,
  dir,
  disabled,
  editableValue = true,
  formatValue = formatScrubberPercent,
  label,
  max = 100,
  min = 0,
  onLostPointerCapture,
  onPointerDown,
  onPointerMove,
  onPointerUp,
  onValueChange,
  onValueCommit,
  showHandle = true,
  showTicks = true,
  showValue = true,
  size,
  step = 1,
  style,
  tone,
  value,
  valueInputLabel,
  ...props
}: ScrubberProps) {
  const rootRef = React.useRef<HTMLSpanElement>(null)
  const labelRef = React.useRef<HTMLSpanElement>(null)
  const valueRef = React.useRef<HTMLSpanElement>(null)
  const thumbRef = React.useRef<HTMLSpanElement>(null)
  const inputRef = React.useRef<HTMLInputElement>(null)
  const gestureRef = React.useRef<{
    dragged: boolean
    /** Where the value sat, from 0 to 1, when the bar was pressed. */
    fraction: number
    layout: ScrubberLayout
    startValue: number
    value: number
    x: number
  } | null>(null)
  const direction = useResolvedDirection(dir, rootRef)
  const play = useInteractionSound()
  const [currentValue, setCurrentValue] = useControllableState({
    defaultValue: defaultValue ?? min,
    onChange: (next) => {
      if (max > min) play?.("slider", (next - min) / (max - min))
      onValueChange?.(next)
    },
    value,
  })
  const [layout, setLayout] = React.useState<ScrubberLayout | null>(null)
  const [pressed, setPressed] = React.useState(false)
  const [tracking, setTracking] = React.useState(false)
  const { pull, stretchProps } = useSliderStretch(style)
  const [valueHovered, setValueHovered] = React.useState(false)
  const [valueEditable, setValueEditable] = React.useState(false)
  const [editing, setEditing] = React.useState(false)
  const [draft, setDraft] = React.useState("")

  const span = max - min
  const fraction = span > 0 ? Math.min(1, Math.max(0, (currentValue - min) / span)) : 0
  const stepCount = step > 0 && span > 0 ? Math.round(span / step) : 0
  const ticks = React.useMemo(() => {
    if (!showTicks || stepCount < 2) return []
    if (stepCount <= 10) {
      return Array.from({ length: stepCount - 1 }, (_, index) => ((index + 1) * step) / span)
    }
    return Array.from({ length: 9 }, (_, index) => (index + 1) / 10)
  }, [showTicks, span, step, stepCount])
  const handleFade =
    SCRUBBER_HANDLE_FADE +
    (1 - SCRUBBER_HANDLE_FADE) *
      Math.min(1, distanceToText(layout, fraction) / SCRUBBER_HANDLE_FADE_RANGE)
  const decimals = decimalsForStep(step)
  const canEdit = editableValue && showValue && !disabled

  const valueText =
    typeof ariaValueText === "function"
      ? ariaValueText(currentValue)
      : ariaValueText
  const accessibleName =
    ariaLabel ?? (ariaLabelledBy || typeof label !== "string" ? undefined : label)
  const inputName =
    valueInputLabel ?? (accessibleName ? `${accessibleName} value` : undefined)

  // The handle and ticks fade near the text, so follow the size of the bar and its text.
  React.useLayoutEffect(() => {
    const root = rootRef.current
    if (!root) return
    const measure = () =>
      setLayout(measureScrubber(root, [labelRef.current, valueRef.current], direction))
    measure()
    if (typeof ResizeObserver === "undefined") return
    const observer = new ResizeObserver(measure)
    for (const node of [root, labelRef.current, valueRef.current]) {
      if (node) observer.observe(node)
    }
    return () => observer.disconnect()
  }, [direction, showValue, size])

  React.useEffect(() => {
    if (!valueHovered || editing || !canEdit) {
      if (!editing) setValueEditable(false)
      return
    }
    const timer = window.setTimeout(() => setValueEditable(true), SCRUBBER_EDIT_DELAY)
    return () => window.clearTimeout(timer)
  }, [canEdit, editing, valueHovered])

  React.useEffect(() => {
    if (!editing) return
    inputRef.current?.focus()
    inputRef.current?.select()
  }, [editing])

  const startEditing = () => {
    if (!canEdit) return
    setDraft(currentValue.toFixed(decimals))
    setEditing(true)
  }

  const finishEditing = (commit: boolean) => {
    if (!editing) return
    setEditing(false)
    setValueHovered(false)
    setValueEditable(false)
    if (commit) {
      const parsed = Number.parseFloat(draft)
      if (!Number.isNaN(parsed)) {
        const next = roundToStep(Math.min(max, Math.max(min, parsed)), step, min, max)
        setCurrentValue(next)
        onValueCommit?.(next)
      }
    }
    requestAnimationFrame(() => thumbRef.current?.focus({ preventScroll: true }))
  }

  const endGesture = () => {
    gestureRef.current = null
    setPressed(false)
    setTracking(false)
    pull(0)
  }

  return (
    <SliderPrimitive.Root
      ref={rootRef}
      data-glide={tracking ? undefined : ""}
      data-pressed={pressed ? "" : undefined}
      data-size={size ?? "md"}
      data-slot="scrubber"
      data-tone={tone ?? "neutral"}
      dir={direction}
      disabled={disabled}
      max={max}
      min={min}
      // Radix jumps the value to the pointer on press. Here a press only grabs the
      // handle and the drag moves it by the pointer's travel, so preventing the
      // default keeps Radix to the keyboard, focus and form value.
      onPointerDown={(event) => {
        onPointerDown?.(event)
        if (event.defaultPrevented) return
        event.preventDefault()
        if (disabled || event.button !== 0) return
        event.currentTarget.setPointerCapture(event.pointerId)
        focusForDrag(thumbRef.current)
        gestureRef.current = {
          dragged: false,
          fraction,
          layout: measureScrubber(
            event.currentTarget,
            [labelRef.current, valueRef.current],
            direction
          ),
          startValue: currentValue,
          value: currentValue,
          x: event.clientX,
        }
        setPressed(true)
      }}
      onPointerMove={(event) => {
        onPointerMove?.(event)
        if (event.defaultPrevented) return
        event.preventDefault()
        const gesture = gestureRef.current
        if (!gesture) return
        const { travel } = gesture.layout
        const moved = event.clientX - gesture.x
        if (!gesture.dragged && Math.abs(moved) > SLIDER_CLICK_THRESHOLD) {
          gesture.dragged = true
          setTracking(travel / Math.max(1, stepCount) < SLIDER_GLIDE_MIN_STEP)
        }
        if (!gesture.dragged || !travel) return
        const sign = direction === "rtl" ? -1 : 1
        const target = gesture.fraction + (moved * sign) / travel
        const reached = Math.min(1, Math.max(0, target))
        const next = roundToStep(min + reached * span, step, min, max)
        if (next !== gesture.value) {
          gesture.value = next
          setCurrentValue(next)
        }
        pull((target - reached) * travel * sign)
      }}
      onPointerUp={(event) => {
        onPointerUp?.(event)
        if (event.defaultPrevented) return
        event.preventDefault()
        const gesture = gestureRef.current
        if (!gesture) return
        const { origin, travel } = gesture.layout
        if (!gesture.dragged && travel) {
          // A click moves to the pointer: to the nearest step, or the nearest 10%
          // on a bar with too many steps to tell apart.
          const rect = event.currentTarget.getBoundingClientRect()
          const at = direction === "rtl" ? rect.right - event.clientX : event.clientX - rect.left
          const clicked = Math.min(1, Math.max(0, (at - origin) / travel))
          const snapped = stepCount > 10 ? Math.round(clicked * 10) / 10 : clicked
          gesture.value = roundToStep(min + snapped * span, step, min, max)
          if (gesture.value !== gesture.startValue) setCurrentValue(gesture.value)
        }
        if (gesture.value !== gesture.startValue) onValueCommit?.(gesture.value)
        endGesture()
      }}
      onLostPointerCapture={(event) => {
        onLostPointerCapture?.(event)
        if (gestureRef.current) endGesture()
      }}
      onValueChange={([next]) => setCurrentValue(next)}
      onValueCommit={([next]) => onValueCommit?.(next)}
      step={step}
      value={[currentValue]}
      className={cn(scrubberVariants({ size, tone }), className)}
      {...stretchProps}
      {...props}
    >
      {/* Keyboard and screen reader target. The handle above draws the position. */}
      <SliderPrimitive.Thumb
        ref={thumbRef}
        aria-label={accessibleName}
        aria-labelledby={ariaLabelledBy}
        aria-valuetext={valueText}
        aria-keyshortcuts={canEdit ? "Enter" : undefined}
        data-handle={showHandle ? "visible" : "hidden"}
        data-slot="scrubber-thumb"
        onKeyDown={(event) => {
          if (event.key === "Enter" && canEdit) {
            event.preventDefault()
            startEditing()
          }
        }}
        className="pointer-events-none block h-[var(--bh-scrubber-handle-height)] w-[var(--bh-scrubber-handle-width)] outline-none"
      />
      {/* The body holds everything drawn, so a pull lengthens it all together. */}
      <span
        data-slot="scrubber-body"
        className="absolute inset-y-0 left-[calc(var(--bh-slider-stretch-start)*-1)] right-[calc(var(--bh-slider-stretch-end)*-1)] rounded-[inherit] transition-[left,right] duration-[var(--bh-scrubber-glide-duration)] ease-[var(--bh-scrubber-glide-easing)] group-data-[stretch]/scrubber:transition-none motion-reduce:inset-x-0! motion-reduce:transition-none"
      >
        <SliderPrimitive.Track
          data-slot="scrubber-track"
          className="absolute inset-0 rounded-[inherit] bg-[var(--bh-scrubber-bg)] shadow-[0_0_0_var(--bh-border-width-strong)_transparent]"
        >
          {/* Pressing grows the fill past the bar by the same amount on every side. The
              clear shadow widens what the browser repaints as its edges move. */}
          <span
            data-slot="scrubber-indicator"
            className="absolute inset-y-[calc(var(--grow)*-1)] start-[calc(var(--grow)*-1)] w-[calc(var(--fill)+var(--grow)*2)] rounded-[calc(var(--bh-scrubber-radius-current)+var(--grow))] bg-[var(--bh-scrubber-indicator-current)] shadow-[0_0_0_var(--bh-border-width-strong)_transparent] [--grow:calc(var(--bh-scrubber-press-grow)*0)] transition-[top,bottom,left,right,border-radius,background-color] duration-[var(--bh-scrubber-glide-duration)] ease-[var(--bh-scrubber-glide-easing)] group-hover/scrubber:bg-[var(--bh-scrubber-indicator-hover-current)] group-data-[pressed]/scrubber:bg-[var(--bh-scrubber-indicator-hover-current)] group-data-[pressed]/scrubber:[--grow:var(--bh-scrubber-press-grow)] group-has-[[data-slot=scrubber-thumb]:focus-visible]/scrubber:bg-[var(--bh-scrubber-indicator-hover-current)] group-data-[glide]/scrubber:transition-[top,bottom,left,right,width,border-radius,background-color] motion-reduce:transition-none!"
            style={{ "--fill": `calc(${scrubberFill(fraction)})` } as React.CSSProperties}
          />
        </SliderPrimitive.Track>
        {ticks.length ? (
          <span
            aria-hidden="true"
            data-slot="scrubber-ticks"
            className="pointer-events-none absolute inset-0"
          >
            {ticks.map((position) => {
              const clear = distanceToText(layout, position) - SCRUBBER_TICK_CLEARANCE
              const fade = Math.min(1, Math.max(0, clear / SCRUBBER_TICK_FADE_RANGE))
              return (
                <span
                  data-passed={position <= fraction ? "" : undefined}
                  data-slot="scrubber-tick"
                  key={position}
                  className="absolute inset-y-0 flex w-[var(--bh-scrubber-handle-width)] items-center justify-center [--shown:1] data-[passed]:[--shown:0] group-data-[pressed]/scrubber:data-[passed]:[--shown:1] group-has-[[data-slot=scrubber-thumb]:focus-visible]/scrubber:data-[passed]:[--shown:1]"
                  style={{ insetInlineStart: `calc(${scrubberHandleStart(position)})` }}
                >
                  {/* Fades by color: animating opacity would change how the text above is smoothed. */}
                  <span
                    className="block h-[var(--bh-scrubber-tick-height)] w-[var(--bh-scrubber-tick-width)] rounded-[var(--bh-radius-full)] bg-[color-mix(in_srgb,var(--bh-scrubber-tick-bg)_calc(var(--fade)*var(--shown)),transparent)] transition-[background-color] duration-[var(--bh-scrubber-glide-duration)] ease-[var(--bh-scrubber-glide-easing)] motion-reduce:transition-none"
                    style={{ "--fade": `${(fade * 100).toFixed(1)}%` } as React.CSSProperties}
                  />
                </span>
              )
            })}
          </span>
        ) : null}
        {showHandle ? (
          <span
            aria-hidden="true"
            data-slot="scrubber-handle"
            className="pointer-events-none absolute inset-y-0 my-auto h-[var(--bh-scrubber-handle-height)] w-[var(--bh-scrubber-handle-width)] rounded-[var(--bh-radius-full)] bg-[color-mix(in_srgb,var(--handle)_var(--fade),transparent)] [--handle:var(--bh-scrubber-handle-current)] transition-[background-color] duration-[var(--bh-scrubber-glide-duration)] ease-[var(--bh-scrubber-glide-easing)] group-hover/scrubber:[--handle:var(--bh-scrubber-handle-hover-current)] group-has-[[data-slot=scrubber-thumb]:focus-visible]/scrubber:[--handle:var(--bh-scrubber-handle-hover-current)] group-data-[pressed]/scrubber:[--handle:var(--bh-scrubber-handle-active-current)] group-data-[glide]/scrubber:transition-[inset-inline-start,background-color] motion-reduce:transition-none!"
            style={
              {
                "--fade": `${(handleFade * 100).toFixed(1)}%`,
                insetInlineStart: `calc(${scrubberHandleStart(fraction)})`,
              } as React.CSSProperties
            }
          />
        ) : null}
        <span
          aria-hidden="true"
          data-slot="scrubber-content"
          className="pointer-events-none absolute inset-0 flex items-center justify-between gap-[var(--bh-space-md-8)] px-[var(--bh-scrubber-padding-x)] text-[length:var(--bh-text-body-sm-regular-font-size)] leading-[var(--bh-text-body-sm-regular-line-height)] font-[var(--bh-text-body-sm-regular-font-weight)] tracking-[var(--bh-text-body-sm-regular-letter-spacing)]"
        >
          <span ref={labelRef} data-slot="scrubber-label" className="min-w-0 truncate">
            {label}
          </span>
          {showValue ? (
            <span
              ref={valueRef}
              data-editable={valueEditable ? "" : undefined}
              data-slot="scrubber-value"
              className="pointer-events-auto shrink-0 border-b border-transparent tabular-nums transition-[border-color] duration-[var(--bh-duration-fast)] data-[editable]:cursor-text data-[editable]:border-current motion-reduce:transition-none"
              style={editing ? { visibility: "hidden" } : undefined}
              onClick={(event) => {
                if (!valueEditable) return
                event.preventDefault()
                event.stopPropagation()
                startEditing()
              }}
              onPointerDown={(event) => {
                if (valueEditable) event.stopPropagation()
              }}
              onPointerEnter={() => setValueHovered(true)}
              onPointerLeave={() => setValueHovered(false)}
            >
              {formatValue(currentValue, min, max)}
            </span>
          ) : null}
        </span>
        {editing ? (
          <input
            ref={inputRef}
            aria-label={inputName}
            data-slot="scrubber-input"
            inputMode="decimal"
            type="text"
            value={draft}
            className="absolute inset-y-0 end-[var(--bh-scrubber-padding-x)] my-auto h-fit w-[6ch] cursor-text border-0 border-b border-current bg-transparent p-0 text-end text-[length:var(--bh-text-body-sm-regular-font-size)] leading-[var(--bh-text-body-sm-regular-line-height)] text-[var(--bh-scrubber-content-hover)] tabular-nums outline-none"
            onBlur={() => finishEditing(true)}
            onChange={(event) => setDraft(event.target.value)}
            onKeyDown={(event) => {
              event.stopPropagation()
              if (event.key === "Enter") {
                event.preventDefault()
                finishEditing(true)
              } else if (event.key === "Escape") {
                event.preventDefault()
                finishEditing(false)
              }
            }}
            onPointerDown={(event) => event.stopPropagation()}
          />
        ) : null}
      </span>
    </SliderPrimitive.Root>
  )
}

function decimalsForStep(step: number) {
  if (!Number.isFinite(step) || step <= 0) return 0
  const text = String(step)
  if (text.includes("e-")) return Number(text.split("e-")[1]) || 0
  return text.includes(".") ? text.split(".")[1].length : 0
}

function roundToStep(value: number, step: number, min: number, max: number) {
  const stepped = step > 0 ? min + Math.round((value - min) / step) * step : value
  const clamped = Math.min(max, Math.max(min, stepped))
  return Number(clamped.toFixed(decimalsForStep(step)))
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
