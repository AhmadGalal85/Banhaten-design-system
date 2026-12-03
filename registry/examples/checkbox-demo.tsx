import * as React from "react"

import { Person as PersonIcon } from "@nine-thirty-five/material-symbols-react/rounded/500"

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
          description="5 kg box, EGP 180"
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
          description="Not available in your area"
          media={<UserLineIcon />}
        />
      </div>

      <div dir="rtl" className="grid gap-[var(--bh-space-xl-12)]">
        <CheckboxCard
          checked
          label={"صندوق مانجو"}
          description={"صندوق 5 كجم، 180 ج.م"}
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
  return <PersonIcon aria-hidden="true" focusable="false" />
}
