import * as React from "react"

import { UserIcon } from "lucide-react"

import { Checkbox, CheckboxCard } from "@/components/ui/checkbox"

export function CheckboxDemo() {
  const [checked, setChecked] = React.useState(true)

  return (
    <div className="grid gap-6">
      <div className="flex flex-wrap items-center gap-4">
        <Checkbox
          checked={checked}
          onCheckedChange={(value) => setChecked(value === true)}
          aria-label="Toggle option"
        />
        <Checkbox checked aria-label="Selected option" />
        <Checkbox aria-label="Unselected option" />
        <Checkbox disabled aria-label="Disabled option" />
      </div>

      <div className="grid gap-3">
        <CheckboxCard
          checked
          label="Label"
          description="checkbox card description"
          media={<UserLineIcon />}
        />
        <CheckboxCard
          controlPosition="start"
          label="Label"
          description="checkbox card description"
        />
        <CheckboxCard
          disabled
          label="Label"
          description="checkbox card description"
          media={<UserLineIcon />}
        />
      </div>

      <div dir="rtl" className="grid gap-3">
        <CheckboxCard
          checked
          label={"\u0627\u0644\u062a\u0633\u0645\u064a\u0629"}
          description={"\u0648\u0635\u0641 \u0628\u0637\u0627\u0642\u0629 \u0645\u0631\u0628\u0639 \u0627\u0644\u0627\u062e\u062a\u064a\u0627\u0631"}
          media={<UserLineIcon />}
        />
        <CheckboxCard
          controlPosition="start"
          label={"\u0627\u0644\u062a\u0633\u0645\u064a\u0629"}
          description={"\u0648\u0635\u0641 \u0628\u0637\u0627\u0642\u0629 \u0645\u0631\u0628\u0639 \u0627\u0644\u0627\u062e\u062a\u064a\u0627\u0631"}
        />
      </div>
    </div>
  )
}

function UserLineIcon() {
  return <UserIcon aria-hidden="true" focusable="false" strokeWidth={2.1} />
}
