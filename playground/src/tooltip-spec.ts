import type { TooltipPointerPosition } from "@/components/ui/tooltip"

export type TooltipDirection = "ltr" | "rtl"
export type TooltipSize = "sm" | "lg"
export type TooltipVariant = "dark" | "default"

export const tooltipPointerPositions: TooltipPointerPosition[] = [
  "top-left",
  "top-center",
  "top-right",
  "bottom-left",
  "bottom-center",
  "bottom-right",
  "center-left",
  "none",
  "center-right",
]

export const tooltipSizes: {
  description: string
  id: TooltipSize
  label: string
}[] = [
  {
    id: "sm",
    label: "Small",
    description: "Single-line help text with compact padding.",
  },
  {
    id: "lg",
    label: "Large",
    description: "Title plus support text, optional shortcut, and close affordance.",
  },
]

export const tooltipVariants: {
  description: string
  id: TooltipVariant
  label: string
}[] = [
  {
    id: "dark",
    label: "Dark",
    description: "High-contrast help surface for default product UI.",
  },
  {
    id: "default",
    label: "Default",
    description: "Raised light surface for dense or dark product areas.",
  },
]

export const tooltipDirections: {
  id: TooltipDirection
  label: string
}[] = [
  { id: "ltr", label: "LTR" },
  { id: "rtl", label: "RTL" },
]

export const tooltipTokenNames = [
  "--bh-bg-inverse",
  "--bh-bg-raised",
  "--bh-bg-default",
  "--bh-border-subtle",
  "--bh-content-default",
  "--bh-content-subtle",
  "--bh-content-on-color",
  "--bh-content-on-color-muted",
  "--bh-radius-lg-8",
  "--bh-space-xs-4",
  "--bh-space-sm-6",
  "--bh-space-md-8",
  "--bh-space-lg-10",
  "--bh-space-xl-12",
  "--bh-space-3xl-16",
  "--bh-text-body-xs-medium-font-size",
  "--bh-text-body-xs-medium-line-height",
  "--bh-text-body-sm-medium-font-size",
  "--bh-text-body-sm-medium-line-height",
  "--elevation-component-default",
]
