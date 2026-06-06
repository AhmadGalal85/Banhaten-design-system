"use client"

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

type SelectSize = "lg" | "md"
type SelectVisualState = "default" | "filled" | "focused" | "error" | "disabled"
type SelectVariant = "default" | "soft"
type SelectItemType =
  | "default"
  | "icon"
  | "avatar"
  | "flag"
  | "company"
  | "payment"
  | "dot"
type SelectItemState = "default" | "hover" | "disabled"
type SelectSelectionType = "default" | "checkbox"
type SelectStatusTone =
  | "success"
  | "warning"
  | "danger"
  | "info"
  | "brand"
  | "neutral"

const selectRoot = cva(
  "relative grid w-[var(--bh-select-width)] max-w-full gap-[var(--bh-select-field-gap)]"
)

const selectTrigger = cva(
  [
    "group/select-trigger relative flex w-full items-center gap-[var(--bh-select-trigger-gap)] rounded-[var(--bh-select-trigger-radius)] border border-solid border-transparent",
    "px-[var(--bh-select-trigger-padding-x)] text-start outline-none",
    "transition-[background-color,border-color,box-shadow]",
    "[--bh-select-trigger-border-current:var(--bh-select-trigger-border)] [--shadow-select-trigger:inset_0px_0px_0px_1px_var(--bh-select-trigger-border-current,var(--bh-select-trigger-border)),var(--shadow-component-default)]",
    "focus-visible:border-[var(--bh-select-trigger-border-focus)] focus-visible:shadow-[var(--shadow-select-focus-ring)]",
    "aria-invalid:border-transparent aria-invalid:[--bh-select-trigger-border-current:var(--bh-select-trigger-border-error)]",
    "disabled:pointer-events-none disabled:border-[var(--bh-select-trigger-border-disabled)] disabled:bg-[var(--bh-select-trigger-bg-disabled)] disabled:shadow-none",
    "[&_svg]:pointer-events-none [&_svg]:shrink-0",
  ],
  {
    variants: {
      size: {
        lg: "py-[var(--bh-select-trigger-padding-y-lg)]",
        md: "py-[var(--bh-select-trigger-padding-y-md)]",
      },
      variant: {
        default:
          "bg-[var(--bh-select-trigger-bg)] shadow-[var(--shadow-select-trigger)]",
        soft:
          "border-transparent bg-[var(--bh-select-trigger-bg-soft)] shadow-none",
      },
      state: {
        default: "",
        filled: "",
        focused:
          "border-[var(--bh-select-trigger-border-focus)] shadow-[var(--shadow-select-focus-ring)]",
        error:
          "[--bh-select-trigger-border-current:var(--bh-select-trigger-border-error)] shadow-[var(--shadow-select-trigger)] focus-visible:border-[var(--bh-select-trigger-border-error)] focus-visible:shadow-[var(--shadow-select-danger-focus-ring)]",
        disabled:
          "pointer-events-none border-[var(--bh-select-trigger-border-disabled)] bg-[var(--bh-select-trigger-bg-disabled)] shadow-none",
      },
    },
    defaultVariants: {
      size: "lg",
      variant: "default",
      state: "default",
    },
  }
)

const selectMenu = cva(
  [
    "w-[var(--bh-select-menu-width)] max-w-full overflow-hidden rounded-[var(--bh-select-menu-radius)]",
    "border border-transparent bg-[var(--bh-select-menu-bg)] py-[var(--bh-select-menu-padding-y)]",
    "shadow-[var(--shadow-select-menu)]",
  ].join(" ")
)

const selectMenuList = cva(
  "flex w-full flex-col gap-[var(--bh-select-menu-list-gap)]"
)

const selectMenuItem = cva(
  [
    "group/select-menu-item relative flex min-h-[var(--bh-select-item-min-height)] w-full items-center bg-transparent",
    "px-[var(--bh-select-item-padding-x)] text-start outline-none",
    "disabled:pointer-events-none data-[disabled=true]:pointer-events-none",
    "focus-visible:[&>[data-slot=select-menu-item-content]]:bg-[var(--bh-select-item-hover-bg)]",
  ],
  {
    variants: {
      state: {
        default: "",
        hover:
          "[&>[data-slot=select-menu-item-content]]:bg-[var(--bh-select-item-hover-bg)]",
        disabled: "",
      },
    },
    defaultVariants: {
      state: "default",
    },
  }
)

