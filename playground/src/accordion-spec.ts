export type AccordionVariant = "default" | "bordered" | "cards" | "soft"
export type AccordionSize = "sm" | "default" | "lg"

export const accordionVariants: {
  id: AccordionVariant
  label: string
  arabic: string
}[] = [
  { id: "default", label: "Default", arabic: "افتراضي" },
  { id: "bordered", label: "Bordered", arabic: "بحدود" },
  { id: "cards", label: "Cards", arabic: "بطاقات" },
  { id: "soft", label: "Soft", arabic: "هادئ" },
]

export const accordionSizes: {
  id: AccordionSize
  label: string
  expectedTriggerPadding: string
}[] = [
  { id: "sm", label: "Small", expectedTriggerPadding: "12px" },
  { id: "default", label: "Default", expectedTriggerPadding: "16px" },
  { id: "lg", label: "Large", expectedTriggerPadding: "20px" },
]

export const accordionTokenNames = [
  "--card",
  "--card-foreground",
  "--muted",
  "--muted-foreground",
  "--border",
  "--ring",
  "--elevation-accordion-item",
]
