"use client"

import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { Button, type ButtonProps } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const inputGroupVariants = cva(
  [
    "group/input-group relative flex w-[var(--bh-input-width)] max-w-full items-stretch overflow-hidden rounded-[var(--bh-input-radius)]",
    "[--bh-input-border:var(--bh-border-input)] [--elevation-input:inset_0px_0px_0px_var(--bh-border-width-default)_var(--bh-input-border,var(--bh-border-input)),var(--elevation-component-default)]",
    "bg-[var(--bh-interactive-input-default)] shadow-[var(--elevation-input)] transition-[background-color,box-shadow]",
    "focus-within:shadow-[var(--elevation-input-focus-ring)] data-[disabled=true]:bg-[var(--bh-interactive-input-disabled)] data-[disabled=true]:shadow-[inset_0px_0px_0px_var(--bh-border-width-default)_var(--bh-border-disabled)]",
    // The focus line is drawn again on a layer above the addons, so a filled addon or button cannot hide it.
    "after:pointer-events-none after:absolute after:inset-0 after:z-[var(--bh-z-raised)] after:rounded-[inherit] after:content-['']",
    "[--bh-input-focus-line:var(--bh-border-focus)] focus-within:after:[box-shadow:inset_0px_0px_0px_var(--bh-border-width-default)_var(--bh-input-focus-line)]",
  ],
  {
    variants: {
      size: {
        md: "min-h-[var(--bh-input-md-height)]",
        lg: "min-h-[var(--bh-input-lg-height)]",
      },
      state: {
        default: "",
        error:
          "[--bh-input-border:var(--bh-border-danger-strong)] [--bh-input-focus-line:var(--bh-input-border)] focus-within:shadow-[var(--elevation-input)]",
      },
      variant: {
        default: "",
        // Library Soft style: fill only; Error adds the 1px danger stroke through the compound below.
        soft: "bg-[var(--bh-interactive-input-soft)] [--elevation-input:none]",
      },
    },
    compoundVariants: [
      {
        variant: "soft",
        state: "error",
        class:
          "[--elevation-input:inset_0px_0px_0px_var(--bh-border-width-default)_var(--bh-input-border,var(--bh-border-input))]",
      },
    ],
    defaultVariants: {
      size: "lg",
      state: "default",
      variant: "default",
    },
  }
)

type InputGroupProps = React.ComponentProps<"div"> &
  VariantProps<typeof inputGroupVariants> & {
    disabled?: boolean
  }
type InputGroupInputProps = React.ComponentProps<"input">
type InputGroupAddonProps = React.ComponentProps<"span"> & {
  asChild?: boolean
}
type InputGroupButtonProps = ButtonProps

function InputGroup({
  className,
  disabled = false,
  size,
  state,
  variant,
  ...props
}: InputGroupProps) {
  return (
    <div
      data-disabled={disabled ? "true" : undefined}
      data-slot="input-group"
      className={cn(inputGroupVariants({ size, state, variant, className }))}
      {...props}
    />
  )
}

const InputGroupInput = React.forwardRef<HTMLInputElement, InputGroupInputProps>(
  function InputGroupInput({ className, ...props }, ref) {
    return (
      <input
        data-slot="input-group-input"
        ref={ref}
        className={cn(
          "min-w-0 flex-1 border-0 bg-transparent ps-[calc(var(--bh-input-content-padding-x)+var(--bh-input-value-inset))] pe-[var(--bh-input-content-padding-x)] py-[var(--bh-space-sm-6)] text-start text-[length:var(--bh-text-body-sm-regular-font-size)] font-[var(--bh-text-body-sm-regular-font-weight)] leading-[var(--bh-text-body-sm-regular-line-height)] tracking-[var(--bh-text-body-sm-regular-letter-spacing)] text-[var(--bh-content-default)] outline-none placeholder:text-[var(--bh-content-muted)] disabled:cursor-not-allowed disabled:text-[var(--bh-content-disabled)]",
          className
        )}
        {...props}
      />
    )
  }
)

const InputGroupAddon = React.forwardRef<HTMLSpanElement, InputGroupAddonProps>(
  function InputGroupAddon({ asChild = false, className, ...props }, ref) {
    const Comp = asChild ? Slot : "span"

    return (
      <Comp
        data-slot="input-group-addon"
        ref={ref}
        className={cn(
          "inline-flex shrink-0 items-center gap-[var(--bh-space-xs-4)] border-e border-[var(--bh-border-input)] px-[var(--bh-space-xl-12)] text-[length:var(--bh-text-body-sm-medium-font-size)] font-[var(--bh-text-body-sm-medium-font-weight)] leading-[var(--bh-text-body-sm-medium-line-height)] tracking-[var(--bh-text-body-sm-medium-letter-spacing)] text-[var(--bh-content-subtle)]",
          className
        )}
        {...props}
      />
    )
  }
)

const InputGroupButton = React.forwardRef<HTMLButtonElement, InputGroupButtonProps>(
  function InputGroupButton({ className, size = "sm", variant = "ghost", ...props }, ref) {
    return (
      <Button
        data-slot="input-group-button"
        ref={ref}
        size={size}
        variant={variant}
        // Library Input Button: the button fills the field frame edge to edge (no inset), so the
        // group keeps the Input height (32 / 36) with a button inside.
        className={cn(
          "m-[var(--bh-space-none)] h-auto shrink-0 self-stretch rounded-none py-[var(--bh-space-none)]",
          className
        )}
        {...props}
      />
    )
  }
)

export {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  inputGroupVariants,
}
export type {
  InputGroupAddonProps,
  InputGroupButtonProps,
  InputGroupInputProps,
  InputGroupProps,
}
