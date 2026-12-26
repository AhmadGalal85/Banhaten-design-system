"use client"

import * as React from "react"
import * as CheckboxPrimitive from "@radix-ui/react-checkbox"
import { cva, type VariantProps } from "class-variance-authority"
import { CheckIcon, RemoveIcon } from "@/components/ui/icons"

import { useInteractionSound, useSoundChange } from "@/hooks/use-interaction-sound"
import { cn } from "@/lib/utils"

type CheckboxCheckedState = NonNullable<
  React.ComponentProps<typeof CheckboxPrimitive.Root>["checked"]
>
type CheckboxCardControlPosition = "start" | "end"

// 1px lines are inset outlines, not inset box-shadows: browsers snap outlines to whole device pixels,
// so each line is one even pixel all round at 125–175% screen scaling.
const checkboxVariants = cva(
  "peer group/checkbox relative size-[var(--bh-checkbox-root-size)] shrink-0 rounded-[var(--bh-checkbox-control-radius)] outline-none focus-visible:[&>[data-slot=checkbox-control]]:outline-[color:var(--bh-border-focus)] focus-visible:[&>[data-slot=checkbox-control]]:shadow-[var(--elevation-component-default),var(--elevation-component-focus-ring-sm)] disabled:pointer-events-none data-[disabled]:pointer-events-none data-[state=checked]:hover:[&>[data-slot=checkbox-control]]:bg-[var(--bh-interactive-checkbox-hover)] data-[state=indeterminate]:hover:[&>[data-slot=checkbox-control]]:bg-[var(--bh-interactive-checkbox-hover)]"
)

const checkboxCardVariants = cva(
  "group/checkbox-card relative flex w-[var(--bh-checkbox-card-width)] max-w-full overflow-hidden rounded-[var(--bh-checkbox-card-radius)] bg-[var(--bh-bg-raised)] p-[var(--bh-checkbox-card-padding)] text-start shadow-[var(--elevation-checkbox-card)] outline-solid outline-[length:var(--bh-checkbox-card-border-width-current,var(--bh-border-width-default))] outline-offset-[calc(var(--bh-checkbox-card-border-width-current,var(--bh-border-width-default))*-1)] outline-[color:var(--bh-checkbox-card-border,var(--bh-border-subtle))] transition-[background-color,outline-color] focus-visible:transition-[background-color] [--bh-checkbox-card-border:var(--bh-border-subtle)] [--bh-checkbox-card-border-width-current:var(--bh-checkbox-card-border-width)] [--elevation-checkbox-card:var(--elevation-component-default)] hover:bg-[var(--bh-bg-raised-hover)] focus-visible:shadow-[var(--elevation-component-default),var(--elevation-button-focus)] data-[checked=true]:bg-[var(--bh-bg-raised)] data-[checked=true]:[--bh-checkbox-card-border:var(--bh-border-brand-strong)] data-[checked=true]:[--bh-checkbox-card-border-width-current:var(--bh-checkbox-card-border-width-active)] disabled:pointer-events-none disabled:bg-[var(--bh-bg-disabled)] disabled:shadow-none disabled:outline-[length:var(--bh-border-width-default)] disabled:outline-offset-[calc(var(--bh-border-width-default)*-1)] disabled:outline-[color:var(--bh-border-disabled)] data-[disabled=true]:pointer-events-none data-[disabled=true]:bg-[var(--bh-bg-disabled)] data-[disabled=true]:shadow-none data-[disabled=true]:outline-[length:var(--bh-border-width-default)] data-[disabled=true]:outline-offset-[calc(var(--bh-border-width-default)*-1)] data-[disabled=true]:outline-[color:var(--bh-border-disabled)]",
  {
    variants: {
      controlPosition: {
        start: "gap-[var(--bh-checkbox-card-label-gap)]",
        end: "gap-[var(--bh-checkbox-card-gap)]",
      },
      density: {
        default: "items-start",
        compact: "items-center",
      },
    },
    defaultVariants: {
      controlPosition: "end",
      density: "default",
    },
  }
)

type CheckboxProps = React.ComponentProps<typeof CheckboxPrimitive.Root> &
  VariantProps<typeof checkboxVariants>

const Checkbox = React.forwardRef<
  React.ElementRef<typeof CheckboxPrimitive.Root>,
  CheckboxProps
