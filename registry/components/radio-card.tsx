import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import {
  ApartmentIcon,
  CreditCardIcon,
  PersonIcon,
} from "@/components/ui/icons"

import { useResolvedDirection, type Direction } from "@/hooks/use-direction"
import { useSoundChange } from "@/hooks/use-interaction-sound"
import { cn } from "@/lib/utils"

type RadioCardType =
  | "with-icon"
  | "icon-radio-right"
  | "payment"
  | "with-avatar"
  | "company-icon"
  | "icon-radio-left"
  | "radio-label"

type RadioCardState = "default" | "active" | "disabled"
type RadioCardDirection = Direction

/*
 * Selection, focus and disabled styles read the card's own native input
 * (`>input:checked`, `>input:disabled`), so an uncontrolled card, or one that
 * a sibling in the same `name` group unchecks, always shows its real state.
 * `state="active"` / `data-state="active"` only forces the selected look for
 * static previews.
 */
const radioCardSelectedStyles =
  "[--bh-radio-card-border:var(--bh-border-brand-strong)] [--bh-radio-card-border-width:var(--bh-radio-card-border-width-active)]"

const radioCardVariants = cva(
  [
    "group/radio-card relative inline-block w-[var(--bh-radio-card-width)] max-w-full shrink-0 cursor-pointer",
    "rounded-[var(--bh-radius-xl-10)] p-[var(--bh-space-3xl-16)]",
    "bg-[var(--bh-radio-card-bg)] text-start shadow-[var(--elevation-radio-card-current)]",
    // The selected line fades with the fill; the keyboard focus line does not.
    "transition-[background-color,outline-color] has-[>input:focus-visible]:transition-[background-color]",
    // The card line is an inset outline, not an inset box-shadow: browsers snap outlines to whole device pixels,
    // so the line is even all round at 125–175% screen scaling. The shadow keeps the surface and the focus halo.
    "outline-solid outline-[length:var(--bh-radio-card-border-width,var(--bh-border-width-default))] outline-offset-[calc(var(--bh-radio-card-border-width,var(--bh-border-width-default))*-1)] outline-[color:var(--bh-radio-card-border,var(--bh-border-default))]",
    "[--bh-radio-card-bg:var(--bh-bg-raised)]",
    "[--bh-radio-card-border:var(--bh-border-default)]",
    // Re-declared here: the :root copy resolves the border hooks at :root, so the
    // selected, focus and disabled borders set on the card would never apply.
    "[--elevation-radio-card:var(--elevation-radio-card-surface)]",
    "[--elevation-radio-card-current:var(--elevation-radio-card)]",
    "not-has-[>input:disabled]:hover:[--bh-radio-card-bg:var(--bh-bg-raised-hover)]",
    "has-[>input:checked]:[--bh-radio-card-border:var(--bh-border-brand-strong)]",
    "has-[>input:checked]:[--bh-radio-card-border-width:var(--bh-radio-card-border-width-active)]",
    "has-[>input:focus-visible]:[--bh-radio-card-border:var(--bh-border-brand-strong)]",
    "has-[>input:focus-visible]:[--elevation-radio-card-current:var(--elevation-radio-card),var(--elevation-component-focus-ring)]",
    "has-[>input:disabled]:cursor-not-allowed",
    "has-[>input:disabled]:[--bh-radio-card-border:var(--bh-border-disabled)]",
    "has-[>input:disabled]:[--elevation-radio-card-current:none] has-[>input:disabled]:outline-[length:var(--bh-border-width-default)] has-[>input:disabled]:outline-offset-[calc(var(--bh-border-width-default)*-1)]",
  ],
  {
    variants: {
      state: {
        default: "",
        active: radioCardSelectedStyles,
        disabled:
          "cursor-not-allowed [--bh-radio-card-border:var(--bh-border-disabled)] [--elevation-radio-card-current:none] outline-[length:var(--bh-border-width-default)] outline-offset-[calc(var(--bh-border-width-default)*-1)]",
      },
    },
    defaultVariants: {
      state: "default",
    },
  }
)

