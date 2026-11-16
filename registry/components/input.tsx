import * as React from "react"
import { cva } from "class-variance-authority"
import {
  AtSignIcon,
  ChevronDownIcon,
  InfoIcon,
  MinusIcon as LucideMinusIcon,
  PlusIcon as LucidePlusIcon,
} from "lucide-react"

import { cn } from "@/lib/utils"
import { Shortcut } from "@/components/ui/kbd"
import {
  getInputDefaultValue,
  getInputHelperText,
  getInputPlaceholder,
  getInputTags,
  inputCopy,
  type InputKind,
  type InputTag,
  type InputVisualState,
} from "./input-content"

type ControlDensity = "compact" | "default" | "comfortable"
type InputSize = "md" | "lg" | "comfortable"
type InputVariant = "default" | "soft"

type InputNativeProps = Omit<
  React.ComponentProps<"input">,
  "className" | "dir" | "size"
>

type InputActionButtonProps = Omit<React.ComponentProps<"button">, "children">
type InputStepperButtonProps = Omit<InputActionButtonProps, "type">

type InputModeRenderProps = {
  buttonLabel?: React.ReactNode
  /** Native props for the button or dropdown segment, including events and ARIA. */
  buttonProps?: InputActionButtonProps
  decreaseButtonProps?: InputStepperButtonProps
  increaseButtonProps?: InputStepperButtonProps
  inlineLeadingAddon?: React.ReactNode
  inlineTagsClassName?: string
  inlineTrailingAddon?: React.ReactNode
  leadingAddon?: React.ReactNode
  quantityLabel?: React.ReactNode
  shortcut?: React.ReactNode
  shortcutKeys?: readonly string[]
  tags?: InputTag[]
  trailingAddon?: React.ReactNode
}

type InputKindSpecificProps = InputModeRenderProps &
  (
    | { kind?: "default" }
    | { kind: "shortcut" }
    | { kind: "add-on" }
    | { kind: "inline-add-on" }
    | { kind: "tags" | "inline-tags" }
    | {
        kind:
          | "leading-dropdown"
          | "trailing-dropdown"
          | "leading-button"
          | "trailing-button"
      }
    | { kind: "quantity" | "quantity-2" }
  )

type InputDynamicKindProps = { kind?: InputKind } & InputModeRenderProps

type InputCommonProps = InputNativeProps & {
  className?: string
  controlClassName?: string
  density?: ControlDensity
  helperClassName?: string
  labelClassName?: string
  surfaceClassName?: string
  errorMessage?: React.ReactNode
  hasHelperText?: boolean
  /** @deprecated Use showInfo or an explicit trailingIcon. */
  hasInformationIcon?: boolean
  /** Shows the library label's 16px information icon after the label text, as Select and Textarea do. */
  hasLabelInformationIcon?: boolean
  /** @deprecated Use showAtSign or an explicit leadingIcon. */
  hasLeadingIcon?: boolean
  hasLabel?: boolean
  isOptional?: boolean
  /** Shows the marker and exposes aria-required without enabling native validation. */
  isRequired?: boolean
  label?: React.ReactNode
  leadingIcon?: React.ReactNode | false
  message?: React.ReactNode
  optionalText?: React.ReactNode
  showAtSign?: boolean
  showInfo?: boolean
  size?: InputSize
  state?: InputVisualState
  trailingIcon?: React.ReactNode | false
  valueText?: string
  variant?: InputVariant
  dir?: "ltr" | "rtl" | "auto"
}

type InputProps = InputCommonProps & (InputKindSpecificProps | InputDynamicKindProps)

const inputRoot = cva("grid w-[var(--bh-input-width)] max-w-full")

