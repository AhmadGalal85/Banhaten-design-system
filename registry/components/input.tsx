import * as React from "react"
import { cva } from "class-variance-authority"
import {
  AddIcon,
  AlternateEmailIcon,
  CloseIcon,
  InfoIcon,
  KeyboardArrowDownIcon,
  KeyboardArrowUpIcon,
  RemoveIcon,
} from "@/components/ui/icons"

import { isSensitiveField, useInteractionSound, useTypingSound } from "@/hooks/use-interaction-sound"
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
type InputSize = "sm" | "md" | "lg"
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
    | { kind: "quantity" | "quantity-2" | "quantity-compact" }
  )

type InputDynamicKindProps = { kind?: InputKind } & InputModeRenderProps

type InputCommonProps = InputNativeProps & {
  /**
   * Shows a clear (×) button at the end of the field while it has a value.
   * On by default for type="search"; pass false to hide it.
   */
  clearable?: boolean
  /** Accessible name of the clear button. Default "Clear". */
  clearButtonLabel?: string
  /** Called after the clear button empties the field. onChange fires first with an empty value. */
  onClear?: () => void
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

// Fields fill a block, grid or column container. Where the container sizes to its content (a flex row,
// a popover, an inline-grid cell), inline-size containment makes the field count as --bh-input-width
// (320px) wide instead of shrinking to its placeholder. A fixed width is a class: className="w-80".
const inputRoot = cva("grid min-w-0 max-w-full [contain:inline-size] [contain-intrinsic-inline-size:var(--bh-input-width)]")

const inputSurface = cva(
  [
    "group/input-surface relative flex w-full overflow-hidden rounded-[var(--bh-input-radius)]",
    "transition-[background-color]",
    "[--bh-input-border:var(--bh-border-input)] [--elevation-input:var(--elevation-component-default)]",
    "[--bh-input-focus-halo:color-mix(in_srgb,var(--bh-border-focus)_40%,transparent)]",
    // The halo and the focus line appear at once: focus tells you where typing goes, so it is not a transition.
    "[--elevation-input-surface:var(--elevation-component-default)]",
    // Halo only: the focus line lives on the overlay, above the content, so a filled addon cannot hide it.
    "[--elevation-input-focus-surface:0px_0px_0px_var(--bh-focus-ring-width)_var(--bh-input-focus-halo)]",
    // The 1px line is a real border on the overlay, not an inset box-shadow. Browsers snap borders to whole
    // device pixels, so at 125–175% screen scaling the line is one even pixel all round. An inset shadow drew
    // 1.5 device pixels there: a dark and a grey pixel on the sides that thinned out on the rounded corners.
    "[--bh-input-rest-line:var(--bh-input-border,var(--bh-border-input))] [--bh-input-focus-line:var(--bh-border-focus)]",
    "after:pointer-events-none after:absolute after:inset-0 after:z-[var(--bh-z-raised)] after:rounded-[inherit] after:border-[length:var(--bh-border-width-default)] after:border-solid after:border-[color:var(--bh-input-rest-line)] after:content-['']",
    "focus-within:shadow-[var(--elevation-input-focus-surface)] focus-within:after:border-[color:var(--bh-input-focus-line)]",
  ],
  {
    variants: {
      size: {
        sm: "h-[var(--bh-input-sm-height)]",
        md: "h-[var(--bh-input-md-height)]",
        lg: "h-[var(--bh-input-lg-height)]",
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
          // The danger line stays on focus and no halo is added.
          "[--bh-input-border:var(--bh-border-danger-strong)] [--bh-input-focus-line:var(--bh-border-danger-strong)] [--bh-input-soft-line:var(--bh-border-danger-strong)] shadow-[var(--elevation-input-surface)] focus-within:shadow-[var(--elevation-input-surface)]",
        disabled:
          "[--bh-input-border:var(--bh-border-disabled)] bg-[var(--bh-interactive-input-disabled)] shadow-none",
      },
    },
    compoundVariants: [
      // Library Soft style: fill only, no stroke and no shadow. Error adds the 1px danger stroke back
      // (through --bh-input-soft-line); focus keeps the shared focus ring.
      {
        variant: "soft",
        class:
          "[--elevation-input-surface:0px_0px_0px_0px_var(--bh-input-focus-halo)] [--bh-input-rest-line:var(--bh-input-soft-line,transparent)]",
      },
      {
        variant: "soft",
        state: "disabled",
        class: "bg-[var(--bh-interactive-input-soft-disabled)]",
      },
    ],
    defaultVariants: {
      size: "md",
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
        sm: "px-[var(--bh-input-content-padding-x)] [&>[data-slot=input-control]:first-child]:ps-[var(--bh-input-value-inset)] [&>[data-slot=input-inline-addon]+[data-slot=input-control]]:ps-[var(--bh-input-value-inset)]",
        md: "px-[var(--bh-input-content-padding-x)] [&>[data-slot=input-control]:first-child]:ps-[var(--bh-input-value-inset)] [&>[data-slot=input-inline-addon]+[data-slot=input-control]]:ps-[var(--bh-input-value-inset)]",
        lg: "px-[var(--bh-input-lg-padding-x)]",
      },
    },
    defaultVariants: {
      size: "md",
    },
  }
)

