import type {
  ProgressSliderSize,
  ProgressSliderTone,
} from "@/components/ui/progress-slider"

export type ProgressSliderState = "default" | "focused" | "disabled"

export const progressSliderSizes: {
  id: ProgressSliderSize
  label: string
}[] = [
  { id: "default", label: "Default" },
  { id: "lg", label: "Large" },
]

export const progressSliderTones: {
  id: ProgressSliderTone
  label: string
}[] = [
  { id: "brand", label: "Brand" },
  { id: "neutral", label: "Neutral" },
  { id: "success", label: "Success" },
  { id: "warning", label: "Warning" },
  { id: "danger", label: "Danger" },
]

export const progressSliderStates: {
  id: ProgressSliderState
  label: string
}[] = [
  { id: "default", label: "Default" },
  { id: "focused", label: "Focused" },
  { id: "disabled", label: "Disabled" },
]

export const progressSliderTokenNames = [
  "--bh-progress-slider-width-md",
  "--bh-progress-slider-width-lg",
  "--bh-progress-slider-height-md",
  "--bh-progress-slider-height-lg",
  "--bh-progress-slider-handle-width-md",
  "--bh-progress-slider-handle-width-lg",
  "--bh-progress-slider-border-width-md",
  "--bh-progress-slider-border-width-lg",
  "--bh-progress-slider-grip-width",
  "--bh-progress-slider-grip-height-md",
  "--bh-progress-slider-grip-height-lg",
  "--bh-progress-slider-radius",
  "--bh-progress-slider-tick-size",
  "--bh-progress-slider-tick-gap",
  "--bh-progress-slider-tick-padding",
  "--bh-bg-brand-soft",
  "--bh-bg-brand-subtle",
  "--bh-border-brand-subtle",
  "--bh-border-brand-strong",
  "--elevation-progress-slider-thumb-focus",
]