const inputSurface = cva(
  [
    "group/input-surface relative flex w-full overflow-hidden rounded-[var(--bh-input-radius)]",
    "transition-[background-color,box-shadow]",
    "[--bh-input-border:var(--bh-border-input)] [--elevation-input:inset_0px_0px_0px_var(--bh-border-width-default)_var(--bh-input-border,var(--bh-border-input)),var(--elevation-component-default)]",
    "[--elevation-input-surface:var(--elevation-component-default)]",
    "[--elevation-input-overlay:inset_0px_0px_0px_var(--bh-border-width-default)_var(--bh-input-border,var(--bh-border-input))]",
    "[--elevation-input-focus-surface:var(--elevation-input-focus-ring)]",
    // The focus line is drawn again on the overlay, above the content, so a filled addon cannot hide it.
    "[--elevation-input-focus-overlay:inset_0px_0px_0px_var(--bh-border-width-default)_var(--bh-border-focus)]",
    "[--elevation-input-disabled-overlay:inset_0px_0px_0px_var(--bh-border-width-default)_var(--bh-border-disabled)]",
    "after:pointer-events-none after:absolute after:inset-0 after:z-[var(--bh-z-raised)] after:rounded-[inherit] after:[box-shadow:var(--elevation-input-overlay)] after:content-['']",
    "focus-within:shadow-[var(--elevation-input-focus-surface)] focus-within:after:[box-shadow:var(--elevation-input-focus-overlay)]",
  ],
  {
    variants: {
      size: {
        md: "h-[var(--bh-input-md-height)]",
        lg: "h-[var(--bh-input-lg-height)]",
        comfortable: "h-[var(--bh-input-comfortable-height)]",
      },
      variant: {
        default: "bg-[var(--bh-interactive-input-default)]",
        soft: "bg-[var(--bh-interactive-input-soft)]",
      },
      state: {
        default:
          "shadow-[var(--elevation-input-surface)]",
        filled:
          "shadow-[var(--elevation-input-surface)]",
        error:
          "[--bh-input-border:var(--bh-border-danger-strong)] shadow-[var(--elevation-input-surface)] focus-within:shadow-[var(--elevation-input-surface)] focus-within:after:[box-shadow:var(--elevation-input-overlay)]",
        disabled:
          "[--bh-input-border:var(--bh-border-disabled)] bg-[var(--bh-interactive-input-disabled)] shadow-none after:[box-shadow:var(--elevation-input-disabled-overlay)]",
      },
    },
    compoundVariants: [
      // Library Soft style: fill only, no stroke and no shadow. Error adds the 1px danger stroke back;
      // focus keeps the shared focus ring.
      {
        variant: "soft",
        class:
          "[--elevation-input-surface:none] [--elevation-input-overlay:none] [--elevation-input-disabled-overlay:none]",
      },
      {
        variant: "soft",
        state: "error",
        class:
          "[--elevation-input-overlay:inset_0px_0px_0px_var(--bh-border-width-default)_var(--bh-input-border,var(--bh-border-input))]",
      },
      {
        variant: "soft",
        state: "disabled",
        class: "bg-[var(--bh-interactive-input-soft-disabled)]",
      },
    ],
    defaultVariants: {
      size: "lg",
      state: "default",
      variant: "default",
    },
  }
)

const inputContent = cva(
  "flex min-w-0 flex-1 items-center gap-[var(--bh-input-content-gap)]",
  {
    variants: {
      size: {
        // Library Input frame: 8px content padding, and the value starts 4px further in when nothing precedes it,
        // so text sits 12px from the edge and trailing icons 8px.
        md: "px-[var(--bh-input-content-padding-x)] [&>[data-slot=input-control]:first-child]:ps-[var(--bh-input-value-inset)] [&>[data-slot=input-inline-addon]+[data-slot=input-control]]:ps-[var(--bh-input-value-inset)]",
        lg: "px-[var(--bh-input-content-padding-x)] [&>[data-slot=input-control]:first-child]:ps-[var(--bh-input-value-inset)] [&>[data-slot=input-inline-addon]+[data-slot=input-control]]:ps-[var(--bh-input-value-inset)]",
        comfortable: "px-[var(--bh-input-comfortable-padding-x)]",
      },
    },
    defaultVariants: {
      size: "lg",
    },
  }
)

const inputControl = cva(
  [
    "min-w-0 flex-1 border-0 bg-transparent p-0 text-start",
    "text-[length:var(--bh-text-body-sm-regular-font-size)]",
    "font-[var(--bh-text-body-sm-regular-font-weight)]",
    "leading-[var(--bh-text-body-sm-regular-line-height)]",
    "tracking-[var(--bh-text-body-sm-regular-letter-spacing)]",
    "text-[var(--bh-content-default)] outline-none",
    "placeholder:text-[var(--bh-content-muted)]",
    "disabled:cursor-not-allowed disabled:text-[var(--bh-content-disabled)] disabled:placeholder:text-[var(--bh-content-disabled)]",
  ]
)

