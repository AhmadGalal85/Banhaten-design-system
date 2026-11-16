import { Progress } from "@/components/ui/progress"

export function ProgressDemo() {
  return (
    <div className="grid w-full max-w-md gap-[var(--bh-space-5xl-24)]">
      <Progress
        aria-label="Portfolio upload progress"
        helperText="2 of 5 files uploaded"
        label="Portfolio"
        optional="(Optional)"
        showInfo
        showSpinner
        value={40}
      />

      <Progress
        aria-label="Storage usage"
        label="Storage"
        labelPosition="bottom"
        value={68}
      />

      <Progress
        aria-label="Profile completion"
        labelPosition="inline"
        tone="green"
        value={86}
      />

      <div dir="rtl">
        <Progress
          aria-label="Arabic upload progress"
          indicator="40%"
          label={"معرض الأعمال"}
          optional={"(اختياري)"}
          showInfo
          showSpinner
          size="sm"
          value={40}
        />
      </div>
    </div>
  )
}
