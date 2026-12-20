"use client"

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import {
  Info as InfoIcon,
  KeyboardArrowDown as KeyboardArrowDownIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"

import { Label } from "@/components/ui/label"
import { useSoundChange } from "@/hooks/use-interaction-sound"
import { cn } from "@/lib/utils"

type NativeSelectSize = "sm" | "md"
type NativeSelectState = "default" | "filled" | "error" | "disabled"
type NativeSelectVariant = "default" | "soft"

type NativeSelectOption = {
  disabled?: boolean
  label: React.ReactNode
  value: string
}

type NativeSelectProps = Omit<
  React.ComponentProps<"select">,
  "children" | "className" | "dir" | "size"
> &
  VariantProps<typeof nativeSelectControlVariants> & {
    children?: React.ReactNode
    className?: string
    errorMessage?: React.ReactNode
    hasHelperText?: boolean
    helperText?: React.ReactNode
    isOptional?: boolean
    isRequired?: boolean
    label?: React.ReactNode
    options?: NativeSelectOption[]
    optionalText?: React.ReactNode
    rootClassName?: string
    selectClassName?: string
    state?: NativeSelectState
    triggerId?: string
    dir?: "ltr" | "rtl" | "auto"
  }

const nativeSelectRootVariants = cva(
  "grid min-w-0 max-w-full [contain:inline-size] [contain-intrinsic-inline-size:var(--bh-select-width)] gap-[var(--bh-select-field-gap)]"
)

const nativeSelectControlVariants = cva(
  [
    "relative grid w-full rounded-[var(--bh-select-trigger-radius)]",
    // The 1px line is an inset outline, not an inset box-shadow: browsers snap outlines to whole device pixels,
    // so the line is one even pixel all round at 125–175% screen scaling. The shadow keeps the drop and the halo.
    // Line colour: --bh-select-trigger-line (set only by Soft), else the current border colour.
    // Focus: --bh-select-trigger-focus-line (set only by Error), else the current border colour.
    "outline-solid outline-[length:var(--bh-border-width-default)] outline-offset-[calc(var(--bh-border-width-default)*-1)] outline-[color:var(--bh-select-trigger-line,var(--bh-select-trigger-border-current))]",
    "[--bh-select-trigger-border-current:var(--bh-select-trigger-border)] [--elevation-select-trigger:var(--elevation-component-default)]",
    "bg-[var(--bh-select-trigger-bg)] shadow-[var(--elevation-select-trigger)] transition-[background-color,box-shadow,outline-color]",
    "focus-within:[--bh-select-trigger-border-current:var(--bh-select-trigger-border-focus)] focus-within:outline-[color:var(--bh-select-trigger-focus-line,var(--bh-select-trigger-border-current))] focus-within:shadow-[var(--elevation-component-focus-ring)]",
  ],
  {
    variants: {
      size: {
        sm: "min-h-[var(--bh-input-sm-height)]",
        md: "min-h-[var(--bh-input-md-height)]",
      },
      state: {
        default: "",
        filled: "",
        error:
          "[--bh-select-trigger-border-current:var(--bh-select-trigger-border-error)] [--bh-select-trigger-soft-line:var(--bh-select-trigger-border-error)] [--bh-select-trigger-focus-line:var(--bh-border-focus-danger)] shadow-[var(--elevation-select-trigger)] focus-within:shadow-[var(--elevation-component-danger-focus-ring)]",
        disabled:
          "pointer-events-none bg-[var(--bh-select-trigger-bg-disabled)] shadow-none [--bh-select-trigger-border-current:var(--bh-select-trigger-border-disabled)]",
      },
      variant: {
        default: "",
        // Library Soft style: fill only. The line comes back for Error through --bh-select-trigger-soft-line.
        soft:
          "bg-[var(--bh-select-trigger-bg-soft)] [--elevation-select-trigger:none] [--bh-select-trigger-line:var(--bh-select-trigger-soft-line,transparent)] shadow-[var(--elevation-select-trigger)]",
      },
    },
    compoundVariants: [
      {
        variant: "soft",
        state: "disabled",
        class:
          "bg-[var(--bh-select-trigger-bg-soft-disabled)] shadow-[var(--elevation-select-trigger)]",
      },
    ],
    defaultVariants: {
      size: "md",
      state: "default",
      variant: "default",
    },
  }
)

const NativeSelect = React.forwardRef<HTMLSelectElement, NativeSelectProps>(
  function NativeSelect(
    {
      children,
      className,
      disabled,
      errorMessage,
      hasHelperText,
      helperText,
      isOptional = false,
      isRequired = false,
      label,
      options,
      optionalText,
      rootClassName,
      selectClassName,
      size = "md",
      state = "default",
      triggerId,
      variant = "default",
      dir,
      ...props
    },
    ref
  ) {
    const change = useSoundChange(props.onChange, "select")
    const generatedId = React.useId()
    const selectId = triggerId ?? generatedId
    const helperId = `${selectId}-helper`
    const visualState = disabled ? "disabled" : state
    const helper = visualState === "error" ? (errorMessage ?? helperText) : helperText
    const shouldRenderHelper = hasHelperText ?? Boolean(helper)

    return (
      <div
        data-slot="native-select-root"
        dir={dir}
        className={cn(nativeSelectRootVariants({ className: rootClassName }))}
      >
        {label ? (
          <Label
            htmlFor={selectId}
            optionalText={optionalText}
            required={isRequired}
            data-optional={isOptional ? "true" : undefined}
          >
            {label}
          </Label>
        ) : null}
        <div
          data-slot="native-select-control"
          className={cn(
            nativeSelectControlVariants({
              size,
              state: visualState,
              variant,
              className,
            })
          )}
        >
          <select
            aria-describedby={shouldRenderHelper ? helperId : undefined}
            aria-invalid={visualState === "error" || undefined}
            data-slot="native-select"
            disabled={disabled}
            id={selectId}
            ref={ref}
            className={cn(
              "min-h-[inherit] w-full appearance-none border-0 bg-transparent py-[var(--bh-space-sm-6)] ps-[calc(var(--bh-select-trigger-padding-x)+var(--bh-select-value-padding-inline))] pe-[var(--bh-space-8xl-48)] text-start text-[length:var(--bh-text-body-sm-regular-font-size)] font-[var(--bh-text-body-sm-regular-font-weight)] leading-[var(--bh-text-body-sm-regular-line-height)] tracking-[var(--bh-text-body-sm-regular-letter-spacing)] text-[var(--bh-content-default)] outline-none disabled:cursor-not-allowed disabled:text-[var(--bh-content-disabled)]",
              selectClassName
            )}
            {...props}
            onChange={change}
          >
            {options?.map((option) => (
              <option
                disabled={option.disabled}
                key={option.value}
                value={option.value}
              >
                {option.label}
              </option>
            ))}
            {children}
          </select>
          <KeyboardArrowDownIcon
            aria-hidden="true"
            className="pointer-events-none absolute end-[var(--bh-select-trigger-padding-x)] top-1/2 size-[var(--bh-space-3xl-16)] -translate-y-1/2 text-[var(--bh-select-trigger-icon-color)]"
          />
        </div>
        {shouldRenderHelper ? (
          <p
            data-slot="native-select-helper"
            dir="auto"
            id={helperId}
            className={cn(
              "m-0 inline-flex items-center gap-[var(--bh-space-xs-4)] text-[length:var(--bh-text-body-xs-regular-font-size)] font-[var(--bh-text-body-xs-regular-font-weight)] leading-[var(--bh-text-body-xs-regular-line-height)] tracking-[var(--bh-text-body-xs-regular-letter-spacing)]",
              visualState === "error"
                ? "text-[var(--bh-content-danger-default)]"
                : "text-[var(--bh-content-subtle)]"
            )}
          >
            <InfoIcon
              aria-hidden="true"
              className="size-[var(--bh-space-3xl-16)] shrink-0"
            />
            {helper}
          </p>
        ) : null}
      </div>
    )
  }
)

export {
  NativeSelect,
  nativeSelectControlVariants,
  nativeSelectRootVariants,
}
export type {
  NativeSelectOption,
  NativeSelectProps,
  NativeSelectSize,
  NativeSelectState,
  NativeSelectVariant,
}