const inputTag = cva(
  [
    "inline-flex h-[var(--bh-input-tag-height)] shrink-0 items-center rounded-[var(--bh-control-md)] border border-solid",
    "border-[var(--bh-border-default)] bg-[var(--bh-interactive-secondary-default)] px-[var(--bh-input-tag-padding-x)]",
    "text-[length:var(--bh-text-body-xs-medium-font-size)]",
    "font-[var(--bh-text-body-xs-medium-font-weight)]",
    "leading-[var(--bh-text-body-xs-medium-line-height)]",
    "tracking-[var(--bh-text-body-xs-medium-letter-spacing)]",
    "text-[var(--bh-content-default)]",
  ],
  {
    variants: {
      disabled: {
        true:
          "border-[var(--bh-border-disabled)] bg-[var(--bh-interactive-secondary-disabled)] text-[var(--bh-content-disabled)]",
        false: "",
      },
    },
    defaultVariants: {
      disabled: false,
    },
  }
)

const inputSegment = cva(
  [
    "inline-flex h-full shrink-0 items-center justify-center gap-[var(--bh-input-segment-gap)]",
    "bg-transparent",
    "text-[length:var(--bh-text-body-sm-medium-font-size)]",
    "font-[var(--bh-text-body-sm-medium-font-weight)]",
    "leading-[var(--bh-text-body-sm-medium-line-height)]",
    "tracking-[var(--bh-text-body-sm-medium-letter-spacing)]",
    "text-[var(--bh-content-subtle)]",
    "disabled:text-[var(--bh-content-disabled)]",
  ],
  {
    variants: {
      // Library Input: add-on text sits 12px from each edge; Input Button frames use 10px plus a 2px label inset.
      // Buttons read content/default, dropdowns (Inline style) and add-ons content/subtle.
      segmentKind: {
        addon: "px-[var(--bh-input-addon-padding-x)]",
        button: "px-[var(--bh-input-segment-padding-x)] text-[var(--bh-content-default)]",
        dropdown: "px-[var(--bh-input-segment-padding-x)]",
      },
      side: {
        leading: "border-e border-[var(--bh-border-input)]",
        trailing: "border-s border-[var(--bh-border-input)]",
      },
      interactive: {
        true:
          "outline-none transition-[background-color,color] hover:bg-[var(--bh-interactive-secondary-hover)] focus-visible:bg-[var(--bh-interactive-secondary-hover)]",
        false: "",
      },
      disabled: {
        true:
          "border-[var(--bh-border-disabled)] text-[var(--bh-content-disabled)]",
        false: "",
      },
    },
    defaultVariants: {
      interactive: false,
      segmentKind: "addon",
      side: "leading",
      disabled: false,
    },
  }
)

