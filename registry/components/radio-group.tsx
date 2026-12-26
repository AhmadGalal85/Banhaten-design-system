"use client"

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { useSoundChange } from "@/hooks/use-interaction-sound"
import { cn } from "@/lib/utils"

type RadioGroupOrientation = "vertical" | "horizontal"
type RadioGroupVisualState = "default" | "error" | "disabled"
type RadioFieldControlPosition = "start" | "end"

const radioRoot = cva(
  "group/radio relative inline-grid size-[var(--bh-space-4xl-20)] shrink-0 place-items-center rounded-[var(--bh-radius-full)]"
)

/*
 * The checked dot is not a separate element. The control's background is the
 * dot colour and an inset ring (--bh-radio-control-fill, 5px = (16 - 6) / 2)
 * paints the brand colour around it. A separately laid-out 6px dot centred in
 * 16px sits on a half device pixel at 125%, 150% and 175% zoom, and Chrome
 * snaps it 1px off centre; a ring drawn from the control's own box stays
 * concentric at every scale. The disabled dot works the same way in reverse.
 */
const radioControl = cva([
  "pointer-events-none relative flex size-[var(--bh-space-3xl-16)] items-center justify-center rounded-[var(--bh-radius-full)]",
  "bg-[var(--bh-bg-default)] shadow-[var(--elevation-radio-control)] transition-[background-color,box-shadow,outline-color] duration-[var(--bh-duration-press)]",
  // The dot closes in when it is chosen and leaves faster. Keyboard focus is its own layer, so it appears at once.
  "peer-checked:duration-[var(--bh-duration-default)] peer-checked:ease-[var(--bh-easing-emphasized)] peer-focus-visible:transition-[background-color,box-shadow]",
  "after:pointer-events-none after:absolute after:inset-0 after:rounded-[inherit] after:content-['']",
  // The 1px line is an inset outline, not an inset box-shadow: browsers snap outlines to whole device pixels,
  // so the circle is one even pixel all round at 125–175% screen scaling. The dot stays a box-shadow ring.
  "outline-solid outline-[length:var(--bh-border-width-default)] outline-offset-[calc(var(--bh-border-width-default)*-1)] outline-[color:var(--bh-radio-control-border,var(--bh-border-input))]",
  "[--bh-radio-control-border:var(--bh-border-input)] [--bh-radio-control-fill:transparent] [--bh-radio-control-fill-width:0px]",
  // Re-declared here: the :root copies resolve the hooks at :root, so the
  // checked, invalid and fill values set on the control would never apply.
  // The fill ring is listed last so the component edge shadows paint over it,
  // as they painted over the old solid brand background.
  "[--elevation-radio-control:var(--elevation-component-default),inset_0px_0px_0px_var(--bh-radio-control-fill-width)_var(--bh-radio-control-fill)]",
  "[--elevation-radio-focus:0px_0px_0px_var(--bh-focus-ring-width)_color-mix(in_srgb,var(--bh-border-focus)_40%,transparent)]",
  "group-data-[invalid=true]/radio:[--bh-radio-control-border:var(--bh-border-danger-strong)]",
  "peer-checked:[--bh-radio-control-border:transparent] peer-checked:[--bh-radio-control-fill:var(--bh-interactive-radiobutton-default)] peer-checked:[--bh-radio-control-fill-width:calc((var(--bh-space-3xl-16)_-_var(--bh-space-sm-6))/2)]",
  "peer-checked:peer-enabled:peer-hover:[--bh-radio-control-fill:var(--bh-interactive-radiobutton-hover)] group-hover/radio-field:peer-checked:peer-enabled:[--bh-radio-control-fill:var(--bh-interactive-radiobutton-hover)]",
  "peer-focus-visible:outline-[color:var(--bh-border-brand-strong)] peer-focus-visible:after:shadow-[var(--elevation-radio-focus)]",
  "peer-disabled:bg-[var(--bh-bg-disabled)] peer-disabled:outline-[color:var(--bh-border-disabled)] peer-disabled:shadow-[inset_0px_0px_0px_var(--bh-radio-control-fill-width)_var(--bh-bg-disabled)]",
  "peer-checked:peer-disabled:bg-[var(--bh-content-disabled)]",
])

