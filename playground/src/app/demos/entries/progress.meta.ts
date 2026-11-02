import type { DemoMeta } from "../types"

export const meta: DemoMeta = {
  components: ["Progress", "Card", "Badge", "Button"],
  description:
    "An upload queue with files in done, uploading, queued and failed states, per-file progress, a retry action and an overall progress summary.",
  id: "progress",
  order: 90,
  title: "Upload queue",
}
