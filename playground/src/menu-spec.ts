export type MenuItemKind =
  | "default"
  | "multiline"
  | "action"
  | "progress"
  | "button"
  | "label"
  | "caption"
  | "divider"

export type MenuItemState = "default" | "hover" | "disabled"
export type MenuDirection = "ltr" | "rtl"

export type MenuItemKindSpec = {
  id: MenuItemKind
  label: string
  width: number
  height: number
}

export const menuItemKinds: MenuItemKindSpec[] = [
  { id: "default", label: "Default", width: 355, height: 36 },
  { id: "multiline", label: "Multi line", width: 402, height: 48 },
  { id: "action", label: "Call to Action", width: 240, height: 48 },
  { id: "progress", label: "Progress", width: 228, height: 44 },
  { id: "button", label: "Button", width: 228, height: 40 },
  { id: "label", label: "Label", width: 240, height: 28 },
  { id: "caption", label: "Caption", width: 240, height: 28 },
  { id: "divider", label: "Divider", width: 228, height: 4 },
]

export const menuItemStates: {
  id: MenuItemState
  label: string
}[] = [
  { id: "default", label: "Default" },
  { id: "hover", label: "Hover" },
  { id: "disabled", label: "Disabled" },
]

export const menuDirections: {
  id: MenuDirection
  label: string
  text: string
  support: string
  action: string
}[] = [
  {
    id: "ltr",
    label: "LTR",
    text: "Text item",
    support: "Supporting text",
    action: "Button",
  },
  {
    id: "rtl",
    label: "RTL",
    text: "\u0639\u0646\u0635\u0631 \u0646\u0635\u064a",
    support: "\u0627\u0644\u0646\u0635 \u0627\u0644\u062f\u0627\u0639\u0645",
    action: "\u0627\u0646\u0642\u0631 \u0647\u0646\u0627",
  },
]

export const menuShadowSpecs = [
  {
    token: "--shadow-menu",
    layers: 3,
    usage:
      "Menu surface shadow: inset border ring stacked above the shared component-default shadow.",
  },
]

export const menuTokenNames = [
  "--bh-menu-width",
  "--bh-menu-item-default-width",
  "--bh-menu-item-multiline-width",
  "--bh-menu-item-action-width",
  "--bh-menu-bg",
  "--bh-menu-border",
  "--bh-menu-radius",
  "--bh-menu-gap",
  "--bh-menu-padding-y",
  "--bh-menu-item-bg",
  "--bh-menu-item-hover-bg",
  "--bh-menu-item-radius",
  "--bh-menu-item-padding-x",
  "--bh-menu-item-gap",
  "--bh-menu-item-slot-gap",
  "--bh-menu-item-default-height",
  "--bh-menu-item-multiline-height",
  "--bh-menu-item-action-height",
  "--bh-menu-item-progress-height",
  "--bh-menu-item-button-height",
  "--bh-menu-item-label-height",
  "--bh-menu-item-caption-height",
  "--bh-menu-item-divider-height",
  "--bh-menu-leading-icon-size",
  "--bh-menu-trailing-icon-size",
  "--bh-menu-badge-height",
  "--bh-menu-switch-width",
  "--bh-menu-switch-height",
  "--bh-menu-action-height",
  "--bh-menu-progress-height",
  "--bh-text-body-md-regular-font-size",
  "--bh-text-body-md-regular-line-height",
  "--bh-text-body-2xs-regular-font-size",
  "--bh-text-body-2xs-regular-line-height",
  "--bh-text-body-xs-medium-font-size",
  "--bh-text-body-xs-medium-line-height",
  "--shadow-menu",
]
