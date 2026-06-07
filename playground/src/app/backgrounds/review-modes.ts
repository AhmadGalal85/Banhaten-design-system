import type { BackgroundReviewMode } from "./shared"

export const reviewModes: { id: BackgroundReviewMode; label: string }[] = [
  { id: "implementation", label: "Banhaten" },
  { id: "reference", label: "Original" },
  { id: "inspection", label: "Missing" },
  { id: "split", label: "Split" },
]
