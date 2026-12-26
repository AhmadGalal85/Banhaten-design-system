"use client"

import * as React from "react"
import * as PopoverPrimitive from "@radix-ui/react-popover"
import * as SelectPrimitive from "@radix-ui/react-select"
import { cva, type VariantProps } from "class-variance-authority"

import { useInteractionSound, useOpenSound } from "@/hooks/use-interaction-sound"
import { getWindowScrollProps, useWindowPortal } from "@/hooks/use-window-portal"
import { cn } from "@/lib/utils"
import { Tag } from "./tag"
import {
  getDefaultSelectItemMedia,
  SelectIcon,
  SelectItemAvatar,
  SelectItemCompanyLogo,
  SelectItemPaymentIcon,
  SelectItemStatusDot,
  type SelectItemType,
  type SelectStatusTone,
} from "./select-content"

type ControlDensity = "compact" | "default" | "comfortable"
type SelectSize = "sm" | "md" | "lg"
type SelectVisualState = "default" | "filled" | "error" | "disabled"
type SelectVariant = "default" | "soft"
type SelectSelectionType = "default" | "checkbox"
type SelectTriggerType = "default" | "multi-select" | "tags"

const selectRoot = cva(
  "relative grid min-w-0 max-w-full [contain:inline-size] [contain-intrinsic-inline-size:var(--bh-select-width)] gap-[var(--bh-select-field-gap)]"
)

const selectTrigger = cva(
  [
    "group/select-trigger relative flex w-full items-center gap-[var(--bh-select-trigger-gap)] rounded-[var(--bh-select-trigger-radius)]",
    "select-none px-[var(--bh-select-trigger-padding-x)] text-start",
    "transition-[background-color]",
    // The 1px line is an inset outline, not an inset box-shadow: browsers snap outlines to whole device pixels,
    // so the line is one even pixel all round at 125–175% screen scaling. The shadow keeps the drop and the halo.
    // Line colour: --bh-select-trigger-line (set only by Soft), else the current border colour.
    // Focus: --bh-select-trigger-focus-line (set only by Error), else the current border colour.
    "outline-solid outline-[length:var(--bh-border-width-default)] outline-offset-[calc(var(--bh-border-width-default)*-1)] outline-[color:var(--bh-select-trigger-line,var(--bh-select-trigger-border-current))]",
    "[--bh-select-trigger-border-current:var(--bh-select-trigger-border)] [--elevation-select-trigger:var(--elevation-component-default)]",
    "focus-visible:[--bh-select-trigger-border-current:var(--bh-select-trigger-border-focus)] focus-visible:outline-[color:var(--bh-select-trigger-focus-line,var(--bh-select-trigger-border-current))] focus-visible:shadow-[var(--elevation-component-focus-ring)]",
    "aria-invalid:[--bh-select-trigger-border-current:var(--bh-select-trigger-border-error)] aria-invalid:[--bh-select-trigger-soft-line:var(--bh-select-trigger-border-error)]",
    "disabled:pointer-events-none disabled:bg-[var(--bh-select-trigger-bg-disabled)] disabled:shadow-none disabled:[--bh-select-trigger-border-current:var(--bh-select-trigger-border-disabled)]",
    "[&_svg]:pointer-events-none [&_svg]:shrink-0",
  ],
  {
    variants: {
      size: {
        // Same frame height as Input at each size (32 / 36 / 40); the padding centres the 20px value line.
        sm: "min-h-[var(--bh-select-trigger-height-sm)] py-[var(--bh-select-trigger-padding-y-sm)]",
        md: "min-h-[var(--bh-select-trigger-height-md)] py-[var(--bh-select-trigger-padding-y-md)]",
        lg:
          "min-h-[var(--bh-select-trigger-height-lg)] py-[var(--bh-select-trigger-padding-y-lg)]",
      },
      variant: {
        default:
          "bg-[var(--bh-select-trigger-bg)] shadow-[var(--elevation-select-trigger)]",
        // Library Soft style: fill only. The line comes back for Error through --bh-select-trigger-soft-line;
        // focus still draws the focus line.
        soft:
          "bg-[var(--bh-select-trigger-bg-soft)] [--elevation-select-trigger:none] [--bh-select-trigger-line:var(--bh-select-trigger-soft-line,transparent)] shadow-[var(--elevation-select-trigger)]",
      },
      state: {
        default: "",
        filled: "",
        error:
          "[--bh-select-trigger-border-current:var(--bh-select-trigger-border-error)] [--bh-select-trigger-soft-line:var(--bh-select-trigger-border-error)] [--bh-select-trigger-focus-line:var(--bh-border-focus-danger)] shadow-[var(--elevation-select-trigger)] focus-visible:shadow-[var(--elevation-component-danger-focus-ring)]",
        disabled:
          "pointer-events-none bg-[var(--bh-select-trigger-bg-disabled)] shadow-none [--bh-select-trigger-border-current:var(--bh-select-trigger-border-disabled)]",
      },
    },
    compoundVariants: [
      {
        variant: "soft",
        state: "disabled",
        class:
          "bg-[var(--bh-select-trigger-bg-soft-disabled)] shadow-[var(--elevation-select-trigger)] disabled:bg-[var(--bh-select-trigger-bg-soft-disabled)] disabled:shadow-[var(--elevation-select-trigger)]",
      },
    ],
    defaultVariants: {
      size: "md",
      variant: "default",
      state: "default",
    },
  }
)

const selectMenu = cva(
  [
    "bh-popup-motion w-[var(--radix-popper-anchor-width,var(--bh-select-menu-width))] max-w-[var(--radix-popper-available-width,100vw)] overflow-hidden rounded-[var(--bh-select-menu-radius)]",
    "select-none bg-[var(--bh-select-menu-bg)] py-[var(--bh-select-menu-padding-y)]",
  ].join(" ")
)

const selectMenuList = cva(
  "bh-fill-children flex w-full flex-col gap-[var(--bh-select-menu-list-gap)] bg-inherit"
)

