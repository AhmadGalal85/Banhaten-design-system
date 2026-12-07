import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

/**
 * Figma "Dot" (Assets): a small colored status dot centered in a square
 * slot so it lines up with 16 / 20 / 24 icons. Dot 6 / 8 / 10.
 */
const statusDotVariants = cva("inline-flex shrink-0 items-center justify-center", {
  variants: {
    size: {
      sm: "size-[var(--bh-space-3xl-16)] [--status-dot-size:var(--bh-space-sm-6)]",
      md: "size-[var(--bh-space-4xl-20)] [--status-dot-size:var(--bh-space-md-8)]",
      lg: "size-[var(--bh-space-5xl-24)] [--status-dot-size:var(--bh-space-lg-10)]",
    },
    color: {
      success: "[--status-dot-color:var(--bh-bg-success-default)]",
      blue: "[--status-dot-color:var(--bh-bg-accent-blue-default)]",
      warning: "[--status-dot-color:var(--bh-bg-warning-default)]",
      danger: "[--status-dot-color:var(--bh-bg-danger-default)]",
      sky: "[--status-dot-color:var(--bh-bg-accent-sky-default)]",
      gray: "[--status-dot-color:var(--bh-bg-neutral-medium)]",
      purple: "[--status-dot-color:var(--bh-bg-accent-purple-default)]",
      rose: "[--status-dot-color:var(--bh-bg-accent-rose-default)]",
      pink: "[--status-dot-color:var(--bh-bg-accent-fuchsia-default)]",
      golden: "[--status-dot-color:var(--bh-bg-accent-golden-default)]",
    },
  },
  defaultVariants: {
    color: "success",
    size: "sm",
  },
})

type StatusDotColor = NonNullable<VariantProps<typeof statusDotVariants>["color"]>
type StatusDotSize = NonNullable<VariantProps<typeof statusDotVariants>["size"]>

type StatusDotProps = Omit<React.ComponentProps<"span">, "color"> & {
  color?: StatusDotColor
  size?: StatusDotSize
}

/** Decorative: pair it with text that says the status. */
function StatusDot({ className, color, size, ...props }: StatusDotProps) {
  return (
    <span
      aria-hidden="true"
      data-color={color ?? "success"}
      data-slot="status-dot"
      className={cn(statusDotVariants({ color, size }), className)}
      {...props}
    >
      <span className="size-[var(--status-dot-size)] rounded-[var(--bh-radius-full)] bg-[var(--status-dot-color)]" />
    </span>
  )
}

export { StatusDot, statusDotVariants, type StatusDotColor, type StatusDotProps, type StatusDotSize }
