import type { AttributeDensity, AttributeLayout } from "@/components/ui/attribute"

export type AttributeExample = {
  id: string
  label: string
  description: string
}

export const attributeLayouts: {
  id: AttributeLayout
  label: string
  description: string
}[] = [
  {
    id: "inline",
    label: "Inline",
    description: "Desktop label column with start-aligned values.",
  },
  {
    id: "end",
    label: "Right align",
    description: "Label column with values at the inline end (Figma Right Align).",
  },
  {
    id: "stacked",
    label: "Vertical",
    description: "Label and value stacked for narrow or long-form rows.",
  },
  {
    id: "two-column",
    label: "Two column",
    description: "Paired rows in a responsive two-column grid.",
  },
]

export const attributeDensities: {
  id: AttributeDensity
  label: string
  rowPadding: string
}[] = [
  { id: "compact", label: "Compact", rowPadding: "36px rows, no space between" },
  { id: "default", label: "Default", rowPadding: "36px rows, 4px apart" },
  { id: "comfortable", label: "Comfortable", rowPadding: "16px" },
]

export const attributeExamples: AttributeExample[] = [
  {
    id: "basic",
    label: "Basic profile",
    description: "Header plus simple text, link, and badge rows.",
  },
  {
    id: "status",
    label: "Status values",
    description: "Badges and numeric values for plan or subscription details.",
  },
  {
    id: "copyable",
    label: "Copyable values",
    description: "Truncated secrets with an adjacent icon button.",
  },
  {
    id: "loading",
    label: "Loading values",
    description: "Rows can hold token-colored skeleton bars.",
  },
  {
    id: "rtl",
    label: "RTL",
    description: "Inherited direction mirrors label and value alignment.",
  },
]

export const attributeTokenNames = [
  "--bh-bg-default",
  "--bh-bg-neutral-soft",
  "--bh-bg-neutral-subtle",
  "--bh-border-subtle",
  "--bh-content-default",
  "--bh-content-subtle",
  "--bh-content-muted",
  "--bh-content-link",
  "--bh-content-link-hover",
  "--bh-text-heading-sm-medium-font-size",
  "--bh-text-heading-sm-medium-line-height",
  "--bh-text-heading-sm-medium-font-weight",
  "--bh-text-body-md-regular-font-size",
  "--bh-text-body-md-regular-line-height",
  "--bh-text-body-md-regular-font-weight",
  "--bh-text-body-md-medium-font-size",
  "--bh-text-body-md-medium-line-height",
  "--bh-text-body-md-medium-font-weight",
  "--bh-space-xs-4",
  "--bh-space-md-8",
  "--bh-space-xl-12",
  "--bh-space-3xl-16",
  "--bh-space-4xl-20",
  "--bh-space-5xl-24",
  "--bh-space-6xl-32",
  "--bh-radius-lg-8",
  "--bh-radius-2xl-12",
  "--elevation-component-default",
]