const inputStepperButton = cva(
  [
    "inline-flex h-full w-[var(--bh-input-stepper-width,var(--bh-input-lg-height))] shrink-0 items-center justify-center",
    "bg-transparent text-[var(--bh-content-subtle)]",
    "outline-none transition-[background-color,color]",
    "hover:bg-[var(--bh-interactive-secondary-hover)] focus-visible:bg-[var(--bh-interactive-secondary-hover)]",
    "disabled:border-[var(--bh-border-disabled)] disabled:bg-transparent disabled:text-[var(--bh-content-disabled)]",
  ],
  {
    variants: {
      side: {
        leading: "border-e border-[var(--bh-border-input)]",
        trailing: "border-s border-[var(--bh-border-input)]",
      },
    },
    defaultVariants: {
      side: "trailing",
    },
  }
)

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    {
      className,
      controlClassName,
      helperClassName,
      inlineTagsClassName,
      labelClassName,
      surfaceClassName,
      buttonLabel,
      buttonProps,
      decreaseButtonProps,
      defaultValue,
      density,
      dir,
      disabled,
      errorMessage,
      hasHelperText,
      hasInformationIcon,
      hasLabelInformationIcon = false,
      hasLeadingIcon,
      hasLabel,
      id,
      increaseButtonProps,
      inlineLeadingAddon,
      inlineTrailingAddon,
      isOptional = false,
      isRequired = false,
      kind = "default",
      label,
      leadingAddon,
      leadingIcon,
      message,
      optionalText,
      placeholder,
      quantityLabel,
      readOnly,
      required,
      shortcut,
      shortcutKeys = inputCopy.shortcutKeys,
      showAtSign = false,
      showInfo = false,
      size,
      state = "default",
      tags,
      trailingAddon,
      trailingIcon,
      type,
      value,
      valueText,
      variant = "default",
      ...props
    },
    ref
  ) => {
    const generatedId = React.useId()
    const resolvedSize = resolveInputSize(density, size)
    const inputId = id || generatedId
    const helperId = `${inputId}-helper`
    const inputRef = React.useRef<HTMLInputElement | null>(null)
    const resolvedDir = dir
    const visualState = disabled ? "disabled" : state
    const isDisabled = visualState === "disabled"
    const isInvalid = visualState === "error" && !isDisabled
    const isSemanticallyRequired = isRequired || Boolean(required)
    const isTagInput = kind === "tags" || kind === "inline-tags"
    const isQuantity = kind === "quantity" || kind === "quantity-2"
    const selectedLabel = label
    const selectedOptionalText = optionalText
    const inferredPlaceholder = getInputPlaceholder({
      placeholder,
    })
    const inferredDefaultValue = getInputDefaultValue({
      defaultValue,
      isTagInput,
      state: visualState,
      value,
      valueText,
    })
    const helperText = getInputHelperText({
      errorMessage,
      isInvalid,
      message,
    })
    const shouldRenderLabel = hasLabel ?? hasRenderableContent(selectedLabel)
    const shouldRenderHelperText =
      hasHelperText ?? hasRenderableContent(helperText)
    const selectedTags = getInputTags({ kind, tags })
    const shouldShowLeadingIcon =
      shouldRenderLeadingIcon(kind) &&
      leadingIcon !== false &&
      (hasRenderableContent(leadingIcon) || showAtSign || Boolean(hasLeadingIcon))
    const shouldShowInformationIcon = shouldRenderInfoIcon(
      kind,
      trailingIcon !== false &&
        (hasRenderableContent(trailingIcon) || showInfo || Boolean(hasInformationIcon))
    )

    function focusInput(event: React.MouseEvent<HTMLDivElement>) {
      if (isDisabled || event.defaultPrevented) return
      if (event.target instanceof Element && event.target.closest("button, input, a, [tabindex]")) return
      inputRef.current?.focus()
    }

    function stepInput(direction: -1 | 1) {
      const input = inputRef.current
      if (!input || input.disabled || input.readOnly) return
      const previousValue = input.value
      const hasAnyStep = input.step === "any"
      // Native stepping owns min/max, decimal precision, and the step base.
      // `any` permits free entry; its buttons move by one unit.
      if (hasAnyStep) input.step = "1"
      try {
        if (direction === 1) input.stepUp()
        else input.stepDown()
      } finally {
        if (hasAnyStep) input.step = "any"
      }
      if (input.value !== previousValue) {
        // stepUp/stepDown do not emit input events. Dispatch through the native
        // event path so React onChange and controlled-value restoration work.
        const EventConstructor = input.ownerDocument.defaultView?.Event ?? Event
        input.dispatchEvent(new EventConstructor("input", { bubbles: true, composed: true }))
      }
    }

    function setInputRef(node: HTMLInputElement | null) {
      inputRef.current = node

      if (typeof ref === "function") {
        ref(node)
      } else if (ref) {
        ref.current = node
      }
    }

    const segmentContext = {
      buttonLabel,
      buttonProps,
      decreaseButtonProps,
      increaseButtonProps,
      disabled: isDisabled,
      kind,
      leadingAddon,
      quantityLabel,
      readOnly: Boolean(readOnly),
      onStep: stepInput,
      size: resolvedSize,
      trailingAddon,
    }

    return (
      <div
        data-kind={kind}
        data-density={density}
        data-size={resolvedSize}
        data-slot="input-root"
        data-state={visualState}
        data-variant={variant}
        dir={resolvedDir}
        className={cn(inputRoot(), className)}
      >
        {shouldRenderLabel ? (
          <InputLabel
            className={labelClassName}
            hasInformationIcon={hasLabelInformationIcon}
            htmlFor={inputId}
            isOptional={isOptional}
            isRequired={isSemanticallyRequired}
            label={selectedLabel}
            optionalText={selectedOptionalText}
          />
        ) : null}

        <div
          data-slot="input-body"
          className={cn(
            "grid",
            shouldRenderLabel && "mt-[var(--bh-input-label-gap)]",
            selectedTags.inline.length > 0
              ? "gap-[var(--bh-input-inline-tags-gap)]"
              : "gap-[var(--bh-input-helper-gap)]"
          )}
        >
          <div
            aria-disabled={isDisabled || undefined}
            data-slot="input-surface"
            data-state={visualState}
            className={cn(
              inputSurface({
                size: resolvedSize,
                state: visualState,
                variant,
              }),
              surfaceClassName
            )}
            onClick={focusInput}
          >
            {renderInputSegment({ ...segmentContext, side: "leading" })}

            <span
              data-slot="input-content"
              className={cn(
                inputContent({ size: resolvedSize }),
                kind === "shortcut" &&
                  resolvedSize === "lg" &&
                  "px-[var(--bh-input-md-padding-x)]"
              )}
            >
              {shouldShowLeadingIcon ? (
                <InputLeadingIcon disabled={isDisabled} icon={leadingIcon} />
              ) : null}

              {kind === "inline-add-on" &&
              hasRenderableContent(inlineLeadingAddon) ? (
                <InputInlineAddon disabled={isDisabled} side="leading">
                  {inlineLeadingAddon}
                </InputInlineAddon>
              ) : null}

              {selectedTags.inside.length > 0 ? (
                <InputTagList disabled={isDisabled} tags={selectedTags.inside} />
              ) : null}

              <input
                aria-describedby={shouldRenderHelperText ? helperId : undefined}
                aria-invalid={isInvalid || undefined}
                aria-required={isSemanticallyRequired || undefined}
                data-slot="input-control"
                data-state={visualState}
                defaultValue={inferredDefaultValue}
                disabled={isDisabled}
                id={inputId}
                placeholder={inferredPlaceholder}
                readOnly={readOnly}
                ref={setInputRef}
                required={required}
                type={isQuantity ? "number" : type}
                value={value}
                className={cn(
                  inputControl(),
                  isQuantity && "[appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none",
                  controlClassName
                )}
                {...props}
              />

              {kind === "inline-add-on" &&
              hasRenderableContent(inlineTrailingAddon) ? (
                <InputInlineAddon disabled={isDisabled} side="trailing">
                  {inlineTrailingAddon}
                </InputInlineAddon>
              ) : null}

              {shouldShowInformationIcon ? (
                <InputInfoIcon
                  disabled={isDisabled}
                  invalid={isInvalid}
                  icon={trailingIcon}
                />
              ) : null}

              {kind === "shortcut" ? (
                hasRenderableContent(shortcut) ? (
                  <Shortcut disabled={isDisabled}>{shortcut}</Shortcut>
                ) : (
                  <Shortcut disabled={isDisabled} keys={shortcutKeys} />
                )
              ) : null}
            </span>

            {renderInputSegment({ ...segmentContext, side: "trailing" })}
          </div>

          {selectedTags.inline.length > 0 ? (
            <InputTagList
              className={inlineTagsClassName}
              disabled={isDisabled}
              inline
              tags={selectedTags.inline}
            />
          ) : null}

          {shouldRenderHelperText ? (
            <InputHelperText
              className={helperClassName}
              id={helperId}
              invalid={isInvalid}
            >
              {helperText}
            </InputHelperText>
          ) : null}
        </div>
      </div>
    )
  }
)
Input.displayName = "Input"

