import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const kbdVariants = cva(
  [
    "inline-flex min-w-[var(--bh-space-5xl-24)] items-center justify-center whitespace-nowrap rounded-[var(--bh-radius-md-6)]",
    "border border-[var(--bh-border-default)] bg-[var(--bh-interactive-soft-default)] text-[var(--bh-content-subtle)]",
    "font-[var(--bh-font-family)] text-[length:var(--bh-text-body-xs-medium-font-size)] font-[var(--bh-text-body-xs-medium-font-weight)]",
    "leading-[var(--bh-text-body-xs-medium-line-height)] tracking-[var(--bh-text-body-xs-medium-letter-spacing)] shadow-[var(--shadow-button-soft)]",
  ],
  {
    variants: {
      size: {
        sm: "h-[var(--bh-space-5xl-24)] gap-[var(--bh-space-xxs-2)] px-[var(--bh-space-sm-6)]",
        md: "h-[var(--bh-space-6xl-32)] gap-[var(--bh-space-xs-4)] px-[var(--bh-space-md-8)]",
      },
    },
    defaultVariants: {
      size: "sm",
    },
  }
)

type KbdProps = React.ComponentProps<"kbd"> &
  VariantProps<typeof kbdVariants>

const Kbd = React.forwardRef<HTMLElement, KbdProps>(function Kbd(
  { className, size, ...props },
  ref
) {
  return (
    <kbd
      data-slot="kbd"
      ref={ref}
      className={cn(kbdVariants({ size, className }))}
      {...props}
    />
  )
})

export { Kbd, kbdVariants }
export type { KbdProps }
