import * as React from "react"

import { UserIcon } from "lucide-react"

import { Checkbox, CheckboxCard, CheckboxField } from "@/components/ui/checkbox"

export function CheckboxDemo() {
  const [checked, setChecked] = React.useState(true)

  return (
    <div className="grid gap-[var(--bh-space-5xl-24)]">
      <div className="flex flex-wrap items-center gap-[var(--bh-space-3xl-16)]">
        <Checkbox
          checked={checked}
          onCheckedChange={(value) => setChecked(value === true)}
          aria-label="Toggle option"
        />
        <Checkbox checked aria-label="Selected option" />
        <Checkbox aria-label="Unselected option" />
        <Checkbox disabled aria-label="Disabled option" />
      </div>

      <div className="grid gap-[var(--bh-space-xl-12)]">
        <CheckboxField label="Friday market deals" />
        <CheckboxField
          defaultChecked
          label="Order updates"
          description="A text when your order leaves the shop."
        />
        <CheckboxField controlPosition="end" label="Send me a reminder" />
      </div>

      <div className="grid gap-[var(--bh-space-xl-12)]">
        <CheckboxCard
          checked
          label="Mango box"
          description="5 kg from Moshtohor, EGP 180"
          media={<UserLineIcon />}
        />
        <CheckboxCard
          controlPosition="start"
          label="Herb bundle"
          description="Free on orders over EGP 300"
        />
        <CheckboxCard
          disabled
          label="Cash on delivery"
          description="Not available outside Banha"
          media={<UserLineIcon />}
        />
      </div>

      <div dir="rtl" className="grid gap-[var(--bh-space-xl-12)]">
        <CheckboxCard
          checked
          label={"صندوق مانجو"}
          description={"5 كجم من مشتهر، 180 ج.م"}
          media={<UserLineIcon />}
        />
        <CheckboxCard
          controlPosition="start"
          label={"باقة أعشاب"}
          description={"مجانًا للطلبات فوق 300 ج.م"}
        />
      </div>
    </div>
  )
}

function UserLineIcon() {
  return <UserIcon aria-hidden="true" focusable="false" strokeWidth="var(--bh-icon-stroke-210)" />
}
