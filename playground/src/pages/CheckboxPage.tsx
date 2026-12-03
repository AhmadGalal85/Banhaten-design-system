import * as React from "react"
import { Person as PersonIcon } from "@nine-thirty-five/material-symbols-react/rounded/500"

import { ComponentDocPage, type DocAlternative } from "./shared/component-doc-page"
import { Button } from "@/components/ui/button"
import { Checkbox, CheckboxCard, CheckboxField } from "@/components/ui/checkbox"

const baseCode = `import { CheckboxField } from "@/components/ui/checkbox"

export function CheckboxDemo() {
  return <CheckboxField label="Accept terms and conditions" />
}`

export function CheckboxPage({ tokens }: { tokens: Record<string, string> }) {
  return (
    <ComponentDocPage
      componentId="checkbox"
      description="Lets people turn an option on or off, or pick several options from a list."
      title="Checkbox"
      tokens={tokens}
      base={{
        children: (
          <CheckboxField data-audit-checkbox-field label="Accept terms and conditions" />
        ),
        code: baseCode,
      }}
      alternatives={checkboxAlternatives}
    />
  )
}

function UserLineIcon() {
  return <PersonIcon aria-hidden="true" focusable="false" />
}

/* ------------------------------------------------------------------ */
/* Live previews that need state                                       */
/* ------------------------------------------------------------------ */

const deliveryDays = ["Thursday", "Friday", "Saturday"] as const

function IndeterminateExample() {
  const [days, setDays] = React.useState<string[]>(["Friday"])
  const allChecked = days.length === deliveryDays.length
  const someChecked = days.length > 0 && !allChecked

  return (
    <div className="grid gap-3">
      <CheckboxField
        data-audit-checkbox-field
        checked={allChecked ? true : someChecked ? "indeterminate" : false}
        label="All delivery days"
        onCheckedChange={(checked) =>
          setDays(checked === true ? [...deliveryDays] : [])
        }
      />
      <div className="grid gap-3 ps-7">
        {deliveryDays.map((day) => (
          <CheckboxField
            data-audit-checkbox-field
            key={day}
            checked={days.includes(day)}
            label={day}
            onCheckedChange={(checked) =>
              setDays((current) =>
                checked === true
                  ? [...current, day]
                  : current.filter((item) => item !== day)
              )
            }
          />
        ))}
      </div>
    </div>
  )
}

function ControlledExample() {
  const [reminders, setReminders] = React.useState<boolean>(true)

  return (
    <div className="grid gap-3">
      <CheckboxField
        data-audit-checkbox-field
        checked={reminders}
        label="Text me before delivery"
        onCheckedChange={(checked) => setReminders(checked === true)}
      />
      <p className="text-sm text-[var(--bh-content-subtle)]">
        Reminders are {reminders ? "on" : "off"}.
      </p>
    </div>
  )
}

function FormExample() {
  const [saved, setSaved] = React.useState<string[] | null>(null)

  return (
    <form
      className="grid gap-4"
      onSubmit={(event) => {
        event.preventDefault()
        const data = new FormData(event.currentTarget)
        setSaved(data.getAll("extras").map(String))
      }}
    >
      <CheckboxField data-audit-checkbox-field defaultChecked label="Gift wrap" name="extras" value="gift-wrap" />
      <CheckboxField data-audit-checkbox-field label="Leave at the door" name="extras" value="leave-at-door" />
      <CheckboxField data-audit-checkbox-field required label="I accept the delivery terms" name="terms" />
      <div className="flex flex-wrap items-center gap-3">
        <Button size="sm" type="submit">Save order</Button>
        {saved && (
          <p className="text-sm text-[var(--bh-content-subtle)]" role="status">
            Extras: {saved.length > 0 ? saved.join(", ") : "none"}
          </p>
        )}
      </div>
    </form>
  )
}

/* ------------------------------------------------------------------ */
/* Examples, one per variation                                         */
/* ------------------------------------------------------------------ */

