export type TextareaMode = "default" | "tags"
export type TextareaState = "placeholder" | "filled" | "focused" | "disabled"
export type TextareaDirection = "ltr" | "rtl"

export type TextareaModeSpec = {
  id: TextareaMode
  label: string
}

export type TextareaStateSpec = {
  id: TextareaState
  label: string
  supportsError: boolean
}

export const textareaModes: TextareaModeSpec[] = [
  { id: "default", label: "Default" },
  { id: "tags", label: "Tags" },
]

export const textareaStates: TextareaStateSpec[] = [
  { id: "placeholder", label: "Placeholder", supportsError: true },
  { id: "filled", label: "Filled", supportsError: true },
  { id: "focused", label: "Focused", supportsError: false },
  { id: "disabled", label: "Disabled", supportsError: false },
]

export const textareaDirections: {
  id: TextareaDirection
  label: string
}[] = [
  { id: "ltr", label: "LTR" },
  { id: "rtl", label: "RTL" },
]

export const textareaShadowSpecs = [
  {
    token: "--shadow-component-default",
    layers: 2,
    usage:
      "Figma Shadow/component/default: 0 1 2 drop shadow plus bottom inset.",
  },
  {
    token: "--shadow-textarea",
    layers: 3,
    usage: "Textarea surface: inset border ring stacked above the shared component-default shadow.",
  },
]

export const textareaTokenNames = [
  "--bh-textarea-width",
  "--bh-textarea-min-height",
  "--bh-textarea-padding",
  "--bh-textarea-gap",
  "--bh-textarea-inline-gap",
  "--bh-textarea-radius",
  "--bh-textarea-icon-size",
  "--bh-textarea-tag-height",
  "--bh-textarea-tag-avatar-size",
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
  "--bh-interactive-input-disabled",
  "--bh-interactive-secondary-default",
  "--bh-interactive-secondary-disabled",
  "--bh-border-input",
  "--bh-border-disabled",
  "--bh-border-focus",
  "--bh-border-danger-strong",
  "--bh-border-default",
  "--bh-border-subtle",
  "--bh-content-default",
  "--bh-content-subtle",
  "--bh-content-muted",
  "--bh-content-disabled",
  "--bh-content-danger-default",
  "--shadow-component-default",
  "--shadow-textarea",
]
