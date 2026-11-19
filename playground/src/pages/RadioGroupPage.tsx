import * as React from "react"

import { ComponentDocPage, type DocAlternative } from "./shared/component-doc-page"
import type { Direction } from "./shared/inspector"
import { Button } from "@/components/ui/button"
import {
  Radio,
  RadioField,
  RadioGroup,
  RadioGroupItem,
} from "@/components/ui/radio-group"
import type { RadioFieldControlPosition } from "./shared/specs"

const baseCode = `import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"

export function RadioGroupBase() {
  return (
    <RadioGroup
      defaultValue="second"
      label="Ticket class"
      name="radio-group-base"
    >
      <RadioGroupItem label="First class" value="first" />
      <RadioGroupItem label="Second class" value="second" />
      <RadioGroupItem label="Student" value="student" />
    </RadioGroup>
  )
}`

export function RadioGroupPage({
  tokens,
}: {
  direction: Direction
  tokens: Record<string, string>
}) {
  return (
    <ComponentDocPage
      componentId="radio-group"
      title="Radio Group"
      description="Lets people pick exactly one option from a list."
      tokens={tokens}
      base={{
        children: (
          <RadioGroup
            defaultValue="second"
            label="Ticket class"
            name="radio-group-base"
          >
            <RadioGroupItem label="First class" value="first" />
            <RadioGroupItem label="Second class" value="second" />
            <RadioGroupItem label="Student" value="student" />
          </RadioGroup>
        ),
        code: baseCode,
        description:
          "A vertical group with a legend and three items, no descriptions and no group state. Everything below adds one axis of variation to this component.",
      }}
      anatomy={{
        description:
          "Measured from the field row a group item renders: the 20px radio root, the label content column, and the gap between them. Scrub density to add a description and state to switch the control treatment.",
        options: [
          {
            id: "control",
            label: "Control",
            values: [
              { id: "start", label: "Start" },
              { id: "end", label: "End" },
            ],
          },
          {
            id: "density",
            label: "Density",
            values: [
              { id: "compact", label: "Compact" },
              { id: "stacked", label: "Stacked" },
            ],
          },
          {
            id: "state",
            label: "State",
            values: [
              { id: "default", label: "Default" },
              { id: "checked", label: "Checked" },
              { id: "disabled", label: "Disabled" },
              { id: "invalid", label: "Invalid" },
            ],
          },
        ],
        render: (selection) => (
          <RadioField
            checked={selection.state === "checked"}
            controlPosition={selection.control as RadioFieldControlPosition}
            description={
              selection.density === "stacked"
                ? "Anywhere in Banha, EGP 25."
                : undefined
            }
            disabled={selection.state === "disabled"}
            invalid={selection.state === "invalid"}
            label="Home delivery"
            value="anatomy"
          />
        ),
      }}
      alternatives={radioGroupAlternatives}
    />
  )
}

/* ------------------------------------------------------------------ */
/* Live previews that need state                                       */
/* ------------------------------------------------------------------ */

function ControlledExample() {
  const [delivery, setDelivery] = React.useState("home")

  return (
    <div className="grid gap-3">
      <RadioGroup
        label="Delivery"
        name="radio-group-controlled"
        onValueChange={setDelivery}
        value={delivery}
      >
        <RadioGroupItem label="Home delivery" value="home" />
        <RadioGroupItem label="Pick up in store" value="store" />
      </RadioGroup>
      <p className="text-sm text-[var(--bh-content-subtle)]">
        Selected: {delivery}
      </p>
    </div>
  )
}

function FormExample() {
  const [saved, setSaved] = React.useState<string | null>(null)

  return (
    <form
      className="grid gap-4"
      onSubmit={(event) => {
        event.preventDefault()
        const data = new FormData(event.currentTarget)
        setSaved(String(data.get("payment") ?? ""))
      }}
    >
      <RadioGroup defaultValue="cash" label="Payment" name="payment">
        <RadioGroupItem label="Cash on delivery" value="cash" />
        <RadioGroupItem label="Card" value="card" />
        <RadioGroupItem label="Mobile wallet" value="wallet" />
      </RadioGroup>
      <div className="flex flex-wrap items-center gap-3">
        <Button size="sm" type="submit">Save payment</Button>
        {saved && (
          <p className="text-sm text-[var(--bh-content-subtle)]" role="status">
            Payment: {saved}
          </p>
        )}
      </div>
    </form>
  )
}

/* ------------------------------------------------------------------ */
/* Examples, one per variation                                         */
/* ------------------------------------------------------------------ */