const selectMenuItemContent = cva(
  [
    "relative flex min-w-0 flex-1 items-center gap-[var(--bh-select-item-gap)] rounded-[var(--bh-select-item-radius)]",
    "p-[var(--bh-select-item-content-padding)] transition-colors",
    "group-hover/select-menu-item:bg-[var(--bh-select-item-hover-bg)] group-data-[disabled=true]/select-menu-item:bg-transparent",
  ],
  {
    variants: {
      selected: {
        true: "pe-[var(--bh-select-item-selected-padding-end)]",
        false: "",
      },
    },
    defaultVariants: {
      selected: false,
    },
  }
)

const selectStatusDot = cva(
  "block size-[var(--bh-select-status-dot-size)] rounded-[var(--bh-radius-full)]",
  {
    variants: {
      tone: {
        success: "bg-[var(--bh-bg-success-default)]",
        warning: "bg-[var(--bh-bg-warning-default)]",
        danger: "bg-[var(--bh-bg-danger-default)]",
        info: "bg-[var(--bh-bg-info-default)]",
        brand: "bg-[var(--bh-bg-brand-default)]",
        neutral: "bg-[var(--bh-bg-neutral-default)]",
      },
    },
    defaultVariants: {
      tone: "success",
    },
  }
)

const labelByDirection = {
  ltr: "Label",
  rtl: "\u0645\u0644\u0635\u0642",
}

const helperByDirection = {
  ltr: "This is a hint text",
  rtl: "\u0647\u0630\u0647 \u0646\u0635 \u062a\u0644\u0645\u064a\u062d.",
}

const errorByDirection = {
  ltr: "Error message",
  rtl: "\u0631\u0633\u0627\u0644\u0629 \u062e\u0637\u0623",
}

const optionalByDirection = {
  ltr: "(Optional)",
  rtl: "(\u062e\u064a\u0627\u0631\u064a)",
}

const placeholderByDirection = {
  ltr: "Select User",
  rtl: "\u0627\u062e\u062a\u0631 \u0645\u0633\u062a\u062e\u062f\u0645",
}

const filledByDirection = {
  ltr: "Username",
  rtl: "\u0627\u0633\u0645 \u0627\u0644\u0645\u0633\u062a\u062e\u062f\u0645",
}

type SelectProps = Omit<React.ComponentProps<"div">, "children" | "dir"> & {
  children?: React.ReactNode
  dir?: "ltr" | "rtl" | "auto"
  errorMessage?: React.ReactNode
  expandIcon?: React.ReactNode | false
  hasHelperIcon?: boolean
  hasHelperText?: boolean
  hasInformationIcon?: boolean
  hasLabel?: boolean
  hasLeadingIcon?: boolean
  hasTrailingIcon?: boolean
  helperText?: React.ReactNode
  isOptional?: boolean
  isRequired?: boolean
  label?: React.ReactNode
  leadingIcon?: React.ReactNode
  onTriggerClick?: React.MouseEventHandler<HTMLButtonElement>
  open?: boolean
  optionalText?: React.ReactNode
  placeholder?: React.ReactNode
  rtl?: boolean
  rtlErrorMessage?: React.ReactNode
  rtlHelperText?: React.ReactNode
  rtlLabel?: React.ReactNode
  rtlOptionalText?: React.ReactNode
  rtlPlaceholder?: React.ReactNode
  rtlValue?: React.ReactNode
  size?: SelectSize
  state?: SelectVisualState
  triggerClassName?: string
  triggerId?: string
  triggerProps?: Omit<
    SelectTriggerProps,
    | "children"
    | "className"
    | "expandIcon"
    | "leadingIcon"
    | "placeholder"
    | "size"
    | "state"
    | "trailingIcon"
    | "value"
    | "variant"
  >
  trailingIcon?: React.ReactNode
  value?: React.ReactNode
  variant?: SelectVariant
}