const inputControl = cva(
  [
    // Text that does not fit ends in "…" instead of being cut mid-letter (placeholder and resting value).
    "min-w-0 flex-1 truncate border-0 bg-transparent p-0 text-start",
    // type="search": hide the browser's own clear button and decoration so the field matches every other Input.
    // Escape still clears the value natively.
    "[&::-webkit-search-cancel-button]:appearance-none [&::-webkit-search-decoration]:appearance-none",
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
        // The chevron next to a dropdown label sits one content step lighter than it.
        dropdown: "px-[var(--bh-input-segment-padding-x)] has-[>[data-slot=input-segment-label]]:not-disabled:[&>svg]:text-[var(--bh-content-muted)]",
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
    "inline-flex h-full w-[var(--bh-input-stepper-width,var(--bh-input-md-height))] shrink-0 items-center justify-center",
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

// Compact quantity: the number starts as wide as the buttons beside it and grows with its digits.
// Browsers without field-sizing keep the starting width.
const inputCompactValue: Record<InputSize, string> = {
  sm: "w-[var(--bh-input-sm-height)] min-w-[var(--bh-input-sm-height)]",
  md: "w-[var(--bh-input-md-height)] min-w-[var(--bh-input-md-height)]",
  lg: "w-[var(--bh-input-lg-height)] min-w-[var(--bh-input-lg-height)]",
}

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
      clearable,
      clearButtonLabel = "Clear",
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
      onChange,
      onClear,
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
    const isQuantity = isQuantityKind(kind)
    const isCompactQuantity = kind === "quantity-compact"
    // quantity-2 stacks its arrows at the end, so its number starts at the edge like any other value.
    const isCenteredQuantity = isQuantity && kind !== "quantity-2"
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
    const isControlled = value !== undefined
    // React 18 syncs the value attribute even for an explicit undefined.
    // Omit unused props so an uncontrolled number keeps its native step.
    const valueProps = isControlled
      ? { value }
      : inferredDefaultValue !== undefined
        ? { defaultValue: inferredDefaultValue }
        : {}
    const [hasUncontrolledValue, setHasUncontrolledValue] = React.useState(
      () => hasInputValue(inferredDefaultValue)
    )
    const hasValue = isControlled ? hasInputValue(value) : hasUncontrolledValue
    const isClearable = clearable ?? type === "search"
    const shouldShowClearButton =
      isClearable && hasValue && !isDisabled && !readOnly && !isQuantity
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
        if (play && !isSensitiveField(input)) play("navigate")
        // stepUp/stepDown do not emit input events. Dispatch through the native
        // event path so React onChange and controlled-value restoration work.
        const EventConstructor = input.ownerDocument.defaultView?.Event ?? Event
        input.dispatchEvent(new EventConstructor("input", { bubbles: true, composed: true }))
      }
    }

    const play = useInteractionSound()
    const change = useTypingSound(onChange)
    function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
      if (!isControlled) setHasUncontrolledValue(event.currentTarget.value !== "")
      change?.(event)
    }

    function clearInput() {
      const input = inputRef.current
      if (!input || input.disabled || input.readOnly) return
      if (input.value !== "") {
        if (play && !isSensitiveField(input)) play("remove")
        // Set the value through the native setter and dispatch an input event, as typing would,
        // so React onChange fires and a controlled value updates.
        const view = input.ownerDocument.defaultView
        const InputConstructor = view?.HTMLInputElement ?? HTMLInputElement
        const EventConstructor = view?.Event ?? Event
        Object.getOwnPropertyDescriptor(InputConstructor.prototype, "value")?.set?.call(input, "")
        input.dispatchEvent(new EventConstructor("input", { bubbles: true, composed: true }))
      }
      if (!isControlled) setHasUncontrolledValue(false)
      input.focus()
      onClear?.()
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
        className={cn(
          inputRoot(),
          // The compact field hugs its content instead of filling the container.
          isCompactQuantity && "w-fit [contain:none]",
          className
        )}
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
              isCompactQuantity && "w-fit max-w-full",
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
                  resolvedSize === "md" &&
                  "px-[var(--bh-input-sm-padding-x)]",
                // The value inset would push a centered number off center.
                isCenteredQuantity && "[&>[data-slot=input-control]:first-child]:ps-0",
                isCompactQuantity && "px-0"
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
                disabled={isDisabled}
                id={inputId}
                placeholder={inferredPlaceholder}
                readOnly={readOnly}
                ref={setInputRef}
                required={required}
                type={isQuantity ? "number" : type}
                {...valueProps}
                className={cn(
                  inputControl(),
                  isCenteredQuantity && "text-center tabular-nums",
                  isQuantity && "[appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none",
                  isCompactQuantity && [
                    "flex-none supports-[field-sizing:content]:w-auto supports-[field-sizing:content]:[field-sizing:content]",
                    inputCompactValue[resolvedSize],
                  ],
                  controlClassName
                )}
                {...props}
                onChange={handleChange}
              />

              {shouldShowClearButton ? (
                <InputClearButton label={clearButtonLabel} onClear={clearInput} />
              ) : null}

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
        <AlternateEmailIcon
          aria-hidden="true"
          className="size-[var(--bh-input-icon-size)]"
          focusable="false"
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
        "flex size-[var(--bh-input-icon-size)] shrink-0 items-center justify-center text-[var(--bh-content-muted)] [&>svg:not([class*='size-'])]:size-[var(--bh-input-info-icon-size)]",
        invalid && "text-[var(--bh-content-danger-default)]",
        disabled && "text-[var(--bh-content-disabled)]"
      )}
    >
      {icon ?? (
        <InfoIcon
          aria-hidden="true"
          className="size-[var(--bh-input-info-icon-size)]"
          focusable="false"
        />
      )}
    </span>
  )
}

