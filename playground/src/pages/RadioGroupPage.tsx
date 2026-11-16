import * as React from "react"

import { ComponentDocPage, type DocAlternative } from "./shared/component-doc-page"
import type { Direction } from "./shared/inspector"
import {
  Radio,
  RadioField,
  RadioGroup,
  RadioGroupItem,
} from "@/components/ui/radio-group"
import type {
  RadioFieldControlPosition,
  RadioGroupOrientation,
  RadioGroupVisualState,
} from "./shared/specs"

// Seat classes on the 8:10 train from Banha to Ramses.
const radioOptions = [
  {
    value: "starter",
    label: "First class",
    description: "AC, reserved seat, EGP 75.",
  },
  {
    value: "team",
    label: "Second class",
    description: "AC, open seating, EGP 45.",
  },
  {
    value: "enterprise",
    label: "Student",
    description: "Half price with a Banha University ID.",
    disabled: true,
  },
]

const rtlRadioOptions = [
  {
    value: "starter",
    label: "الدرجة الأولى",
    description: "مكيفة بمقعد محجوز، 75 ج.م.",
  },
  {
    value: "team",
    label: "الدرجة الثانية",
    description: "مكيفة بمقاعد مفتوحة، 45 ج.م.",
  },
  {
    value: "enterprise",
    label: "طالب",
    description: "نصف السعر ببطاقة جامعة بنها.",
    disabled: true,
  },
]

// A youth center football membership, paid by the month, quarter or year.
const rtlBillingOptions = [
  {
    value: "monthly",
    label: "شهري",
  },
  {
    value: "quarterly",
    label: "ربع سنوي",
  },
  {
    value: "annual",
    label: "سنوي",
  },
]

const baseCode = `import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"

export function RadioGroupBase() {
  return (
    <RadioGroup
      defaultValue="team"
      label="Ticket class"
      name="radio-group-base"
    >
      <RadioGroupItem label="First class" value="starter" />
      <RadioGroupItem label="Second class" value="team" />
      <RadioGroupItem label="Student" value="enterprise" />
    </RadioGroup>
  )
}`

const primitiveCode = `const [value, setValue] = React.useState("selected")

return (
  <div className="flex flex-wrap items-center gap-5">
    <Radio
      aria-label="Selected radio"
      checked={value === "selected"}
      name="radio-primitive"
      onChange={() => setValue("selected")}
      value="selected"
    />
    <Radio
      aria-label="Unselected radio"
      checked={value === "unselected"}
      name="radio-primitive"
      onChange={() => setValue("unselected")}
      value="unselected"
    />
    <Radio aria-label="Disabled radio" disabled name="radio-disabled" />
    <Radio
      aria-label="Invalid radio"
      invalid
      name="radio-invalid"
      value="invalid"
    />
  </div>
)`

const fieldsCode = `<div className="grid gap-4 lg:grid-cols-2">
  <RadioField
    defaultChecked
    label="Cash on delivery"
    name="radio-field-default"
    value="default"
  />
  <RadioField
    controlPosition="end"
    description="Anywhere in Banha for EGP 25, same day."
    label="Home delivery"
    name="radio-field-approval"
    value="approval"
  />
  <RadioField
    description="Al-Fellal Bookshop is closed for stocktaking today."
    disabled
    label="Pick up in store"
    name="radio-field-disabled"
    value="archived"
  />
  <RadioField
    description="Confirm your wallet number before choosing this method."
    invalid
    label="Mobile wallet"
    name="radio-field-invalid"
    value="invoice"
  />
</div>`

const layoutsCode = `<RadioGroup
  defaultValue="team"
  description="Choose a class for the 8:10 train to Ramses."
  label="Ticket class"
  name="workspace-plan-vertical"
  orientation="vertical"
>
  <RadioGroupItem
    description="AC, reserved seat, EGP 75."
    label="First class"
    value="starter"
  />
  <RadioGroupItem
    description="AC, open seating, EGP 45."
    label="Second class"
    value="team"
  />
  <RadioGroupItem
    description="Half price with a Banha University ID."
    disabled
    label="Student"
    value="enterprise"
  />
</RadioGroup>

<RadioGroup
  defaultValue="team"
  description="Choose a class for the 8:10 train to Ramses."
  label="Ticket class"
  name="workspace-plan-horizontal"
  orientation="horizontal"
>
  {/* same items, laid out inline with wrapping */}
</RadioGroup>`

