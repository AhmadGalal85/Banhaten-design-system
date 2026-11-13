export type CheckboxCardState = {
  id: "default" | "selected" | "disabled"
  label: string
  checked: boolean
}

export const checkboxCardStates: CheckboxCardState[] = [
  { id: "default", label: "Default", checked: false },
  { id: "selected", label: "Selected", checked: true },
  { id: "disabled", label: "Disabled", checked: false },
]

export const checkboxTokenNames = [
  "--bh-checkbox-root-size",
  "--bh-checkbox-control-size",
  "--bh-checkbox-icon-size",
  "--bh-checkbox-control-radius",
  "--bh-checkbox-card-width",
  "--bh-checkbox-card-radius",
  "--bh-checkbox-card-padding",
  "--bh-checkbox-card-gap",
  "--bh-checkbox-card-label-gap",
  "--bh-checkbox-card-content-gap",
  "--bh-checkbox-card-text-gap",
  "--bh-checkbox-field-gap",
  "--bh-checkbox-field-content-gap",
  "--bh-interactive-checkbox-default",
  "--bh-interactive-checkbox-hover",
  "--bh-border-input",
  "--bh-border-subtle",
  "--bh-border-brand-strong",
  "--bh-border-disabled",
  "--bh-bg-default",
  "--bh-bg-raised",
  "--bh-bg-raised-hover",
  "--bh-bg-disabled",
  "--bh-content-default",
  "--bh-content-subtle",
  "--bh-content-disabled",
  "--elevation-component-default",
  "--elevation-checkbox-control",
  "--elevation-checkbox",
  "--elevation-checkbox-focus",
  "--elevation-checkbox-card",
  "--elevation-checkbox-card-focus",
]