function Select({
  children,
  className,
  dir,
  errorMessage = errorByDirection.ltr,
  expandIcon,
  hasHelperIcon = false,
  hasHelperText = true,
  hasInformationIcon = false,
  hasLabel = true,
  hasLeadingIcon = true,
  hasTrailingIcon = true,
  helperText = helperByDirection.ltr,
  isOptional = false,
  isRequired = false,
  label = labelByDirection.ltr,
  leadingIcon,
  onTriggerClick,
  open,
  optionalText = optionalByDirection.ltr,
  placeholder = placeholderByDirection.ltr,
  rtl = false,
  rtlErrorMessage = errorByDirection.rtl,
  rtlHelperText = helperByDirection.rtl,
  rtlLabel = labelByDirection.rtl,
  rtlOptionalText = optionalByDirection.rtl,
  rtlPlaceholder = placeholderByDirection.rtl,
  rtlValue = filledByDirection.rtl,
  size = "lg",
  state = "default",
  triggerClassName,
  triggerId,
  triggerProps,
  trailingIcon,
  value,
  variant = "default",
  ...props
}: SelectProps) {
  const generatedId = React.useId()
  const resolvedDir = rtl ? "rtl" : dir
  const isRtl = resolvedDir === "rtl"
  const triggerVisualState = triggerProps?.disabled ? "disabled" : state
  const isError = triggerVisualState === "error"
  const selectedValue =
    value ?? (triggerVisualState === "filled" ? (isRtl ? rtlValue : filledByDirection.ltr) : undefined)
  const selectedPlaceholder = isRtl ? rtlPlaceholder : placeholder
  const selectedLabel = isRtl ? rtlLabel : label
  const selectedOptional = isRtl ? rtlOptionalText : optionalText
  const selectedHelper = isError
    ? isRtl
      ? rtlErrorMessage
      : errorMessage
    : isRtl
      ? rtlHelperText
      : helperText
  const shouldRenderMenu = open ?? (triggerVisualState === "focused" && Boolean(children))
  const selectId = triggerId || generatedId
  const helperId = `${selectId}-helper`

  return (
    <SelectRoot
      data-state={triggerVisualState}
      data-variant={variant}
      dir={resolvedDir}
      className={className}
      {...props}
    >
      {hasLabel ? (
        <SelectLabel
          hasInformationIcon={hasInformationIcon}
          htmlFor={selectId}
          isOptional={isOptional}
          isRequired={isRequired}
          optionalText={selectedOptional}
        >
          {selectedLabel}
        </SelectLabel>
      ) : null}

      <div data-slot="select-control" className="relative w-full">
        <SelectTrigger
          aria-describedby={hasHelperText ? helperId : undefined}
          aria-expanded={shouldRenderMenu || undefined}
          aria-haspopup="listbox"
          aria-invalid={isError || undefined}
          expandIcon={expandIcon}
          id={selectId}
          leadingIcon={hasLeadingIcon ? leadingIcon : false}
          onClick={onTriggerClick}
          placeholder={selectedPlaceholder}
          size={size}
          state={triggerVisualState}
          trailingIcon={hasTrailingIcon ? trailingIcon : false}
          value={selectedValue}
          variant={variant}
          className={triggerClassName}
          {...triggerProps}
        />

        {shouldRenderMenu ? (
          <SelectMenu className="absolute start-0 top-[calc(100%+var(--bh-select-menu-offset))] z-20 w-full">
            {children}
          </SelectMenu>
        ) : null}
      </div>

      {hasHelperText ? (
        <SelectHelperText
          hasIcon={hasHelperIcon}
          id={helperId}
          type={isError ? "error" : "default"}
        >
          {selectedHelper}
        </SelectHelperText>
      ) : null}
    </SelectRoot>
  )
}

type SelectRootProps = React.ComponentProps<"div">

function SelectRoot({ className, ...props }: SelectRootProps) {
  return (
    <div
      data-slot="select-root"
      className={cn(selectRoot(), className)}
      {...props}
    />
  )
}

type SelectLabelProps = React.ComponentProps<"label"> & {
  hasInformationIcon?: boolean
  isOptional?: boolean
  isRequired?: boolean
  optionalText?: React.ReactNode
}

