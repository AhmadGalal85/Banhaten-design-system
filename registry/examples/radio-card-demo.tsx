import { RadioCard } from "@/components/ui/radio-card"

export function RadioCardDemo() {
  return (
    <div className="grid gap-6">
      <div className="flex flex-wrap items-start gap-4">
        <RadioCard type="with-icon" />
        <RadioCard type="icon-radio-right" />
        <RadioCard type="icon-radio-left" />
        <RadioCard type="radio-label" />
      </div>

      <div className="flex flex-wrap items-start gap-4">
        <RadioCard checked type="with-avatar" />
        <RadioCard checked type="payment" />
        <RadioCard checked type="company-icon" />
      </div>

      <div className="flex flex-wrap items-start gap-4" dir="rtl">
        <RadioCard direction="rtl" type="with-icon" />
        <RadioCard checked direction="rtl" type="payment" />
        <RadioCard disabled direction="rtl" type="company-icon" />
      </div>
    </div>
  )
}
