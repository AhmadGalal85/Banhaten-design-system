import type { DividerDirection, DividerType } from "@/components/ui/divider"

export type DividerVariantSpec = {
  id: `${DividerDirection}-${DividerType}`
  direction: DividerDirection
  type: DividerType
  label: string
}

export const dividerTokenNames = [
  "--bh-border-subtle",
  "--bh-bg-divider",
  "--bh-space-xxxs-1",
  "--bh-space-xxs-2",
  "--bh-space-15xl-224",
]
