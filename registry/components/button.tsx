import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "group/button inline-flex min-w-0 items-center justify-center whitespace-nowrap rounded-[var(--bh-control-default)] text-[length:var(--bh-text-button-font-size)] font-[var(--bh-text-button-font-weight)] leading-[var(--bh-text-button-line-height)] tracking-[var(--bh-text-button-letter-spacing)] outline-none transition-[background-color,border-color,color,box-shadow] focus-visible:shadow-[var(--shadow-button-focus)] data-[state=focused]:shadow-[var(--shadow-button-focus)] disabled:pointer-events-none disabled:shadow-none data-[state=disabled]:pointer-events-none data-[state=disabled]:shadow-none aria-invalid:border aria-invalid:border-destructive aria-invalid:shadow-[var(--shadow-button-danger-focus)] [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-5 [&_svg[data-icon='inline-start']]:-ms-0.5 [&_svg[data-icon='inline-end']]:-me-0.5 rtl:[&_svg[data-rtl-flip='true']]:-scale-x-100",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground shadow-[var(--shadow-button-raised)] hover:bg-[var(--primary-hover)] active:bg-[var(--primary-pressed)] data-[state=hover]:bg-[var(--primary-hover)] data-[state=pressed]:bg-[var(--primary-pressed)] data-[state=focused]:bg-primary disabled:bg-[var(--bh-interactive-brand-disabled)] disabled:text-[var(--bh-content-disabled)] data-[state=disabled]:bg-[var(--bh-interactive-brand-disabled)] data-[state=disabled]:text-[var(--bh-content-disabled)]",
        danger:
          "bg-destructive text-destructive-foreground shadow-[var(--shadow-button-raised)] hover:bg-[var(--destructive-hover)] active:bg-[var(--destructive-pressed)] data-[state=hover]:bg-[var(--destructive-hover)] data-[state=pressed]:bg-[var(--destructive-pressed)] focus-visible:shadow-[var(--shadow-button-danger-focus)] data-[state=focused]:shadow-[var(--shadow-button-danger-focus)] disabled:bg-[var(--bh-interactive-danger-disabled)] disabled:text-[var(--bh-content-disabled)] data-[state=disabled]:bg-[var(--bh-interactive-danger-disabled)] data-[state=disabled]:text-[var(--bh-content-disabled)]",
        destructive:
          "bg-destructive text-destructive-foreground shadow-[var(--shadow-button-raised)] hover:bg-[var(--destructive-hover)] active:bg-[var(--destructive-pressed)] data-[state=hover]:bg-[var(--destructive-hover)] data-[state=pressed]:bg-[var(--destructive-pressed)] focus-visible:shadow-[var(--shadow-button-danger-focus)] data-[state=focused]:shadow-[var(--shadow-button-danger-focus)] disabled:bg-[var(--bh-interactive-danger-disabled)] disabled:text-[var(--bh-content-disabled)] data-[state=disabled]:bg-[var(--bh-interactive-danger-disabled)] data-[state=disabled]:text-[var(--bh-content-disabled)]",
        success:
          "bg-success text-success-foreground shadow-[var(--shadow-button-raised)] hover:bg-[var(--success-hover)] active:bg-[var(--success-pressed)] disabled:bg-[var(--bh-interactive-brand-disabled)] disabled:text-[var(--bh-content-disabled)]",
        warning:
          "bg-warning text-warning-foreground shadow-[var(--shadow-button-raised)] hover:bg-[var(--warning-hover)] active:bg-[var(--warning-pressed)] disabled:bg-[var(--bh-interactive-brand-disabled)] disabled:text-[var(--bh-content-disabled)]",
        secondary:
          "bg-secondary text-secondary-foreground shadow-[var(--shadow-button-secondary)] [--bh-button-secondary-border:var(--bh-border-default)] hover:bg-[var(--secondary-hover)] active:bg-[var(--secondary-pressed)] data-[state=hover]:bg-[var(--secondary-hover)] data-[state=pressed]:bg-[var(--secondary-pressed)] focus-visible:[--bh-button-secondary-focus-border:var(--bh-border-brand-strong)] focus-visible:shadow-[var(--shadow-button-secondary-focus)] data-[state=focused]:[--bh-button-secondary-focus-border:var(--bh-border-brand-strong)] data-[state=focused]:shadow-[var(--shadow-button-secondary-focus)] disabled:border disabled:border-[var(--bh-border-disabled)] disabled:bg-[var(--bh-interactive-secondary-disabled)] disabled:text-[var(--bh-content-disabled)] data-[state=disabled]:border data-[state=disabled]:border-[var(--bh-border-disabled)] data-[state=disabled]:bg-[var(--bh-interactive-secondary-disabled)] data-[state=disabled]:text-[var(--bh-content-disabled)]",
        soft:
          "border border-transparent bg-[var(--soft)] text-foreground shadow-[var(--shadow-button-soft)] hover:bg-[var(--soft-hover)] active:bg-[var(--soft-pressed)] data-[state=hover]:bg-[var(--soft-hover)] data-[state=pressed]:bg-[var(--soft-pressed)] focus-visible:border-[var(--bh-border-brand-strong)] data-[state=focused]:border-[var(--bh-border-brand-strong)] disabled:bg-[var(--bh-interactive-soft-disabled)] disabled:text-[var(--bh-content-disabled)] data-[state=disabled]:bg-[var(--bh-interactive-soft-disabled)] data-[state=disabled]:text-[var(--bh-content-disabled)]",
        outline:
          "border border-[var(--bh-border-default)] bg-[var(--outline)] text-foreground hover:bg-[var(--outline-hover)] active:bg-[var(--outline-pressed)] data-[state=hover]:bg-[var(--outline-hover)] data-[state=pressed]:bg-[var(--outline-pressed)] focus-visible:border-[var(--bh-border-brand-strong)] data-[state=focused]:border-[var(--bh-border-brand-strong)] disabled:border-[var(--bh-border-disabled)] disabled:bg-[var(--bh-interactive-outlined-disabled)] disabled:text-[var(--bh-content-disabled)] data-[state=disabled]:border-[var(--bh-border-disabled)] data-[state=disabled]:bg-[var(--bh-interactive-outlined-disabled)] data-[state=disabled]:text-[var(--bh-content-disabled)]",
        ghost:
          "border border-transparent bg-[var(--ghost)] text-foreground hover:bg-[var(--ghost-hover)] active:bg-[var(--ghost-pressed)] data-[state=hover]:bg-[var(--ghost-hover)] data-[state=pressed]:bg-[var(--ghost-pressed)] focus-visible:border-[var(--bh-border-brand-strong)] data-[state=focused]:border-[var(--bh-border-brand-strong)] disabled:bg-[var(--bh-interactive-ghost-disabled)] disabled:text-[var(--bh-content-disabled)] data-[state=disabled]:bg-[var(--bh-interactive-ghost-disabled)] data-[state=disabled]:text-[var(--bh-content-disabled)]",
        "ghost-primary":
          "border border-transparent bg-[var(--ghost)] text-[var(--bh-content-brand-default)] hover:bg-[var(--ghost-hover)] active:bg-[var(--ghost-pressed)] data-[state=hover]:bg-[var(--ghost-hover)] data-[state=pressed]:bg-[var(--ghost-pressed)] focus-visible:border-[var(--bh-border-brand-strong)] data-[state=focused]:border-[var(--bh-border-brand-strong)] disabled:bg-[var(--bh-interactive-ghost-disabled)] disabled:text-[var(--bh-content-disabled)] data-[state=disabled]:bg-[var(--bh-interactive-ghost-disabled)] data-[state=disabled]:text-[var(--bh-content-disabled)]",
        white:
          "border border-transparent bg-[var(--bh-bg-always-white)] text-[var(--bh-content-on-light)] focus-visible:border-[var(--bh-border-focus)] data-[state=focused]:border-[var(--bh-border-focus)] disabled:opacity-[var(--bh-opacity-30)] data-[state=disabled]:opacity-[var(--bh-opacity-30)]",
        "soft-danger":
          "border border-transparent bg-[var(--destructive-soft)] text-[var(--destructive-soft-foreground)] hover:bg-[var(--destructive-soft-hover)] active:bg-[var(--destructive-soft-pressed)] data-[state=hover]:bg-[var(--destructive-soft-hover)] data-[state=pressed]:bg-[var(--destructive-soft-pressed)] focus-visible:border-[var(--destructive)] focus-visible:shadow-[var(--shadow-button-danger-focus)] data-[state=focused]:border-[var(--destructive)] data-[state=focused]:shadow-[var(--shadow-button-danger-focus)] disabled:bg-[var(--bh-interactive-danger-soft-disabled)] disabled:text-[var(--bh-content-disabled)] data-[state=disabled]:bg-[var(--bh-interactive-danger-soft-disabled)] data-[state=disabled]:text-[var(--bh-content-disabled)]",
        "soft-destructive":
          "border border-transparent bg-[var(--destructive-soft)] text-[var(--destructive-soft-foreground)] hover:bg-[var(--destructive-soft-hover)] active:bg-[var(--destructive-soft-pressed)] data-[state=hover]:bg-[var(--destructive-soft-hover)] data-[state=pressed]:bg-[var(--destructive-soft-pressed)] focus-visible:border-[var(--destructive)] focus-visible:shadow-[var(--shadow-button-danger-focus)] data-[state=focused]:border-[var(--destructive)] data-[state=focused]:shadow-[var(--shadow-button-danger-focus)] disabled:bg-[var(--bh-interactive-danger-soft-disabled)] disabled:text-[var(--bh-content-disabled)] data-[state=disabled]:bg-[var(--bh-interactive-danger-soft-disabled)] data-[state=disabled]:text-[var(--bh-content-disabled)]",
        link: "bg-[var(--ghost)] text-[var(--bh-content-brand-default)] hover:bg-[var(--ghost-hover)] active:bg-[var(--ghost-pressed)] focus-visible:border-[var(--bh-border-brand-strong)] disabled:text-[var(--bh-content-disabled)]",
      },
      size: {
        xs: "h-8 gap-0.5 px-1.5 py-2 has-[>svg]:px-1.5",
        sm: "h-9 gap-1 px-2 py-2 has-[>svg]:px-2",
        default: "h-10 gap-1 px-2.5 py-2 has-[>svg]:px-2.5",
        lg: "h-12 gap-1 p-3 has-[>svg]:px-3",
        xl: "h-[52px] gap-1 px-3 py-3.5 has-[>svg]:px-3",
        "icon-xs": "size-8 gap-0 p-0",
        "icon-sm": "size-9 gap-0 p-0",
        icon: "size-10 gap-0 p-0",
        "icon-lg": "size-12 gap-0 p-0",
        "icon-xl": "size-[52px] gap-0 p-0",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant,
  size,
  asChild = false,
  children,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
  }) {
  const Comp = asChild ? Slot : "button"

  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    >
      {asChild ? children : <ButtonChildren>{children}</ButtonChildren>}
    </Comp>
  )
}

function ButtonChildren({ children }: { children: React.ReactNode }) {
  return React.Children.map(children, (child) => {
    if (typeof child === "string" || typeof child === "number") {
      return (
        <span data-slot="button-label" dir="auto" className="min-w-0 px-1">
          {child}
        </span>
      )
    }

    return child
  })
}

export { Button, buttonVariants }
