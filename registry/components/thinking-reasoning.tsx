"use client"

import * as React from "react"
import * as CollapsiblePrimitive from "@radix-ui/react-collapsible"
import {
  KeyboardArrowDown as KeyboardArrowDownIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"

import { cn } from "@/lib/utils"
import { ShimmerText } from "@/components/ui/shimmer-text"
import { useControllableState } from "@/hooks/use-controllable-state"

import "./thinking-reasoning.css"

const Collapsible = CollapsiblePrimitive.Root
const CollapsibleTrigger = CollapsiblePrimitive.Trigger

// Folded content animates its height and unmounts once closed, so nothing
// hidden stays focusable. The keyframes live in the shared utilities; tune the
// motion with --collapsible-panel-duration and --collapsible-panel-easing.
const CollapsiblePanel = React.forwardRef<
  React.ElementRef<typeof CollapsiblePrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof CollapsiblePrimitive.Content>
>(function CollapsiblePanel({ className, ...props }, ref) {
  return (
    <CollapsiblePrimitive.Content
      ref={ref}
      className={cn(
        "overflow-hidden data-[state=closed]:animate-[collapsible-up_var(--collapsible-panel-duration,var(--bh-duration-moderate))_var(--collapsible-panel-easing,var(--bh-easing-emphasized))] data-[state=open]:animate-[collapsible-down_var(--collapsible-panel-duration,var(--bh-duration-moderate))_var(--collapsible-panel-easing,var(--bh-easing-emphasized))]",
        className
      )}
      {...props}
    />
  )
})

type ThinkingReasoningStatus = "thinking" | "done"

type ThinkingReasoningLabels = {
  /** Header label while the agent is still reasoning. */
  thinking: string
  /**
   * Verb shown in the summary once reasoning ends, for example "Thought".
   * With the duration it also names the summary toggle: "Thought for 5s".
   */
  thought: string
  /** Duration suffix rendered after the verb, for example "for 5s". */
  duration: (seconds: number) => React.ReactNode
}

type ThinkingReasoningProps = Omit<React.ComponentProps<"div">, "children"> & {
  defaultOpen?: boolean
  /** Elapsed seconds for the summary. Measured from mount when omitted. */
  duration?: number
  labels?: Partial<ThinkingReasoningLabels>
  onOpenChange?: (open: boolean) => void
  /** Controls whether the finished reasoning is unfolded. */
  open?: boolean
  /**
   * Keeps the block height stable while the reasoning folds into its summary
   * so content below does not jump. Off by default for chat threads.
   */
  reserveSpace?: boolean
  status?: ThinkingReasoningStatus
  /** Reasoning sentences in arrival order. Append to stream new ones. */
  steps: readonly string[]
}

const defaultLabels: ThinkingReasoningLabels = {
  duration: (seconds) => ` for ${seconds}s`,
  thinking: "Thinking…",
  thought: "Thought",
}

type ViewportMetrics = {
  contentHeight: number
  fade: number
  maxHeight: number
}

function readLength(element: HTMLElement, property: string) {
  const value = window.getComputedStyle(element).getPropertyValue(property)
  const parsed = Number.parseFloat(value)
  return Number.isFinite(parsed) ? parsed : 0
}

/**
 * Collapsible reasoning block. While thinking, sentences reveal in sequence
 * and auto-scroll behind a soft fade; once done the header folds into a
 * "Thought for Ns" summary that unfolds the full, scrollable reasoning.
 */
const ThinkingReasoning = React.forwardRef<HTMLDivElement, ThinkingReasoningProps>(
  function ThinkingReasoning(
    {
      className,
      defaultOpen = false,
      duration,
      labels: labelOverrides,
      onOpenChange,
      open: controlledOpen,
      reserveSpace = false,
      status = "thinking",
      steps,
      ...props
    },
    ref
  ) {
    const labels = { ...defaultLabels, ...labelOverrides }
    const done = status === "done"
    const [open, setOpenState] = useControllableState({
      defaultValue: defaultOpen,
      onChange: onOpenChange,
      value: controlledOpen,
    })
    const expanded = done ? open : true
    const scrollable = done && open

    // Measured from the first thinking render. A block that mounts already
    // done has nothing to measure, so its summary omits the duration.
    const startedAt = React.useRef<number | null>(null)
    const [measuredSeconds, setMeasuredSeconds] = React.useState<number>()
    React.useEffect(() => {
      if (done) {
        if (startedAt.current !== null) {
          setMeasuredSeconds(
            Math.max(1, Math.round((Date.now() - startedAt.current) / 1000))
          )
        }
        return
      }
      startedAt.current = Date.now()
    }, [done])
    const seconds = duration ?? measuredSeconds

    const viewportRef = React.useRef<HTMLDivElement>(null)
    const streamRef = React.useRef<HTMLDivElement>(null)
    const [metrics, setMetrics] = React.useState<ViewportMetrics>({
      contentHeight: 0,
      fade: 0,
      maxHeight: 0,
    })
    const [scrollFade, setScrollFade] = React.useState({
      bottom: true,
      top: false,
    })

    const measure = React.useCallback(() => {
      const viewport = viewportRef.current
      const stream = streamRef.current
      if (!viewport || !stream) return
      setMetrics({
        contentHeight: stream.offsetHeight,
        fade: readLength(viewport, "--thinking-reasoning-fade"),
        maxHeight: readLength(viewport, "--thinking-reasoning-max-height"),
      })
    }, [])

    // A folded block unmounts its content, so measuring and observing start
    // again whenever it unfolds.
    React.useLayoutEffect(measure, [expanded, measure, steps, status])
    React.useEffect(() => {
      const stream = streamRef.current
      if (!stream || typeof ResizeObserver === "undefined") return
      const observer = new ResizeObserver(measure)
      observer.observe(stream)
      return () => observer.disconnect()
    }, [expanded, measure])

    const capped =
      metrics.maxHeight > 0 && metrics.contentHeight > metrics.maxHeight
    const viewportHeight = capped ? metrics.maxHeight : metrics.contentHeight
    const translate =
      scrollable || !capped
        ? 0
        : metrics.maxHeight - metrics.fade - metrics.contentHeight
    const fadeTop = scrollable ? scrollFade.top : capped
    const fadeBottom = scrollable ? scrollFade.bottom : capped

    const setOpen = (next: boolean) => {
      if (next) {
        if (viewportRef.current) viewportRef.current.scrollTop = 0
        setScrollFade({ bottom: true, top: false })
      }
      setOpenState(next)
    }

    const handleScroll = () => {
      const viewport = viewportRef.current
      if (!viewport) return
      setScrollFade({
        bottom:
          viewport.scrollTop + viewport.clientHeight <
          viewport.scrollHeight - 1,
        top: viewport.scrollTop > 1,
      })
    }

    return (
      <Collapsible
        asChild
        disabled={!done}
        onOpenChange={setOpen}
        open={expanded}
      >
        <div
          data-open={expanded ? "true" : "false"}
          data-reserve-space={reserveSpace ? "true" : "false"}
          data-slot="thinking-reasoning"
          data-state={status}
          ref={ref}
          className={cn("flex min-w-0 flex-col items-start", className)}
          {...props}
        >
          {/* No aria-label: the label and summary it shows are its name. */}
          <CollapsibleTrigger asChild>
            <button data-slot="thinking-reasoning-trigger" type="button">
              {done ? (
                <span data-slot="thinking-reasoning-label">
                  <span data-slot="thinking-reasoning-verb">{labels.thought}</span>
                  {seconds !== undefined ? labels.duration(seconds) : null}
                </span>
              ) : (
                <span aria-live="polite" data-slot="thinking-reasoning-label">
                  <ShimmerText>{labels.thinking}</ShimmerText>
                </span>
              )}
              {done ? (
                <KeyboardArrowDownIcon
                  aria-hidden="true"
                  data-slot="thinking-reasoning-chevron"
                />
              ) : null}
            </button>
          </CollapsibleTrigger>

          <CollapsiblePanel data-slot="thinking-reasoning-collapsible">
            <div
              data-capped={capped ? "true" : "false"}
              data-fade-bottom={fadeBottom ? "true" : "false"}
              data-fade-top={fadeTop ? "true" : "false"}
              data-scrollable={scrollable ? "true" : "false"}
              data-slot="thinking-reasoning-viewport"
              onScroll={scrollable ? handleScroll : undefined}
              ref={viewportRef}
              style={{ height: `${viewportHeight}px` }}
              tabIndex={scrollable ? 0 : undefined}
            >
              <div
                data-slot="thinking-reasoning-stream"
                ref={streamRef}
                style={{ transform: `translateY(${translate}px)` }}
              >
                {steps.map((step, index) => (
                  <p data-slot="thinking-reasoning-step" key={index}>
                    {step}
                  </p>
                ))}
              </div>
            </div>
          </CollapsiblePanel>
        </div>
      </Collapsible>
    )
  }
)

export { ThinkingReasoning }
export type {
  ThinkingReasoningLabels,
  ThinkingReasoningProps,
  ThinkingReasoningStatus,
}
