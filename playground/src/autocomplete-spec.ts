export type AutocompleteSize = "md" | "sm"
export type AutocompleteVariant = "default" | "soft"
export type AutocompleteState = "default" | "filled" | "error" | "disabled"
export type AutocompleteMode = "single" | "multiple"
export type AutocompleteDirection = "ltr" | "rtl"

export const autocompleteSizes: {
  id: AutocompleteSize
  label: string
  fieldHeight: number
}[] = [
  { id: "md", label: "MD", fieldHeight: 36 },
  { id: "sm", label: "SM", fieldHeight: 32 },
]

export const autocompleteVariants: {
  id: AutocompleteVariant
  label: string
}[] = [
  { id: "default", label: "Default" },
  { id: "soft", label: "Soft" },
]

export const autocompleteStates: {
  id: AutocompleteState
  label: string
}[] = [
  { id: "default", label: "Default" },
  { id: "filled", label: "Filled" },
  { id: "error", label: "Error" },
  { id: "disabled", label: "Disabled" },
]

export const autocompleteModes: {
  id: AutocompleteMode
  label: string
}[] = [
  { id: "single", label: "Single" },
  { id: "multiple", label: "Multiple" },
]

export const autocompleteDirections: {
  id: AutocompleteDirection
  label: string
  placeholder: string
  value: string
}[] = [
  {
    id: "ltr",
    label: "LTR",
    placeholder: "Search people",
    value: "ahmed",
  },
  {
    id: "rtl",
    label: "RTL",
    placeholder: "ابحث عن شخص",
    value: "nora",
  },
]

export const autocompleteTokenNames = [
  "--bh-input-width",
  "--bh-input-sm-height",
  "--bh-input-md-height",
  "--bh-input-radius",
  "--bh-input-sm-padding-x",
  "--bh-input-md-padding-x",
  "--bh-input-content-gap",
  "--bh-input-icon-size",
  "--bh-select-width",
  "--bh-select-field-gap",
  "--bh-select-label-gap",
  "--bh-select-menu-width",
  "--bh-select-menu-offset",
  "--bh-select-menu-radius",
  "--bh-select-menu-bg",
  "--bh-select-menu-padding-y",
  "--bh-select-item-min-height",
  "--bh-select-item-padding-x",
  "--bh-select-item-content-padding",
  "--bh-select-item-gap",
  "--bh-select-item-radius",
  "--bh-select-item-hover-bg",
  "--bh-select-item-selected-padding-end",
  "--bh-select-item-check-offset",
  "--bh-select-check-color",
  "--bh-space-xs-4",
  "--bh-text-body-sm-regular-font-size",
  "--bh-text-body-sm-regular-line-height",
  "--bh-text-body-sm-regular-letter-spacing",
  "--bh-text-body-sm-regular-font-weight",
  "--bh-content-default",
  "--bh-content-subtle",
  "--bh-content-disabled",
  "--elevation-input",
  "--elevation-input-focus-ring",
  "--elevation-select-menu",
]