function InputLabel({
  className,
  hasInformationIcon = false,
  htmlFor,
  isOptional,
  isRequired,
  label,
  optionalText,
}: {
  className?: string
  hasInformationIcon?: boolean
  htmlFor: string
  isOptional: boolean
  isRequired: boolean
  label: React.ReactNode
  optionalText: React.ReactNode
}) {
  return (
    <label
      data-slot="input-label"
      htmlFor={htmlFor}
      className={cn(
        "flex w-full items-center gap-[var(--bh-input-inline-gap)] text-start",
        className
      )}
    >
      <span
        data-slot="input-label-text"
        dir="auto"
        className="min-w-0 shrink-0 whitespace-nowrap text-[length:var(--bh-text-body-sm-medium-font-size)] font-[var(--bh-text-body-sm-medium-font-weight)] leading-[var(--bh-text-body-sm-medium-line-height)] tracking-[var(--bh-text-body-sm-medium-letter-spacing)] text-[var(--bh-content-default)]"
      >
        {label}
      </span>
      {isRequired ? (
        <span
          aria-hidden="true"
          data-slot="input-label-required"
          className="shrink-0 whitespace-nowrap text-[length:var(--bh-text-body-xs-regular-font-size)] font-[var(--bh-text-body-xs-regular-font-weight)] leading-[var(--bh-text-body-xs-regular-line-height)] tracking-[var(--bh-text-body-xs-regular-letter-spacing)] text-[var(--bh-content-danger-default)]"
        >
          *
        </span>
      ) : null}
      {isOptional && hasRenderableContent(optionalText) ? (
        <span
          data-slot="input-label-optional"
          dir="auto"
          className="min-w-0 shrink-0 whitespace-nowrap text-[length:var(--bh-text-body-xs-regular-font-size)] font-[var(--bh-text-body-xs-regular-font-weight)] leading-[var(--bh-text-body-xs-regular-line-height)] tracking-[var(--bh-text-body-xs-regular-letter-spacing)] text-[var(--bh-content-subtle)]"
        >
          {optionalText}
        </span>
      ) : null}
      {hasInformationIcon ? (
        <span
          aria-hidden="true"
          data-slot="input-label-info-icon"
          className="flex size-[var(--bh-input-icon-size)] shrink-0 items-center justify-center text-[var(--bh-content-muted)]"
        >
          <InfoIcon
            aria-hidden="true"
            className="size-[var(--bh-input-info-icon-size)]"
            focusable="false"
            strokeWidth="var(--bh-icon-stroke-225)"
          />
        </span>
      ) : null}
    </label>
  )
}

