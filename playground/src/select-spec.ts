export type SelectSize = "lg" | "md" | "comfortable"
export type SelectVariant = "default" | "soft"
export type SelectState = "default" | "filled" | "error" | "disabled"
export type SelectDirection = "ltr" | "rtl"
export type SelectItemType =
  | "default"
  | "icon"
  | "avatar"
  | "company"
  | "payment"
  | "dot"
export type SelectSelectionType = "default" | "checkbox"
export type SelectItemState = "default" | "disabled"

export type SelectSizeSpec = {
  id: SelectSize
  label: string
  fieldHeight: number
  triggerPaddingY: number
}

export const selectSizes: SelectSizeSpec[] = [
  { id: "comfortable", label: "Comfortable", fieldHeight: 92, triggerPaddingY: 8 },
  { id: "lg", label: "LG", fieldHeight: 88, triggerPaddingY: 6 },
  { id: "md", label: "MD", fieldHeight: 84, triggerPaddingY: 4 },
]

export const selectVariants: {
  id: SelectVariant
  label: string
}[] = [
  { id: "default", label: "Default" },
  { id: "soft", label: "Soft" },
]

export const selectStates: {
  id: SelectState
  label: string
}[] = [
  { id: "default", label: "Default" },
  { id: "filled", label: "Filled" },
  { id: "error", label: "Error" },
  { id: "disabled", label: "Disabled" },
]

export const selectDirections: {
  id: SelectDirection
  label: string
  placeholder: string
  value: string
  itemLabel: string
  itemAddon: string
}[] = [
  {
    id: "ltr",
    label: "LTR",
    placeholder: "Select User",
    value: "Username",
    itemLabel: "Select item",
    itemAddon: "Add on Text",
  },
  {
    id: "rtl",
    label: "RTL",
    placeholder: "\u0627\u062e\u062a\u0631 \u0645\u0633\u062a\u062e\u062f\u0645",
    value: "\u0627\u0633\u0645 \u0627\u0644\u0645\u0633\u062a\u062e\u062f\u0645",
    itemLabel: "\u062d\u062f\u062f",
    itemAddon: "\u0625\u0636\u0627\u0641\u0629 \u0646\u0635",
  },
]

export const selectItemTypes: {
  id: SelectItemType
  label: string
  description: string
}[] = [
  { id: "default", label: "Text", description: "Plain label and add-on text" },
  { id: "icon", label: "Icon", description: "20px icon slot" },
  { id: "avatar", label: "User", description: "20px avatar media" },
  { id: "company", label: "Company", description: "20px company mark media" },
  { id: "payment", label: "Payment", description: "28.333px by 20px card media" },
  { id: "dot", label: "Status", description: "8px status dot in a 20px slot" },
]

export const selectSelectionTypes: {
  id: SelectSelectionType
  label: string
}[] = [
  { id: "default", label: "Check at end" },
  { id: "checkbox", label: "Checkbox" },
]

export const selectItemStates: {
  id: SelectItemState
  label: string
}[] = [
  { id: "default", label: "Default" },
  { id: "disabled", label: "Disabled" },
]

export const selectShadowSpecs = [
  {
    token: "--elevation-select-trigger",
    layers: 3,
    usage: "Select trigger surface: inset border ring plus shared component-default shadow.",
  },
  {
    token: "--elevation-select-focus-ring",
    layers: 1,
    usage: "Focused trigger: 1px brand border and a 4px outside brand ring at 30% opacity.",
  },
  {
    token: "--elevation-select-menu",
    layers: 3,
    usage: "Dropdown menu surface shadow: inset menu border ring plus the Figma Shadow/lg effect.",
  },
  {
    token: "--elevation-select-checkbox",
    layers: 3,
    usage: "Checkbox surface inside checkbox menu rows.",
  },
]

export const selectTokenNames = [
  "--bh-select-width",
  "--bh-select-field-gap",
  "--bh-select-label-gap",
  "--bh-select-trigger-radius",
  "--bh-select-trigger-bg",
  "--bh-select-trigger-bg-soft",
  "--bh-select-trigger-bg-soft-disabled",
  "--bh-select-trigger-bg-disabled",
  "--bh-select-trigger-border",
  "--bh-select-trigger-border-focus",
  "--bh-select-trigger-border-error",
  "--bh-select-trigger-border-disabled",
  "--bh-select-trigger-gap",
  "--bh-select-trigger-padding-x",
  "--bh-select-trigger-padding-y-comfortable",
  "--bh-select-trigger-padding-y-lg",
  "--bh-select-trigger-padding-y-md",
  "--bh-select-trigger-height-comfortable",
  "--bh-select-trigger-height-lg",
  "--bh-select-trigger-height-md",
  "--bh-select-trigger-icon-color",
  "--bh-select-content-gap",
  "--bh-select-value-padding-inline",
  "--bh-select-icon-slot-size",
  "--bh-select-icon-size",
  "--bh-select-menu-width",
  "--bh-select-menu-offset",
  "--bh-select-menu-radius",
  "--bh-select-menu-bg",
  "--bh-select-menu-border",
  "--bh-select-menu-padding-y",
  "--bh-select-menu-list-gap",
  "--bh-select-item-min-height",
  "--bh-select-item-padding-x",
  "--bh-select-item-content-padding",
  "--bh-select-item-gap",
  "--bh-select-item-radius",
  "--bh-select-item-hover-bg",
  "--bh-select-item-value-padding-x",
  "--bh-select-item-selected-padding-end",
  "--bh-select-item-check-offset",
  "--bh-select-media-inset",
  "--bh-select-check-color",
  "--bh-select-checkbox-size",
  "--bh-select-checkbox-icon-size",
  "--bh-select-checkbox-radius",
  "--bh-select-status-dot-size",
  "--bh-select-payment-width",
  "--bh-select-payment-height",
  "--bh-select-payment-radius",
  "--bh-text-body-sm-medium-font-size",
  "--bh-text-body-sm-medium-line-height",
  "--bh-text-body-sm-medium-letter-spacing",
  "--bh-text-body-sm-medium-font-weight",
  "--bh-text-body-md-regular-font-size",
  "--bh-text-body-md-regular-line-height",
  "--bh-text-body-md-regular-letter-spacing",
  "--bh-text-body-md-regular-font-weight",
  "--bh-text-body-xs-regular-font-size",
  "--bh-text-body-xs-regular-line-height",
  "--bh-text-body-xs-regular-letter-spacing",
  "--bh-text-body-xs-regular-font-weight",
  "--bh-text-body-2xs-regular-font-size",
  "--bh-text-body-2xs-regular-line-height",
  "--bh-text-body-2xs-regular-letter-spacing",
  "--bh-text-body-2xs-regular-font-weight",
  "--elevation-select-trigger",
  "--elevation-select-focus-ring",
  "--elevation-select-danger-focus-ring",
  "--elevation-select-menu",
  "--elevation-select-checkbox",
]