const radioGroupAlternatives: DocAlternative[] = [
  {
    id: "description",
    title: "With description",
    code: `<RadioGroup
  defaultValue="second"
  description="Choose a class for the 8:10 AM train."
  label="Ticket class"
  name="radio-group-description"
>
  <RadioGroupItem
    description="AC, reserved seat, EGP 75."
    label="First class"
    value="first"
  />
  <RadioGroupItem
    description="AC, open seating, EGP 45."
    label="Second class"
    value="second"
  />
  <RadioGroupItem
    description="Half price with a student ID."
    label="Student"
    value="student"
  />
</RadioGroup>`,
    children: (
      <RadioGroup
        defaultValue="second"
        description="Choose a class for the 8:10 AM train."
        label="Ticket class"
        name="radio-group-description"
      >
        <RadioGroupItem
          description="AC, reserved seat, EGP 75."
          label="First class"
          value="first"
        />
        <RadioGroupItem
          description="AC, open seating, EGP 45."
          label="Second class"
          value="second"
        />
        <RadioGroupItem
          description="Half price with a student ID."
          label="Student"
          value="student"
        />
      </RadioGroup>
    ),
  },
  {
    id: "layouts",
    title: "Horizontal",
    code: `<RadioGroup
  defaultValue="monthly"
  label="Gym membership"
  name="radio-group-horizontal"
  orientation="horizontal"
>
  <RadioGroupItem label="Monthly" value="monthly" />
  <RadioGroupItem label="Quarterly" value="quarterly" />
  <RadioGroupItem label="Yearly" value="yearly" />
</RadioGroup>`,
    children: (
      <RadioGroup
        defaultValue="monthly"
        label="Gym membership"
        name="radio-group-horizontal"
        orientation="horizontal"
      >
        <RadioGroupItem label="Monthly" value="monthly" />
        <RadioGroupItem label="Quarterly" value="quarterly" />
        <RadioGroupItem label="Yearly" value="yearly" />
      </RadioGroup>
    ),
  },
  {
    id: "control-position",
    title: "Radio at the end",
    code: `<div className="w-full max-w-72">
  <RadioGroup defaultValue="cash" label="Payment" name="radio-group-end">
    <RadioGroupItem controlPosition="end" label="Cash on delivery" value="cash" />
    <RadioGroupItem
      controlPosition="end"
      description="Visa or Mastercard."
      label="Card"
      value="card"
    />
  </RadioGroup>
</div>`,
    children: (
      <div className="w-full max-w-72">
        <RadioGroup defaultValue="cash" label="Payment" name="radio-group-end">
          <RadioGroupItem controlPosition="end" label="Cash on delivery" value="cash" />
          <RadioGroupItem
            controlPosition="end"
            description="Visa or Mastercard."
            label="Card"
            value="card"
          />
        </RadioGroup>
      </div>
    ),
  },
  {
    id: "disabled-item",
    title: "Disabled item",
    code: `<RadioGroup defaultValue="home" label="Delivery" name="radio-group-disabled-item">
  <RadioGroupItem label="Home delivery" value="home" />
  <RadioGroupItem
    description="The store is closed today."
    disabled
    label="Pick up in store"
    value="store"
  />
</RadioGroup>`,
    children: (
      <RadioGroup defaultValue="home" label="Delivery" name="radio-group-disabled-item">
        <RadioGroupItem label="Home delivery" value="home" />
        <RadioGroupItem
          description="The store is closed today."
          disabled
          label="Pick up in store"
          value="store"
        />
      </RadioGroup>
    ),
  },
  {
    id: "states",
    title: "Disabled",
    code: `<RadioGroup
  defaultValue="second"
  disabled
  label="Ticket class"
  name="radio-group-disabled"
  state="disabled"
>
  <RadioGroupItem label="First class" value="first" />
  <RadioGroupItem label="Second class" value="second" />
</RadioGroup>`,
    children: (
      <RadioGroup
        defaultValue="second"
        disabled
        label="Ticket class"
        name="radio-group-disabled"
        state="disabled"
      >
        <RadioGroupItem label="First class" value="first" />
        <RadioGroupItem label="Second class" value="second" />
      </RadioGroup>
    ),
  },
  {
    id: "invalid",
    title: "Invalid",
    code: `<RadioGroup
  errorMessage="Choose a class before you book."
  label="Ticket class"
  name="radio-group-invalid"
  state="error"
>
  <RadioGroupItem label="First class" value="first" />
  <RadioGroupItem label="Second class" value="second" />
</RadioGroup>`,
    children: (
      <RadioGroup
        errorMessage="Choose a class before you book."
        label="Ticket class"
        name="radio-group-invalid"
        state="error"
      >
        <RadioGroupItem label="First class" value="first" />
        <RadioGroupItem label="Second class" value="second" />
      </RadioGroup>
    ),
  },
  {
    id: "required",
    title: "Required",
    code: `<RadioGroup isRequired label="Ticket class" name="radio-group-required" required>
  <RadioGroupItem label="First class" value="first" />
  <RadioGroupItem label="Second class" value="second" />
</RadioGroup>`,
    children: (
      <RadioGroup isRequired label="Ticket class" name="radio-group-required" required>
        <RadioGroupItem label="First class" value="first" />
        <RadioGroupItem label="Second class" value="second" />
      </RadioGroup>
    ),
  },
  {
    id: "controlled",
    title: "Controlled",
    code: `const [delivery, setDelivery] = React.useState("home")

return (
  <div className="grid gap-3">
    <RadioGroup
      label="Delivery"
      name="radio-group-controlled"
      onValueChange={setDelivery}
      value={delivery}
    >
      <RadioGroupItem label="Home delivery" value="home" />
      <RadioGroupItem label="Pick up in store" value="store" />
    </RadioGroup>
    <p className="text-sm text-[var(--bh-content-subtle)]">
      Selected: {delivery}
    </p>
  </div>
)`,
    children: <ControlledExample />,
  },
  {
    id: "form",
    title: "Form integration",
    code: `const [saved, setSaved] = React.useState<string | null>(null)

return (
  <form
    className="grid gap-4"
    onSubmit={(event) => {
      event.preventDefault()
      const data = new FormData(event.currentTarget)
      setSaved(String(data.get("payment") ?? ""))
    }}
  >
    <RadioGroup defaultValue="cash" label="Payment" name="payment">
      <RadioGroupItem label="Cash on delivery" value="cash" />
      <RadioGroupItem label="Card" value="card" />
      <RadioGroupItem label="Mobile wallet" value="wallet" />
    </RadioGroup>
    <div className="flex flex-wrap items-center gap-3">
      <Button size="sm" type="submit">Save payment</Button>
      {saved && (
        <p className="text-sm text-[var(--bh-content-subtle)]" role="status">
          Payment: {saved}
        </p>
      )}
    </div>
  </form>
)`,
    children: <FormExample />,
  },
  {
    id: "primitive",
    title: "Without a visible label",
    code: `<div className="flex items-center gap-5" role="radiogroup" aria-label="Map view">
  <Radio aria-label="Map" defaultChecked name="radio-primitive" value="map" />
  <Radio aria-label="Satellite" name="radio-primitive" value="satellite" />
</div>`,
    children: (
      <div className="flex items-center gap-5" role="radiogroup" aria-label="Map view">
        <Radio aria-label="Map" defaultChecked name="radio-primitive" value="map" />
        <Radio aria-label="Satellite" name="radio-primitive" value="satellite" />
      </div>
    ),
  },
  {
    id: "rtl",
    title: "Right to left",
    code: `<div dir="rtl" className="grid w-full gap-6">
  <RadioGroup
    defaultValue="second"
    description="اختر درجة لقطار 8:10 صباحًا."
    dir="rtl"
    label="درجة التذكرة"
    name="radio-group-rtl"
    orientation="vertical"
  >
    <RadioGroupItem
      description="مكيفة بمقعد محجوز، 75 ج.م."
      label="الدرجة الأولى"
      value="first"
    />
    <RadioGroupItem
      description="مكيفة بمقاعد مفتوحة، 45 ج.م."
      label="الدرجة الثانية"
      value="second"
    />
    <RadioGroupItem
      description="نصف السعر ببطاقة الطالب."
      disabled
      label="طالب"
      value="student"
    />
  </RadioGroup>

  <RadioGroup
    defaultValue="monthly"
    description="اختر كل متى تدفع."
    dir="rtl"
    label="اشتراك الصالة الرياضية"
    name="billing-cycle-rtl"
    orientation="horizontal"
  >
    <RadioGroupItem label="شهري" value="monthly" />
    <RadioGroupItem label="ربع سنوي" value="quarterly" />
    <RadioGroupItem label="سنوي" value="annual" />
  </RadioGroup>
</div>`,
    children: (
      <div dir="rtl" className="grid w-full gap-6">
        <RadioGroup
          defaultValue="second"
          description="اختر درجة لقطار 8:10 صباحًا."
          dir="rtl"
          label="درجة التذكرة"
          name="radio-group-rtl"
          orientation="vertical"
        >
          <RadioGroupItem
            description="مكيفة بمقعد محجوز، 75 ج.م."
            label="الدرجة الأولى"
            value="first"
          />
          <RadioGroupItem
            description="مكيفة بمقاعد مفتوحة، 45 ج.م."
            label="الدرجة الثانية"
            value="second"
          />
          <RadioGroupItem
            description="نصف السعر ببطاقة الطالب."
            disabled
            label="طالب"
            value="student"
          />
        </RadioGroup>

        <RadioGroup
          defaultValue="monthly"
          description="اختر كل متى تدفع."
          dir="rtl"
          label="اشتراك الصالة الرياضية"
          name="billing-cycle-rtl"
          orientation="horizontal"
        >
          <RadioGroupItem label="شهري" value="monthly" />
          <RadioGroupItem label="ربع سنوي" value="quarterly" />
          <RadioGroupItem label="سنوي" value="annual" />
        </RadioGroup>
      </div>
    ),
  },
]