>(function Checkbox({ className, ...props }, ref) {
  const change = useSoundChange(props.onCheckedChange, (value) => value ? "check" : "uncheck")
  return (
    <CheckboxPrimitive.Root
      data-slot="checkbox"
      ref={ref}
      className={cn(checkboxVariants({ className }))}
      {...props}
      onCheckedChange={change}
    >
      <span
        aria-hidden="true"
        data-slot="checkbox-control"
        className="pointer-events-none absolute top-1/2 left-1/2 size-[var(--bh-checkbox-control-size)] -translate-x-1/2 -translate-y-1/2 rounded-[var(--bh-checkbox-control-radius)] bg-[var(--bh-bg-default)] shadow-[var(--elevation-checkbox-control)] outline-solid outline-[length:var(--bh-border-width-default)] outline-offset-[calc(var(--bh-border-width-default)*-1)] outline-[color:var(--bh-checkbox-control-border,var(--bh-border-input))] transition-[background-color,outline-color] duration-[var(--bh-duration-press)] group-focus-visible/checkbox:transition-[background-color] [--bh-checkbox-control-border:var(--bh-border-input)] [--elevation-checkbox-control:var(--elevation-component-default)] group-data-[state=checked]/checkbox:[--bh-checkbox-control-border:transparent] group-data-[state=checked]/checkbox:bg-[var(--bh-interactive-checkbox-default)] group-data-[state=indeterminate]/checkbox:[--bh-checkbox-control-border:transparent] group-data-[state=indeterminate]/checkbox:bg-[var(--bh-interactive-checkbox-default)] group-data-[disabled]/checkbox:bg-[var(--bh-bg-disabled)] group-data-[disabled]/checkbox:shadow-none group-data-[disabled]/checkbox:outline-[color:var(--bh-border-disabled)]"
      />
      {/* Always mounted: both marks wait inside, so the right one can be drawn in and fade out. */}
      <CheckboxPrimitive.Indicator
        forceMount
        data-slot="checkbox-indicator"
        className="pointer-events-none absolute top-1/2 left-1/2 block size-[var(--bh-checkbox-icon-size)] -translate-x-1/2 -translate-y-1/2 text-[var(--bh-interactive-checkbox-content)] group-data-[disabled]/checkbox:text-[var(--bh-content-disabled)]"
      >
        <CheckIcon
          aria-hidden="true"
          className="bh-check-motion absolute inset-0 size-[var(--bh-checkbox-icon-size)]"
          data-mark="check"
          focusable="false"
        />
        <RemoveIcon
          aria-hidden="true"
          className="bh-check-motion absolute inset-0 size-[var(--bh-checkbox-icon-size)]"
          data-mark="indeterminate"
          focusable="false"
        />
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  )
})

type CheckboxCardProps = Omit<React.ComponentProps<"button">, "children"> &
  VariantProps<typeof checkboxCardVariants> & {
    checked?: CheckboxCheckedState
    controlPosition?: CheckboxCardControlPosition
    defaultChecked?: boolean
    description?: React.ReactNode
    label: React.ReactNode
    media?: React.ReactNode
    onCheckedChange?: (checked: boolean) => void
  }

const CheckboxCard = React.forwardRef<HTMLButtonElement, CheckboxCardProps>(function CheckboxCard({
  className,
  checked,
  controlPosition = "end",
  defaultChecked = false,
  description,
  disabled,
  label,
  media,
  onCheckedChange,
  onClick,
  type = "button",
  ...props
}, ref) {
  const play = useInteractionSound()
  const [uncontrolledChecked, setUncontrolledChecked] =
    React.useState(defaultChecked)
  const checkedState = checked ?? uncontrolledChecked
  const isControlled = checked !== undefined
  const isChecked = checkedState === true || checkedState === "indeterminate"
  const isDisabled = disabled
  const state = isChecked ? "selected" : "default"
  const density = description || media ? "default" : "compact"
  const control = (
    <CheckboxCardIndicator checked={isChecked} disabled={isDisabled} />
  )
  const content = (
    <CheckboxCardContent description={description} label={label} media={media} />
  )

  return (
    <button
      aria-checked={checkedState === "indeterminate" ? "mixed" : isChecked}
      data-checked={isChecked ? "true" : "false"}
      data-disabled={isDisabled ? "true" : undefined}
      data-slot="checkbox-card"
      data-state={state}
      disabled={isDisabled}
      onClick={(event) => {
        onClick?.(event)
        if (event.defaultPrevented || isDisabled) return

        const nextChecked = !isChecked
        if (!isControlled) setUncontrolledChecked(nextChecked)
        onCheckedChange?.(nextChecked)
        play?.(nextChecked ? "check" : "uncheck")
      }}
      role="checkbox"
      ref={ref}
      type={type}
      className={cn(
        checkboxCardVariants({ controlPosition, density }),
        className
      )}
      {...props}
    >
      {controlPosition === "start" ? (
        <>
          {control}
          {content}
        </>
      ) : (
        <>
          {content}
          {control}
        </>
      )}
    </button>
  )
})