const checkboxAlternatives: DocAlternative[] = [
  {
    id: "default-selected",
    title: "Default selected",
    code: `<CheckboxField defaultChecked label="Keep me signed in" />`,
    children: <CheckboxField data-audit-checkbox-field defaultChecked label="Keep me signed in" />,
  },
  {
    id: "disabled",
    title: "Disabled",
    code: `<div className="grid gap-3">
  <CheckboxField disabled label="Mango season alerts" />
  <CheckboxField disabled defaultChecked label="Weekly market prices" />
  <CheckboxField disabled defaultChecked="indeterminate" label="All newsletters" />
</div>`,
    children: (
      <div className="grid gap-3">
        <CheckboxField data-audit-checkbox-field disabled label="Mango season alerts" />
        <CheckboxField data-audit-checkbox-field disabled defaultChecked label="Weekly market prices" />
        <CheckboxField data-audit-checkbox-field disabled defaultChecked="indeterminate" label="All newsletters" />
      </div>
    ),
  },
  {
    id: "description",
    title: "With description",
    code: `<CheckboxField
  label="Friday market deals"
  description="New prices every Thursday night."
/>`,
    children: (
      <CheckboxField
        data-audit-checkbox-field
        description="New prices every Thursday night."
        label="Friday market deals"
      />
    ),
  },
  {
    id: "control-position",
    title: "Checkbox at the end",
    code: `<div className="grid w-full max-w-72 grid-cols-1 gap-4">
  <CheckboxField controlPosition="end" label="Pay cash on delivery" />
  <CheckboxField
    controlPosition="end"
    label="Send me a reminder"
    description="We text you a day before delivery."
  />
</div>`,
    children: (
      <div className="grid w-full max-w-72 grid-cols-1 gap-4">
        <CheckboxField data-audit-checkbox-field controlPosition="end" label="Pay cash on delivery" />
        <CheckboxField
          data-audit-checkbox-field
          controlPosition="end"
          description="We text you a day before delivery."
          label="Send me a reminder"
        />
      </div>
    ),
  },
  {
    id: "indeterminate",
    title: "Indeterminate",
    code: `const deliveryDays = ["Thursday", "Friday", "Saturday"]
const [days, setDays] = React.useState(["Friday"])
const allChecked = days.length === deliveryDays.length
const someChecked = days.length > 0 && !allChecked

return (
  <div className="grid gap-3">
    <CheckboxField
      checked={allChecked ? true : someChecked ? "indeterminate" : false}
      label="All delivery days"
      onCheckedChange={(checked) =>
        setDays(checked === true ? [...deliveryDays] : [])
      }
    />
    <div className="grid gap-3 ps-7">
      {deliveryDays.map((day) => (
        <CheckboxField
          key={day}
          checked={days.includes(day)}
          label={day}
          onCheckedChange={(checked) =>
            setDays((current) =>
              checked === true
                ? [...current, day]
                : current.filter((item) => item !== day)
            )
          }
        />
      ))}
    </div>
  </div>
)`,
    children: <IndeterminateExample />,
  },
  {
    id: "controlled",
    title: "Controlled",
    code: `const [reminders, setReminders] = React.useState(true)

return (
  <div className="grid gap-3">
    <CheckboxField
      checked={reminders}
      label="Text me before delivery"
      onCheckedChange={(checked) => setReminders(checked === true)}
    />
    <p className="text-sm text-[var(--bh-content-subtle)]">
      Reminders are {reminders ? "on" : "off"}.
    </p>
  </div>
)`,
    children: <ControlledExample />,
  },
  {
    id: "form",
    title: "Form integration",
    code: `const [saved, setSaved] = React.useState<string[] | null>(null)

return (
  <form
    className="grid gap-4"
    onSubmit={(event) => {
      event.preventDefault()
      const data = new FormData(event.currentTarget)
      setSaved(data.getAll("extras").map(String))
    }}
  >
    <CheckboxField defaultChecked label="Gift wrap" name="extras" value="gift-wrap" />
    <CheckboxField label="Leave at the door" name="extras" value="leave-at-door" />
    <CheckboxField required label="I accept the delivery terms" name="terms" />
    <div className="flex flex-wrap items-center gap-3">
      <Button size="sm" type="submit">Save order</Button>
      {saved && (
        <p className="text-sm text-[var(--bh-content-subtle)]" role="status">
          Extras: {saved.length > 0 ? saved.join(", ") : "none"}
        </p>
      )}
    </div>
  </form>
)`,
    children: <FormExample />,
  },
  {
    id: "without-label",
    title: "Without a visible label",
    code: `<div className="flex items-center gap-5">
  <Checkbox aria-label="Unchecked checkbox" />
  <Checkbox defaultChecked aria-label="Checked checkbox" />
  <Checkbox defaultChecked="indeterminate" aria-label="Some rows selected" />
</div>`,
    children: (
      <div className="flex items-center gap-5">
        <Checkbox data-audit-checkbox aria-label="Unchecked checkbox" />
        <Checkbox data-audit-checkbox defaultChecked aria-label="Checked checkbox" />
        <Checkbox data-audit-checkbox defaultChecked="indeterminate" aria-label="Some rows selected" />
      </div>
    ),
  },
  {
    id: "card",
    title: "Card",
    code: `<div className="grid w-full max-w-sm grid-cols-1 gap-3">
  <CheckboxCard
    label="Mango box"
    description="5 kg box, EGP 180"
    media={<PersonIcon aria-hidden="true" />}
  />
  <CheckboxCard
    defaultChecked
    label="Herb bundle"
    description="Free on orders over EGP 300"
    media={<PersonIcon aria-hidden="true" />}
  />
</div>`,
    children: (
      <div className="grid w-full max-w-sm grid-cols-1 gap-3">
        <CheckboxCard
          data-audit-checkbox
          description="5 kg box, EGP 180"
          label="Mango box"
          media={<UserLineIcon />}
        />
        <CheckboxCard
          data-audit-checkbox
          defaultChecked
          description="Free on orders over EGP 300"
          label="Herb bundle"
          media={<UserLineIcon />}
        />
      </div>
    ),
  },
  {
    id: "card-disabled",
    title: "Card disabled",
    code: `<div className="grid w-full max-w-sm grid-cols-1 gap-3">
  <CheckboxCard disabled label="Date box" description="Sold out until Friday" />
  <CheckboxCard disabled checked label="Olive oil, 1 litre" description="Already in your order" />
</div>`,
    children: (
      <div className="grid w-full max-w-sm grid-cols-1 gap-3">
        <CheckboxCard data-audit-checkbox disabled description="Sold out until Friday" label="Date box" />
        <CheckboxCard data-audit-checkbox disabled checked description="Already in your order" label="Olive oil, 1 litre" />
      </div>
    ),
  },
  {
    id: "card-control-position",
    title: "Card, checkbox at the start",
    code: `<div className="grid w-full max-w-sm grid-cols-1 gap-3">
  <CheckboxCard controlPosition="start" label="Cash on delivery" />
  <CheckboxCard
    controlPosition="start"
    defaultChecked
    label="Leave at the door"
    description="We ring once and leave it."
  />
</div>`,
    children: (
      <div className="grid w-full max-w-sm grid-cols-1 gap-3">
        <CheckboxCard data-audit-checkbox controlPosition="start" label="Cash on delivery" />
        <CheckboxCard
          data-audit-checkbox
          controlPosition="start"
          defaultChecked
          description="We ring once and leave it."
          label="Leave at the door"
        />
      </div>
    ),
  },
  {
    id: "rtl",
    title: "Right to left",
    code: `<div dir="rtl" className="grid w-full max-w-sm grid-cols-1 gap-4">
  <CheckboxField label="عروض سوق الجمعة" description="أسعار جديدة كل خميس مساءً." />
  <CheckboxCard
    defaultChecked
    label="صندوق مانجو"
    description="صندوق 5 كجم، 180 ج.م"
    media={<PersonIcon aria-hidden="true" />}
  />
</div>`,
    children: (
      <div className="grid w-full max-w-sm grid-cols-1 gap-4" dir="rtl">
        <CheckboxField
          data-audit-checkbox-field
          description="أسعار جديدة كل خميس مساءً."
          label="عروض سوق الجمعة"
        />
        <CheckboxCard
          data-audit-checkbox
          defaultChecked
          description="صندوق 5 كجم، 180 ج.م"
          label="صندوق مانجو"
          media={<UserLineIcon />}
        />
      </div>
    ),
  },
]
