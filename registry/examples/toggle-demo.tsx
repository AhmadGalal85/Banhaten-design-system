import * as React from "react"

import { Toggle, ToggleField } from "@/components/ui/toggle"

export function ToggleDemo() {
  const [checked, setChecked] = React.useState(true)

  return (
    <div className="grid gap-[var(--bh-space-5xl-24)]">
      <div className="flex flex-wrap items-center gap-[var(--bh-space-3xl-16)]">
        <Toggle
          checked={checked}
          onCheckedChange={setChecked}
          aria-label="Train delay alerts"
        />
        <Toggle aria-label="Small toggle" size="sm" />
        <Toggle aria-label="Icon toggle" showIcon defaultChecked />
        <Toggle aria-label="Disabled toggle" disabled />
      </div>

      <div className="grid gap-[var(--bh-space-3xl-16)] sm:grid-cols-2">
        <ToggleField
          defaultChecked
          label="Train delay alerts"
          description="Get a text when your train to Ramses is late."
        />
        <ToggleField
          className="w-[var(--bh-space-15xl-224)]"
          controlPosition="end"
          label="Platform changes"
        />
        <ToggleField
          disabled
          label="Weekly summary"
          description="Every Sunday at 9:00."
        />
        <ToggleField
          defaultChecked
          showIcon
          size="sm"
          label="Dark mode"
        />
      </div>

      <div dir="rtl" className="grid gap-[var(--bh-space-3xl-16)] sm:grid-cols-2">
        <ToggleField
          defaultChecked
          label={"تنبيهات تأخير القطار"}
          description={"استلم رسالة عند تأخر قطارك إلى رمسيس."}
        />
        <ToggleField
          className="w-[var(--bh-space-15xl-224)]"
          controlPosition="end"
          label={"تغيير الرصيف"}
        />
      </div>
    </div>
  )
}
