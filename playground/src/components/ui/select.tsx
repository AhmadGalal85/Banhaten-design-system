"use client"

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"
import {
  getDefaultSelectItemMedia,
  SelectIcon,
  SelectItemAvatar,
  SelectItemCompanyLogo,
  SelectItemFlag,
  SelectItemPaymentIcon,
  SelectItemStatusDot,
  selectContent,
  type SelectItemType,
  type SelectStatusTone,
} from "./select-content"

type SelectSize = "lg" | "md"
type SelectVisualState = "default" | "filled" | "focused" | "error" | "disabled"
type SelectVariant = "default" | "soft"
type SelectItemState = "default" | "hover" | "disabled"
type SelectSelectionType = "default" | "checkbox"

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
  errorMessage = selectContent.errorMessage.ltr,
  expandIcon,
  hasHelperIcon = false,
  hasHelperText = true,
  hasInformationIcon = false,
  hasLabel = true,
  hasLeadingIcon = true,
  hasTrailingIcon = true,
  helperText = selectContent.helperText.ltr,
  isOptional = false,
  isRequired = false,
  label = selectContent.label.ltr,
  leadingIcon,
  onTriggerClick,
  open,
  optionalText = selectContent.optionalText.ltr,
  placeholder = selectContent.placeholder.ltr,
  rtl = false,
  rtlErrorMessage = selectContent.errorMessage.rtl,
  rtlHelperText = selectContent.helperText.rtl,
  rtlLabel = selectContent.label.rtl,
  rtlOptionalText = selectContent.optionalText.rtl,
  rtlPlaceholder = selectContent.placeholder.rtl,
  rtlValue = selectContent.filledValue.rtl,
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
    value ??
    (triggerVisualState === "filled"
      ? isRtl
        ? rtlValue
        : selectContent.filledValue.ltr
      : undefined)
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
  optionalText = selectContent.optionalText.ltr,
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
      placeholder = selectContent.placeholder.ltr,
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

type SelectMenuItemBaseProps = Omit<
  React.ComponentProps<"button">,
  "children" | "type"
> & {
  addonText?: React.ReactNode
  children?: React.ReactNode
  label?: React.ReactNode
  state?: SelectItemState
  type?: "button" | "submit" | "reset"
}

type SelectMenuItemMediaProps =
  | { itemType?: "default"; media?: React.ReactNode | false }
  | {
      itemType: Exclude<SelectItemType, "default">
      media?: React.ReactNode | false
    }

type SelectMenuItemSelectionProps =
  | { selected?: boolean; selectionType?: "default" }
  | { selected?: boolean; selectionType: "checkbox" }

type SelectMenuItemDynamicProps = {
  itemType?: SelectItemType
  media?: React.ReactNode | false
  selected?: boolean
  selectionType?: SelectSelectionType
}

type SelectMenuItemProps = SelectMenuItemBaseProps &
  (
    | (SelectMenuItemMediaProps & SelectMenuItemSelectionProps)
    | SelectMenuItemDynamicProps
  )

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