function hasRenderableContent(content: React.ReactNode) {
  return (
    content !== undefined &&
    content !== null &&
    content !== false &&
    content !== ""
  )
}

function InputHelperText({
  children,
  className,
  id,
  invalid,
}: {
  children: React.ReactNode
  className?: string
  id: string
  invalid: boolean
}) {
  return (
    <p
      data-slot="input-helper-text"
      id={id}
      className={cn(
        "m-0 w-full text-start text-[length:var(--bh-text-body-xs-regular-font-size)]",
        "font-[var(--bh-text-body-xs-regular-font-weight)]",
        "leading-[var(--bh-text-body-xs-regular-line-height)]",
        "tracking-[var(--bh-text-body-xs-regular-letter-spacing)]",
        invalid ? "text-[var(--bh-content-danger-default)]" : "text-[var(--bh-content-subtle)]",
        className
      )}
    >
      <span data-slot="input-helper-label" dir="auto" className="min-w-0">
        {children}
      </span>
    </p>
  )
}

function InputLeadingIcon({
  disabled,
  icon,
}: {
  disabled: boolean
  icon?: React.ReactNode
}) {
  return (
    <span
      aria-hidden="true"
      data-slot="input-leading-icon"
      className={cn(
        "flex size-[var(--bh-input-icon-slot-size)] shrink-0 items-center justify-center text-[var(--bh-content-subtle)]",
        "[&>img]:size-[var(--bh-input-icon-size)] [&>img]:shrink-0 [&>img]:object-contain",
        "[&>svg]:size-[var(--bh-input-icon-size)] [&>svg]:shrink-0",
        disabled && "text-[var(--bh-content-disabled)]"
      )}
    >
      {icon ?? (
        <AtSignIcon
          aria-hidden="true"
          className="size-[var(--bh-input-icon-size)]"
          focusable="false"
          strokeWidth="var(--bh-icon-stroke-225)"
        />
      )}
    </span>
  )
}

