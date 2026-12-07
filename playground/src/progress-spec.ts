import type {
  ProgressLabelPosition,
  ProgressSize,
  ProgressTone,
} from "@/components/ui/progress"

export type ProgressState = "default" | "with-helper" | "inline" | "rtl"

export const progressSizes: {
  expectedHeight: string
  id: ProgressSize
  label: string
}[] = [
  { id: "sm", label: "Small", expectedHeight: "4px" },
  { id: "lg", label: "Large", expectedHeight: "8px" },
]

export const progressLabelPositions: {
  description: string
  id: ProgressLabelPosition
  label: string
}[] = [
  {
    id: "top",
    label: "Top Label",
    description: "Label and indicator sit above the track, with optional helper text below.",
  },
  {
    id: "bottom",
    label: "Bottom Label",
    description: "Track renders first, then the label and indicator row.",
  },
  {
    id: "none",
    label: "Only Helper Text",
    description: "Track plus helper text without a visible label row.",
  },
  {
    id: "inline",
    label: "Inline Indicator",
    description: "Track and percentage indicator share a single row.",
  },
]

export const progressTones: {
  id: ProgressTone
  label: string
  token: string
}[] = [
  { id: "default", label: "Default", token: "--bh-interactive-indicator-default" },
  { id: "green", label: "Green", token: "--bh-bg-success-default" },
  { id: "golden", label: "Golden", token: "--bh-bg-accent-golden-default" },
  { id: "amber", label: "Amber", token: "--bh-bg-accent-amber-default" },
  { id: "red", label: "Red", token: "--bh-bg-danger-default" },
  { id: "purple", label: "Purple", token: "--bh-bg-accent-purple-default" },
  { id: "sky", label: "Sky", token: "--bh-bg-accent-sky-default" },
  { id: "neutral", label: "Neutral", token: "--bh-bg-neutral-default" },
]

export const progressStates: {
  id: ProgressState
  label: string
}[] = [
  { id: "default", label: "Default" },
  { id: "with-helper", label: "Helper" },
  { id: "inline", label: "Inline" },
  { id: "rtl", label: "RTL" },
]

export const progressValues = [0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100]

export const progressTokenNames = [
  "--bh-interactive-indicator-default",
  "--bh-bg-success-default",
  "--bh-bg-accent-golden-default",
  "--bh-bg-accent-amber-default",
  "--bh-bg-danger-default",
  "--bh-bg-accent-purple-default",
  "--bh-bg-accent-sky-default",
  "--bh-bg-neutral-default",
  "--bh-bg-neutral-soft",
  "--bh-radius-full",
  "--bh-content-default",
  "--bh-content-subtle",
  "--bh-content-muted",
  "--bh-space-md-8",
  "--bh-space-sm-6",
  "--bh-space-xs-4",
  "--bh-space-xxs-2",
  "--bh-space-3xl-16",
  "--bh-text-body-xs-medium-font-size",
  "--bh-text-body-xs-medium-line-height",
  "--bh-text-body-xs-medium-letter-spacing",
  "--bh-text-body-xs-medium-font-weight",
  "--bh-text-body-xs-regular-font-size",
  "--bh-text-body-xs-regular-line-height",
  "--bh-text-body-xs-regular-letter-spacing",
  "--bh-text-body-xs-regular-font-weight",
  "--bh-text-body-2xs-regular-font-size",
  "--bh-text-body-2xs-regular-line-height",
  "--bh-text-body-2xs-regular-letter-spacing",
  "--bh-text-body-2xs-regular-font-weight",
]