function InputClearButton({
  label,
  onClear,
}: {
  label: string
  onClear: () => void
}) {
  return (
    <button
      aria-label={label}
      data-slot="input-clear-button"
      type="button"
      className={cn(
        "flex size-[var(--bh-input-icon-slot-size)] shrink-0 items-center justify-center rounded-[var(--bh-radius-full)]",
        "text-[var(--bh-content-muted)] outline-none bh-press [--bh-press-scale-current:var(--bh-scale-press-icon)]",
        "hover:bg-[var(--bh-interactive-ghost-hover)] hover:text-[var(--bh-content-default)]",
        "focus-visible:text-[var(--bh-content-default)] focus-visible:shadow-[var(--elevation-component-focus-ring-sm)]"
      )}
      // Keep focus in the field while pressing, so the focus ring does not flicker.
      onMouseDown={(event) => event.preventDefault()}
      onClick={onClear}
    >
      <CloseIcon
        aria-hidden="true"
        className="size-[var(--bh-space-3xl-16)]"
        focusable="false"
      />
    </button>
  )
}

function hasInputValue(value: unknown) {
  if (value === undefined || value === null) return false
  if (Array.isArray(value)) return value.length > 0
  return String(value) !== ""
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

// divided: a line between the button and the value. plain: no line. stacked: one half of the arrow column.
type InputStepperLayout = "divided" | "plain" | "stacked"

function InputStepperButton({
  buttonProps,
  children,
  disabled,
  label,
  layout,
  onStep,
  side,
  size,
}: {
  buttonProps?: InputStepperButtonProps
  children: React.ReactNode
  disabled: boolean
  label: string
  layout: InputStepperLayout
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
        inputStepperButton({ side: layout === "divided" ? side : null }),
        size === "sm" && "w-[var(--bh-input-sm-height)]",
        size === "lg" && "w-[var(--bh-input-lg-height)]",
        layout === "stacked" && "h-auto min-h-0 w-full flex-1",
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
  if (kind === "quantity-2") {
    if (side === "leading") return null
    const stepperProps = { disabled: disabled || readOnly, layout: "stacked", side, size } as const
    return (
      <span
        data-slot="input-stepper"
        className={cn(
          "flex h-full w-[var(--bh-space-6xl-32)] shrink-0 flex-col border-s border-[var(--bh-border-input)]",
          stepperProps.disabled && "border-[var(--bh-border-disabled)]"
        )}
      >
        <InputStepperButton
          {...stepperProps}
          buttonProps={increaseButtonProps}
          label={formatStepperLabel("Increase", quantityLabel)}
          onStep={() => onStep(1)}
        >
          <ArrowUpIcon />
        </InputStepperButton>
        <span
          aria-hidden="true"
          className={cn(
            "h-0 border-t border-[var(--bh-border-input)]",
            stepperProps.disabled && "border-[var(--bh-border-disabled)]"
          )}
        />
        <InputStepperButton
          {...stepperProps}
          buttonProps={decreaseButtonProps}
          label={formatStepperLabel("Decrease", quantityLabel)}
          onStep={() => onStep(-1)}
        >
          <ArrowDownIcon />
        </InputStepperButton>
      </span>
    )
  }

  if (isQuantityKind(kind)) {
    const isDecrease = side === "leading"
    return (
      <InputStepperButton
        buttonProps={isDecrease ? decreaseButtonProps : increaseButtonProps}
        disabled={disabled || readOnly}
        label={formatStepperLabel(isDecrease ? "Decrease" : "Increase", quantityLabel)}
        layout={kind === "quantity-compact" ? "plain" : "divided"}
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
    <KeyboardArrowDownIcon
      aria-hidden="true"
      className="size-[var(--bh-input-chevron-size)]"
      focusable="false"
    />
  )
}

function ArrowUpIcon() {
  return (
    <KeyboardArrowUpIcon
      aria-hidden="true"
      className="size-[var(--bh-input-stepper-icon-size)]"
      focusable="false"
    />
  )
}

function ArrowDownIcon() {
  return (
    <KeyboardArrowDownIcon
      aria-hidden="true"
      className="size-[var(--bh-input-stepper-icon-size)]"
      focusable="false"
    />
  )
}

function MinusIcon() {
  return (
    <RemoveIcon
      aria-hidden="true"
      className="size-[var(--bh-input-stepper-icon-size)]"
      focusable="false"
    />
  )
}

function PlusIcon() {
  return (
    <AddIcon
      aria-hidden="true"
      className="size-[var(--bh-input-stepper-icon-size)]"
      focusable="false"
    />
  )
}

function isQuantityKind(kind: InputKind) {
  return kind === "quantity" || kind === "quantity-2" || kind === "quantity-compact"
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
    "quantity-compact",
  ].includes(kind)
}

function resolveInputSize(
  density: ControlDensity | undefined,
  size: InputSize | undefined
): InputSize {
  if (density === "compact") return "sm"
  if (density === "default") return "md"
  if (density === "comfortable") return "lg"
  return size ?? "md"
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
