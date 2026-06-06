export type TagType = "simple" | "dot" | "flag" | "avatar" | "icon"
export type TagState = "default" | "hover" | "active" | "focused" | "disabled"
export type TagSize = "xs" | "md" | "lg"

export const tagTypes: {
  id: TagType
  label: string
}[] = [
  { id: "simple", label: "Simple" },
  { id: "dot", label: "Dot" },
  { id: "flag", label: "Flag" },
  { id: "avatar", label: "Avatar" },
  { id: "icon", label: "Icon" },
]

export const tagStates: {
  id: TagState
  label: string
}[] = [
  { id: "default", label: "Default" },
  { id: "hover", label: "Hover" },
  { id: "active", label: "Active" },
  { id: "focused", label: "Focused" },
  { id: "disabled", label: "Disabled" },
]

export const tagSizes: {
  id: TagSize
  label: string
  expectedHeight: string
}[] = [
  { id: "xs", label: "Extra small", expectedHeight: "24px" },
  { id: "md", label: "Medium", expectedHeight: "28px" },
  { id: "lg", label: "Large", expectedHeight: "36px" },
]

export const tagTokenNames = [
  "--bh-font-family",
  "--bh-text-body-xs-medium-font-size",
  "--bh-text-body-xs-medium-line-height",
  "--bh-text-body-xs-medium-letter-spacing",
  "--bh-text-body-xs-medium-font-weight",
  "--bh-text-body-sm-medium-font-size",
  "--bh-text-body-sm-medium-line-height",
  "--bh-text-body-sm-medium-letter-spacing",
  "--bh-text-body-sm-medium-font-weight",
  "--bh-text-body-md-medium-font-size",
  "--bh-text-body-md-medium-line-height",
  "--bh-text-body-md-medium-letter-spacing",
  "--bh-text-body-md-medium-font-weight",
  "--bh-space-none",
  "--bh-space-xs-4",
  "--bh-space-sm-6",
  "--bh-space-md-8",
  "--bh-space-lg-10",
  "--bh-space-xl-12",
  "--bh-space-3xl-16",
  "--bh-space-4xl-20",
  "--bh-space-5xl-24",
  "--bh-control-md",
  "--bh-control-default",
  "--bh-radius-full",
  "--bh-radius-xs-2",
  "--bh-opacity-30",
  "--bh-border-default",
  "--bh-border-disabled",
  "--bh-border-brand-strong",
  "--bh-border-focus",
  "--bh-border-subtle",
  "--bh-bg-brand-subtle",
  "--bh-bg-neutral-default",
  "--bh-bg-neutral-subtle",
  "--bh-bg-danger-default",
  "--bh-bg-always-white",
  "--bh-bg-always-dark",
  "--bh-bg-accent-green-default",
  "--bh-interactive-secondary-default",
  "--bh-interactive-secondary-hover",
  "--bh-interactive-secondary-disabled",
  "--bh-interactive-ghost-hover",
  "--bh-content-default",
  "--bh-content-disabled",
  "--bh-content-brand-default",
  "--bh-content-muted",
  "--bh-content-on-color",
  "--shadow-button-focus",
]
