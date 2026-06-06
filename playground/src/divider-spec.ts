import type { DividerDirection, DividerType } from "@/components/ui/divider"

export type DividerVariantSpec = {
  id: `${DividerDirection}-${DividerType}`
  direction: DividerDirection
  type: DividerType
  label: string
}

export const dividerVariants: DividerVariantSpec[] = [
  {
    id: "horizontal-solid",
    direction: "horizontal",
    type: "solid",
    label: "Horizontal solid",
  },
  {
    id: "horizontal-dotted",
    direction: "horizontal",
    type: "dotted",
    label: "Horizontal dotted",
  },
  {
    id: "vertical-dotted",
    direction: "vertical",
    type: "dotted",
    label: "Vertical dotted",
  },
  {
    id: "vertical-solid",
    direction: "vertical",
    type: "solid",
    label: "Vertical solid",
  },
]

export const dividerTokenNames = [
  "--bh-border-subtle",
  "--bh-bg-divider",
  "--bh-space-xxxs-1",
  "--bh-space-xxs-2",
  "--bh-space-15xl-224",
]
