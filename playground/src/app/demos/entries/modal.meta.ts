import type { DemoMeta } from "../types"

export const meta: DemoMeta = {
  components: ["Modal", "Field", "Input", "Button"],
  description:
    "A destructive confirmation dialog that explains the consequences and keeps Delete disabled until the user types the project name.",
  id: "modal",
  order: 70,
  title: "Delete project confirmation",
}
