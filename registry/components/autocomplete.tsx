"use client"

import * as React from "react"
import { SearchIcon } from "@/components/ui/icons"

import { Input, type InputSize, type InputVariant, type InputVisualState } from "./input"
import {
  SelectHelperText,
  SelectLabel,
  SelectMenu,
  SelectMenuItem,
  SelectRoot,
  type SelectItemType,
} from "./select"
import { Tag, type TagSize } from "./tag"
import { Popover, PopoverAnchor, PopoverContent } from "./popover"

import { useInteractionSound } from "@/hooks/use-interaction-sound"
import { cn } from "@/lib/utils"
import { useListboxNavigation } from "@/hooks/use-listbox-navigation"
import { useWindowPortal } from "@/hooks/use-window-portal"

type AutocompleteSelectionMode = "single" | "multiple"
type AutocompleteValue = string | string[] | undefined

type AutocompleteOption = {
  addonText?: React.ReactNode
  disabled?: boolean
  itemType?: SelectItemType
  keywords?: string[]
  label: React.ReactNode
  media?: React.ReactNode | false
  value: string
}

type AutocompleteFilter = (
  options: AutocompleteOption[],
  inputValue: string
) => AutocompleteOption[]

type AutocompleteMessages = {
  emptyText: React.ReactNode
  tagRemoveLabel: (label: string) => string
}

const arabicAutocompleteMessages: AutocompleteMessages = {
  emptyText: "لا توجد نتائج",
  tagRemoveLabel: (label) => label ? `إزالة ${label}` : "إزالة الخيار",
}

type AutocompleteInputProps = Omit<
  React.ComponentProps<"input">,
  | "className"
  | "defaultValue"
  | "dir"
  | "disabled"
  | "id"
  | "size"
  | "value"
>

type AutocompleteProps = Omit<
  React.ComponentProps<"div">,
  "defaultValue" | "dir" | "onChange"
> & {
  clearInputOnSelect?: boolean
  defaultInputValue?: string
  defaultOpen?: boolean
  defaultValue?: string | string[]
  dir?: "ltr" | "rtl" | "auto"
  disabled?: boolean
  emptyText?: React.ReactNode
  errorMessage?: React.ReactNode
  filterOptions?: AutocompleteFilter
  hasHelperText?: boolean
  hasInformationIcon?: boolean
  hasLabel?: boolean
  helperText?: React.ReactNode
  inputClassName?: string
  inputId?: string
  inputProps?: AutocompleteInputProps
  inputValue?: string
  isOptional?: boolean
  isRequired?: boolean
  label?: React.ReactNode
  menuClassName?: string
  messages?: Partial<AutocompleteMessages>
  name?: string
  onInputValueChange?: (value: string) => void
  onOpenChange?: (open: boolean) => void
  onValueChange?: (
    value: AutocompleteValue,
    option: AutocompleteOption | AutocompleteOption[] | null
  ) => void
  open?: boolean
  optionalText?: React.ReactNode
  options: AutocompleteOption[]
  placeholder?: string
  selectionMode?: AutocompleteSelectionMode
  size?: InputSize
  state?: InputVisualState
  tagListClassName?: string
  tagSize?: TagSize
  variant?: InputVariant
  value?: string | string[]
}