function SelectLabel({
  children,
  className,
  hasInformationIcon = false,
  isOptional = false,
  isRequired = false,
  optionalText = optionalByDirection.ltr,
  ...props
}: SelectLabelProps) {
  return (
    <label
      data-slot="select-label"
      className={cn(
        "flex w-full items-center gap-[var(--bh-select-label-gap)] text-start",
        className
      )}
      {...props}
    >
      <span
        data-slot="select-label-text"
        dir="auto"
        className="min-w-0 shrink-0 whitespace-nowrap text-[length:var(--bh-text-body-sm-medium-font-size)] font-[var(--bh-text-body-sm-medium-font-weight)] leading-[var(--bh-text-body-sm-medium-line-height)] tracking-[var(--bh-text-body-sm-medium-letter-spacing)] text-[var(--bh-content-default)] rtl:text-[length:var(--bh-text-body-xs-medium-font-size)] rtl:font-[var(--bh-text-body-xs-medium-font-weight)] rtl:leading-[var(--bh-text-body-xs-medium-line-height)] rtl:tracking-[var(--bh-text-body-xs-medium-letter-spacing)]"
      >
        {children}
      </span>
      {isRequired ? (
        <span
          aria-hidden="true"
          data-slot="select-label-required"
          className="shrink-0 whitespace-nowrap text-[length:var(--bh-text-body-xs-regular-font-size)] font-[var(--bh-text-body-xs-regular-font-weight)] leading-[var(--bh-text-body-xs-regular-line-height)] tracking-[var(--bh-text-body-xs-regular-letter-spacing)] text-[var(--bh-content-danger-default)]"
        >
          *
        </span>
      ) : null}
      {isOptional ? (
        <span
          data-slot="select-label-optional"
          dir="auto"
          className="min-w-0 shrink-0 whitespace-nowrap text-[length:var(--bh-text-body-xs-regular-font-size)] font-[var(--bh-text-body-xs-regular-font-weight)] leading-[var(--bh-text-body-xs-regular-line-height)] tracking-[var(--bh-text-body-xs-regular-letter-spacing)] text-[var(--bh-content-subtle)]"
        >
          {optionalText}
        </span>
      ) : null}
      {hasInformationIcon ? (
        <SelectIcon
          name="info"
          className="text-[var(--bh-select-trigger-icon-color)]"
        />
      ) : null}
    </label>
  )
}

type SelectHelperTextProps = React.ComponentProps<"p"> & {
  hasIcon?: boolean
  type?: "default" | "error"
}

function SelectHelperText({
  children,
  className,
  hasIcon = false,
  type = "default",
  ...props
}: SelectHelperTextProps) {
  const isError = type === "error"

  return (
    <p
      data-slot="select-helper-text"
      data-type={type}
      className={cn(
        "flex w-full items-center gap-[var(--bh-select-label-gap)] text-start text-[length:var(--bh-text-body-xs-regular-font-size)] font-[var(--bh-text-body-xs-regular-font-weight)] leading-[var(--bh-text-body-xs-regular-line-height)] tracking-[var(--bh-text-body-xs-regular-letter-spacing)]",
        isError
          ? "text-[var(--bh-content-danger-default)]"
          : "text-[var(--bh-content-subtle)]",
        className
      )}
      {...props}
    >
      {hasIcon ? (
        <SelectIcon
          name={isError ? "error" : "info"}
          className={
            isError
              ? "text-[var(--bh-content-danger-default)]"
              : "text-[var(--bh-select-trigger-icon-color)]"
          }
        />
      ) : null}
      <span data-slot="select-helper-label" dir="auto" className="min-w-0 flex-1">
        {children}
      </span>
    </p>
  )
}

type SelectTriggerProps = Omit<
  React.ComponentProps<"button">,
  "children" | "value"
> &
  VariantProps<typeof selectTrigger> & {
    expandIcon?: React.ReactNode | false
    leadingIcon?: React.ReactNode | false
    placeholder?: React.ReactNode
    trailingIcon?: React.ReactNode | false
    value?: React.ReactNode
  }

