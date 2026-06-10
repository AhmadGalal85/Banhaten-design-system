import type { BackgroundReviewMode } from "./shared"

export const reviewModes: { id: BackgroundReviewMode; label: string }[] = [
  { id: "implementation", label: "Banhaten" },
  { id: "reference", label: "Original" },
  { id: "rtl", label: "RTL" },
  { id: "inspection", label: "Missing" },
  { id: "split", label: "Split" },
]