const Autocomplete = React.forwardRef<HTMLDivElement, AutocompleteProps>(
  function Autocomplete(
    {
      className,
      clearInputOnSelect,
      defaultInputValue,
      defaultOpen = false,
      defaultValue,
      dir,
      disabled = false,
      messages,
      emptyText = messages?.emptyText ?? "No results found",
      errorMessage,
      filterOptions = defaultFilterOptions,
      hasHelperText,
      hasInformationIcon = false,
      hasLabel,
      helperText,
      inputClassName,
      inputId,
      inputProps,
      inputValue,
      isOptional = false,
      isRequired = false,
      label,
      menuClassName,
      name,
      onInputValueChange,
      onOpenChange,
      onBlur: onRootBlur,
      onValueChange,
      open,
      optionalText,
      options,
      placeholder,
      selectionMode = "single",
      size = "md",
      state,
      tagListClassName,
      tagSize,
      value,
      variant = "default",
      ...props
    },
    ref
  ) {
    const play = useInteractionSound()
    const generatedInputId = React.useId()
    const generatedListboxId = React.useId()
    const resolvedInputId = inputId || generatedInputId
    const listboxId = `${resolvedInputId}-${generatedListboxId}-listbox`
    const rootRef = React.useRef<HTMLDivElement | null>(null)
    const inWindow = useWindowPortal() !== null
    const isMultiple = selectionMode === "multiple"
    const isValueControlled = value !== undefined
    const isInputControlled = inputValue !== undefined
    const isOpenControlled = open !== undefined
    const [uncontrolledValue, setUncontrolledValue] =
      React.useState<AutocompleteValue>(defaultValue)
    const [uncontrolledInputValue, setUncontrolledInputValue] =
      React.useState(
        defaultInputValue ??
          getInitialInputValue(defaultValue, selectionMode, options)
      )
    const [uncontrolledOpen, setUncontrolledOpen] = React.useState(defaultOpen)

    const selectedValue = isValueControlled ? value : uncontrolledValue
    const selectedValues = normalizeSelectedValues(selectedValue, isMultiple)
    const query = isInputControlled ? inputValue : uncontrolledInputValue
    const isDisabled = disabled || state === "disabled"
    const isError = state === "error" && !isDisabled
    const selectedOptions = React.useMemo(
      () => getSelectedOptions(options, selectedValues),
      [options, selectedValues]
    )
    const filteredOptions = React.useMemo(
      () => filterOptions(options, query),
      [filterOptions, options, query]
    )
    const hasSelection = selectedValues.length > 0
    const visualState: InputVisualState = isDisabled
      ? "disabled"
      : isError
        ? "error"
        : state ?? (hasSelection || query ? "filled" : "default")
    const shouldRenderLabel = hasLabel ?? hasRenderableContent(label)
    const helperContent = isError ? (errorMessage ?? helperText) : helperText
    const shouldRenderHelper =
      hasHelperText ?? hasRenderableContent(helperContent)
    const menuOpen =
      !isDisabled &&
      (isOpenControlled ? Boolean(open) : uncontrolledOpen) &&
      (filteredOptions.length > 0 || hasRenderableContent(emptyText))
    const listbox = useListboxNavigation({
      idPrefix: listboxId,
      isDisabled: (option) => Boolean(option.disabled),
      open: menuOpen,
      options: filteredOptions,
    })
    const activeIndex = listbox.activeIndex
    const activeOption = filteredOptions[activeIndex]
    // Library Input Tags and Select Tags use the xs Tag at every field size.
    const resolvedTagSize = tagSize ?? ("xs" as const)
    const clearOnSelect = clearInputOnSelect ?? isMultiple

    function setRootRef(node: HTMLDivElement | null) {
      rootRef.current = node

      if (typeof ref === "function") {
        ref(node)
      } else if (ref) {
        ref.current = node
      }
    }

    function setMenuOpen(nextOpen: boolean) {
      if (!isOpenControlled) {
        setUncontrolledOpen(nextOpen)
      }

      onOpenChange?.(nextOpen)
    }

    function setQuery(nextQuery: string) {
      if (!isInputControlled) {
        setUncontrolledInputValue(nextQuery)
      }

      onInputValueChange?.(nextQuery)
    }

    function setSelectedValue(
      nextValue: AutocompleteValue,
      option: AutocompleteOption | AutocompleteOption[] | null
    ) {
      if (!isValueControlled) {
        setUncontrolledValue(nextValue)
      }

      onValueChange?.(nextValue, option)
    }

    function selectOption(option: AutocompleteOption) {
      if (option.disabled) return
      play?.(isMultiple && selectedValues.includes(option.value) ? "remove" : "select")

      if (isMultiple) {
        const nextValues = selectedValues.includes(option.value)
          ? selectedValues.filter((item) => item !== option.value)
          : [...selectedValues, option.value]

        setSelectedValue(nextValues, getSelectedOptions(options, nextValues))
        setQuery(clearOnSelect ? "" : query)
        setMenuOpen(true)
        return
      }

      setSelectedValue(option.value, option)
      setQuery(clearOnSelect ? "" : getOptionText(option))
      setMenuOpen(false)
    }

    function removeSelectedValue(valueToRemove: string) {
      play?.("remove")
      const nextValues = selectedValues.filter((item) => item !== valueToRemove)
      setSelectedValue(
        isMultiple ? nextValues : nextValues[0],
        getSelectedOptions(options, nextValues)
      )
    }

    function handleInputChange(event: React.ChangeEvent<HTMLInputElement>) {
      inputProps?.onChange?.(event)
      if (event.defaultPrevented) return

      setQuery(event.currentTarget.value)
      setMenuOpen(true)
    }

    function handleInputFocus(event: React.FocusEvent<HTMLInputElement>) {
      inputProps?.onFocus?.(event)
      if (!event.defaultPrevented) setMenuOpen(true)
    }

    function handleRootBlur(event: React.FocusEvent<HTMLDivElement>) {
      onRootBlur?.(event)
      if (event.defaultPrevented) return

      if (
        event.relatedTarget instanceof Node &&
        event.currentTarget.contains(event.relatedTarget)
      ) {
        return
      }

      setMenuOpen(false)
    }

    function handleInputClick(event: React.MouseEvent<HTMLInputElement>) {
      inputProps?.onClick?.(event)
      if (!event.defaultPrevented) setMenuOpen(true)
    }

    function handleInputKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
      inputProps?.onKeyDown?.(event)
      if (event.defaultPrevented) return

      if (event.key === "ArrowDown") {
        event.preventDefault()
        setMenuOpen(true)
        listbox.move(1)
        return
      }

      if (event.key === "ArrowUp") {
        event.preventDefault()
        setMenuOpen(true)
        listbox.move(-1)
        return
      }

      if (event.key === "Home" && menuOpen) {
        event.preventDefault()
        listbox.moveToEdge("first")
        return
      }

      if (event.key === "End" && menuOpen) {
        event.preventDefault()
        listbox.moveToEdge("last")
        return
      }

      if (event.key === "Enter" && menuOpen && activeOption) {
        event.preventDefault()
        selectOption(activeOption)
        return
      }

      if (event.key === "Escape") {
        setMenuOpen(false)
        return
      }

      if (
        event.key === "Backspace" &&
        isMultiple &&
        query.length === 0 &&
        selectedValues.length > 0
      ) {
        removeSelectedValue(selectedValues[selectedValues.length - 1])
      }
    }

    return (
      <SelectRoot
        data-selection-mode={selectionMode}
        data-slot="autocomplete-root"
        data-state={visualState}
        data-variant={variant}
        dir={dir}
        ref={setRootRef}
        className={cn(
          "[--bh-select-width:var(--bh-input-width)] [--bh-select-menu-width:var(--bh-select-width)]",
          className
        )}
        {...props}
        onBlur={handleRootBlur}
      >
        {shouldRenderLabel ? (
          <SelectLabel
            hasInformationIcon={hasInformationIcon}
            htmlFor={resolvedInputId}
            isOptional={isOptional}
            isRequired={isRequired}
            optionalText={optionalText}
          >
            {label}
          </SelectLabel>
        ) : null}

        {isMultiple && selectedOptions.length > 0 ? (
          <div
            data-slot="autocomplete-tags"
            className={cn(
              "flex min-w-0 flex-wrap gap-[var(--bh-space-xs-4)]",
              tagListClassName
            )}
          >
            {selectedOptions.map((option) => (
              <Tag
                closeLabel={(messages?.tagRemoveLabel ?? formatRemoveLabel)(getOptionText(option))}
                disabled={isDisabled}
                key={option.value}
                showCloseButton
                size={resolvedTagSize}
                onClose={() => removeSelectedValue(option.value)}
              >
                {option.label}
              </Tag>
            ))}
          </div>
        ) : null}

        <Popover
          className="w-full"
          open={menuOpen}
          onOpenChange={setMenuOpen}
        >
          {/* Anchor the menu to the whole field frame, not the inner text box,
              so it matches the field's width and starts at its edge. */}
          <PopoverAnchor className="flex w-full">
            <Input
            aria-activedescendant={listbox.activeOptionId}
            aria-autocomplete="list"
            aria-controls={menuOpen ? listboxId : undefined}
            aria-describedby={shouldRenderHelper ? `${resolvedInputId}-helper` : undefined}
            aria-expanded={menuOpen}
            aria-haspopup="listbox"
            aria-invalid={isError || undefined}
            disabled={isDisabled}
            hasHelperText={false}
            hasInformationIcon={false}
            hasLabel={false}
            id={resolvedInputId}
            kind="default"
            leadingIcon={
              <SearchIcon
                aria-hidden="true"
                className="size-[var(--bh-input-icon-size)]"
                focusable="false"
              />
            }
            placeholder={placeholder}
            role="combobox"
            size={size}
            state={visualState}
            value={query}
            variant={variant}
            className={cn("w-full", inputClassName)}
            {...inputProps}
            onChange={handleInputChange}
            onClick={handleInputClick}
            onFocus={handleInputFocus}
            onKeyDown={handleInputKeyDown}
            />
          </PopoverAnchor>

          <PopoverContent
            align="start"
            role="presentation"
            showArrow={false}
            size="auto"
            className="w-[var(--radix-popper-anchor-width,var(--bh-select-menu-width))] bg-transparent p-0 shadow-none [--bh-shadow-behind:none]"
            data-bh-surface-shell=""
            onOpenAutoFocus={(event) => event.preventDefault()}
            onInteractOutside={(event) => {
              // The field opens the menu itself and hosts the tag remove
              // buttons. Without this, Radix treats the focus that opens the
              // menu, and any press on the open field, as an outside
              // interaction and closes it again.
              if (
                event.target instanceof Node &&
                rootRef.current?.contains(event.target)
              ) {
                event.preventDefault()
              }
            }}
          >
            <SelectMenu
              aria-multiselectable={isMultiple || undefined}
              id={listboxId}
              className={cn(
                "max-h-[var(--bh-autocomplete-menu-max-height,var(--bh-space-18xl-320))] overflow-y-auto",
                inWindow &&
                  "max-h-[min(var(--bh-autocomplete-menu-max-height,var(--bh-space-18xl-320)),var(--radix-popper-available-height))]",
                menuClassName
              )}
            >
              {filteredOptions.length > 0 ? (
                filteredOptions.map((option, index) => (
                  <SelectMenuItem
                    aria-selected={selectedValues.includes(option.value)}
                    data-active={activeIndex === index ? "true" : undefined}
                    disabled={option.disabled}
                    id={listbox.optionId(index)}
                    itemType={option.itemType}
                    key={option.value}
                    label={option.label}
                    media={option.media}
                    addonText={option.addonText}
                    selected={selectedValues.includes(option.value)}
                    selectionType="default"
                    value={option.value}
                    className={cn(
                      activeIndex === index &&
                        "[&>[data-slot=select-menu-item-content]]:bg-[var(--bh-select-item-hover-bg)]"
                    )}
                    onClick={() => selectOption(option)}
                    onMouseDown={(event) => event.preventDefault()}
                    onMouseEnter={() => {
                      if (!option.disabled) listbox.setActiveIndex(index)
                    }}
                  />
                ))
              ) : (
                <div
                  data-slot="autocomplete-empty"
                  role="status"
                  className="px-[var(--bh-select-item-padding-x)] py-[var(--bh-space-md-8)] text-start text-[length:var(--bh-text-body-sm-regular-font-size)] font-[var(--bh-text-body-sm-regular-font-weight)] leading-[var(--bh-text-body-sm-regular-line-height)] tracking-[var(--bh-text-body-sm-regular-letter-spacing)] text-[var(--bh-content-subtle)]"
                >
                  <span dir="auto">{emptyText}</span>
                </div>
              )}
            </SelectMenu>
          </PopoverContent>
        </Popover>

        {shouldRenderHelper ? (
          <SelectHelperText
            id={`${resolvedInputId}-helper`}
            type={isError ? "error" : "default"}
          >
            {helperContent}
          </SelectHelperText>
        ) : null}

        {name
          ? selectedValues.map((selectedItem) => (
              <input
                key={selectedItem}
                name={name}
                type="hidden"
                value={selectedItem}
              />
            ))
          : null}
      </SelectRoot>
    )
  }
)

