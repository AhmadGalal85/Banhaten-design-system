import type { DemoMeta } from "../types"

export const meta: DemoMeta = {
  components: [
    "Card",
    "Field",
    "CheckboxCard",
    "Checkbox",
    "RadioGroup",
    "Toggle",
    "SegmentedControl",
    "Button",
  ],
  description:
    "A notification settings panel grouped into field sets: channel cards, a radio group for what to notify about, a digest frequency segmented control, and toggles and a checkbox for extras.",
  id: "preferences",
  order: 130,
  title: "Notification preferences",
}
