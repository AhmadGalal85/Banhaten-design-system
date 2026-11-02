import type { DemoMeta } from "../types"

export const meta: DemoMeta = {
  components: [
    "Card",
    "Field",
    "Select",
    "DatePicker",
    "RadioGroup",
    "Button",
  ],
  description:
    "A hotel booking form with a destination select, arrival and departure date pickers, room type radios, a guest stepper and a live price summary above the primary action.",
  id: "booking",
  order: 100,
  title: "Booking form",
}
