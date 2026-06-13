export type CardOrientation = "vertical" | "horizontal"
export type CardType = "leading-image" | "trailing-image" | "full-image"
export type CardBreakpoint = "desktop" | "mobile"

export const cardOrientations: {
  id: CardOrientation
  label: string
  figmaNode: string
}[] = [
  { id: "vertical", label: "Vertical", figmaNode: "242:5507" },
  { id: "horizontal", label: "Horizontal", figmaNode: "242:5608" },
]

export const cardTypes: {
  id: CardType
  label: string
  orientations: CardOrientation[]
}[] = [
  {
    id: "leading-image",
    label: "Leading image",
    orientations: ["vertical", "horizontal"],
  },
  {
    id: "trailing-image",
    label: "Trailing image",
    orientations: ["horizontal"],
  },
  {
    id: "full-image",
    label: "Full image",
    orientations: ["vertical"],
  },
]

export const cardBreakpoints: {
  id: CardBreakpoint
  label: string
  verticalWidth: string
  horizontalWidth: string
}[] = [
  {
    id: "desktop",
    label: "Desktop",
    horizontalWidth: "1020px",
    verticalWidth: "420px",
  },
  {
    id: "mobile",
    label: "Mobile",
    horizontalWidth: "420px",
    verticalWidth: "420px",
  },
]

export const cardTokenNames = [
  "--bh-bg-raised",
  "--bh-border-subtle",
  "--bh-radius-3xl-16",
  "--bh-space-xxs-2",
  "--bh-space-md-8",
  "--bh-space-xl-12",
  "--bh-space-4xl-20",
  "--bh-space-5xl-24",
  "--bh-space-6xl-32",
  "--bh-text-heading-sm-semibold-font-size",
  "--bh-text-heading-sm-semibold-line-height",
  "--bh-text-heading-sm-semibold-letter-spacing",
  "--bh-text-heading-sm-semibold-font-weight",
  "--bh-text-body-lg-regular-font-size",
  "--bh-text-body-lg-regular-line-height",
  "--bh-text-body-lg-regular-letter-spacing",
  "--bh-text-body-lg-regular-font-weight",
  "--bh-text-body-md-regular-font-size",
  "--bh-text-body-md-regular-line-height",
  "--bh-text-body-md-regular-letter-spacing",
  "--bh-text-body-md-regular-font-weight",
  "--bh-content-default",
  "--bh-content-subtle",
  "--bh-content-on-color",
  "--primary",
  "--primary-foreground",
  "--soft",
]