const SelectTrigger = React.forwardRef<HTMLButtonElement, SelectTriggerProps>(
  (
    {
      className,
      disabled,
      expandIcon,
      leadingIcon,
      placeholder = placeholderByDirection.ltr,
      size = "lg",
      state,
      trailingIcon,
      type = "button",
      value,
      variant = "default",
      ...props
    },
    ref
  ) => {
    const hasValue = value !== undefined && value !== null && value !== ""
    const visualState = disabled ? "disabled" : state ?? (hasValue ? "filled" : "default")
    const isDisabled = visualState === "disabled"

    return (
      <button
        data-size={size}
        data-slot="select-trigger"
        data-state={visualState}
        data-variant={variant}
        disabled={isDisabled}
        ref={ref}
        type={type}
        className={cn(
          selectTrigger({ size, state: visualState, variant }),
          className
        )}
        {...props}
      >
        <span
          data-slot="select-trigger-main"
          className="flex min-w-0 flex-1 items-center gap-[var(--bh-select-content-gap)]"
        >
          {leadingIcon !== false ? (
            <span
              data-slot="select-leading-icon"
              className="flex size-[var(--bh-select-icon-slot-size)] shrink-0 items-center justify-center text-[var(--bh-select-trigger-icon-color)] group-data-[state=disabled]/select-trigger:text-[var(--bh-content-disabled)] [&_svg:not([class*='size-'])]:size-[var(--bh-select-icon-size)]"
            >
              {leadingIcon ?? <SelectIcon name="user" />}
            </span>
          ) : null}

          <span
            data-slot="select-value-wrap"
            className="flex min-w-0 flex-1 items-center ps-[var(--bh-select-value-padding-inline)]"
          >
            <span
              data-slot="select-value"
              dir="auto"
              className={cn(
                "min-w-0 flex-1 truncate text-start text-[length:var(--bh-text-body-md-regular-font-size)] font-[var(--bh-text-body-md-regular-font-weight)] leading-[var(--bh-text-body-md-regular-line-height)] tracking-[var(--bh-text-body-md-regular-letter-spacing)]",
                hasValue || visualState === "filled"
                  ? "text-[var(--bh-content-default)]"
                  : "text-[var(--bh-content-subtle)]",
                isDisabled && "text-[var(--bh-content-disabled)]"
              )}
            >
              {hasValue ? value : placeholder}
            </span>
          </span>
        </span>

        {trailingIcon !== false ? (
          <span
            data-slot="select-trailing-icon"
            className="flex size-[var(--bh-select-icon-slot-size)] shrink-0 items-center justify-center text-[var(--bh-select-trigger-icon-color)] group-data-[state=disabled]/select-trigger:text-[var(--bh-content-disabled)] [&_svg:not([class*='size-'])]:size-[var(--bh-select-icon-size)]"
          >
            {trailingIcon ?? <SelectIcon name="info" />}
          </span>
        ) : null}

        {expandIcon !== false ? (
          <span
            data-slot="select-expand-icon"
            className="flex size-[var(--bh-select-icon-slot-size)] shrink-0 items-center justify-center text-[var(--bh-select-trigger-icon-color)] group-data-[state=disabled]/select-trigger:text-[var(--bh-content-disabled)] [&_svg:not([class*='size-'])]:size-[var(--bh-select-icon-size)]"
          >
            {expandIcon ?? <SelectIcon name="chevron-down" />}
          </span>
        ) : null}
      </button>
    )
  }
)
SelectTrigger.displayName = "SelectTrigger"

type SelectMenuProps = React.ComponentProps<"div">

function SelectMenu({ children, className, ...props }: SelectMenuProps) {
  return (
    <div
      data-slot="select-menu"
      role={props.role || "listbox"}
      className={cn(selectMenu(), className)}
      {...props}
    >
      <div data-slot="select-menu-list" className={selectMenuList()}>
        {children}
      </div>
    </div>
  )
}

type SelectMenuItemProps = Omit<
  React.ComponentProps<"button">,
  "children" | "type"
> & {
  addonText?: React.ReactNode
  children?: React.ReactNode
  itemType?: SelectItemType
  label?: React.ReactNode
  media?: React.ReactNode | false
  selected?: boolean
  selectionType?: SelectSelectionType
  state?: SelectItemState
  type?: "button" | "submit" | "reset"
}

