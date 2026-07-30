import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"

export function LabelDemo() {
  return (
    <div className="grid gap-[var(--bh-space-3xl-16)]">
      <div className="flex items-center gap-[var(--bh-space-md-8)]">
        <Checkbox id="terms" />
        <Label htmlFor="terms">Accept terms and conditions</Label>
      </div>
      <Label optionalText="(Optional)">Project name</Label>
      <div dir="rtl" className="flex items-center gap-[var(--bh-space-md-8)]">
        <Checkbox id="terms-rtl" />
        <Label htmlFor="terms-rtl" required>
          قبول الشروط والأحكام
        </Label>
      </div>
    </div>
  )
}
