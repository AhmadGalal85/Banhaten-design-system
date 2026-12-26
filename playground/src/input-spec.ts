export type InputSize = "sm" | "md" | "lg"
export type InputVariant = "default" | "soft"
export type InputState = "default" | "filled" | "error" | "disabled"
export type InputKind =
  | "default"
  | "shortcut"
  | "add-on"
  | "inline-add-on"
  | "tags"
  | "inline-tags"
  | "trailing-dropdown"
  | "leading-dropdown"
  | "quantity"
  | "quantity-2"
  | "quantity-compact"
  | "trailing-button"
  | "leading-button"
export type InputDirection = "ltr" | "rtl"

export const inputSizes: {
  id: InputSize
  label: string
  fieldHeight: number
  rootHeight: number
}[] = [
  { id: "sm", label: "SM", fieldHeight: 32, rootHeight: 84 },
  { id: "md", label: "MD", fieldHeight: 36, rootHeight: 88 },
  { id: "lg", label: "LG", fieldHeight: 40, rootHeight: 92 },
]

export const inputVariants: {
  id: InputVariant
  label: string
}[] = [
  { id: "default", label: "Default" },
  { id: "soft", label: "Soft" },
]

export const inputStates: {
  id: InputState
  label: string
}[] = [
  { id: "default", label: "Default" },
  { id: "filled", label: "Filled" },
  { id: "error", label: "Error" },
  { id: "disabled", label: "Disabled" },
]

export const inputKinds: {
  id: InputKind
  label: string
}[] = [
  { id: "default", label: "Default" },
  { id: "shortcut", label: "ShortCut" },
  { id: "add-on", label: "Add-on" },
  { id: "inline-add-on", label: "Inline Add-on" },
  { id: "tags", label: "Tags" },
  { id: "inline-tags", label: "Inline Tags" },
  { id: "trailing-dropdown", label: "Trailing Dropdown" },
  { id: "leading-dropdown", label: "Leading Dropdown" },
  { id: "quantity", label: "Quantity" },
  { id: "quantity-2", label: "Quantity 2" },
  { id: "quantity-compact", label: "Quantity Compact" },
  { id: "trailing-button", label: "Trailing Button" },
  { id: "leading-button", label: "Leading Button" },
]

export const inputDirections: {
  id: InputDirection
  label: string
}[] = [
  { id: "ltr", label: "LTR" },
  { id: "rtl", label: "RTL" },
]

export const inputShadowSpecs = [
  {
    token: "--elevation-component-default",
    layers: 2,
    usage:
      "Figma Shadow/component/default: 0 1 2 drop shadow plus bottom inset.",
  },
  {
    token: "--elevation-input",
    layers: 3,
    usage: "Input surface: inset border ring stacked above the shared component-default shadow.",
  },
  {
    token: "--elevation-input-focus-ring",
    layers: 1,
    usage: "Focused input ring from the Figma focus state.",
  },
]

export const inputTokenNames = [
  "--bh-input-width",
  "--bh-input-lg-height",
  "--bh-input-lg-padding-x",
  "--bh-input-sm-height",
  "--bh-input-md-height",
  "--bh-input-radius",
  "--bh-input-sm-padding-x",
  "--bh-input-md-padding-x",
  "--bh-input-label-gap",
  "--bh-input-helper-gap",
  "--bh-input-inline-tags-gap",
  "--bh-input-content-gap",
  "--bh-input-inline-gap",
  "--bh-input-icon-size",
  "--bh-input-info-icon-size",
  "--bh-input-chevron-size",
  "--bh-input-stepper-icon-size",
  "--bh-input-tag-height",
  "--bh-input-tag-padding-x",
  "--bh-input-segment-padding-x",
  "--bh-input-segment-gap",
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
  "--bh-text-body-xs-medium-font-size",
  "--bh-text-body-xs-medium-line-height",
  "--bh-text-body-xs-medium-letter-spacing",
  "--bh-text-body-xs-medium-font-weight",
  "--bh-interactive-input-default",
  "--bh-interactive-input-soft",
  "--bh-interactive-input-disabled",
  "--bh-interactive-input-soft-disabled",
  "--bh-interactive-secondary-default",
  "--bh-interactive-secondary-disabled",
  "--bh-border-input",
  "--bh-border-disabled",
  "--bh-border-focus",
  "--bh-border-danger-strong",
  "--bh-border-default",
  "--bh-content-default",
  "--bh-content-subtle",
  "--bh-content-muted",
  "--bh-content-disabled",
  "--bh-content-danger-default",
  "--elevation-component-default",
  "--elevation-input",
  "--elevation-input-focus-ring",
]