const statesCode = `<RadioGroup
  errorMessage="Choose a class before you book."
  label="Class required"
  name="workspace-plan-error"
  state="error"
>
  <RadioGroupItem label="First class" value="starter" />
  <RadioGroupItem label="Second class" value="team" />
</RadioGroup>

<RadioGroup
  disabled
  label="Disabled group"
  name="workspace-plan-disabled"
  state="disabled"
>
  <RadioGroupItem label="First class" value="starter" />
  <RadioGroupItem label="Second class" value="team" />
</RadioGroup>`

const rtlCode = `<div dir="rtl" className="grid gap-6 lg:grid-cols-2">
  <RadioGroup
    defaultValue="team"
    description="اختر درجة لقطار 8:10 إلى رمسيس."
    dir="rtl"
    label="درجة التذكرة"
    name="workspace-plan-rtl"
    orientation="vertical"
  >
    <RadioGroupItem
      description="مكيفة بمقعد محجوز، 75 ج.م."
      label="الدرجة الأولى"
      value="starter"
    />
    <RadioGroupItem
      description="مكيفة بمقاعد مفتوحة، 45 ج.م."
      label="الدرجة الثانية"
      value="team"
    />
    <RadioGroupItem
      description="نصف السعر ببطاقة جامعة بنها."
      disabled
      label="طالب"
      value="enterprise"
    />
  </RadioGroup>

  <RadioGroup
    defaultValue="monthly"
    description="اختر مدة اشتراكك في ملعب الكرة."
    dir="rtl"
    label="اشتراك مركز الشباب"
    name="billing-cycle-rtl"
    orientation="horizontal"
  >
    <RadioGroupItem label="شهري" value="monthly" />
    <RadioGroupItem label="ربع سنوي" value="quarterly" />
    <RadioGroupItem label="سنوي" value="annual" />
  </RadioGroup>
</div>`

