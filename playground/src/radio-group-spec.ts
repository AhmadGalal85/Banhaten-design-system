import type {
  RadioFieldControlPosition,
  RadioGroupOrientation,
  RadioGroupVisualState,
} from "@/components/ui/radio-group"

export type {
  RadioFieldControlPosition,
  RadioGroupOrientation,
  RadioGroupVisualState,
}

export const radioGroupStates: {
  id: RadioGroupVisualState
  label: string
}[] = [
  { id: "default", label: "Default" },
  { id: "error", label: "Error" },
  { id: "disabled", label: "Disabled" },
]

export const radioGroupOrientations: {
  id: RadioGroupOrientation
  label: string
}[] = [
  { id: "vertical", label: "Vertical" },
  { id: "horizontal", label: "Horizontal" },
]

export const radioFieldControlPositions: {
  id: RadioFieldControlPosition
  label: string
}[] = [
  { id: "start", label: "Start" },
  { id: "end", label: "End" },
]

export const radioGroupTokenNames = [
  "--bh-bg-default",
  "--bh-bg-disabled",
  "--bh-bg-always-white",
  "--bh-border-input",
  "--bh-border-brand-strong",
  "--bh-border-danger-strong",
  "--bh-border-disabled",
  "--bh-content-default",
  "--bh-content-subtle",
  "--bh-content-disabled",
  "--bh-content-danger-default",
  "--bh-interactive-radiobutton-default",
  "--bh-interactive-radiobutton-hover",
  "--bh-text-body-sm-medium-font-size",
  "--bh-text-body-sm-medium-line-height",
  "--bh-text-body-sm-medium-letter-spacing",
  "--bh-text-body-sm-medium-font-weight",
  "--bh-text-body-md-regular-font-size",
  "--bh-text-body-md-regular-line-height",
  "--bh-text-body-md-regular-letter-spacing",
  "--bh-text-body-md-regular-font-weight",
  "--bh-text-body-md-medium-font-size",
  "--bh-text-body-md-medium-line-height",
  "--bh-text-body-md-medium-letter-spacing",
  "--bh-text-body-md-medium-font-weight",
  "--bh-text-body-sm-regular-font-size",
  "--bh-text-body-sm-regular-line-height",
  "--bh-text-body-sm-regular-letter-spacing",
  "--bh-text-body-sm-regular-font-weight",
  "--bh-space-xxs-2",
  "--bh-space-xs-4",
  "--bh-space-md-8",
  "--bh-space-lg-10",
  "--bh-space-xl-12",
  "--bh-space-3xl-16",
  "--bh-space-4xl-20",
  "--bh-space-sm-6",
  "--bh-radius-full",
  "--elevation-radio-control",
  "--elevation-button-focus",
]
