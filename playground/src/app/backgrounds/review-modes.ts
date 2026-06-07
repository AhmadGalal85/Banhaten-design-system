import type { BackgroundReviewMode } from "./shared"

export const reviewModes: { id: BackgroundReviewMode; label: string }[] = [
  { id: "implementation", label: "Banhaten" },
  { id: "rtl", label: "RTL" },
  { id: "reference", label: "Original" },
  { id: "inspection", label: "Missing" },
  { id: "split", label: "Split" },
]
