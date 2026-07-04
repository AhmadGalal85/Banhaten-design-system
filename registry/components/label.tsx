"use client"

import * as React from "react"
import * as LabelPrimitive from "@radix-ui/react-label"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const labelVariants = cva(
  [
    "inline-flex max-w-full items-center gap-[var(--bh-space-xs-4)] text-start",
    "text-[length:var(--bh-text-body-sm-medium-font-size)] font-[var(--bh-text-body-sm-medium-font-weight)]",
    "leading-[var(--bh-text-body-sm-medium-line-height)] tracking-[var(--bh-text-body-sm-medium-letter-spacing)]",
    "text-[var(--bh-content-default)]",
    "has-[[aria-disabled=true]]:text-[var(--bh-content-disabled)]",
    "peer-disabled:cursor-not-allowed peer-disabled:text-[var(--bh-content-disabled)]",
  ],
  {
    variants: {
      tone: {
        default: "",
        subtle: "text-[var(--bh-content-subtle)]",
        danger: "text-[var(--bh-content-danger-default)]",
      },
    },
    defaultVariants: {
      tone: "default",
    },
  }
)

type LabelProps = React.ComponentPropsWithoutRef<typeof LabelPrimitive.Root> &
  VariantProps<typeof labelVariants> & {
    optionalText?: React.ReactNode
    required?: boolean
  }

const Label = React.forwardRef<
  React.ElementRef<typeof LabelPrimitive.Root>,
  LabelProps
>(function Label(
  { children, className, optionalText, required = false, tone, ...props },
  ref
) {
  return (
    <LabelPrimitive.Root
      data-slot="label"
      ref={ref}
      className={cn(labelVariants({ tone, className }))}
      {...props}
    >
      <span data-slot="label-text" dir="auto" className="min-w-0">
        {children}
      </span>
      {required ? (
        <span
          aria-hidden="true"
          data-slot="label-required"
          className="shrink-0 text-[var(--bh-content-danger-default)]"
        >
          *
        </span>
      ) : null}
      {optionalText ? (
        <span
          data-slot="label-optional"
          dir="auto"
          className="min-w-0 text-[length:var(--bh-text-body-xs-regular-font-size)] font-[var(--bh-text-body-xs-regular-font-weight)] leading-[var(--bh-text-body-xs-regular-line-height)] tracking-[var(--bh-text-body-xs-regular-letter-spacing)] text-[var(--bh-content-subtle)]"
        >
          {optionalText}
        </span>
      ) : null}
    </LabelPrimitive.Root>
  )
})

export { Label, labelVariants }
export type { LabelProps }