const radioGroupRoot = cva(
  "m-0 grid min-w-0 border-0 p-0 text-start [min-inline-size:0]",
  {
    variants: {
      state: {
        default: "",
        error: "",
        disabled: "",
      },
    },
    defaultVariants: {
      state: "default",
    },
  }
)

const radioGroupItems = cva("flex min-w-0", {
  variants: {
    orientation: {
      vertical: "flex-col gap-[var(--bh-space-xl-12)]",
      horizontal:
        "flex-row flex-wrap items-start gap-x-[var(--bh-space-3xl-16)] gap-y-[var(--bh-space-xl-12)]",
    },
  },
  defaultVariants: {
    orientation: "vertical",
  },
})

const radioField = cva(
  "group/radio-field inline-flex min-w-0 max-w-full text-start",
  {
    variants: {
      controlPosition: {
        start: "gap-[var(--bh-space-lg-10)]",
        end: "justify-between gap-[var(--bh-space-xl-12)]",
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

type RadioProps = Omit<React.ComponentProps<"input">, "size" | "type"> &
  VariantProps<typeof radioRoot> & {
    controlClassName?: string
    indicatorClassName?: string
    inputClassName?: string
    invalid?: boolean
  }

const Radio = React.forwardRef<HTMLInputElement, RadioProps>(function Radio({
  className,
  controlClassName,
  indicatorClassName,
  inputClassName,
  invalid = false,
  ...props
}, ref) {
  const change = useSoundChange(props.onChange, (event) =>
    event.currentTarget.checked && !event.currentTarget.readOnly ? "select" : undefined
  )
  return (
    <span
      data-invalid={invalid ? "true" : undefined}
      data-slot="radio"
      className={cn(radioRoot({ className }))}
    >
      <input
        data-slot="radio-input"
        ref={ref}
        type="radio"
        className={cn(
          "peer absolute inset-0 z-[var(--bh-z-raised)] m-0 size-full cursor-pointer appearance-none rounded-[var(--bh-radius-full)] opacity-[var(--bh-opacity-0)] outline-none disabled:cursor-not-allowed",
          inputClassName
        )}
        {...props}
        onChange={change}
      />
      <span
        aria-hidden="true"
        data-slot="radio-control"
        className={cn(radioControl(), controlClassName)}
      >
        {/* The dot is painted by the control (see radioControl). This slot
            stays as an empty layer the size of the control, so
            indicatorClassName can still add something on top. */}
        <span
          data-slot="radio-indicator"
          className={cn(
            "size-full rounded-[var(--bh-radius-full)]",
            indicatorClassName
          )}
        />
      </span>
    </span>
  )
})
Radio.displayName = "Radio"

type RadioGroupContextValue = {
  disabled?: boolean
  invalid?: boolean
  name: string
  onValueChange: (value: string) => void
  required?: boolean
  value?: string
}

const RadioGroupContext = React.createContext<RadioGroupContextValue | null>(
  null
)

type RadioGroupProps = Omit<
  React.ComponentProps<"fieldset">,
  "children" | "defaultValue" | "onChange"
> &
  VariantProps<typeof radioGroupRoot> & {
    children?: React.ReactNode
    defaultValue?: string
    description?: React.ReactNode
    errorMessage?: React.ReactNode
    hasDescription?: boolean
    hasLabel?: boolean
    isOptional?: boolean
    isRequired?: boolean
    itemsClassName?: string
    label?: React.ReactNode
    name?: string
    onValueChange?: (value: string) => void
    optionalText?: React.ReactNode
    orientation?: RadioGroupOrientation
    required?: boolean
    state?: RadioGroupVisualState
    value?: string
  }

const RadioGroup = React.forwardRef<HTMLFieldSetElement, RadioGroupProps>(
  function RadioGroup({
    children,
    className,
    defaultValue,
    description,
    disabled,
    errorMessage,
    hasDescription,
    hasLabel,
    isOptional = false,
    isRequired = false,
    itemsClassName,
    label,
    name,
    onValueChange,
    optionalText,
    orientation = "vertical",
    required,
    state = "default",
    value,
    ...props
  }, ref) {
    const generatedId = React.useId()
    const groupName = name ?? `radio-group-${generatedId.replace(/:/g, "")}`
    const isControlled = value !== undefined
    const [uncontrolledValue, setUncontrolledValue] =
      React.useState(defaultValue)
    const selectedValue = isControlled ? value : uncontrolledValue
    const visualState: RadioGroupVisualState = disabled
      ? "disabled"
      : errorMessage
        ? "error"
        : state
    const invalid = visualState === "error"
    const labelId = `${generatedId}-label`
    const descriptionId = `${generatedId}-description`
    const errorId = `${generatedId}-error`
    const shouldRenderLabel = hasLabel ?? hasRenderableContent(label)
    const shouldRenderDescription =
      hasDescription ?? hasRenderableContent(description)
    const shouldRenderError = hasRenderableContent(errorMessage)
    const describedBy = joinIds(
      shouldRenderDescription ? descriptionId : undefined,
      shouldRenderError ? errorId : undefined
    )
    const context = React.useMemo<RadioGroupContextValue>(
      () => ({
        disabled,
        invalid,
        name: groupName,
        onValueChange: (nextValue) => {
          if (!isControlled) setUncontrolledValue(nextValue)
          onValueChange?.(nextValue)
        },
        required: isRequired || required,
        value: selectedValue,
      }),
      [
        disabled,
        groupName,
        invalid,
        isControlled,
        isRequired,
        onValueChange,
        required,
        selectedValue,
      ]
    )

    return (
      <fieldset
        aria-describedby={describedBy}
        aria-invalid={invalid || undefined}
        data-orientation={orientation}
        data-slot="radio-group"
        data-state={visualState}
        disabled={disabled}
        ref={ref}
        className={cn(radioGroupRoot({ state: visualState }), className)}
        {...props}
      >
        {shouldRenderLabel ? (
          <legend
            data-slot="radio-group-label"
            id={labelId}
            className="m-0 flex max-w-full items-center gap-[var(--bh-space-xs-4)] p-0 text-start"
          >
            <span
              data-slot="radio-group-label-text"
              dir="auto"
              className="min-w-0 text-[length:var(--bh-text-body-sm-medium-font-size)] font-[var(--bh-text-body-sm-medium-font-weight)] leading-[var(--bh-text-body-sm-medium-line-height)] tracking-[var(--bh-text-body-sm-medium-letter-spacing)] text-[var(--bh-content-default)]"
            >
              {label}
            </span>
            {isRequired || required ? (
              <span
                aria-hidden="true"
                data-slot="radio-group-required"
                className="shrink-0 text-[length:var(--bh-text-body-xs-regular-font-size)] font-[var(--bh-text-body-xs-regular-font-weight)] leading-[var(--bh-text-body-xs-regular-line-height)] tracking-[var(--bh-text-body-xs-regular-letter-spacing)] text-[var(--bh-content-danger-default)]"
              >
                *
              </span>
            ) : null}
            {isOptional && hasRenderableContent(optionalText) ? (
              <span
                data-slot="radio-group-optional"
                dir="auto"
                className="min-w-0 text-[length:var(--bh-text-body-xs-regular-font-size)] font-[var(--bh-text-body-xs-regular-font-weight)] leading-[var(--bh-text-body-xs-regular-line-height)] tracking-[var(--bh-text-body-xs-regular-letter-spacing)] text-[var(--bh-content-subtle)]"
              >
                {optionalText}
              </span>
            ) : null}
          </legend>
        ) : null}

        {shouldRenderDescription ? (
          <p
            data-slot="radio-group-description"
            dir="auto"
            id={descriptionId}
            className={cn(
              shouldRenderLabel && "mt-[var(--bh-space-xxs-2)]",
              "m-0 max-w-[var(--bh-radio-group-message-max-width)] text-[length:var(--bh-text-body-xs-regular-font-size)] font-[var(--bh-text-body-xs-regular-font-weight)] leading-[var(--bh-text-body-xs-regular-line-height)] tracking-[var(--bh-text-body-xs-regular-letter-spacing)] text-[var(--bh-content-subtle)]"
            )}
          >
            {description}
          </p>
        ) : null}

        <RadioGroupContext.Provider value={context}>
          <div
            data-orientation={orientation}
            data-slot="radio-group-items"
            className={cn(
              (shouldRenderLabel || shouldRenderDescription) &&
                "mt-[var(--bh-space-md-8)]",
              radioGroupItems({ orientation }),
              itemsClassName
            )}
          >
            {children}
          </div>
        </RadioGroupContext.Provider>

        {shouldRenderError ? (
          <p
            data-slot="radio-group-error"
            dir="auto"
            id={errorId}
            className="m-0 mt-[var(--bh-space-md-8)] max-w-[var(--bh-radio-group-message-max-width)] text-[length:var(--bh-text-body-xs-regular-font-size)] font-[var(--bh-text-body-xs-regular-font-weight)] leading-[var(--bh-text-body-xs-regular-line-height)] tracking-[var(--bh-text-body-xs-regular-letter-spacing)] text-[var(--bh-content-danger-default)]"
          >
            {errorMessage}
          </p>
        ) : null}
      </fieldset>
    )
  }
)
RadioGroup.displayName = "RadioGroup"

type RadioFieldInputProps = Omit<
  RadioProps,
  | "checked"
  | "className"
  | "controlClassName"
  | "defaultChecked"
  | "disabled"
  | "indicatorClassName"
  | "inputClassName"
  | "invalid"
  | "name"
  | "onChange"
  | "required"
  | "type"
  | "value"
>

type RadioFieldProps = Omit<
  React.ComponentProps<"label">,
  "children" | "onChange"
> &
  VariantProps<typeof radioField> & {
    checked?: boolean
    controlPosition?: RadioFieldControlPosition
    defaultChecked?: boolean
    description?: React.ReactNode
    disabled?: boolean
    inputClassName?: string
    inputProps?: RadioFieldInputProps
    invalid?: boolean
    label: React.ReactNode
    name?: string
    onCheckedChange?: (checked: boolean) => void
    radioClassName?: string
    required?: boolean
    value?: string
  }

const RadioField = React.forwardRef<HTMLLabelElement, RadioFieldProps>(
  function RadioField(props, ref) {
    return <RadioFieldBase ref={ref} {...props} />
  }
)
RadioField.displayName = "RadioField"

type RadioGroupItemProps = Omit<
  React.ComponentProps<"label">,
  "children" | "onChange"
> &
  VariantProps<typeof radioField> & {
    controlPosition?: RadioFieldControlPosition
    description?: React.ReactNode
    disabled?: boolean
    inputClassName?: string
    inputProps?: RadioFieldInputProps
    label: React.ReactNode
    onCheckedChange?: (checked: boolean) => void
    radioClassName?: string
    value: string
  }

const RadioGroupItem = React.forwardRef<HTMLLabelElement, RadioGroupItemProps>(
  function RadioGroupItem({
    disabled,
    inputProps,
    onCheckedChange,
    value,
    ...props
  }, ref) {
    const group = React.useContext(RadioGroupContext)
    const isChecked = group?.value === value
    const isDisabled = disabled || group?.disabled

    return (
      <RadioFieldBase
        ref={ref}
        checked={group ? isChecked : undefined}
        disabled={isDisabled}
        inputProps={inputProps}
        invalid={group?.invalid}
        name={group?.name}
        onCheckedChange={(checked) => {
          if (checked) group?.onValueChange(value)
          onCheckedChange?.(checked)
        }}
        required={group?.required}
        value={value}
        {...props}
      />
    )
  }
)
RadioGroupItem.displayName = "RadioGroupItem"

type RadioFieldBaseProps = RadioFieldProps

const RadioFieldBase = React.forwardRef<HTMLLabelElement, RadioFieldBaseProps>(
  function RadioFieldBase({
    checked,
    className,
    controlPosition = "start",
    defaultChecked,
    description,
    disabled,
    inputClassName,
    inputProps,
    invalid = false,
    label,
    name,
    onCheckedChange,
    radioClassName,
    required,
    value,
    ...props
  }, ref) {
    const generatedId = React.useId()
    const descriptionId = `${generatedId}-description`
    const hasDescription = hasRenderableContent(description)
    const isDisabled = disabled
    const density = hasDescription ? "stacked" : "compact"
    const ariaDescribedBy = joinIds(
      inputProps?.["aria-describedby"],
      hasDescription ? descriptionId : undefined
    )

    // The 20px radio box matches the 20px label line, so the stacked layout
    // needs no top offset to centre the circle on the title.
    const control = (
      <span data-slot="radio-field-control" className="inline-flex shrink-0">
        <Radio
          {...inputProps}
          aria-describedby={ariaDescribedBy}
          aria-invalid={invalid || undefined}
          checked={checked}
          className={radioClassName}
          defaultChecked={defaultChecked}
          disabled={isDisabled}
          inputClassName={inputClassName}
          invalid={invalid}
          name={name}
          onChange={(event) => {
            if (event.currentTarget.checked) onCheckedChange?.(true)
          }}
          required={required}
          value={value}
        />
      </span>
    )
    const content = (
      <span
        data-slot="radio-field-content"
        className="flex min-w-0 flex-1 flex-col items-start gap-[var(--bh-space-xs-4)]"
      >
        <span
          data-slot="radio-field-label"
          dir="auto"
          className={cn(
            "min-w-0 break-words text-[length:var(--bh-text-body-sm-regular-font-size)] leading-[var(--bh-text-body-sm-regular-line-height)] tracking-[var(--bh-text-body-sm-regular-letter-spacing)] text-[var(--bh-content-default)] group-data-[disabled=true]/radio-field:text-[var(--bh-content-disabled)]",
            hasDescription
              ? "font-[var(--bh-text-body-sm-medium-font-weight)]"
              : "font-[var(--bh-text-body-sm-regular-font-weight)]"
          )}
        >
          {label}
        </span>
        {hasDescription ? (
          <span
            data-slot="radio-field-description"
            dir="auto"
            id={descriptionId}
            className="min-w-0 break-words text-[length:var(--bh-text-body-sm-regular-font-size)] font-[var(--bh-text-body-sm-regular-font-weight)] leading-[var(--bh-text-body-sm-regular-line-height)] tracking-[var(--bh-text-body-sm-regular-letter-spacing)] text-[var(--bh-content-subtle)] group-data-[disabled=true]/radio-field:text-[var(--bh-content-disabled)]"
          >
            {description}
          </span>
        ) : null}
      </span>
    )

    return (
      <label
        data-checked={checked ? "true" : "false"}
        data-disabled={isDisabled ? "true" : undefined}
        data-invalid={invalid ? "true" : undefined}
        data-slot="radio-field"
        ref={ref}
        className={cn(
          radioField({ controlPosition, density }),
          isDisabled ? "cursor-not-allowed" : "cursor-pointer",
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
      </label>
    )
  }
)
RadioFieldBase.displayName = "RadioFieldBase"

function hasRenderableContent(content: React.ReactNode) {
  return (
    content !== undefined &&
    content !== null &&
    content !== false &&
    content !== ""
  )
}

function joinIds(...ids: Array<string | undefined | false>) {
  const value = ids.filter(Boolean).join(" ")
  return value || undefined
}

export {
  Radio,
  RadioField,
  RadioGroup,
  RadioGroupItem,
  radioControl,
  radioField,
  radioGroupItems,
  radioGroupRoot,
  radioRoot,
}
export type {
  RadioFieldControlPosition,
  RadioFieldProps,
  RadioGroupItemProps,
  RadioGroupOrientation,
  RadioGroupProps,
  RadioGroupVisualState,
  RadioProps,
}