function SelectMenuItem({
  addonText,
  children,
  className,
  disabled,
  itemType = "default",
  label,
  media,
  role,
  selected = false,
  selectionType = "default",
  state = "default",
  type = "button",
  ...props
}: SelectMenuItemProps) {
  const isDisabled = disabled || state === "disabled"
  const itemState = isDisabled ? "disabled" : state
  const selectedWithEndCheck = selected && selectionType === "default"
  const resolvedRole =
    role || (selectionType === "checkbox" ? "menuitemcheckbox" : "option")
  const selectedMedia =
    media === false ? null : media ?? getDefaultSelectItemMedia(itemType)
  const content = label ?? children

  return (
    <button
      aria-checked={
        selectionType === "checkbox" ? Boolean(selected) : undefined
      }
      aria-selected={
        selectionType === "default" ? Boolean(selected) : undefined
      }
      data-disabled={isDisabled ? "true" : undefined}
      data-item-type={itemType}
      data-selected={selected ? "true" : "false"}
      data-selection-type={selectionType}
      data-slot="select-menu-item"
      data-state={itemState}
      disabled={isDisabled}
      role={resolvedRole}
      type={type}
      className={cn(selectMenuItem({ state: itemState }), className)}
      {...props}
    >
      <span
        data-slot="select-menu-item-content"
        className={selectMenuItemContent({
          selected: selectedWithEndCheck,
        })}
      >
        {selectionType === "checkbox" ? (
          <span
            data-slot="select-menu-item-checkbox-wrap"
            className="flex size-[var(--bh-select-icon-slot-size)] shrink-0 items-center justify-center"
          >
            <SelectCheckboxIndicator checked={selected} disabled={isDisabled} />
          </span>
        ) : null}

        {selectedMedia ? (
          <span
            data-slot="select-menu-item-media"
            className="flex shrink-0 items-center ps-[var(--bh-select-media-inset)] text-[var(--bh-content-subtle)] group-data-[disabled=true]/select-menu-item:text-[var(--bh-content-disabled)] group-data-[disabled=true]/select-menu-item:opacity-[var(--bh-opacity-60)] [&_svg:not([class*='size-'])]:size-[var(--bh-select-icon-slot-size)]"
          >
            {selectedMedia}
          </span>
        ) : null}

        <span
          data-slot="select-menu-item-value"
          className="flex min-w-0 items-center px-[var(--bh-select-item-value-padding-x)]"
        >
          <span
            data-slot="select-menu-item-label"
            dir="auto"
            className="min-w-0 truncate text-start text-[length:var(--bh-text-body-md-regular-font-size)] font-[var(--bh-text-body-md-regular-font-weight)] leading-[var(--bh-text-body-md-regular-line-height)] tracking-[var(--bh-text-body-md-regular-letter-spacing)] text-[var(--bh-content-default)] group-data-[disabled=true]/select-menu-item:text-[var(--bh-content-disabled)]"
          >
            {content}
          </span>
        </span>

        {addonText !== undefined && addonText !== null ? (
          <span
            data-slot="select-menu-item-addon"
            dir="auto"
            className="min-w-0 shrink-0 truncate text-start text-[length:var(--bh-text-body-2xs-regular-font-size)] font-[var(--bh-text-body-2xs-regular-font-weight)] leading-[var(--bh-text-body-2xs-regular-line-height)] tracking-[var(--bh-text-body-2xs-regular-letter-spacing)] text-[var(--bh-content-muted)] group-data-[state=hover]/select-menu-item:text-[var(--bh-content-subtle)] group-data-[disabled=true]/select-menu-item:text-[var(--bh-content-disabled)]"
          >
            {addonText}
          </span>
        ) : null}
      </span>

      {selectedWithEndCheck ? (
        <span
          aria-hidden="true"
          data-slot="select-menu-item-check"
          className="pointer-events-none absolute end-[var(--bh-select-item-check-offset)] top-1/2 flex size-[var(--bh-select-icon-slot-size)] -translate-y-1/2 items-center justify-center text-[var(--bh-select-check-color)]"
        >
          <SelectIcon name="check-line" />
        </span>
      ) : null}
    </button>
  )
}

type SelectCheckboxIndicatorProps = {
  checked?: boolean
  className?: string
  disabled?: boolean
}

function SelectCheckboxIndicator({
  checked = false,
  className,
  disabled = false,
}: SelectCheckboxIndicatorProps) {
  return (
    <span
      aria-hidden="true"
      data-checked={checked ? "true" : "false"}
      data-disabled={disabled ? "true" : undefined}
      data-slot="select-checkbox"
      className={cn(
        "relative size-[var(--bh-select-icon-slot-size)] shrink-0 overflow-hidden",
        className
      )}
    >
      <span
        data-slot="select-checkbox-control"
        className={cn(
          "pointer-events-none absolute start-1/2 top-1/2 size-[var(--bh-select-checkbox-size)] -translate-x-1/2 -translate-y-1/2 rounded-[var(--bh-select-checkbox-radius)] border border-transparent shadow-[var(--shadow-select-checkbox)] [--bh-select-checkbox-border:var(--bh-border-input)] [--shadow-select-checkbox:inset_0px_0px_0px_1px_var(--bh-select-checkbox-border,var(--bh-border-input)),var(--shadow-component-default)]",
          checked
            ? "bg-[var(--bh-interactive-checkbox-default)] [--bh-select-checkbox-border:transparent]"
            : "bg-[var(--bh-bg-default)]",
          disabled &&
            "border-[var(--bh-border-disabled)] bg-[var(--bh-bg-disabled)] shadow-none"
        )}
      />
      {checked ? (
        <span className="absolute start-1/2 top-1/2 flex size-[var(--bh-select-checkbox-icon-size)] -translate-x-1/2 -translate-y-1/2 items-center justify-center text-[var(--bh-content-on-color)]">
          <SelectIcon name="check-fill" />
        </span>
      ) : null}
    </span>
  )
}

type SelectItemAvatarProps = React.ComponentProps<"span"> & {
  alt?: string
  fallback?: React.ReactNode
  src?: string
}