type RadioCardProps = Omit<
  React.ComponentProps<"label">,
  "children" | "label"
> &
  VariantProps<typeof radioCardVariants> & {
    type?: RadioCardType
    direction?: RadioCardDirection
    checked?: boolean
    disabled?: boolean
    label?: React.ReactNode
    description?: React.ReactNode
    supportLabel?: React.ReactNode
    supportDescription?: React.ReactNode
    showDescription?: boolean
    showSupportItems?: boolean
    showSupportDescription?: boolean
    icon?: React.ReactNode
    media?: React.ReactNode
    inputProps?: Omit<React.ComponentProps<"input">, "type">
  }

const RadioCard = React.forwardRef<HTMLLabelElement, RadioCardProps>(
  function RadioCard(
    {
      className,
      type = "with-icon",
      state = "default",
      direction,
      dir,
      checked,
      disabled,
      label,
      description,
      supportLabel,
      supportDescription,
      showDescription = true,
      showSupportItems = true,
      showSupportDescription = true,
      icon,
      media,
      inputProps,
      ...props
    },
    forwardedRef
  ) {
    const directionBoundaryRef = React.useRef<HTMLLabelElement | null>(null)
    const explicitDirection =
      direction ?? (dir === "ltr" || dir === "rtl" ? dir : undefined)
    const resolvedDirection = useResolvedDirection(
      explicitDirection,
      directionBoundaryRef
    )
    const setDirectionBoundaryRef = React.useCallback(
      (node: HTMLLabelElement | null) => {
        directionBoundaryRef.current = node

        if (typeof forwardedRef === "function") {
          forwardedRef(node)
        } else if (forwardedRef) {
          forwardedRef.current = node
        }
      },
      [forwardedRef]
    )
    const hasControlledChecked =
      checked !== undefined || inputProps?.checked !== undefined
    const controlledChecked = checked ?? inputProps?.checked
    const inputReadOnly =
      inputProps?.readOnly ??
      (hasControlledChecked && inputProps?.onChange === undefined
        ? true
        : undefined)
    const change = useSoundChange(inputProps?.onChange, (event) =>
      event.currentTarget.checked && !inputReadOnly ? "select" : undefined
    )
    const isDisabled = disabled ?? inputProps?.disabled ?? state === "disabled"
    // Only known-for-sure states go on data-state. An uncontrolled card's
    // selection lives in the DOM (defaultChecked can be unchecked by a sibling
    // in the same group), so CSS reads `:checked` for it instead.
    const visualState: RadioCardState = isDisabled
      ? "disabled"
      : controlledChecked || state === "active"
        ? "active"
        : "default"

    return (
      <label
        data-slot="radio-card"
        data-state={visualState}
        data-type={type}
        {...props}
        ref={setDirectionBoundaryRef}
        data-direction={resolvedDirection}
        dir={resolvedDirection}
        className={cn(radioCardVariants({ state: visualState }), className)}
      >
        <input
          aria-label={typeof label === "string" ? label : undefined}
          {...inputProps}
          onChange={change}
          checked={hasControlledChecked ? controlledChecked : undefined}
          className={cn("sr-only", inputProps?.className)}
          data-slot="radio-card-input"
          defaultChecked={
            hasControlledChecked ? undefined : inputProps?.defaultChecked
          }
          disabled={isDisabled}
          readOnly={inputReadOnly}
          type="radio"
        />
        <span
          data-slot="radio-card-layout"
          className={cn(
            "flex min-w-0 gap-[var(--bh-space-lg-10)]",
            type === "radio-label" ? "items-center" : "items-start"
          )}
        >
          {renderRadioCardContent({
            type,
            disabled: isDisabled,
            label,
            description,
            supportLabel,
            supportDescription,
            showDescription,
            showSupportItems,
            showSupportDescription,
            icon,
            media,
          })}
        </span>
      </label>
    )
  }
)

/*
 * Children are always written in reading order. The card carries `dir`, so
 * flexbox mirrors every type for RTL on its own; no per-direction reordering.
 */
