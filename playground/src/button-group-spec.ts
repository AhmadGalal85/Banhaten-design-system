export type ButtonGroupSize = "sm" | "md" | "lg"
export type ButtonGroupMode = "default" | "iconOnly"
export type ButtonGroupDirection = "ltr" | "rtl"

export type ButtonGroupSizeSpec = {
  id: ButtonGroupSize
  label: string
  height: number
  itemWidth: number
  rtlItemWidth: number | "auto"
  iconItemWidth: number
  paddingX: number
  iconPaddingX: number
  gap: number
}

export const buttonGroupSizes: ButtonGroupSizeSpec[] = [
  {
    id: "sm",
    label: "SM",
    height: 32,
    itemWidth: 112,
    rtlItemWidth: 108,
    iconItemWidth: 32,
    paddingX: 8,
    iconPaddingX: 6,
    gap: 2,
  },
  {
    id: "md",
    label: "MD",
    height: 36,
    itemWidth: 120,
    rtlItemWidth: 116,
    iconItemWidth: 36,
    paddingX: 10,
    iconPaddingX: 8,
    gap: 4,
  },
  {
    id: "lg",
    label: "LG",
    height: 40,
    itemWidth: 128,
    rtlItemWidth: 124,
    iconItemWidth: 40,
    paddingX: 14,
    iconPaddingX: 10,
    gap: 4,
  },
]

export const buttonGroupModes: {
  id: ButtonGroupMode
  label: string
}[] = [
  { id: "default", label: "Default" },
  { id: "iconOnly", label: "Icon only" },
]

export const buttonGroupDirections: {
  id: ButtonGroupDirection
  label: string
  text: string
}[] = [
  { id: "ltr", label: "LTR", text: "Button" },
  { id: "rtl", label: "RTL", text: "\u0627\u0646\u0642\u0631 \u0647\u0646\u0627" },
]

export const buttonGroupShadowSpecs = [
  {
    token: "--elevation-button-group",
    layers: 3,
    usage:
      "Default Button Group container: inset border ring plus shared component-default shadow.",
  },
  {
    token: "--elevation-button-group-focus-ring",
    layers: 1,
    usage: "Focused group item: 4px outside blue ring at 20% opacity.",
  },
  {
    token: "--elevation-button-group-focus",
    layers: 4,
    usage:
      "Focused Button Group item: surface shadow plus the 4px focus ring.",
  },
]

export const buttonGroupTokenNames = [
  "--bh-button-group-radius",
  "--bh-button-group-bg",
  "--bh-button-group-item-bg",
  "--bh-button-group-item-hover-bg",
  "--bh-button-group-item-pressed-bg",
  "--bh-button-group-item-active-bg",
  "--bh-button-group-item-disabled-bg",
  "--bh-button-group-item-hover",
  "--bh-button-group-border",
  "--bh-button-group-divider",
  "--bh-button-group-content",
  "--bh-button-group-content-default",
  "--bh-button-group-content-active",
  "--bh-button-group-content-disabled",
  "--bh-button-group-icon-size",
  "--bh-button-group-lg-height",
  "--bh-button-group-lg-item-width",
  "--bh-button-group-lg-item-rtl-width",
  "--bh-button-group-lg-gap",
  "--bh-button-group-lg-padding-x",
  "--bh-button-group-lg-icon-padding-x",
  "--bh-button-group-md-height",
  "--bh-button-group-md-item-width",
  "--bh-button-group-md-item-rtl-width",
  "--bh-button-group-md-gap",
  "--bh-button-group-md-padding-x",
  "--bh-button-group-md-icon-padding-x",
  "--bh-button-group-sm-height",
  "--bh-button-group-sm-item-width",
  "--bh-button-group-sm-item-rtl-width",
  "--bh-button-group-sm-gap",
  "--bh-button-group-sm-padding-x",
  "--bh-button-group-sm-icon-padding-x",
  "--bh-text-button-font-size",
  "--bh-text-button-line-height",
  "--bh-text-button-letter-spacing",
  "--bh-text-button-font-weight",
  "--elevation-button-group",
  "--elevation-button-group-focus-ring",
  "--elevation-button-group-focus",
]