function SelectItemAvatar({
  alt = "",
  className,
  fallback = "U",
  src,
  ...props
}: SelectItemAvatarProps) {
  return (
    <span
      data-slot="select-item-avatar"
      className={cn(
        "relative flex size-[var(--bh-select-icon-slot-size)] shrink-0 items-center justify-center overflow-hidden rounded-[var(--bh-radius-full)] border border-[var(--bh-border-subtle)] bg-[var(--bh-bg-accent-blue-soft)] text-[10px] font-[var(--bh-font-weight-semibold)] leading-none text-[var(--bh-content-accent-blue-strong)]",
        className
      )}
      {...props}
    >
      {src ? (
        <img alt={alt} className="size-full object-cover" src={src} />
      ) : (
        <span aria-hidden={alt ? undefined : "true"}>{fallback}</span>
      )}
    </span>
  )
}

type SelectItemFlagProps = React.ComponentProps<"span"> & {
  alt?: string
  src?: string
}

function SelectItemFlag({
  alt = "",
  className,
  src,
  ...props
}: SelectItemFlagProps) {
  return (
    <span
      data-slot="select-item-flag"
      className={cn(
        "relative size-[var(--bh-select-icon-slot-size)] shrink-0 overflow-hidden rounded-[var(--bh-radius-full)] bg-[var(--bh-bg-always-white)]",
        className
      )}
      {...props}
    >
      {src ? (
        <img alt={alt} className="size-full object-cover" src={src} />
      ) : (
        <>
          <span className="absolute inset-x-0 top-0 h-1/3 bg-[var(--bh-bg-accent-red-default)]" />
          <span className="absolute inset-x-0 top-1/3 h-1/3 bg-[var(--bh-bg-always-white)]" />
          <span className="absolute inset-x-0 bottom-0 h-1/3 bg-[var(--bh-bg-always-dark)]" />
          <span className="absolute start-1/2 top-1/2 size-[var(--bh-space-xs-4)] -translate-x-1/2 -translate-y-1/2 rounded-[var(--bh-radius-full)] bg-[var(--bh-bg-accent-golden-default)]" />
        </>
      )}
    </span>
  )
}

type SelectItemCompanyLogoProps = React.ComponentProps<"span">

function SelectItemCompanyLogo({
  className,
  ...props
}: SelectItemCompanyLogoProps) {
  return (
    <span
      data-slot="select-item-company"
      className={cn(
        "flex size-[var(--bh-select-icon-slot-size)] shrink-0 items-center justify-center rounded-[var(--bh-radius-full)] bg-[var(--bh-bg-accent-purple-soft)] text-[var(--bh-content-accent-purple-default)]",
        className
      )}
      {...props}
    >
      <svg
        aria-hidden="true"
        className="size-[18px]"
        fill="none"
        focusable="false"
        viewBox="0 0 18 18"
      >
        <path
          d="M3 10.25C5.4 6.75 7.5 6.75 10 9.4C11.6 11.1 13 11 15 8.75"
          stroke="currentColor"
          strokeLinecap="round"
          strokeWidth="2.4"
        />
        <path
          d="M3 7.7C5.3 4.5 7.4 4.5 9.8 7.05C11.4 8.75 13 8.65 15 6.4"
          stroke="currentColor"
          strokeLinecap="round"
          strokeWidth="2.4"
          opacity="0.7"
        />
      </svg>
    </span>
  )
}

type SelectItemPaymentIconProps = React.ComponentProps<"span">

function SelectItemPaymentIcon({
  className,
  ...props
}: SelectItemPaymentIconProps) {
  return (
    <span
      data-slot="select-item-payment"
      className={cn(
        "relative block h-[var(--bh-select-payment-height)] w-[var(--bh-select-payment-width)] shrink-0 rounded-[var(--bh-select-payment-radius)] border border-[var(--bh-border-subtle)] bg-[var(--bh-bg-always-white)]",
        className
      )}
      {...props}
    >
      <span className="absolute start-[7px] top-1/2 size-[9px] -translate-y-1/2 rounded-[var(--bh-radius-full)] bg-[var(--bh-bg-accent-red-default)]" />
      <span className="absolute end-[7px] top-1/2 size-[9px] -translate-y-1/2 rounded-[var(--bh-radius-full)] bg-[var(--bh-bg-accent-blue-default)] mix-blend-multiply" />
    </span>
  )
}

type SelectItemStatusDotProps = React.ComponentProps<"span"> &
  VariantProps<typeof selectStatusDot>

