import { RadioCard } from "@/components/ui/radio-card"

// Seat classes on the 8:10 train from Banha to Ramses.
const radioCardDemoProps = {
  description: "AC, reserved seat, EGP 75",
  label: "First class",
  supportDescription: "Half price with student ID",
  supportLabel: "Student",
}

const radioCardRtlDemoProps = {
  description:
    "مكيفة بمقعد محجوز، 75 ج.م",
  label: "الدرجة الأولى",
  supportDescription: "نصف السعر ببطاقة الطالب",
  supportLabel: "طالب",
}

export function RadioCardDemo() {
  return (
    <div className="grid gap-[var(--bh-space-5xl-24)]">
      <div className="flex flex-wrap items-start gap-[var(--bh-space-3xl-16)]">
        <RadioCard {...radioCardDemoProps} type="with-icon" />
        <RadioCard {...radioCardDemoProps} type="icon-radio-right" />
        <RadioCard {...radioCardDemoProps} type="icon-radio-left" />
        <RadioCard {...radioCardDemoProps} type="radio-label" />
      </div>

      <div className="flex flex-wrap items-start gap-[var(--bh-space-3xl-16)]">
        <RadioCard {...radioCardDemoProps} checked type="with-avatar" />
        <RadioCard {...radioCardDemoProps} checked type="payment" />
        <RadioCard {...radioCardDemoProps} checked type="company-icon" />
      </div>

      <div className="flex flex-wrap items-start gap-[var(--bh-space-3xl-16)]" dir="rtl">
        <RadioCard {...radioCardRtlDemoProps} direction="rtl" type="with-icon" />
        <RadioCard
          {...radioCardRtlDemoProps}
          checked
          direction="rtl"
          type="payment"
        />
        <RadioCard
          {...radioCardRtlDemoProps}
          disabled
          direction="rtl"
          type="company-icon"
        />
      </div>
    </div>
  )
}