function InputInfoIcon({
  disabled,
  icon,
  invalid,
}: {
  disabled: boolean
  icon?: React.ReactNode
  invalid: boolean
}) {
  return (
    <span
      aria-hidden="true"
      data-slot="input-info-icon"
      className={cn(
        "flex size-[var(--bh-input-icon-size)] shrink-0 items-center justify-center text-[var(--bh-content-muted)]",
        invalid && "text-[var(--bh-content-danger-default)]",
        disabled && "text-[var(--bh-content-disabled)]"
      )}
    >
      {icon ?? (
        <InfoIcon
          aria-hidden="true"
          className="size-[var(--bh-input-info-icon-size)]"
          focusable="false"
          strokeWidth="var(--bh-icon-stroke-225)"
        />
      )}
    </span>
  )
}

function InputInlineAddon({
  children,
  disabled,
  side,
}: {
  children: React.ReactNode
  disabled: boolean
  side: "leading" | "trailing"
}) {
  return (
    <span
      data-side={side}
      data-slot="input-inline-addon"
      dir="auto"
      className={cn(
        "shrink-0 whitespace-nowrap text-[var(--bh-content-subtle)]",
        "text-[length:var(--bh-text-body-sm-medium-font-size)] font-[var(--bh-text-body-sm-medium-font-weight)]",
        "leading-[var(--bh-text-body-sm-medium-line-height)] tracking-[var(--bh-text-body-sm-medium-letter-spacing)]",
        // Library Inline Add-on: the prefix starts 12px from the edge like the value; the suffix ends 12px from it.
        side === "leading" ? "ps-[var(--bh-input-value-inset)]" : "pe-[var(--bh-input-value-inset)]",
        disabled && "text-[var(--bh-content-disabled)]"
      )}
    >
      {children}
    </span>
  )
}

function InputTagList({
  className,
  disabled,
  inline = false,
  tags,
}: {
  className?: string
  disabled: boolean
  inline?: boolean
  tags: InputTag[]
}) {
  return (
    <span
      data-inline={inline ? "true" : undefined}
      data-slot={inline ? "input-inline-tags" : "input-tags"}
      className={cn(
        "flex min-w-0 items-center gap-[var(--bh-input-inline-gap)]",
        inline && "flex-wrap",
        className
      )}
    >
      {tags.map((tag, index) => (
        <span
          key={tag.id || index}
          data-slot="input-tag"
          className={cn(inputTag({ disabled }))}
        >
          <span data-slot="input-tag-label" dir="auto" className="min-w-0 truncate">
            {tag.label}
          </span>
        </span>
      ))}
    </span>
  )
}

function InputSegment({
  buttonProps,
  children,
  disabled,
  interactive = false,
  segmentKind = "addon",
  side,
}: {
  buttonProps?: InputActionButtonProps
  children: React.ReactNode
  disabled: boolean
  interactive?: boolean
  segmentKind?: "addon" | "button" | "dropdown"
  side: "leading" | "trailing"
}) {
  const isDisabled = disabled || Boolean(interactive && buttonProps?.disabled)
  const className = cn(
    inputSegment({ disabled: isDisabled, interactive, segmentKind, side }),
    interactive && buttonProps?.className
  )

  if (!interactive) {
    return <span data-slot="input-segment" className={className}>{children}</span>
  }

  return (
    <button
      {...buttonProps}
      data-slot="input-segment"
      disabled={isDisabled}
      type={buttonProps?.type ?? "button"}
      className={className}
    >
      {children}
    </button>
  )
}

function InputStepperButton({
  buttonProps,
  children,
  disabled,
  label,
  onStep,
  side,
  size,
}: {
  buttonProps?: InputStepperButtonProps
  children: React.ReactNode
  disabled: boolean
  label: string
  onStep: () => void
  side: "leading" | "trailing"
  size: InputSize
}) {
  return (
    <button
      {...buttonProps}
      aria-label={buttonProps?.["aria-label"] ?? label}
      data-side={side}
      data-slot="input-stepper-button"
      disabled={disabled || buttonProps?.disabled}
      type="button"
      className={cn(
        inputStepperButton({ side }),
        size === "md" && "w-[var(--bh-input-md-height)]",
        size === "comfortable" && "w-[var(--bh-input-comfortable-height)]",
        buttonProps?.className
      )}
      onClick={(event) => {
        buttonProps?.onClick?.(event)
        if (!event.defaultPrevented) onStep()
      }}
    >
      {children}
    </button>
  )
}