function renderRadioCardContent({
  type,
  disabled,
  label,
  description,
  supportLabel,
  supportDescription,
  showDescription,
  showSupportItems,
  showSupportDescription,
  icon,
  media,
}: {
  type: RadioCardType
  disabled: boolean
  label?: React.ReactNode
  description?: React.ReactNode
  supportLabel?: React.ReactNode
  supportDescription?: React.ReactNode
  showDescription: boolean
  showSupportItems: boolean
  showSupportDescription: boolean
  icon?: React.ReactNode
  media?: React.ReactNode
}) {
  const radio = <RadioCardIndicator />

  if (type === "radio-label") {
    return (
      <>
        {radio}
        <RadioCardLabelText label={label} disabled={disabled} />
      </>
    )
  }

  if (type === "icon-radio-right" || type === "icon-radio-left") {
    const text = (
      <RadioCardText
        description={description}
        disabled={disabled}
        gap="xxs"
        label={label}
        showDescription={showDescription}
      />
    )

    if (type === "icon-radio-right") {
      return (
        <>
          {text}
          {radio}
        </>
      )
    }

    return (
      <>
        {radio}
        {text}
        {showSupportItems &&
        (hasRenderableContent(supportLabel) ||
          hasRenderableContent(supportDescription)) ? (
          <RadioCardSupportText
            disabled={disabled}
            label={supportLabel}
            description={supportDescription}
            showDescription={showSupportDescription}
          />
        ) : null}
      </>
    )
  }

  return (
    <>
      <span
        data-slot="radio-card-content"
        className={cn(
          "flex min-w-0 flex-1 gap-[var(--bh-space-lg-10)]",
          type === "with-avatar" || type === "company-icon"
            ? "items-center"
            : "items-start"
        )}
      >
        <RadioCardMedia
          type={type}
          disabled={disabled}
          icon={icon}
          media={media}
        />
        <RadioCardText
          description={description}
          disabled={disabled}
          gap="xs"
          label={label}
          showDescription={showDescription}
        />
      </span>
      {radio}
    </>
  )
}