function CheckboxCardContent({
  description,
  label,
  media,
}: {
  description?: React.ReactNode
  label: React.ReactNode
  media?: React.ReactNode
}) {
  const text = (
    <span
      data-slot="checkbox-card-text"
      className="relative flex min-w-0 flex-1 flex-col items-start gap-[var(--bh-checkbox-card-text-gap)] [word-break:break-word]"
    >
      <span
        data-slot="checkbox-card-label"
        dir="auto"
        className="w-full text-[length:var(--bh-text-body-sm-medium-font-size)] leading-[var(--bh-text-body-sm-medium-line-height)] font-[var(--bh-text-body-sm-medium-font-weight)] tracking-[var(--bh-text-body-sm-medium-letter-spacing)] text-[var(--bh-content-default)] group-data-[disabled=true]/checkbox-card:text-[var(--bh-content-disabled)]"
      >
        {label}
      </span>
      {description ? (
        <span
          data-slot="checkbox-card-description"
          dir="auto"
          className="w-full text-[length:var(--bh-text-body-sm-regular-font-size)] leading-[var(--bh-text-body-sm-regular-line-height)] font-[var(--bh-text-body-sm-regular-font-weight)] tracking-[var(--bh-text-body-sm-regular-letter-spacing)] text-[var(--bh-content-subtle)] group-data-[disabled=true]/checkbox-card:text-[var(--bh-content-disabled)]"
        >
          {description}
        </span>
      ) : null}
    </span>
  )

  if (!media) return text

  return (
    <span
      data-slot="checkbox-card-content"
      className="relative flex min-w-0 flex-1 items-start gap-[var(--bh-checkbox-card-content-gap)]"
    >
      <span
        data-slot="checkbox-card-media"
        className="shrink-0 text-[var(--bh-content-subtle)] group-data-[disabled=true]/checkbox-card:text-[var(--bh-content-disabled)] group-data-[disabled=true]/checkbox-card:opacity-[var(--bh-opacity-60)] [&_svg:not([class*='size-'])]:size-[var(--bh-checkbox-card-media-icon-size)]"
      >
        {media}
      </span>
      {text}
    </span>
  )
}

function CheckboxCardIndicator({
  checked,
  disabled,
}: {
  checked: boolean
  disabled?: boolean
}) {
  return (
    <span
      aria-hidden="true"
      data-slot="checkbox-card-indicator"
      className="relative size-[var(--bh-checkbox-root-size)] shrink-0"
    >
      <span
        data-disabled={disabled ? "true" : undefined}
        data-slot="checkbox-control"
        data-state={checked ? "checked" : "unchecked"}
        className="pointer-events-none absolute top-1/2 left-1/2 size-[var(--bh-checkbox-control-size)] -translate-x-1/2 -translate-y-1/2 rounded-[var(--bh-checkbox-control-radius)] bg-[var(--bh-bg-default)] shadow-[var(--elevation-checkbox-control)] outline-solid outline-[length:var(--bh-border-width-default)] outline-offset-[calc(var(--bh-border-width-default)*-1)] outline-[color:var(--bh-checkbox-control-border,var(--bh-border-input))] [--bh-checkbox-control-border:var(--bh-border-input)] [--elevation-checkbox-control:var(--elevation-component-default)] data-[state=checked]:[--bh-checkbox-control-border:transparent] data-[state=checked]:bg-[var(--bh-interactive-checkbox-default)] data-[disabled=true]:bg-[var(--bh-bg-disabled)] data-[disabled=true]:shadow-none data-[disabled=true]:outline-[color:var(--bh-border-disabled)]"
      />
      {checked ? (
        <CheckIcon
          aria-hidden="true"
          className="absolute top-1/2 left-1/2 size-[var(--bh-checkbox-icon-size)] -translate-x-1/2 -translate-y-1/2 text-[var(--bh-interactive-checkbox-content)]"
          focusable="false"
        />
      ) : null}
    </span>
  )
}

/**
 * Figma "Checkbox Label": the checkbox with a label and optional support
 * text. Gap 8 on both sides; the label is body-sm regular, and turns medium
 * when support text (body-xs regular, content-subtle) sits under it.
 */
const checkboxFieldVariants = cva(
  "group/checkbox-field inline-flex min-w-0 max-w-full gap-[var(--bh-checkbox-field-gap)] text-start",
  {
    variants: {
      controlPosition: {
        start: "",
        end: "justify-between",
      },
      density: {
        compact: "items-center",
        stacked: "items-start",
      },
    },
    defaultVariants: {
      controlPosition: "start",
      density: "compact",
    },
  }
)

type CheckboxFieldControlPosition = "start" | "end"

type CheckboxFieldCheckboxProps = Omit<
  CheckboxProps,
  | "checked"
  | "defaultChecked"
  | "disabled"
  | "name"
  | "onCheckedChange"
  | "required"
  | "value"
>

type CheckboxFieldProps = Omit<
  React.ComponentProps<"label">,
  "children" | "defaultChecked" | "onChange"
