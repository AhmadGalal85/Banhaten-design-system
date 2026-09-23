"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

import "./shimmer-text.css"

type ShimmerTextTone = "subtle" | "default"

type ShimmerTextProps = React.ComponentProps<"span"> & {
  /** Set false to freeze the sweep while keeping the same color contract. */
  animated?: boolean
  /** `subtle` reads as secondary copy; `default` matches primary text. */
  tone?: ShimmerTextTone
}

/**
 * Text with a soft brightness valley sweeping through it. The sweep direction
 * follows the inherited writing direction, so Arabic labels shine start-to-end.
 */
const ShimmerText = React.forwardRef<HTMLSpanElement, ShimmerTextProps>(
  function ShimmerText(
    { animated = true, className, tone = "subtle", ...props },
    ref
  ) {
    // The slot is what the shimmer styles key on, so it is pinned after the
    // spread: a consumer that needs its own hook wraps the primitive instead.
    return (
      <span
        data-animated={animated ? "true" : "false"}
        data-tone={tone}
        ref={ref}
        className={cn("inline-block min-w-0", className)}
        {...props}
        data-slot="shimmer-text"
      />
    )
  }
)

export { ShimmerText }
export type { ShimmerTextProps, ShimmerTextTone }