const selectMenuItem = cva(
  [
    "group/select-menu-item relative flex min-h-[var(--bh-select-item-min-height)] w-full items-center bg-transparent",
    "select-none px-[var(--bh-select-item-padding-x)] text-start outline-none",
    "disabled:pointer-events-none data-[disabled=true]:pointer-events-none",
    "focus-visible:[&>[data-slot=select-menu-item-content]]:bg-[var(--bh-select-item-hover-bg)]",
  ],
  {
    variants: {
      state: {
        default: "",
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

const SelectRadixItemContext = React.createContext(false)

type SelectMultipleContextValue = {
  isSelected: (value: string) => boolean
  toggle: (value: string) => void
}

// Present only inside a multiple Select's menu: items read their checked state
// from it and toggle the value instead of closing the menu.
const SelectMultipleContext =
  React.createContext<SelectMultipleContextValue | null>(null)

type SelectItemLabelRegistry = (
  value: string,
  label: React.ReactNode
) => void

// A multiple Select renders its children once more, hidden, under this context
// so every SelectMenuItem (even inside wrapper components) reports its label
// while the menu is closed. Items render nothing in that pass.
const SelectItemLabelRegistryContext =
  React.createContext<SelectItemLabelRegistry | null>(null)

/**
 * The label of each item value, for showing picked values in the trigger.
 * Labels come from a static scan of `children` plus whatever the hidden
 * label-collection pass (`SelectItemLabels`) reports, so items inside wrapper
 * components are found too.
 */
function useSelectItemLabels(children: React.ReactNode) {
  const itemLabels = React.useMemo(
    () => collectSelectItemLabels(children),
    [children]
  )
  const registeredLabelsRef = React.useRef(new Map<string, React.ReactNode>())
  const [, setLabelsVersion] = React.useState(0)
  const registerItemLabel = React.useCallback<SelectItemLabelRegistry>(
    (itemValue, itemLabel) => {
      const labels = registeredLabelsRef.current
      const isNew = !labels.has(itemValue)
      const previous = labels.get(itemValue)
      labels.set(itemValue, itemLabel)
      // Re-render only when the readable text changes, so element labels that
      // are recreated on every render cannot loop. Entries are kept after an
      // item unmounts: a picked value keeps its last known label.
      if (isNew || getLabelKey(previous) !== getLabelKey(itemLabel)) {
        setLabelsVersion((version) => version + 1)
      }
    },
    []
  )
  const getItemLabel = (itemValue: string): React.ReactNode =>
    registeredLabelsRef.current.get(itemValue) ??
    itemLabels.get(itemValue) ??
    itemValue

  return { getItemLabel, registerItemLabel }
}

/** Renders the items once more, hidden, so each one reports its label. */
function SelectItemLabels({
  children,
  register,
}: {
  children: React.ReactNode
  register: SelectItemLabelRegistry
}) {
  return (
    <span hidden data-slot="select-item-labels">
      <SelectItemLabelRegistryContext.Provider value={register}>
        {children}
      </SelectItemLabelRegistryContext.Provider>
    </span>
  )
}

const useIsomorphicLayoutEffect =
  typeof window === "undefined" ? React.useEffect : React.useLayoutEffect

type SelectProps = Omit<React.ComponentProps<"div">, "children" | "dir"> & {
  children?: React.ReactNode
  defaultSelectValue?: string
  /** Initial values of an uncontrolled multiple Select. */
  defaultValues?: string[]
  density?: ControlDensity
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
  leadingIcon?: React.ReactNode | false
  /** Tags trigger only: shows this many tags and folds the rest into a "+N" tag. */
  maxTags?: number
  /** Picks several values. The menu stays open while you pick and items render checkboxes. */
  multiple?: boolean
  /** Form field name. A multiple Select submits one hidden input per value. */
  name?: string
  onOpenChange?: (open: boolean) => void
  onTriggerClick?: React.MouseEventHandler<HTMLButtonElement>
  onValueChange?: (value: string) => void
  /** Called with the full array of values when a multiple Select changes. */
  onValuesChange?: (values: string[]) => void
  open?: boolean
  optionalText?: React.ReactNode
  placeholder?: React.ReactNode
  selectValue?: string
  size?: SelectSize
  state?: SelectVisualState
  /** Accessible name of each tag's remove button. Defaults to "Remove {label}". */
  tagRemoveLabel?: (label: string) => string
  triggerClassName?: string
  triggerId?: string
  /**
   * Figma Select "Type". "multi-select" shows the picked labels as one
   * comma-separated line; "tags" shows each value as an xs Tag inside the
   * trigger. Either one makes the Select multiple.
   */
  triggerType?: SelectTriggerType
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
  trailingIcon?: React.ReactNode | false
  /** Display node in the trigger. In a multiple Select it replaces the label summary (e.g. "3 selected"). */
  value?: React.ReactNode
  /** Controlled values of a multiple Select. */
  values?: string[]
  variant?: SelectVariant
}

const Select = React.forwardRef<HTMLDivElement, SelectProps>(function Select(
  props,
  ref
) {
  return isMultipleSelect(props) ? (
    <SelectMultipleField ref={ref} {...props} />
  ) : (
    <SelectSingleField ref={ref} {...props} />
  )
})

function isMultipleSelect(props: SelectProps) {
  return (
    props.multiple === true ||
    props.triggerType === "multi-select" ||
    props.triggerType === "tags"
  )
}

const SelectSingleField = React.forwardRef<HTMLDivElement, SelectProps>(function SelectSingleField({
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledBy,
  children,
  className,
  defaultSelectValue,
  defaultValues: _defaultValues,
  density,
  dir,
  errorMessage,
  expandIcon,
  hasHelperIcon = false,
  hasHelperText,
  hasInformationIcon = false,
  hasLabel,
  hasLeadingIcon,
  hasTrailingIcon,
  helperText,
  isOptional = false,
  isRequired = false,
  label,
  leadingIcon,
  maxTags: _maxTags,
  multiple: _multiple,
  name,
  onOpenChange,
  onTriggerClick,
  onValueChange,
  onValuesChange: _onValuesChange,
  open,
  optionalText,
  placeholder,
  selectValue,
  size,
  state = "default",
  tagRemoveLabel: _tagRemoveLabel,
  triggerClassName,
  triggerId,
  triggerProps,
  trailingIcon,
  triggerType: _triggerType,
  value,
  values: _values,
  variant = "default",
  ...props
}, ref) {
  const generatedId = React.useId()
  const resolvedSize = resolveSelectSize(density, size)
  const resolvedDir = dir
  const triggerVisualState = triggerProps?.disabled ? "disabled" : state
  const isError = triggerVisualState === "error"
  // Mirror Radix's value so the trigger can show the picked item's label when
  // no `value` display node is passed, controlled or not.
  const [uncontrolledSelectValue, setUncontrolledSelectValue] = React.useState(
    defaultSelectValue
  )
  const currentSelectValue = selectValue ?? uncontrolledSelectValue
  const { getItemLabel, registerItemLabel } = useSelectItemLabels(children)
  const selectedValue =
    value ??
    (currentSelectValue ? getItemLabel(currentSelectValue) : undefined)
  const play = useInteractionSound()
  const handleValueChange = (nextValue: string) => {
    play?.("select")
    if (selectValue === undefined) setUncontrolledSelectValue(nextValue)
    onValueChange?.(nextValue)
  }
  const selectedPlaceholder = placeholder
  const selectedLabel = label
  const selectedOptional = optionalText
  const selectedHelper = isError ? errorMessage : helperText
  const shouldRenderLabel = hasLabel ?? hasRenderableContent(selectedLabel)
  const shouldRenderHelperText =
    hasHelperText ?? hasRenderableContent(selectedHelper)
  const shouldShowLeadingIcon =
    leadingIcon !== false &&
    (hasLeadingIcon ?? hasRenderableContent(leadingIcon))
  const shouldShowTrailingIcon =
    trailingIcon !== false &&
    (hasTrailingIcon ?? hasRenderableContent(trailingIcon))
  const shouldRenderMenu = React.Children.count(children) > 0
  const selectId = triggerId || generatedId
  const helperId = `${selectId}-helper`
  const triggerAccessibleLabel =
    ariaLabel ??
    (!shouldRenderLabel && !ariaLabelledBy
      ? getAccessibleText(selectedLabel)
      : undefined)
  const handleOpen = useOpenSound(onOpenChange)
  const windowPortal = useWindowPortal()
  const menu = (
    <RadixSelectMenuContent
      // Beside a window the page can't scroll to the rest of a long list, so the list scrolls itself.
      className={windowPortal ? "max-h-[var(--radix-popper-available-height)]" : undefined}
      forceMount={open === true || undefined}
    >
      {children}
    </RadixSelectMenuContent>
  )

  return (
    <SelectPrimitive.Root
      defaultValue={defaultSelectValue}
      dir={resolvedDir === "auto" ? undefined : resolvedDir}
      disabled={triggerVisualState === "disabled"}
      name={name}
      onValueChange={handleValueChange}
      value={selectValue}
      open={open}
      onOpenChange={handleOpen}
    >
      <SelectRoot
        data-density={density}
        data-size={resolvedSize}
        data-state={triggerVisualState}
        data-variant={variant}
        dir={resolvedDir}
        ref={ref}
        className={className}
        {...props}
      >
        {shouldRenderLabel ? (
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
          <SelectPrimitive.Trigger asChild>
            <SelectTrigger
              aria-label={triggerAccessibleLabel}
              aria-labelledby={ariaLabelledBy}
              aria-describedby={shouldRenderHelperText ? helperId : undefined}
              aria-haspopup="listbox"
              aria-invalid={isError || undefined}
              expandIcon={expandIcon}
              id={selectId}
              leadingIcon={
                shouldShowLeadingIcon
                  ? (leadingIcon ?? <SelectIcon name="user" />)
                  : false
              }
              onClick={onTriggerClick}
              placeholder={selectedPlaceholder}
              size={resolvedSize}
              state={triggerVisualState}
              trailingIcon={
                shouldShowTrailingIcon
                  ? (trailingIcon ?? <SelectIcon name="info" />)
                  : false
              }
              value={selectedValue}
              variant={variant}
              className={triggerClassName}
              {...triggerProps}
            />
          </SelectPrimitive.Trigger>

          {shouldRenderMenu
            ? windowPortal
              ? <SelectPrimitive.Portal container={windowPortal.container}>{menu}</SelectPrimitive.Portal>
              : menu
            : null}
        </div>

        {shouldRenderHelperText ? (
          <SelectHelperText
            hasIcon={hasHelperIcon}
            id={helperId}
            type={isError ? "error" : "default"}
          >
            {selectedHelper}
          </SelectHelperText>
        ) : null}

        {shouldRenderMenu && value === undefined ? (
          <SelectItemLabels register={registerItemLabel}>{children}</SelectItemLabels>
        ) : null}
      </SelectRoot>
    </SelectPrimitive.Root>
  )
})

const SelectMultipleField = React.forwardRef<HTMLDivElement, SelectProps>(function SelectMultipleField({
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledBy,
  children,
  className,
  defaultSelectValue: _defaultSelectValue,
  defaultValues,
  density,
  dir,
  errorMessage,
  expandIcon,
  hasHelperIcon = false,
  hasHelperText,
  hasInformationIcon = false,
  hasLabel,
  hasLeadingIcon,
  hasTrailingIcon,
  helperText,
  isOptional = false,
  isRequired = false,
  label,
  leadingIcon,
  maxTags,
  multiple: _multiple,
  name,
  onOpenChange,
  onTriggerClick,
  onValueChange: _onValueChange,
  onValuesChange,
  open,
  optionalText,
  placeholder,
  selectValue: _selectValue,
  size,
  state = "default",
  tagRemoveLabel,
  triggerClassName,
  triggerId,
  triggerProps,
  trailingIcon,
  triggerType,
  value,
  values,
  variant = "default",
  ...props
}, ref) {
  const generatedId = React.useId()
  const selectId = triggerId || generatedId
  const labelId = `${selectId}-label`
  const helperId = `${selectId}-helper`
  const listboxId = `${selectId}-listbox`
  const resolvedSize = resolveSelectSize(density, size)
  const resolvedTriggerType = triggerType === "tags" ? "tags" : "multi-select"
  const isDisabled = state === "disabled" || Boolean(triggerProps?.disabled)
  const visualState: SelectVisualState = isDisabled ? "disabled" : state
  const isError = visualState === "error"
  const [uncontrolledValues, setUncontrolledValues] = React.useState<string[]>(
    () => defaultValues ?? []
  )
  const selectedValues = values ?? uncontrolledValues
  const [uncontrolledOpen, setUncontrolledOpen] = React.useState(false)
  const isOpen = !isDisabled && (open ?? uncontrolledOpen)
  const triggerRef = React.useRef<HTMLDivElement | null>(null)
  const menuRef = React.useRef<HTMLDivElement | null>(null)
  const { getItemLabel, registerItemLabel } = useSelectItemLabels(children)
  const selectedHelper = isError ? errorMessage : helperText
  const shouldRenderLabel = hasLabel ?? hasRenderableContent(label)
  const shouldRenderHelperText =
    hasHelperText ?? hasRenderableContent(selectedHelper)
  const shouldShowLeadingIcon =
    leadingIcon !== false &&
    (hasLeadingIcon ?? hasRenderableContent(leadingIcon))
  const shouldShowTrailingIcon =
    trailingIcon !== false &&
    (hasTrailingIcon ?? hasRenderableContent(trailingIcon))
  const triggerAccessibleLabel =
    ariaLabel ??
    (!shouldRenderLabel && !ariaLabelledBy ? getAccessibleText(label) : undefined)
  const triggerLabelledBy =
    ariaLabelledBy ?? (shouldRenderLabel && !ariaLabel ? labelId : undefined)
  const selectedItems = selectedValues.map((itemValue) => ({
    label: getItemLabel(itemValue),
    value: itemValue,
  }))
  const summary = hasRenderableContent(value)
    ? value
    : selectedItems.length > 0
      ? joinSelectLabels(selectedItems)
      : undefined
  const {
    disabled: _triggerDisabled,
    type: _triggerType,
    ...triggerRest
  } = triggerProps ?? {}

  const play = useInteractionSound()
  function setOpenState(nextOpen: boolean) {
    if (isOpen !== nextOpen) play?.(nextOpen ? "open" : "close")
    if (open === undefined) setUncontrolledOpen(nextOpen)
    onOpenChange?.(nextOpen)
  }

  function commitValues(nextValues: string[]) {
    play?.(nextValues.length < selectedValues.length ? "remove" : "select")
    if (values === undefined) setUncontrolledValues(nextValues)
    onValuesChange?.(nextValues)
  }

  const multipleContext: SelectMultipleContextValue = {
    isSelected: (itemValue) => selectedValues.includes(itemValue),
    toggle: (itemValue) =>
      commitValues(
        selectedValues.includes(itemValue)
          ? selectedValues.filter((current) => current !== itemValue)
          : [...selectedValues, itemValue]
      ),
  }

  function focusInitialOption() {
    const menu = menuRef.current
    if (!menu) return
    const items = getFocusableSelectItems(menu)
    const target =
      items.find((item) => item.getAttribute("aria-selected") === "true") ??
      items[0]
    target?.focus({ preventScroll: true })
  }

  function handleTriggerClick(event: React.MouseEvent<HTMLDivElement>) {
    onTriggerClick?.(event as unknown as React.MouseEvent<HTMLButtonElement>)
    if (event.defaultPrevented || isDisabled) return
    setOpenState(!isOpen)
  }

  function handleTriggerKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    // Keys pressed on a tag's remove button bubble here; leave them alone.
    if (event.target !== event.currentTarget || isDisabled) return

    if (
      event.key === "ArrowDown" ||
      event.key === "ArrowUp" ||
      event.key === "Enter" ||
      event.key === " "
    ) {
      event.preventDefault()
      setOpenState(true)
      return
    }

    if (
      event.key === "Backspace" &&
      resolvedTriggerType === "tags" &&
      selectedValues.length > 0
    ) {
      event.preventDefault()
      commitValues(selectedValues.slice(0, -1))
    }
  }

  function handleMenuKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    if (event.key !== "Tab") return
    // Tab leaves the menu the way Escape does: closed, focus back on the field.
    event.preventDefault()
    triggerRef.current?.focus()
    setOpenState(false)
  }

  function removeValue(itemValue: string) {
    commitValues(selectedValues.filter((current) => current !== itemValue))
    triggerRef.current?.focus()
  }

  const windowPortal = useWindowPortal()
  const menu = (
    <PopoverPrimitive.Content
      asChild
      align="start"
      collisionPadding={SELECT_MENU_COLLISION_PADDING_PX}
      side="bottom"
      sideOffset={SELECT_MENU_SIDE_OFFSET_PX}
      // Escape and Tab move focus back to the trigger themselves; an
      // outside click leaves focus where the user put it.
      onCloseAutoFocus={(event) => event.preventDefault()}
      onEscapeKeyDown={() => triggerRef.current?.focus()}
      onInteractOutside={(event) => {
        // The trigger toggles the menu itself and hosts the tag remove buttons.
        if (
          event.target instanceof Node &&
          triggerRef.current?.contains(event.target)
        ) {
          event.preventDefault()
        }
      }}
      onOpenAutoFocus={(event) => {
        event.preventDefault()
        focusInitialOption()
      }}
    >
      <SelectMenu
        aria-labelledby={triggerLabelledBy}
        aria-label={triggerLabelledBy ? undefined : triggerAccessibleLabel}
        aria-multiselectable="true"
        dir={dir === "auto" ? undefined : dir}
        id={listboxId}
        ref={menuRef}
        role="listbox"
        className={cn(
          "z-[var(--bh-z-overlay)] max-h-[var(--bh-select-menu-max-height)] overflow-y-auto",
          windowPortal && "max-h-[min(var(--bh-select-menu-max-height),var(--radix-popper-available-height))]"
        )}
        onKeyDown={handleMenuKeyDown}
        {...getWindowScrollProps<HTMLDivElement>(windowPortal !== null)}
      >
        <SelectMultipleContext.Provider value={multipleContext}>
          {children}
        </SelectMultipleContext.Provider>
      </SelectMenu>
    </PopoverPrimitive.Content>
  )

  return (
    <PopoverPrimitive.Root modal={false} open={isOpen} onOpenChange={setOpenState}>
      <SelectRoot
        data-density={density}
        data-multiple="true"
        data-size={resolvedSize}
        data-state={visualState}
        data-trigger-type={resolvedTriggerType}
        data-variant={variant}
        dir={dir}
        ref={ref}
        className={className}
        {...props}
      >
        {shouldRenderLabel ? (
          <SelectLabel
            hasInformationIcon={hasInformationIcon}
            id={labelId}
            isOptional={isOptional}
            isRequired={isRequired}
            optionalText={optionalText}
            onClick={() => triggerRef.current?.focus()}
          >
            {label}
          </SelectLabel>
        ) : null}

        <div data-slot="select-control" className="relative w-full">
          <PopoverPrimitive.Anchor asChild>
            <SelectMultiTrigger
              aria-controls={isOpen ? listboxId : undefined}
              aria-describedby={shouldRenderHelperText ? helperId : undefined}
              aria-expanded={isOpen}
              aria-invalid={isError || undefined}
              aria-label={triggerAccessibleLabel}
              aria-labelledby={triggerLabelledBy}
              aria-required={isRequired || undefined}
              disabled={isDisabled}
              expandIcon={expandIcon}
              id={selectId}
              leadingIcon={
                shouldShowLeadingIcon
                  ? (leadingIcon ?? <SelectIcon name="user" />)
                  : false
              }
              maxTags={maxTags}
              placeholder={placeholder}
              ref={triggerRef}
              size={resolvedSize}
              state={visualState}
              tagRemoveLabel={tagRemoveLabel}
              tags={resolvedTriggerType === "tags" ? selectedItems : undefined}
              trailingIcon={
                shouldShowTrailingIcon
                  ? (trailingIcon ?? <SelectIcon name="info" />)
                  : false
              }
              triggerType={resolvedTriggerType}
              value={summary}
              variant={variant}
              className={triggerClassName}
              onTagRemove={removeValue}
              {...(triggerRest as React.HTMLAttributes<HTMLDivElement>)}
              onClick={handleTriggerClick}
              onKeyDown={handleTriggerKeyDown}
            />
          </PopoverPrimitive.Anchor>

          {React.Children.count(children) > 0
            ? windowPortal
              ? <PopoverPrimitive.Portal container={windowPortal.container}>{menu}</PopoverPrimitive.Portal>
              : menu
            : null}
        </div>

        {shouldRenderHelperText ? (
          <SelectHelperText
            hasIcon={hasHelperIcon}
            id={helperId}
            type={isError ? "error" : "default"}
          >
            {selectedHelper}
          </SelectHelperText>
        ) : null}

        <SelectItemLabels register={registerItemLabel}>{children}</SelectItemLabels>

        {name
          ? selectedValues.map((itemValue) => (
              <input
                key={itemValue}
                disabled={isDisabled}
                name={name}
                type="hidden"
                value={itemValue}
              />
            ))
          : null}
      </SelectRoot>
    </PopoverPrimitive.Root>
  )
})

type SelectMultiTriggerTag = {
  label: React.ReactNode
  value: string
}

type SelectMultiTriggerProps = Omit<React.ComponentProps<"div">, "children"> &
  VariantProps<typeof selectTrigger> & {
    density?: ControlDensity
    disabled?: boolean
    expandIcon?: React.ReactNode | false
    leadingIcon?: React.ReactNode | false
    /** Tags only: shows this many tags and folds the rest into a "+N" tag. */
    maxTags?: number
    /** Tags only: called with a tag's value when its remove button is pressed. */
    onTagRemove?: (value: string) => void
    placeholder?: React.ReactNode
    tagRemoveLabel?: (label: string) => string
    /** Tags only: the picked values with their display labels. */
    tags?: SelectMultiTriggerTag[]
    trailingIcon?: React.ReactNode | false
    triggerType?: Exclude<SelectTriggerType, "default">
    /** Multi-select only: the summary line, usually the picked labels joined by commas. */
    value?: React.ReactNode
  }

/**
 * Trigger for a multiple Select. It is a focusable `role="combobox"` element
 * rather than a button so the tags variant can hold real remove buttons.
 */
const SelectMultiTrigger = React.forwardRef<HTMLDivElement, SelectMultiTriggerProps>(
  function SelectMultiTrigger(
    {
      className,
      density,
      disabled,
      expandIcon,
      leadingIcon,
      maxTags,
      onTagRemove,
      placeholder,
      size,
      state,
      tabIndex,
      tagRemoveLabel = formatTagRemoveLabel,
      tags = [],
      trailingIcon,
      triggerType = "multi-select",
      value,
      variant = "default",
      ...props
    },
    ref
  ) {
    const resolvedSize = resolveSelectSize(density, size)
    const isTags = triggerType === "tags"
    const hasValue = isTags ? tags.length > 0 : hasRenderableContent(value)
    const visualState =
      disabled || state === "disabled"
        ? "disabled"
        : state ?? (hasValue ? "filled" : "default")
    const isDisabled = visualState === "disabled"
    const visibleTags =
      maxTags !== undefined && maxTags >= 0 ? tags.slice(0, maxTags) : tags
    const hiddenTagCount = tags.length - visibleTags.length

    return (
      <div
        aria-disabled={isDisabled || undefined}
        aria-haspopup="listbox"
        data-density={density}
        data-disabled={isDisabled ? "true" : undefined}
        data-size={resolvedSize}
        data-slot="select-trigger"
        data-state={visualState}
        data-trigger-type={triggerType}
        data-variant={variant}
        ref={ref}
        role="combobox"
        tabIndex={isDisabled ? -1 : (tabIndex ?? 0)}
        className={cn(
          selectTrigger({ size: resolvedSize, state: visualState, variant }),
          "cursor-default",
          className
        )}
        {...props}
      >
        <span
          data-slot="select-trigger-main"
          className="flex min-w-0 flex-1 items-center gap-[var(--bh-select-content-gap)]"
        >
          {hasRenderableContent(leadingIcon) ? (
            <span
              data-slot="select-leading-icon"
              className={cn(
                selectTriggerIconSlot,
                // One content step lighter than the text beside it: muted next to the subtle placeholder.
                hasValue
                  ? "text-[var(--bh-select-leading-icon-color)]"
                  : "text-[var(--bh-content-muted)]"
              )}
            >
              {leadingIcon}
            </span>
          ) : null}

          {isTags && hasValue ? (
            <span
              data-slot="select-tags"
              className="flex min-w-0 flex-1 flex-wrap items-center gap-[var(--bh-select-tags-gap)] px-[var(--bh-select-tags-padding-x)]"
            >
              {visibleTags.map((tag) => (
                <Tag
                  closeLabel={tagRemoveLabel(
                    getAccessibleText(tag.label) ?? tag.value
                  )}
                  data-value={tag.value}
                  disabled={isDisabled}
                  key={tag.value}
                  showCloseButton={!isDisabled}
                  size="xs"
                  className="max-w-full"
                  onClose={(event) => {
                    // Keep the click from reaching the trigger, which toggles the menu.
                    event.stopPropagation()
                    onTagRemove?.(tag.value)
                  }}
                >
                  {tag.label}
                </Tag>
              ))}
              {hiddenTagCount > 0 ? (
                <Tag
                  data-slot="select-tags-overflow"
                  disabled={isDisabled}
                  size="xs"
                >
                  {`+${hiddenTagCount}`}
                </Tag>
              ) : null}
            </span>
          ) : (
            <span
              data-slot="select-value-wrap"
              className="flex min-w-0 flex-1 items-center ps-[var(--bh-select-value-padding-inline)]"
            >
              <span
                data-slot="select-value"
                dir="auto"
                className={cn(
                  "min-w-0 flex-1 truncate text-start text-[length:var(--bh-text-body-sm-regular-font-size)] font-[var(--bh-text-body-sm-regular-font-weight)] leading-[var(--bh-text-body-sm-regular-line-height)] tracking-[var(--bh-text-body-sm-regular-letter-spacing)]",
                  hasValue
                    ? "text-[var(--bh-content-default)]"
                    : "text-[var(--bh-content-subtle)]",
                  isDisabled && "text-[var(--bh-content-disabled)]"
                )}
              >
                {hasValue && !isTags ? value : placeholder}
              </span>
            </span>
          )}
        </span>

        {hasRenderableContent(trailingIcon) ? (
          <span
            data-slot="select-trailing-icon"
            className={cn(
              selectTriggerIconSlot,
              "text-[var(--bh-select-trigger-icon-color)]"
            )}
          >
            {trailingIcon}
          </span>
        ) : null}

        {expandIcon !== false ? (
          <span
            data-slot="select-expand-icon"
            className={cn(
              selectTriggerIconSlot,
              "text-[var(--bh-select-trigger-icon-color)]"
            )}
          >
            {expandIcon ?? <SelectIcon name="chevron-down" />}
          </span>
        ) : null}
      </div>
    )
  }
)

const selectTriggerIconSlot =
  "flex size-[var(--bh-select-icon-slot-size)] shrink-0 items-center justify-center group-data-[disabled=true]/select-trigger:text-[var(--bh-content-disabled)] [&_svg:not([class*='size-'])]:size-[var(--bh-select-icon-size)]"

function getLabelKey(label: React.ReactNode) {
  return typeof label === "string" || typeof label === "number"
    ? `text:${label}`
    : label === undefined || label === null
      ? "empty"
      : "node"
}

function formatTagRemoveLabel(label: string) {
  return `Remove ${label}`
}

function joinSelectLabels(items: SelectMultiTriggerTag[]): React.ReactNode {
  if (
    items.every(
      (item) => typeof item.label === "string" || typeof item.label === "number"
    )
  ) {
    return items.map((item) => String(item.label)).join(", ")
  }

  return items.map((item, index) => (
    <React.Fragment key={item.value}>
      {index > 0 ? ", " : null}
      {item.label}
    </React.Fragment>
  ))
}

/**
 * Reads value -> label pairs from the SelectMenuItem elements in a Select's
 * children, so the closed trigger can name the picked values without the menu
 * being mounted. Items take the same value fallback as SelectMenuItem itself.
 */
function collectSelectItemLabels(
  children: React.ReactNode,
  labels = new Map<string, React.ReactNode>()
) {
  React.Children.forEach(children, (child) => {
    if (!React.isValidElement(child)) return

    const childProps = child.props as {
      children?: React.ReactNode
      label?: React.ReactNode
      value?: unknown
    }

    if (child.type === SelectMenuItem) {
      const content = childProps.label ?? childProps.children
      const itemValue =
        typeof childProps.value === "string"
          ? childProps.value
          : typeof content === "string" || typeof content === "number"
            ? String(content)
            : undefined
      if (itemValue !== undefined) labels.set(itemValue, content)
      return
    }

    if (childProps.children !== undefined) {
      collectSelectItemLabels(childProps.children, labels)
    }
  })

  return labels
}

type RadixSelectMenuContentProps = React.ComponentProps<typeof SelectPrimitive.Content>
// Radix sideOffset requires a number; this mirrors --bh-select-menu-offset.
const SELECT_MENU_SIDE_OFFSET_PX = 4
// The Radix Select menu has always sat 8px below its trigger (sideOffset plus
// --bh-select-menu-offset). It now sits in the popper wrapper's flow, so the
// whole gap is the sideOffset.
const RADIX_SELECT_MENU_SIDE_OFFSET_PX = 8
// Radix collisionPadding requires a number; this mirrors --bh-space-md-8.
const SELECT_MENU_COLLISION_PADDING_PX = 8

function RadixSelectMenuContent({
  children,
  className,
  collisionPadding = SELECT_MENU_COLLISION_PADDING_PX,
  position = "popper",
  sideOffset = RADIX_SELECT_MENU_SIDE_OFFSET_PX,
  ...props
}: RadixSelectMenuContentProps) {
  return (
    <SelectPrimitive.Content
      asChild
      collisionPadding={collisionPadding}
      position={position}
      sideOffset={sideOffset}
      {...props}
    >
      <div
        data-slot="select-menu"
        className={cn(
          selectMenu(),
          // In the popper wrapper's flow (not absolute), so the wrapper takes the
          // menu's size: Radix can flip it, and bh-shadow-behind can draw the
          // shadow on the wrapper's box.
          "z-[var(--bh-z-overlay)] shadow-[var(--elevation-select-menu-shadow)] bh-shadow-behind [--bh-shadow-behind:var(--elevation-select-menu-shadow)] bh-surface-ring [--bh-surface-ring:var(--elevation-select-menu-ring)]",
          className
        )}
      >
        <SelectPrimitive.Viewport asChild>
          <div data-slot="select-menu-list" className={selectMenuList()}>
            <SelectRadixItemContext.Provider value>
              {children}
            </SelectRadixItemContext.Provider>
          </div>
        </SelectPrimitive.Viewport>
      </div>
    </SelectPrimitive.Content>
  )
}

type SelectRootProps = React.ComponentProps<"div">

const SelectRoot = React.forwardRef<HTMLDivElement, SelectRootProps>(function SelectRoot(
  { className, ...props },
  ref
) {
  return (
    <div
      data-slot="select-root"
      ref={ref}
      className={cn(selectRoot(), className)}
      {...props}
    />
  )
})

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
  optionalText,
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
      {isOptional && hasRenderableContent(optionalText) ? (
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

function hasRenderableContent(content: React.ReactNode) {
  return (
    content !== undefined &&
    content !== null &&
    content !== false &&
    content !== ""
  )
}

function getAccessibleText(content: React.ReactNode) {
  return typeof content === "string" || typeof content === "number"
    ? String(content)
    : undefined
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
    density?: ControlDensity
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
      density,
      disabled,
      expandIcon,
      leadingIcon,
      placeholder,
      size,
      state,
      trailingIcon,
      type = "button",
      value,
      variant = "default",
      ...props
    },
    ref
  ) => {
    const resolvedSize = resolveSelectSize(density, size)
    const hasValue = value !== undefined && value !== null && value !== ""
    const visualState = disabled ? "disabled" : state ?? (hasValue ? "filled" : "default")
    const isDisabled = visualState === "disabled"

    return (
      <button
        data-density={density}
        data-size={resolvedSize}
        data-slot="select-trigger"
        data-state={visualState}
        data-variant={variant}
        disabled={isDisabled}
        ref={ref}
        type={type}
        className={cn(
          selectTrigger({ size: resolvedSize, state: visualState, variant }),
          className
        )}
        {...props}
      >
        <span
          data-slot="select-trigger-main"
          className="flex min-w-0 flex-1 items-center gap-[var(--bh-select-content-gap)]"
        >
          {hasRenderableContent(leadingIcon) ? (
            <span
              data-slot="select-leading-icon"
              className={cn(
                "flex size-[var(--bh-select-icon-slot-size)] shrink-0 items-center justify-center group-disabled/select-trigger:text-[var(--bh-content-disabled)] [&_svg:not([class*='size-'])]:size-[var(--bh-select-icon-size)]",
                // One content step lighter than the text beside it: muted next to the subtle placeholder.
                hasValue || visualState === "filled"
                  ? "text-[var(--bh-select-leading-icon-color)]"
                  : "text-[var(--bh-content-muted)]"
              )}
            >
              {leadingIcon}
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
                "min-w-0 flex-1 truncate text-start text-[length:var(--bh-text-body-sm-regular-font-size)] font-[var(--bh-text-body-sm-regular-font-weight)] leading-[var(--bh-text-body-sm-regular-line-height)] tracking-[var(--bh-text-body-sm-regular-letter-spacing)]",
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

        {hasRenderableContent(trailingIcon) ? (
          <span
            data-slot="select-trailing-icon"
            className="flex size-[var(--bh-select-icon-slot-size)] shrink-0 items-center justify-center text-[var(--bh-select-trigger-icon-color)] group-disabled/select-trigger:text-[var(--bh-content-disabled)] [&_svg:not([class*='size-'])]:size-[var(--bh-select-icon-size)]"
          >
            {trailingIcon}
          </span>
        ) : null}

        {expandIcon !== false ? (
          <span
            data-slot="select-expand-icon"
            className="flex size-[var(--bh-select-icon-slot-size)] shrink-0 items-center justify-center text-[var(--bh-select-trigger-icon-color)] group-disabled/select-trigger:text-[var(--bh-content-disabled)] [&_svg:not([class*='size-'])]:size-[var(--bh-select-icon-size)]"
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

const SelectMenu = React.forwardRef<HTMLDivElement, SelectMenuProps>(function SelectMenu(
  {
    "aria-label": ariaLabel = "Options",
    children,
    className,
    onKeyDown,
    role,
    ...props
  },
  ref
) {
  const handleKeyDown = React.useCallback(
    (event: React.KeyboardEvent<HTMLDivElement>) => {
      onKeyDown?.(event)
      if (event.defaultPrevented) return

      if (event.key === "Escape") {
        event.currentTarget.blur()
        return
      }

      if (
        event.key !== "ArrowDown" &&
        event.key !== "ArrowUp" &&
        event.key !== "Home" &&
        event.key !== "End"
      ) {
        return
      }

      const items = getFocusableSelectItems(event.currentTarget)
      if (items.length === 0) return

      event.preventDefault()

      const activeItem = event.currentTarget.ownerDocument.activeElement
      const currentIndex =
        activeItem instanceof HTMLElement ? items.indexOf(activeItem) : -1
      let nextIndex = currentIndex

      if (event.key === "Home") nextIndex = 0
      if (event.key === "End") nextIndex = items.length - 1
      if (event.key === "ArrowDown") nextIndex = (currentIndex + 1) % items.length
      if (event.key === "ArrowUp") {
        nextIndex = currentIndex <= 0 ? items.length - 1 : currentIndex - 1
      }

      items[nextIndex]?.focus()
    },
    [onKeyDown]
  )

  return (
    <div
      aria-label={ariaLabel}
      data-slot="select-menu"
      onKeyDown={handleKeyDown}
      ref={ref}
      role={role || "listbox"}
      className={cn(selectMenu(), "shadow-[var(--elevation-select-menu-shadow)] bh-shadow-behind [--bh-shadow-behind:var(--elevation-select-menu-shadow)] bh-surface-ring [--bh-surface-ring:var(--elevation-select-menu-ring)]", className)}
      {...props}
    >
      <div
        data-slot="select-menu-list"
        role="presentation"
        className={selectMenuList()}
      >
        {children}
      </div>
    </div>
  )
})

type SelectMenuItemBaseProps = Omit<
  React.ComponentProps<"button">,
  "children" | "type" | "value"
> & {
  addonText?: React.ReactNode
  children?: React.ReactNode
  label?: React.ReactNode
  type?: "button" | "submit" | "reset"
  value?: string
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

const SelectMenuItem = React.forwardRef<HTMLButtonElement, SelectMenuItemProps>(function SelectMenuItem({
  addonText,
  "aria-checked": ariaChecked,
  "aria-selected": ariaSelected,
  children,
  className,
  disabled,
  itemType = "default",
  label,
  media,
  onClick,
  role,
  selected: selectedProp = false,
  selectionType: selectionTypeProp,
  type = "button",
  value,
  ...props
}, ref) {
  const inRadixSelect = React.useContext(SelectRadixItemContext)
  const multipleSelect = React.useContext(SelectMultipleContext)
  const registerLabel = React.useContext(SelectItemLabelRegistryContext)
  const generatedValue = React.useId()
  const isDisabled = disabled
  // Inside a multiple Select the menu owns the checked state and items default
  // to the leading checkbox; an explicit selectionType still wins.
  const selectionType =
    selectionTypeProp ?? (multipleSelect ? "checkbox" : "default")
  const resolvedRole = role || "option"
  const usesCheckedState =
    resolvedRole === "checkbox" ||
    resolvedRole === "menuitemcheckbox" ||
    resolvedRole === "radio" ||
    resolvedRole === "menuitemradio"
  const selectedMedia =
    media === false ? null : media ?? getDefaultSelectItemMedia(itemType)
  const content = label ?? children
  const itemValue =
    value ??
    (typeof content === "string" || typeof content === "number"
      ? String(content)
      : generatedValue)
  const itemTextValue =
    typeof content === "string" || typeof content === "number"
      ? String(content)
      : undefined
  useIsomorphicLayoutEffect(() => {
    if (!registerLabel) return
    registerLabel(itemValue, content)
  }, [registerLabel, itemValue, content])

  const selected = multipleSelect
    ? multipleSelect.isSelected(itemValue)
    : selectedProp
  const selectedWithEndCheck = selected && selectionType === "default"

  function handleClick(event: React.MouseEvent<HTMLButtonElement>) {
    onClick?.(event)
    if (event.defaultPrevented || isDisabled || !multipleSelect) return
    multipleSelect.toggle(itemValue)
  }

  // Label-collection pass of a multiple Select: report the label, render nothing.
  if (registerLabel) return null

  const item = (
    <button
      aria-checked={usesCheckedState ? (ariaChecked ?? Boolean(selected)) : undefined}
      aria-disabled={isDisabled || undefined}
      aria-selected={resolvedRole === "option" ? (ariaSelected ?? Boolean(selected)) : undefined}
      data-disabled={isDisabled ? "true" : undefined}
      data-item-type={itemType}
      data-selected={selected ? "true" : "false"}
      data-selection-type={selectionType}
      data-slot="select-menu-item"
      disabled={isDisabled}
      ref={ref}
      role={resolvedRole}
      type={type}
      className={cn(selectMenuItem(), className)}
      onClick={multipleSelect ? handleClick : onClick}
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
            className="flex shrink-0 items-center ps-[var(--bh-select-media-inset)] text-[var(--bh-content-subtle)] group-data-[disabled=true]/select-menu-item:text-[var(--bh-content-disabled)] group-data-[disabled=true]/select-menu-item:opacity-[var(--bh-opacity-60)] [&_svg:not([class*='size-'])]:size-[var(--bh-select-item-icon-size)]"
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
            className="min-w-0 truncate text-start text-[length:var(--bh-text-body-sm-regular-font-size)] font-[var(--bh-text-body-sm-regular-font-weight)] leading-[var(--bh-text-body-sm-regular-line-height)] tracking-[var(--bh-text-body-sm-regular-letter-spacing)] text-[var(--bh-content-default)] group-data-[disabled=true]/select-menu-item:text-[var(--bh-content-disabled)]"
          >
            {content}
          </span>
        </span>

        {addonText !== undefined && addonText !== null ? (
          <span
            data-slot="select-menu-item-addon"
            dir="auto"
            className="min-w-0 shrink-0 truncate text-start text-[length:var(--bh-text-body-2xs-regular-font-size)] font-[var(--bh-text-body-2xs-regular-font-weight)] leading-[var(--bh-text-body-2xs-regular-line-height)] tracking-[var(--bh-text-body-2xs-regular-letter-spacing)] text-[var(--bh-content-muted)] group-hover/select-menu-item:text-[var(--bh-content-subtle)] group-focus-visible/select-menu-item:text-[var(--bh-content-subtle)] group-data-[disabled=true]/select-menu-item:text-[var(--bh-content-disabled)]"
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

  if (!inRadixSelect) return item

  return (
    <SelectPrimitive.Item
      asChild
      disabled={isDisabled}
      textValue={itemTextValue}
      value={itemValue}
    >
      {item}
    </SelectPrimitive.Item>
  )
})

function getFocusableSelectItems(root: HTMLElement) {
  return Array.from(
    root.querySelectorAll<HTMLElement>(
      '[role="option"]:not([aria-disabled="true"]), [role="menuitemcheckbox"]:not([aria-disabled="true"])'
    )
  ).filter((item) => !item.hasAttribute("disabled"))
}

function resolveSelectSize(
  density: ControlDensity | undefined,
  size: SelectSize | null | undefined
): SelectSize {
  if (density === "compact") return "sm"
  if (density === "default") return "md"
  if (density === "comfortable") return "lg"
  return size ?? "md"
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
          // 1px line as an inset outline (snapped to whole device pixels), not an inset box-shadow.
          "pointer-events-none absolute left-1/2 top-1/2 size-[var(--bh-select-checkbox-size)] -translate-x-1/2 -translate-y-1/2 rounded-[var(--bh-select-checkbox-radius)] shadow-[var(--elevation-select-checkbox)] [--elevation-select-checkbox:var(--elevation-component-default)]",
          "outline-solid outline-[length:var(--bh-border-width-default)] outline-offset-[calc(var(--bh-border-width-default)*-1)]",
          "transition-[background-color,outline-color] duration-[var(--bh-duration-press)]",
          checked
            ? "bg-[var(--bh-interactive-checkbox-default)] outline-transparent"
            : "bg-[var(--bh-bg-default)] outline-[color:var(--bh-border-input)]",
          disabled &&
            "bg-[var(--bh-bg-disabled)] shadow-none outline-[color:var(--bh-border-disabled)]"
        )}
      />
      <span
        data-checked={checked ? "true" : undefined}
        className="bh-check-motion absolute left-1/2 top-1/2 flex size-[var(--bh-select-checkbox-icon-size)] -translate-x-1/2 -translate-y-1/2 items-center justify-center text-[var(--bh-interactive-checkbox-content)]"
      >
        <SelectIcon className="size-[var(--bh-select-checkbox-icon-size)]" name="check-fill" />
      </span>
    </span>
  )
}

export {
  Select,
  SelectCheckboxIndicator,
  SelectHelperText,
  SelectItemAvatar,
  SelectItemCompanyLogo,
  SelectItemPaymentIcon,
  SelectItemStatusDot,
  SelectLabel,
  SelectMenu,
  SelectMenuItem,
  SelectMultiTrigger,
  SelectRoot,
  SelectTrigger,
  selectMenu,
  selectMenuItem,
  selectRoot,
  selectTrigger,
}
export type {
  ControlDensity,
  SelectItemType,
  SelectMenuItemProps,
  SelectMultiTriggerProps,
  SelectMultiTriggerTag,
  SelectProps,
  SelectRootProps,
  SelectSelectionType,
  SelectSize,
  SelectStatusTone,
  SelectTriggerProps,
  SelectTriggerType,
  SelectVariant,
  SelectVisualState,
}
