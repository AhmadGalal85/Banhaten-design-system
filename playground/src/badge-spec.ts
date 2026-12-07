export type BadgeStyle = "light" | "outline" | "solid"
export type BadgeColor =
  | "neutral"
  | "blue"
  | "green"
  | "amber"
  | "danger"
  | "purple"
  | "fuchsia"
  | "rose"
  | "sky"
  | "golden"
export type BadgeType =
  | "default"
  | "leading-icon"
  | "trailing-icon"
  | "dot"
  | "flag"
export type BadgeSize = "sm" | "lg"

export const badgeStyles: {
  id: BadgeStyle
  label: string
}[] = [
  { id: "light", label: "Light" },
  { id: "outline", label: "Outline" },
  { id: "solid", label: "Solid" },
]

export const badgeColors: {
  id: BadgeColor
  label: string
}[] = [
  { id: "neutral", label: "Neutral" },
  { id: "blue", label: "Blue" },
  { id: "green", label: "Green" },
  { id: "amber", label: "Amber" },
  { id: "danger", label: "Danger" },
  { id: "purple", label: "Purple" },
  { id: "fuchsia", label: "Fuchsia" },
  { id: "rose", label: "Rose" },
  { id: "sky", label: "Sky" },
  { id: "golden", label: "Golden" },
]

export const badgeTypes: {
  id: BadgeType
  label: string
}[] = [
  { id: "default", label: "Default" },
  { id: "leading-icon", label: "Leading icon" },
  { id: "trailing-icon", label: "Trailing icon" },
  { id: "dot", label: "Dot" },
  { id: "flag", label: "Flag" },
]

export const badgeSizes: {
  id: BadgeSize
  label: string
  expectedHeight: string
}[] = [
  { id: "sm", label: "Small", expectedHeight: "24px" },
  { id: "lg", label: "Large", expectedHeight: "28px" },
]

export const badgeTokenNames = [
  "--bh-text-body-3xs-medium-font-size",
  "--bh-text-body-3xs-medium-line-height",
  "--bh-text-body-3xs-medium-letter-spacing",
  "--bh-text-body-3xs-medium-font-weight",
  "--bh-text-body-3xs-semibold-font-weight",
  "--bh-text-body-2xs-medium-font-size",
  "--bh-text-body-2xs-medium-line-height",
  "--bh-text-body-2xs-medium-letter-spacing",
  "--bh-text-body-2xs-medium-font-weight",
  "--bh-text-body-2xs-semibold-font-weight",
  "--bh-space-xxs-2",
  "--bh-space-xs-4",
  "--bh-space-sm-6",
  "--bh-space-md-8",
  "--bh-space-xl-12",
  "--bh-space-2xl-14",
  "--bh-space-3xl-16",
  "--bh-space-5xl-24",
  "--bh-radius-full",
  "--bh-bg-neutral-subtle",
  "--bh-bg-neutral-default",
  "--bh-border-default",
  "--bh-border-subtle",
  "--bh-border-strong",
  "--bh-content-default",
  "--bh-content-muted",
  "--bh-content-subtle",
  "--bh-content-on-color",
  "--bh-content-on-light",
  "--bh-bg-accent-blue-subtle",
  "--bh-bg-accent-blue-default",
  "--bh-border-accent-blue-strong",
  "--bh-border-accent-blue-subtle",
  "--bh-content-accent-blue-default",
  "--bh-content-accent-blue-strong",
  "--bh-bg-accent-green-subtle",
  "--bh-bg-accent-green-default",
  "--bh-border-accent-green-strong",
  "--bh-border-accent-green-subtle",
  "--bh-content-accent-green-default",
  "--bh-content-accent-green-strong",
  "--bh-bg-accent-amber-subtle",
  "--bh-bg-accent-amber-default",
  "--bh-border-accent-amber-strong",
  "--bh-border-accent-amber-subtle",
  "--bh-content-accent-amber-default",
  "--bh-content-accent-amber-strong",
  "--bh-bg-accent-red-subtle",
  "--bh-bg-accent-red-default",
  "--bh-border-accent-red-strong",
  "--bh-border-accent-red-subtle",
  "--bh-content-accent-red-default",
  "--bh-content-accent-red-strong",
  "--bh-bg-accent-purple-subtle",
  "--bh-bg-accent-purple-default",
  "--bh-border-accent-purple-strong",
  "--bh-border-accent-purple-subtle",
  "--bh-content-accent-purple-default",
  "--bh-content-accent-purple-strong",
  "--bh-bg-accent-fuchsia-subtle",
  "--bh-bg-accent-fuchsia-default",
  "--bh-border-accent-fuchsia-strong",
  "--bh-border-accent-fuchsia-subtle",
  "--bh-content-accent-fuchsia-default",
  "--bh-content-accent-fuchsia-strong",
  "--bh-bg-accent-rose-subtle",
  "--bh-bg-accent-rose-default",
  "--bh-border-accent-rose-strong",
  "--bh-border-accent-rose-subtle",
  "--bh-content-accent-rose-default",
  "--bh-content-accent-rose-strong",
  "--bh-bg-accent-sky-subtle",
  "--bh-bg-accent-sky-default",
  "--bh-border-accent-sky-strong",
  "--bh-border-accent-sky-subtle",
  "--bh-content-accent-sky-default",
  "--bh-content-accent-sky-strong",
  "--bh-bg-accent-golden-subtle",
  "--bh-bg-accent-golden-default",
  "--bh-border-accent-golden-strong",
  "--bh-border-accent-golden-subtle",
  "--bh-content-accent-golden-default",
  "--bh-content-accent-golden-strong",
]