function RadioCardText({
  label,
  description,
  showDescription,
  disabled,
  gap,
}: {
  label?: React.ReactNode
  description?: React.ReactNode
  showDescription: boolean
  disabled: boolean
  gap: "xxs" | "xs"
}) {
  if (!hasRenderableContent(label)) return null

  return (
    <span
      data-slot="radio-card-text"
      className={cn(
        "flex min-w-0 flex-1 flex-col items-start text-start",
        gap === "xxs"
          ? "gap-[var(--bh-space-xxs-2)]"
          : "gap-[var(--bh-space-xs-4)]"
      )}
    >
      <span
        data-slot="radio-card-label"
        className={cn(radioCardLabelClass, disabled && radioCardDisabledClass)}
      >
        {label}
      </span>
      {showDescription && hasRenderableContent(description) ? (
        <span
          data-slot="radio-card-description"
          className={cn(
            radioCardDescriptionClass,
            disabled && radioCardDisabledClass
          )}
        >
          {description}
        </span>
      ) : null}
    </span>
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

function RadioCardSupportText({
  label,
  description,
  showDescription,
  disabled,
}: {
  label?: React.ReactNode
  description?: React.ReactNode
  showDescription: boolean
  disabled: boolean
}) {
  return (
    <span
      data-slot="radio-card-support"
      // Capped at half the row so a long support line wraps instead of
      // squeezing the main label into a narrow column.
      className="flex min-w-0 max-w-[50%] shrink-0 flex-col items-end gap-[var(--bh-space-xxs-2)] text-end"
    >
      {hasRenderableContent(label) ? (
        <span
          data-slot="radio-card-support-label"
          className={cn(radioCardLabelClass, disabled && radioCardDisabledClass)}
        >
          {label}
        </span>
      ) : null}
      {showDescription && hasRenderableContent(description) ? (
        <span
          data-slot="radio-card-support-description"
          className={cn(
            radioCardDescriptionClass,
            disabled && radioCardDisabledClass
          )}
        >
          {description}
        </span>
      ) : null}
    </span>
  )
}

function RadioCardLabelText({
  label,
  disabled,
}: {
  label?: React.ReactNode
  disabled: boolean
}) {
  return (
    <span
      data-slot="radio-card-label"
      className={cn(
        radioCardLabelClass,
        "min-w-0 flex-1 text-start",
        disabled && radioCardDisabledClass
      )}
    >
      {label}
    </span>
  )
}

/*
 * The dot reads the card's input through the card group, matching the
 * standalone Radio: brand ring around a white dot when checked, disabled fill
 * and dot when the input is disabled. Like Radio, the dot is the control's own
 * background inside an inset ring, not a separate centred element, so it stays
 * concentric at fractional zoom levels (125%, 150%, 175%).
 */
function RadioCardIndicator() {
  return (
    <span
      aria-hidden="true"
      data-slot="radio-card-indicator"
      className="flex size-[var(--bh-space-4xl-20)] shrink-0 items-center justify-center"
    >
      <span
        data-slot="radio-card-control"
        className={cn(
          "flex size-[var(--bh-space-3xl-16)] items-center justify-center rounded-[var(--bh-radius-full)] bg-[var(--bh-bg-raised)] shadow-[var(--elevation-radio-control)] transition-[background-color,box-shadow,outline-color] duration-[var(--bh-duration-press)]",
          // The dot closes in when it is chosen and leaves faster.
          "group-has-[>input:checked]/radio-card:duration-[var(--bh-duration-default)] group-has-[>input:checked]/radio-card:ease-[var(--bh-easing-emphasized)] group-data-[state=active]/radio-card:duration-[var(--bh-duration-default)] group-data-[state=active]/radio-card:ease-[var(--bh-easing-emphasized)]",
          // 1px circle as an inset outline (snapped to whole device pixels); the dot stays a box-shadow ring.
          "outline-solid outline-[length:var(--bh-border-width-default)] outline-offset-[calc(var(--bh-border-width-default)*-1)] outline-[color:var(--bh-radio-control-border,var(--bh-border-input))]",
          "[--bh-radio-control-border:var(--bh-border-input)] [--bh-radio-control-fill:transparent] [--bh-radio-control-fill-width:0px]",
          "[--elevation-radio-control:var(--elevation-component-default),inset_0px_0px_0px_var(--bh-radio-control-fill-width)_var(--bh-radio-control-fill)]",
          "group-has-[>input:checked]/radio-card:bg-[var(--bh-bg-default)] group-has-[>input:checked]/radio-card:[--bh-radio-control-border:transparent] group-has-[>input:checked]/radio-card:[--bh-radio-control-fill:var(--bh-interactive-radiobutton-default)] group-has-[>input:checked]/radio-card:[--bh-radio-control-fill-width:calc((var(--bh-space-3xl-16)_-_var(--bh-space-sm-6))/2)]",
          "group-data-[state=active]/radio-card:bg-[var(--bh-bg-default)] group-data-[state=active]/radio-card:[--bh-radio-control-border:transparent] group-data-[state=active]/radio-card:[--bh-radio-control-fill:var(--bh-interactive-radiobutton-default)] group-data-[state=active]/radio-card:[--bh-radio-control-fill-width:calc((var(--bh-space-3xl-16)_-_var(--bh-space-sm-6))/2)]",
          "group-has-[>input:disabled]/radio-card:outline-[color:var(--bh-border-disabled)] group-has-[>input:disabled]/radio-card:shadow-[inset_0px_0px_0px_var(--bh-radio-control-fill-width)_var(--bh-bg-disabled)]",
          "group-has-[>input:checked:disabled]/radio-card:bg-[var(--bh-content-disabled)]"
        )}
      />
    </span>
  )
}

function RadioCardMedia({
  type,
  disabled,
  icon,
  media,
}: {
  type: RadioCardType
  disabled: boolean
  icon?: React.ReactNode
  media?: React.ReactNode
}) {
  if (media) {
    return (
      <span
        data-slot="radio-card-media"
        className={cn(
          "shrink-0",
          (type === "with-avatar" || type === "company-icon") &&
            disabled &&
            "opacity-[var(--bh-opacity-disabled-media)]"
        )}
      >
        {media}
      </span>
    )
  }

  if (type === "payment") return <RadioCardPaymentIcon />
  if (type === "with-avatar") return <RadioCardAvatarPlaceholder disabled={disabled} />
  if (type === "company-icon") return <RadioCardCompanyIcon disabled={disabled} />

  return (
    <span
      data-slot="radio-card-icon"
      className={cn(
        "flex size-[var(--bh-icon-slot-size-default)] shrink-0 items-center justify-center text-[var(--bh-content-subtle)] [&_svg]:size-[var(--bh-icon-size-default)]",
        disabled && "text-[var(--bh-content-disabled)]"
      )}
    >
      {icon ?? <RadioCardUserIcon />}
    </span>
  )
}

function RadioCardUserIcon() {
  return (
    <PersonIcon
      aria-hidden="true"
    />
  )
}

function RadioCardPaymentIcon() {
  return (
    <span
      data-slot="radio-card-payment-icon"
      className="flex h-[var(--bh-radio-card-payment-height)] w-[var(--bh-radio-card-payment-width)] shrink-0 items-center justify-center rounded-[var(--bh-radius-md-6)] bg-[var(--bh-bg-always-white)] text-[var(--bh-radio-card-payment-logo-color)] outline-solid outline-[length:var(--bh-border-width-default)] outline-offset-[calc(var(--bh-border-width-default)*-1)] outline-[color:var(--bh-border-subtle)]"
    >
      <CreditCardIcon
        aria-hidden="true"
        className="h-[var(--bh-radio-card-payment-logo-height)] w-[var(--bh-radio-card-payment-logo-width)]"
      />
    </span>
  )
}

function RadioCardAvatarPlaceholder({ disabled }: { disabled: boolean }) {
  return (
    <span
      data-slot="radio-card-avatar"
      className={cn(
        "flex size-[var(--bh-space-7xl-40)] shrink-0 items-center justify-center overflow-hidden rounded-[var(--bh-radius-full)] bg-[var(--bh-bg-neutral-subtle)] outline-solid outline-[length:var(--bh-border-width-default)] outline-offset-[calc(var(--bh-border-width-default)*-1)] outline-[color:var(--bh-border-subtle)]",
        disabled && "opacity-[var(--bh-opacity-disabled-media)]"
      )}
    >
      <span className="size-full bg-[linear-gradient(135deg,var(--bh-bg-accent-blue-soft),var(--bh-bg-accent-purple-soft))]" />
    </span>
  )
}

function RadioCardCompanyIcon({ disabled }: { disabled: boolean }) {
  return (
    <span
      data-slot="radio-card-company-icon"
      className={cn(
        "flex size-[var(--bh-space-7xl-40)] shrink-0 items-center justify-center overflow-hidden",
        disabled && "opacity-[var(--bh-opacity-disabled-media)]"
      )}
    >
      <ApartmentIcon
        aria-hidden="true"
        className="size-[var(--bh-space-5xl-24)] text-[var(--bh-radio-card-company-mark-color)]"
      />
    </span>
  )
}

const radioCardLabelClass =
  "block min-w-0 break-words text-[length:var(--bh-text-body-sm-medium-font-size)] font-[var(--bh-text-body-sm-medium-font-weight)] leading-[var(--bh-text-body-sm-medium-line-height)] tracking-[var(--bh-text-body-sm-medium-letter-spacing)] text-[var(--bh-content-default)]"

const radioCardDescriptionClass =
  "block min-w-0 break-words text-[length:var(--bh-text-body-sm-regular-font-size)] font-[var(--bh-text-body-sm-regular-font-weight)] leading-[var(--bh-text-body-sm-regular-line-height)] tracking-[var(--bh-text-body-sm-regular-letter-spacing)] text-[var(--bh-content-subtle)]"

const radioCardDisabledClass = "text-[var(--bh-content-disabled)]"

export {
  RadioCard,
  radioCardVariants,
  type RadioCardDirection,
  type RadioCardProps,
  type RadioCardState,
  type RadioCardType,
}