export function RadioGroupPage({
  direction,
  tokens,
}: {
  direction: Direction
  tokens: Record<string, string>
}) {
  return (
    <ComponentDocPage
      componentId="radio-group"
      title="Radio Group"
      description="Native-input radio primitives with grouped labels, descriptions, error messaging, disabled states, start and end control placement, horizontal and vertical layouts, and RTL-safe text using Banhaten tokens only."
      tokens={tokens}
      base={{
        children: (
          <RadioGroup
            defaultValue="team"
            label="Ticket class"
            name="radio-group-base"
          >
            <RadioGroupItem label="First class" value="starter" />
            <RadioGroupItem label="Second class" value="team" />
            <RadioGroupItem label="Student" value="enterprise" />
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
      alternatives={createRadioGroupAlternatives(direction)}
    />
  )
}

function RadioPrimitives() {
  const [primitiveValue, setPrimitiveValue] = React.useState("selected")

  return (
    <div className="flex flex-wrap items-center gap-5">
      <Radio
        aria-label="Selected radio"
        checked={primitiveValue === "selected"}
        name="radio-primitive"
        onChange={() => setPrimitiveValue("selected")}
        value="selected"
      />
      <Radio
        aria-label="Unselected radio"
        checked={primitiveValue === "unselected"}
        name="radio-primitive"
        onChange={() => setPrimitiveValue("unselected")}
        value="unselected"
      />
      <Radio aria-label="Disabled radio" disabled name="radio-disabled" />
      <Radio
        aria-label="Invalid radio"
        invalid
        name="radio-invalid"
        value="invalid"
      />
    </div>
  )
}

function RadioGroupPreview({
  controlPosition = "start",
  defaultValue,
  description,
  direction,
  disabled,
  errorMessage,
  label,
  onValueChange,
  options: optionsProp,
  orientation = "vertical",
  state = "default",
  value,
}: {
  controlPosition?: RadioFieldControlPosition
  defaultValue?: string
  description?: React.ReactNode
  direction: Direction
  disabled?: boolean
  errorMessage?: React.ReactNode
  label: React.ReactNode
  onValueChange?: (value: string) => void
  options?: Array<{
    value: string
    label: React.ReactNode
    description?: React.ReactNode
    disabled?: boolean
  }>
  orientation?: RadioGroupOrientation
  state?: RadioGroupVisualState
  value?: string
}) {
  const options =
    optionsProp ?? (direction === "rtl" ? rtlRadioOptions : radioOptions)
  const fallbackValue =
    defaultValue ??
    (options.some((option) => option.value === "team")
      ? "team"
      : options[0]?.value)

  return (
    <div className="rounded-md border border-border bg-card p-4">
      <RadioGroup
        defaultValue={value ? undefined : fallbackValue}
        description={
          description ??
          (direction === "rtl"
            ? "اختر درجة لقطار 8:10 إلى رمسيس."
            : "Choose a class for the 8:10 train to Ramses.")
        }
        dir={direction}
        disabled={disabled}
        errorMessage={errorMessage}
        label={label}
        name={`workspace-plan-${direction}-${orientation}-${state}`}
        onValueChange={onValueChange}
        orientation={orientation}
        state={state}
        value={value}
      >
        {options.map((option) => (
          <RadioGroupItem
            key={option.value}
            controlPosition={controlPosition}
            description={option.description}
            disabled={option.disabled && state !== "disabled"}
            label={option.label}
            value={option.value}
          />
        ))}
      </RadioGroup>
    </div>
  )
}

function createRadioGroupAlternatives(direction: Direction): DocAlternative[] {
  return [
    {
      id: "primitive",
      title: "Primitive",
      description:
        "The radio primitive uses the same 20px root, 16px control, and 6px selected dot geometry used by Radio Card.",
      code: primitiveCode,
      children: <RadioPrimitives />,
    },
    {
      id: "fields",
      title: "Fields",
      description:
        "RadioField composes the primitive with tokenized body copy, optional descriptions, start or end control placement, and disabled or invalid treatment.",
      code: fieldsCode,
      children: (
        <div className="grid w-full gap-4 lg:grid-cols-2">
          <RadioField
            defaultChecked
            label="Cash on delivery"
            name="radio-field-default"
            value="default"
          />
          <RadioField
            controlPosition="end"
            description="Anywhere in Banha for EGP 25, same day."
            label="Home delivery"
            name="radio-field-approval"
            value="approval"
          />
          <RadioField
            description="Al-Fellal Bookshop is closed for stocktaking today."
            disabled
            label="Pick up in store"
            name="radio-field-disabled"
            value="archived"
          />
          <RadioField
            description="Confirm your wallet number before choosing this method."
            invalid
            label="Mobile wallet"
            name="radio-field-invalid"
            value="invoice"
          />
        </div>
      ),
    },
    {
      id: "layouts",
      title: "Group layouts",
      description:
        "RadioGroup provides the group label, description, shared native name, controlled or uncontrolled value, and vertical or horizontal item layout.",
      code: layoutsCode,
      children: (
        <div className="grid w-full gap-6 lg:grid-cols-2">
          <RadioGroupPreview
            direction={direction}
            label="Ticket class"
            orientation="vertical"
          />
          <RadioGroupPreview
            direction={direction}
            label="Ticket class"
            orientation="horizontal"
          />
        </div>
      ),
    },
    {
      id: "states",
      title: "Group states",
      description:
        "Group-level error and disabled states propagate to the native inputs and the visual controls, and the error message is wired through aria-describedby.",
      code: statesCode,
      children: (
        <div className="grid w-full gap-6 lg:grid-cols-2">
          <RadioGroupPreview
            direction={direction}
            errorMessage="Choose a class before you book."
            label="Class required"
            state="error"
          />
          <RadioGroupPreview
            direction={direction}
            disabled
            label="Disabled group"
            state="disabled"
          />
        </div>
      ),
    },
    {
      id: "rtl",
      title: "RTL",
      description:
        "The group inherits document direction, mirrors layout with logical spacing, and keeps item labels self-directed.",
      code: rtlCode,
      children: (
        <div dir="rtl" className="grid w-full gap-6 lg:grid-cols-2">
          <RadioGroupPreview
            direction="rtl"
            label={"درجة التذكرة"}
            orientation="vertical"
          />
          <RadioGroupPreview
            defaultValue="monthly"
            description={"اختر مدة اشتراكك في ملعب الكرة."}
            direction="rtl"
            label={"اشتراك مركز الشباب"}
            options={rtlBillingOptions}
            orientation="horizontal"
          />
        </div>
      ),
    },
  ]
}
