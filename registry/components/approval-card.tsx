"use client"

import * as React from "react"
import {
  Close as CloseIcon,
  Download as DownloadIcon,
  ListAltCheck as ListAltCheckIcon,
  OpenInFull as OpenInFullIcon,
  Terminal as TerminalIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"

import { Button } from "@/components/ui/button"
import { RollingCount } from "@/components/ui/rolling-count"
import {
  TaskListHeader,
  TaskListPreview,
  TaskListRoot,
} from "@/components/ui/task-list"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { useMotionEnd } from "@/hooks/use-motion-end"

import { ApprovalFrame, type ApprovalCardBaseProps } from "./approval-frame"
import { ApprovalQuestions } from "./approval-questions"

type ApprovalPlanStep = {
  id: string
  title: string
}

/** `user` for a click, `timeout` when the plan countdown ran out. */
type ApprovalSource = "user" | "timeout"

type ApprovalPlanPayload = {
  source: ApprovalSource
}

type ApprovalPlanLabels = {
  /** Countdown copy. Receives the rolling seconds element. */
  autoApprove: (seconds: React.ReactNode) => React.ReactNode
  cancelAutoApprove: string
  downloadPlan: string
  expandPlan: string
  less: string
  more: (count: number) => string
  /** Text of the counter badge on the plan, for example "0 of 6". */
  progress: (done: number, total: number) => string
  todos: string
}

type ApprovalCommandProps = ApprovalCardBaseProps & {
  command: string
  cwd?: string
  onApprove?: () => void
  onReject?: () => void
  rejectLabel?: string
}

type ApprovalPlanProps = ApprovalCardBaseProps & {
  /**
   * Opt-in countdown before the plan approves itself with `source: "timeout"`.
   * Off by default so every approval waits for a person.
   */
  autoApproveSeconds?: number
  labels?: Partial<ApprovalPlanLabels>
  onApprove?: (payload: ApprovalPlanPayload) => void
  /** Renders a download action in the header when provided. */
  onDownload?: () => void
  /** Renders an expand action in the header when provided. */
  onExpand?: () => void
  /** Secondary action that opens the full plan. */
  onViewPlan?: () => void
  plan: readonly ApprovalPlanStep[]
  /** Plan steps shown before the "more" fold. */
  planPreviewCount?: number
  planSummary?: React.ReactNode
  planTitle?: React.ReactNode
  viewPlanLabel?: string
}

const defaultPlanLabels: ApprovalPlanLabels = {
  autoApprove: (seconds) => <>Auto approve in {seconds}s</>,
  cancelAutoApprove: "Cancel auto approve",
  downloadPlan: "Download plan",
  expandPlan: "Expand plan",
  less: "Show less",
  more: (count) => `${count} more`,
  progress: (done, total) => `${done} of ${total}`,
  todos: "To-dos",
}

// The countdown counts real seconds, so its tick is a unit of time rather
// than a theme value; the ring drains over the same tick.
const TICK_MS = 1000

/** Asks before the agent runs a shell command. */
const ApprovalCommand = React.forwardRef<HTMLDivElement, ApprovalCommandProps>(
  function ApprovalCommand(
    {
      approveLabel = "Run",
      command,
      cwd,
      onApprove,
      onReject,
      rejectLabel = "Skip",
      title = "Run this command?",
      ...props
    },
    ref
  ) {
    return (
      <ApprovalFrame
        {...props}
        approveLabel={approveLabel}
        icon={<TerminalIcon />}
        onApprove={() => onApprove?.()}
        onSecondary={() => onReject?.()}
        ref={ref}
        secondaryLabel={rejectLabel}
        title={title}
        tone="warning"
      >
        <div data-slot="approval-card-command">
          {cwd ? (
            <div data-slot="approval-card-cwd" dir="ltr">
              {cwd}
            </div>
          ) : null}
          <pre data-slot="approval-card-code" dir="ltr">
            {command}
          </pre>
        </div>
      </ApprovalFrame>
    )
  }
)

type CountdownState = "active" | "leaving" | "gone"

/**
 * Counts down once per second and calls `onElapse` once at zero; `cancel`
 * stops it early. Either way the element in `fadeRef` fades out before it
 * unmounts, so a card the host keeps mounted never lingers on "0s" with a
 * live cancel.
 */
function useAutoApproveCountdown(seconds: number, onElapse: () => void) {
  const enabled = seconds > 0
  const [remaining, setRemaining] = React.useState(seconds)
  const [state, setState] = React.useState<CountdownState>(
    enabled ? "active" : "gone"
  )
  const fadeRef = React.useRef<HTMLDivElement>(null)
  const settled = React.useRef(false)
  const onElapseRef = React.useRef(onElapse)
  onElapseRef.current = onElapse

  const settle = () => {
    settled.current = true
    setState("leaving")
  }

  // Restart the countdown when the configured duration changes.
  React.useEffect(() => {
    setRemaining(seconds)
    settled.current = false
    setState(enabled ? "active" : "gone")
  }, [enabled, seconds])

  // A new duration restarts the tick too, so its first second is a whole one.
  React.useEffect(() => {
    if (!enabled || state !== "active") return
    const interval = window.setInterval(() => {
      setRemaining((value) => Math.max(0, value - 1))
    }, TICK_MS)
    return () => window.clearInterval(interval)
  }, [enabled, seconds, state])

  React.useEffect(() => {
    if (!enabled || state !== "active") return
    if (remaining > 0 || settled.current) return
    settle()
    onElapseRef.current()
  }, [enabled, remaining, state])

  const current: CountdownState = enabled ? state : "gone"
  useMotionEnd(fadeRef, current === "leaving", () => setState("gone"))

  return {
    cancel: () => {
      if (current === "active") settle()
    },
    fadeRef,
    remaining,
    state: current,
  }
}

/**
 * Presents a short plan for sign-off as a pending to-do list, with an opt-in
 * auto-approve countdown.
 */
const ApprovalPlan = React.forwardRef<HTMLDivElement, ApprovalPlanProps>(
  function ApprovalPlan(
    {
      approveLabel = "Approve",
      autoApproveSeconds = 0,
      labels: labelOverrides,
      onApprove,
      onDownload,
      onExpand,
      onViewPlan,
      plan,
      planPreviewCount = 3,
      planSummary,
      planTitle,
      title = "Plan overview",
      viewPlanLabel = "View plan",
      ...props
    },
    ref
  ) {
    const labels = { ...defaultPlanLabels, ...labelOverrides }
    // Nothing has started yet, so the plan's counter and bar read zero.
    const planItems = plan.map((planStep) => ({
      id: planStep.id,
      label: planStep.title,
    }))
    const countdown = useAutoApproveCountdown(autoApproveSeconds, () =>
      onApprove?.({ source: "timeout" })
    )

    // A person decided, so the countdown must not approve on its own later.
    const approve = () => {
      countdown.cancel()
      onApprove?.({ source: "user" })
    }

    // Opening the plan also stops a pending auto-approval.
    const viewPlan = () => {
      countdown.cancel()
      onViewPlan?.()
    }

    return (
      <ApprovalFrame
        {...props}
        approveLabel={approveLabel}
        footerStart={
          countdown.state === "gone" ? undefined : (
            <div
              aria-live="polite"
              data-slot="approval-card-auto-approve"
              data-state={countdown.state}
              ref={countdown.fadeRef}
            >
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <button
                      aria-label={labels.cancelAutoApprove}
                      data-slot="approval-card-countdown"
                      disabled={countdown.state !== "active"}
                      onClick={countdown.cancel}
                      type="button"
                    >
                      <svg
                        aria-hidden="true"
                        data-slot="approval-card-countdown-pie"
                        viewBox="0 0 24 24"
                      >
                        <circle
                          cx="12"
                          cy="12"
                          data-slot="approval-card-countdown-track"
                          fill="none"
                          r="9"
                          strokeWidth="var(--bh-icon-stroke-180)"
                        />
                        <circle
                          cx="12"
                          cy="12"
                          data-slot="approval-card-countdown-fill"
                          fill="none"
                          pathLength={1}
                          r="9"
                          strokeDasharray={1}
                          strokeLinecap="round"
                          strokeWidth="var(--bh-icon-stroke-180)"
                          style={{
                            strokeDashoffset:
                              countdown.remaining / autoApproveSeconds,
                            transitionDuration: `${TICK_MS}ms`,
                          }}
                          transform="rotate(-90 12 12)"
                        />
                      </svg>
                      <span
                        aria-hidden="true"
                        data-slot="approval-card-countdown-cancel"
                      >
                        <CloseIcon />
                      </span>
                    </button>
                  </TooltipTrigger>
                  <TooltipContent showShortcut={false} variant="dark">
                    {labels.cancelAutoApprove}
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
              <span data-slot="approval-card-auto-approve-label">
                {labels.autoApprove(
                  <RollingCount
                    data-slot="approval-card-seconds"
                    value={String(countdown.remaining)}
                  />
                )}
              </span>
            </div>
          )
        }
        headerActions={
          onDownload || onExpand ? (
            <>
              {onDownload ? (
                <Button
                  aria-label={labels.downloadPlan}
                  onClick={onDownload}
                  size="icon-sm"
                  variant="ghost"
                >
                  <DownloadIcon />
                </Button>
              ) : null}
              {onExpand ? (
                <Button
                  aria-label={labels.expandPlan}
                  onClick={onExpand}
                  size="icon-sm"
                  variant="ghost"
                >
                  <OpenInFullIcon />
                </Button>
              ) : null}
            </>
          ) : undefined
        }
        icon={<ListAltCheckIcon />}
        onApprove={approve}
        onSecondary={viewPlan}
        ref={ref}
        secondaryLabel={viewPlanLabel}
        title={title}
        tone="success"
      >
        {planTitle || planSummary ? (
          <div data-slot="approval-card-plan">
            {planTitle ? (
              <div data-slot="approval-card-plan-title" dir="auto">
                {planTitle}
              </div>
            ) : null}
            {planSummary ? (
              <div data-slot="approval-card-plan-summary" dir="auto">
                {planSummary}
              </div>
            ) : null}
          </div>
        ) : null}
        <TaskListRoot surface="well">
          <TaskListHeader items={planItems} labels={{ progress: labels.progress }}>
            {labels.todos}
          </TaskListHeader>
          <TaskListPreview
            items={planItems}
            labels={{ less: labels.less, more: labels.more }}
            visibleCount={planPreviewCount}
          />
        </TaskListRoot>
      </ApprovalFrame>
    )
  }
)

export { ApprovalCommand, ApprovalFrame, ApprovalPlan, ApprovalQuestions }
export type {
  ApprovalCardBaseProps,
  ApprovalFrameProps,
  ApprovalTone,
} from "./approval-frame"
export type {
  ApprovalAnswers,
  ApprovalQuestion,
  ApprovalQuestionsLabels,
  ApprovalQuestionsPayload,
  ApprovalQuestionsProps,
} from "./approval-questions"
export type {
  ApprovalCommandProps,
  ApprovalPlanLabels,
  ApprovalPlanPayload,
  ApprovalPlanProps,
  ApprovalPlanStep,
  ApprovalSource,
}