> &
  Omit<VariantProps<typeof checkboxFieldVariants>, "density"> & {
    checked?: CheckboxCheckedState
    checkboxClassName?: string
    checkboxProps?: CheckboxFieldCheckboxProps
    controlPosition?: CheckboxFieldControlPosition
    defaultChecked?: CheckboxCheckedState
    description?: React.ReactNode
    disabled?: boolean
    label: React.ReactNode
    name?: string
    onCheckedChange?: (checked: CheckboxCheckedState) => void
    required?: boolean
    value?: string
  }

const CheckboxField = React.forwardRef<HTMLLabelElement, CheckboxFieldProps>(
  function CheckboxField(
    {
      checked,
      checkboxClassName,
      checkboxProps,
      className,
      controlPosition = "start",
      defaultChecked = false,
      description,
      disabled,
      label,
      name,
      onCheckedChange,
      required,
      value,
      ...props
    },
    ref
  ) {
    const generatedId = React.useId()
    const labelId = `${generatedId}-label`
    const descriptionId = `${generatedId}-description`
    const hasDescription =
      description !== undefined &&
      description !== null &&
      description !== false &&
      description !== ""
    const [uncontrolledChecked, setUncontrolledChecked] =
      React.useState<CheckboxCheckedState>(defaultChecked)
    const isControlled = checked !== undefined
    const checkedState = isControlled ? checked : uncontrolledChecked
    const state =
      checkedState === "indeterminate"
        ? "indeterminate"
        : checkedState
          ? "checked"
          : "unchecked"
    const describedBy =
      [checkboxProps?.["aria-describedby"], hasDescription ? descriptionId : undefined]
        .filter(Boolean)
        .join(" ") || undefined

    const control = (
      <span data-slot="checkbox-field-control" className="inline-flex shrink-0">
        <Checkbox
          {...checkboxProps}
          aria-describedby={describedBy}
          aria-labelledby={checkboxProps?.["aria-labelledby"] ?? labelId}
          checked={checkedState}
          className={cn(
            !disabled &&
              "group-hover/checkbox-field:data-[state=checked]:[&>[data-slot=checkbox-control]]:bg-[var(--bh-interactive-checkbox-hover)] group-hover/checkbox-field:data-[state=indeterminate]:[&>[data-slot=checkbox-control]]:bg-[var(--bh-interactive-checkbox-hover)]",
            checkboxClassName
          )}
          disabled={disabled}
          name={name}
          onCheckedChange={(next) => {
            if (!isControlled) setUncontrolledChecked(next)
            onCheckedChange?.(next)
          }}
          required={required}
          value={value}
        />
      </span>
    )
    const content = (
      <span
        data-slot="checkbox-field-content"
        className="flex min-w-0 flex-1 flex-col items-start gap-[var(--bh-checkbox-field-content-gap)]"
      >
        <span
          data-slot="checkbox-field-label"
          dir="auto"
          id={labelId}
          className={cn(
            "min-w-0 break-words text-[length:var(--bh-text-body-sm-regular-font-size)] leading-[var(--bh-text-body-sm-regular-line-height)] tracking-[var(--bh-text-body-sm-regular-letter-spacing)] text-[var(--bh-content-default)]",
            hasDescription
              ? "font-[var(--bh-text-body-sm-medium-font-weight)]"
              : "font-[var(--bh-text-body-sm-regular-font-weight)]"
          )}
        >
          {label}
        </span>
        {hasDescription ? (
          <span
            data-slot="checkbox-field-description"
            dir="auto"
            id={descriptionId}
            className="min-w-0 break-words text-[length:var(--bh-text-body-xs-regular-font-size)] font-[var(--bh-text-body-xs-regular-font-weight)] leading-[var(--bh-text-body-xs-regular-line-height)] tracking-[var(--bh-text-body-xs-regular-letter-spacing)] text-[var(--bh-content-subtle)]"
          >
            {description}
          </span>
        ) : null}
      </span>
    )

    return (
      <label
        data-disabled={disabled ? "true" : undefined}
        data-slot="checkbox-field"
        data-state={state}
        ref={ref}
        className={cn(
          checkboxFieldVariants({
            controlPosition,
            density: hasDescription ? "stacked" : "compact",
          }),
          disabled ? "cursor-not-allowed" : "cursor-pointer",
          className
        )}
        {...props}
      >
        {controlPosition === "end" ? (
          <>
            {content}
            {control}
          </>
        ) : (
          <>
            {control}
            {content}
          </>
        )}
      </label>
    )
  }
)

export {
  Checkbox,
  CheckboxCard,
  CheckboxField,
  checkboxCardVariants,
  checkboxFieldVariants,
  checkboxVariants,
}
export type {
  CheckboxCardControlPosition,
  CheckboxCardProps,
  CheckboxCheckedState,
  CheckboxFieldControlPosition,
  CheckboxFieldProps,
  CheckboxProps,
}
