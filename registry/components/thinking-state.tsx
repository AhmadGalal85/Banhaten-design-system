"use client"

import * as React from "react"

import { cn } from "@/lib/utils"
import { ShimmerText, type ShimmerTextTone } from "@/components/ui/shimmer-text"

import "./thinking-state.css"

type ThinkingStateStatus = "thinking" | "done"

type ThinkingStateProps = React.ComponentProps<"span"> & {
  /** `done` stops the sweep and leaves the label as static text. */
  status?: ThinkingStateStatus
  tone?: ShimmerTextTone
}

/**
 * Minimal "Thinking" status: a shimmering label that signals the agent is
 * working before its first token arrives. Pass localized `children`.
 */
const ThinkingState = React.forwardRef<HTMLSpanElement, ThinkingStateProps>(
  function ThinkingState(
    { children = "Thinking", className, status = "thinking", tone, ...props },
    ref
  ) {
    return (
      <span
        aria-live="polite"
        data-slot="thinking-state"
        data-state={status}
        ref={ref}
        role="status"
        className={cn("inline-flex min-w-0 items-center", className)}
        {...props}
      >
        <ShimmerText animated={status === "thinking"} tone={tone}>
          {children}
        </ShimmerText>
      </span>
    )
  }
)

export { ThinkingState }
export type { ThinkingStateProps, ThinkingStateStatus }
