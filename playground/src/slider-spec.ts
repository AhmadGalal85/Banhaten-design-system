import type {
  SliderIndicator,
  SliderSize,
  SliderTone,
  SliderVariant,
} from "@/components/ui/slider"

export type SliderValueMode = "single" | "range" | "multi"
export type SliderState = "default" | "focused" | "disabled"

export const sliderValueModes: {
  id: SliderValueMode
  label: string
  values: number[]
}[] = [
  { id: "single", label: "Single", values: [45] },
  { id: "range", label: "Range", values: [25, 72] },
  { id: "multi", label: "Multi-thumb", values: [18, 48, 82] },
]

export const sliderStates: { id: SliderState; label: string }[] = [
  { id: "default", label: "Default" },
  { id: "focused", label: "Focused" },
  { id: "disabled", label: "Disabled" },
]

export const sliderSizes: { id: SliderSize; label: string }[] = [
  { id: "sm", label: "Small" },
  { id: "default", label: "Default" },
  { id: "lg", label: "Large" },
]

export const sliderVariants: { id: SliderVariant; label: string }[] = [
  { id: "default", label: "Default" },
  { id: "pill", label: "Pill" },
]

export const sliderIndicators: {
  id: SliderIndicator
  figmaName: string
  label: string
}[] = [
  { id: "none", figmaName: "Only line", label: "Only Line" },
  { id: "lower-text", figmaName: "Lower Text", label: "Lower Text" },
  { id: "upper-text", figmaName: "Upper Text", label: "Upper Text" },
  { id: "lower-tooltip", figmaName: "Lower Tooltip", label: "Lower Tooltip" },
  { id: "upper-tooltip", figmaName: "Upper Tooltip", label: "Upper Tooltip" },
]

export const sliderTones: { id: SliderTone; label: string }[] = [
  { id: "brand", label: "Brand" },
  { id: "neutral", label: "Neutral" },
  { id: "success", label: "Success" },
  { id: "warning", label: "Warning" },
  { id: "danger", label: "Danger" },
]

export const sliderTokenNames = [
  "--bh-slider-width",
  "--bh-slider-vertical-height",
  "--bh-slider-track-size-sm",
  "--bh-slider-track-size-md",
  "--bh-slider-track-size-lg",
  "--bh-slider-track-radius",
  "--bh-slider-thumb-size-sm",
  "--bh-slider-thumb-size-md",
  "--bh-slider-thumb-size-lg",
  "--bh-slider-thumb-ring-width-sm",
  "--bh-slider-thumb-ring-width-md",
  "--bh-slider-thumb-ring-width-lg",
  "--bh-slider-thumb-radius",
  "--bh-slider-indicator-gap",
  "--bh-slider-pill-height",
  "--bh-slider-pill-thumb-width",
  "--bh-slider-pill-radius",
  "--bh-slider-tick-size",
  "--bh-slider-tick-gap",
  "--bh-interactive-indicator-default",
  "--bh-bg-always-white",
  "--bh-bg-neutral-soft",
  "--elevation-slider-thumb",
  "--elevation-slider-thumb-focus",
  "--elevation-slider-tooltip",
]
