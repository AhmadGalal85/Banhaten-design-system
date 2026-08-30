export type ToggleSize = "sm" | "md"
export type ToggleState = "default" | "hover" | "focused" | "disabled"
export type ToggleFieldControlPosition = "start" | "end"

export type ToggleSizeSpec = {
  figmaLabel: string
  handleSize: string
  height: string
  id: ToggleSize
  label: string
  offset: string
  width: string
}

export const toggleSizes: ToggleSizeSpec[] = [
  {
    id: "sm",
    label: "SM",
    figmaLabel: "Size=sm",
    width: "32px",
    height: "20px",
    handleSize: "14px",
    offset: "12px",
  },
  {
    id: "md",
    label: "MD",
    figmaLabel: "Size=md / label lg",
    width: "40px",
    height: "24px",
    handleSize: "18px",
    offset: "16px",
  },
]

export const toggleStates: { id: ToggleState; label: string }[] = [
  { id: "default", label: "Default" },
  { id: "hover", label: "Hover" },
  { id: "focused", label: "Focused" },
  { id: "disabled", label: "Disabled" },
]

export const toggleFieldControlPositions: {
  id: ToggleFieldControlPosition
  label: string
}[] = [
  { id: "start", label: "Leading" },
  { id: "end", label: "Trailing" },
]

export const toggleTokenNames = [
  "--bh-menu-switch-width",
  "--bh-menu-switch-height",
  "--bh-menu-switch-padding",
  "--bh-menu-switch-handle-size",
  "--bh-space-lg-10",
  "--bh-space-xxs-2",
  "--bh-space-xl-12",
  "--bh-space-3xl-16",
  "--bh-space-5xl-24",
  "--bh-radius-full",
  "--bh-interactive-switch-default",
  "--bh-interactive-switch-hover",
  "--bh-interactive-switch-disabled",
  "--bh-interactive-switch-handle",
  "--bh-interactive-switch-handle-disabled",
  "--bh-interactive-switch-active",
  "--bh-interactive-switch-active-hover",
  "--bh-interactive-switch-active-disabled",
  "--bh-content-default",
  "--bh-content-subtle",
  "--bh-content-disabled",
  "--bh-content-on-light",
  "--bh-text-body-md-medium-font-size",
  "--bh-text-body-md-medium-line-height",
  "--bh-text-body-md-medium-font-weight",
  "--bh-text-body-md-regular-font-size",
  "--bh-text-body-md-regular-line-height",
  "--bh-text-body-md-regular-font-weight",
  "--bh-text-body-xs-regular-font-size",
  "--bh-text-body-xs-regular-line-height",
  "--bh-text-body-xs-regular-font-weight",
  "--elevation-component-default",
  "--elevation-social-button-focus-ring",
]