function SelectItemStatusDot({
  className,
  tone,
  ...props
}: SelectItemStatusDotProps) {
  return (
    <span
      data-slot="select-item-dot-wrap"
      className="flex size-[var(--bh-select-icon-slot-size)] shrink-0 items-center justify-center p-[var(--bh-space-xxxs-1)]"
      {...props}
    >
      <span
        data-slot="select-item-dot"
        className={cn(selectStatusDot({ tone }), className)}
      />
    </span>
  )
}

function getDefaultSelectItemMedia(itemType: SelectItemType) {
  switch (itemType) {
    case "icon":
      return <SelectIcon name="plus" />
    case "avatar":
      return <SelectItemAvatar />
    case "flag":
      return <SelectItemFlag />
    case "company":
      return <SelectItemCompanyLogo />
    case "payment":
      return <SelectItemPaymentIcon />
    case "dot":
      return <SelectItemStatusDot />
    default:
      return null
  }
}

function SelectIcon({
  className,
  name,
}: {
  className?: string
  name: "check-fill" | "check-line" | "chevron-down" | "error" | "info" | "plus" | "user"
}) {
  const iconClassName = cn("size-[var(--bh-select-icon-size)]", className)

  if (name === "user") {
    return (
      <svg
        aria-hidden="true"
        className={iconClassName}
        fill="none"
        focusable="false"
        viewBox="0 0 16 16"
      >
        <path
          d="M8 8C5.79 8 4 6.21 4 4S5.79 0 8 0s4 1.79 4 4s-1.79 4-4 4Zm0 1.5c3.31 0 6 1.79 6 4v1H2v-1c0-2.21 2.69-4 6-4Zm0-3A2.5 2.5 0 1 0 8 1a2.5 2.5 0 0 0 0 5.5Zm-4.36 7h8.72C11.8 12.08 10.05 11 8 11s-3.8 1.08-4.36 2.5Z"
          fill="currentColor"
        />
      </svg>
    )
  }

  if (name === "info" || name === "error") {
    return (
      <svg
        aria-hidden="true"
        className={iconClassName}
        fill="none"
        focusable="false"
        viewBox="0 0 16 16"
      >
        <path
          d="M8 14.667A6.667 6.667 0 1 1 8 1.333a6.667 6.667 0 0 1 0 13.334ZM7.333 9.333v1.334h1.334V9.333H7.333Zm0-4v2.834h1.334V5.333H7.333Z"
          fill="currentColor"
        />
      </svg>
    )
  }

  if (name === "chevron-down") {
    return (
      <svg
        aria-hidden="true"
        className={iconClassName}
        fill="none"
        focusable="false"
        viewBox="0 0 16 16"
      >
        <path
          d="M8 10.667 3.333 6l.934-.933L8 8.8l3.733-3.733.934.933L8 10.667Z"
          fill="currentColor"
        />
      </svg>
    )
  }

  if (name === "plus") {
    return (
      <svg
        aria-hidden="true"
        className={iconClassName}
        fill="none"
        focusable="false"
        viewBox="0 0 20 20"
      >
        <path d="M9.167 9.167V4.5h1.666v4.667H15.5v1.666h-4.667V15.5H9.167v-4.667H4.5V9.167h4.667Z" fill="currentColor" />
      </svg>
    )
  }

  if (name === "check-fill" || name === "check-line") {
    return (
      <svg
        aria-hidden="true"
        className={iconClassName}
        fill="none"
        focusable="false"
        viewBox="0 0 20 20"
      >
        <path
          d="m8.333 12.643 7.66-7.66 1.179 1.178-8.839 8.839-5.303-5.303 1.178-1.179 4.125 4.125Z"
          fill="currentColor"
        />
      </svg>
    )
  }

  return null
}

export {
  Select,
  SelectCheckboxIndicator,
  SelectHelperText,
  SelectItemAvatar,
  SelectItemCompanyLogo,
  SelectItemFlag,
  SelectItemPaymentIcon,
  SelectItemStatusDot,
  SelectLabel,
  SelectMenu,
  SelectMenuItem,
  SelectRoot,
  SelectTrigger,
  selectMenu,
  selectMenuItem,
  selectRoot,
  selectTrigger,
}
export type {
  SelectItemState,
  SelectItemType,
  SelectMenuItemProps,
  SelectProps,
  SelectRootProps,
  SelectSelectionType,
  SelectSize,
  SelectStatusTone,
  SelectTriggerProps,
  SelectVariant,
  SelectVisualState,
}