type InputSegmentRenderContext = {
  buttonLabel?: React.ReactNode
  buttonProps?: InputActionButtonProps
  decreaseButtonProps?: InputStepperButtonProps
  increaseButtonProps?: InputStepperButtonProps
  disabled: boolean
  kind: InputKind
  leadingAddon?: React.ReactNode
  quantityLabel?: React.ReactNode
  readOnly: boolean
  onStep: (direction: -1 | 1) => void
  side: "leading" | "trailing"
  size: InputSize
  trailingAddon?: React.ReactNode
}

function renderInputSegment({
  buttonLabel, buttonProps, decreaseButtonProps, increaseButtonProps,
  disabled, kind, leadingAddon, onStep, quantityLabel, readOnly, side, size, trailingAddon,
}: InputSegmentRenderContext) {
  if (kind === "quantity" || kind === "quantity-2") {
    const isDecrease = side === "leading"
    return (
      <InputStepperButton
        buttonProps={isDecrease ? decreaseButtonProps : increaseButtonProps}
        disabled={disabled || readOnly}
        label={formatStepperLabel(isDecrease ? "Decrease" : "Increase", quantityLabel)}
        onStep={() => onStep(isDecrease ? -1 : 1)}
        side={side}
        size={size}
      >
        {isDecrease ? <MinusIcon /> : <PlusIcon />}
      </InputStepperButton>
    )
  }

  if (kind === "add-on") {
    const addon = side === "leading" ? leadingAddon : trailingAddon
    return hasRenderableContent(addon) ? (
      <InputSegment disabled={disabled} side={side}>{addon}</InputSegment>
    ) : null
  }

  const isDropdown = kind === `${side}-dropdown`
  if (isDropdown || (kind === `${side}-button` && hasRenderableContent(buttonLabel))) {
    return (
      <InputSegment
        buttonProps={buttonProps}
        disabled={disabled}
        interactive
        segmentKind={isDropdown ? "dropdown" : "button"}
        side={side}
      >
        {hasRenderableContent(buttonLabel) ? (
          <span
            data-slot="input-segment-label"
            className="px-[var(--bh-input-segment-label-padding-x)]"
          >
            {buttonLabel}
          </span>
        ) : null}
        {isDropdown ? <ChevronIcon /> : null}
      </InputSegment>
    )
  }
  return null
}

function formatStepperLabel(action: "Decrease" | "Increase", quantityLabel?: React.ReactNode) {
  return typeof quantityLabel === "string" && quantityLabel.trim()
    ? `${action} ${quantityLabel}`
    : action
}

function ChevronIcon() {
  return (
    <ChevronDownIcon
      aria-hidden="true"
      className="size-[var(--bh-input-chevron-size)]"
      focusable="false"
      strokeWidth="var(--bh-icon-stroke-225)"
    />
  )
}

function MinusIcon() {
  return (
    <LucideMinusIcon
      aria-hidden="true"
      className="size-[var(--bh-input-stepper-icon-size)]"
      focusable="false"
      strokeWidth="var(--bh-icon-stroke-225)"
    />
  )
}

function PlusIcon() {
  return (
    <LucidePlusIcon
      aria-hidden="true"
      className="size-[var(--bh-input-stepper-icon-size)]"
      focusable="false"
      strokeWidth="var(--bh-icon-stroke-225)"
    />
  )
}

function shouldRenderLeadingIcon(kind: InputKind) {
  return [
    "default",
    "shortcut",
    "tags",
    "inline-tags",
  ].includes(kind)
}

function shouldRenderInfoIcon(kind: InputKind, hasInformationIcon: boolean) {
  if (!hasInformationIcon) return false

  return ![
    "shortcut",
    "leading-dropdown",
    "leading-button",
    "trailing-dropdown",
    "trailing-button",
    "quantity",
    "quantity-2",
  ].includes(kind)
}

function resolveInputSize(
  density: ControlDensity | undefined,
  size: InputSize | undefined
): InputSize {
  if (density === "compact") return "md"
  if (density === "default") return "lg"
  if (density === "comfortable") return "comfortable"
  return size ?? "lg"
}

export { Input, inputContent, inputControl, inputRoot, inputSurface }
export type {
  ControlDensity,
  InputActionButtonProps,
  InputKind,
  InputProps,
  InputSize,
  InputStepperButtonProps,
  InputTag,
  InputVariant,
  InputVisualState,
}
