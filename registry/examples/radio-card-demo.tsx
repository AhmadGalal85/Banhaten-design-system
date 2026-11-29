import { RadioCard } from "@/components/ui/radio-card"

// Seat classes on a morning train.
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

// Cards that share an input `name` form one radio group: picking one
// unchecks the others, with no state of your own to keep.
export function RadioCardDemo() {
  return (
    <div className="grid gap-[var(--bh-space-5xl-24)]">
      {/* One column on the 512 width step (Figma draws 480): narrower, the support text on
          icon-radio-left squeezes both columns into three-line wraps. */}
      <div className="grid w-full max-w-[var(--bh-width-lg-512)] gap-[var(--bh-space-3xl-16)]">
        <RadioCard {...radioCardDemoProps} className="w-full" inputProps={{ name: "seat-layout" }} type="with-icon" />
        <RadioCard {...radioCardDemoProps} className="w-full" inputProps={{ name: "seat-layout" }} type="icon-radio-right" />
        <RadioCard {...radioCardDemoProps} className="w-full" inputProps={{ name: "seat-layout" }} type="icon-radio-left" />
        <RadioCard {...radioCardDemoProps} className="w-full" inputProps={{ name: "seat-layout" }} type="radio-label" />
      </div>

      <div className="flex flex-wrap items-start gap-[var(--bh-space-3xl-16)]">
        <RadioCard
          {...radioCardDemoProps}
          inputProps={{ name: "seat-media", defaultChecked: true }}
          type="with-avatar"
        />
        <RadioCard {...radioCardDemoProps} inputProps={{ name: "seat-media" }} type="payment" />
        <RadioCard {...radioCardDemoProps} inputProps={{ name: "seat-media" }} type="company-icon" />
      </div>

      <div className="flex flex-wrap items-start gap-[var(--bh-space-3xl-16)]" dir="rtl">
        <RadioCard
          {...radioCardRtlDemoProps}
          direction="rtl"
          inputProps={{ name: "seat-rtl" }}
          type="with-icon"
        />
        <RadioCard
          {...radioCardRtlDemoProps}
          direction="rtl"
          inputProps={{ name: "seat-rtl", defaultChecked: true }}
          type="payment"
        />
        <RadioCard
          {...radioCardRtlDemoProps}
          disabled
          direction="rtl"
          inputProps={{ name: "seat-rtl" }}
          type="company-icon"
        />
      </div>
    </div>
  )
}