function defaultFilterOptions(
  options: AutocompleteOption[],
  inputValue: string
) {
  const normalizedInput = normalizeSearchText(inputValue.trim())

  if (!normalizedInput) return options

  return options.filter((option) =>
    normalizeSearchText(getSearchText(option)).includes(normalizedInput)
  )
}

// Search both sides without changing the displayed name or the value submitted.
function normalizeSearchText(text: string) {
  return text
    .toLocaleLowerCase()
    .replace(/[\u0640\u064b-\u0652\u0670]/g, "")
    .replace(/[أإآٱ]|ا[\u0653-\u0655]/g, "ا")
}

function getSearchText(option: AutocompleteOption) {
  return [getOptionText(option), option.value, ...(option.keywords || [])]
    .filter(Boolean)
    .join(" ")
}

function getOptionText(option: AutocompleteOption) {
  if (
    typeof option.label === "string" ||
    typeof option.label === "number" ||
    typeof option.label === "bigint"
  ) {
    return String(option.label)
  }

  return option.value
}

function normalizeSelectedValues(
  value: AutocompleteValue,
  multiple: boolean
) {
  if (Array.isArray(value)) return value
  if (!value) return []

  return multiple ? [value] : [value]
}

function getSelectedOptions(
  options: AutocompleteOption[],
  values: string[]
) {
  const selectedValues = new Set(values)
  return options.filter((option) => selectedValues.has(option.value))
}

function getInitialInputValue(
  defaultValue: string | string[] | undefined,
  selectionMode: AutocompleteSelectionMode,
  options: AutocompleteOption[]
) {
  if (selectionMode === "multiple" || Array.isArray(defaultValue) || !defaultValue) {
    return ""
  }

  const option = options.find((item) => item.value === defaultValue)
  return option ? getOptionText(option) : ""
}

function hasRenderableContent(content: React.ReactNode) {
  return (
    content !== undefined &&
    content !== null &&
    content !== false &&
    content !== ""
  )
}

function formatRemoveLabel(optionText: string) {
  return optionText ? `Remove ${optionText}` : "Remove option"
}

export { Autocomplete, arabicAutocompleteMessages, defaultFilterOptions }
export type {
  AutocompleteFilter,
  AutocompleteMessages,
  AutocompleteOption,
  AutocompleteProps,
  AutocompleteSelectionMode,
}
