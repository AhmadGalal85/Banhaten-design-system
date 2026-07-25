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

const radioOptions = [
  {
    value: "starter",
    label: "Starter",
    description: "Basic controls for small teams.",
  },
  {
    value: "team",
    label: "Team",
    description: "Shared settings, approvals, and workspace controls.",
  },
  {
    value: "enterprise",
    label: "Enterprise",
    description: "Advanced governance and contract support.",
    disabled: true,
  },
]

const rtlRadioOptions = [
  {
    value: "starter",
    label: "البداية",
    description: "عناصر تحكم أساسية للفرق الصغيرة.",
  },
  {
    value: "team",
    label: "الفريق",
    description: "إعدادات مشتركة وموافقات وضوابط مساحة العمل.",
  },
  {
    value: "enterprise",
    label: "المؤسسة",
    description: "حوكمة متقدمة ودعم تعاقدي.",
    disabled: true,
  },
]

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
      label="Workspace plan"
      name="radio-group-base"
    >
      <RadioGroupItem label="Starter" value="starter" />
      <RadioGroupItem label="Team" value="team" />
      <RadioGroupItem label="Enterprise" value="enterprise" />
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
    label="Default plan"
    name="radio-field-default"
    value="default"
  />
  <RadioField
    controlPosition="end"
    description="Route invoices through approval before sending."
    label="Require approval"
    name="radio-field-approval"
    value="approval"
  />
  <RadioField
    description="This option is not available for the selected workspace."
    disabled
    label="Archived workspace"
    name="radio-field-disabled"
    value="archived"
  />
  <RadioField
    description="Resolve the billing address before selecting this method."
    invalid
    label="Invoice account"
    name="radio-field-invalid"
    value="invoice"
  />
</div>`

const layoutsCode = `<RadioGroup
  defaultValue="team"
  description="Choose the right level for workspace settings."
  label="Workspace plan"
  name="workspace-plan-vertical"
  orientation="vertical"
>
  <RadioGroupItem
    description="Basic controls for small teams."
    label="Starter"
    value="starter"
  />
  <RadioGroupItem
    description="Shared settings, approvals, and workspace controls."
    label="Team"
    value="team"
  />
  <RadioGroupItem
    description="Advanced governance and contract support."
    disabled
    label="Enterprise"
    value="enterprise"
  />
</RadioGroup>

<RadioGroup
  defaultValue="team"
  description="Choose the right level for workspace settings."
  label="Workspace plan"
  name="workspace-plan-horizontal"
  orientation="horizontal"
>
  {/* same items, laid out inline with wrapping */}
</RadioGroup>`

const statesCode = `<RadioGroup
  errorMessage="Choose one plan before continuing."
  label="Plan required"
  name="workspace-plan-error"
  state="error"
>
  <RadioGroupItem label="Starter" value="starter" />
  <RadioGroupItem label="Team" value="team" />
</RadioGroup>

<RadioGroup
  disabled
  label="Disabled group"
  name="workspace-plan-disabled"
  state="disabled"
>
  <RadioGroupItem label="Starter" value="starter" />
  <RadioGroupItem label="Team" value="team" />
</RadioGroup>`

const rtlCode = `<div dir="rtl" className="grid gap-6 lg:grid-cols-2">
  <RadioGroup
    defaultValue="team"
    description="حدد المستوى المناسب لإعدادات مساحة العمل."
    dir="rtl"
    label="خطة مساحة العمل"
    name="workspace-plan-rtl"
    orientation="vertical"
  >
    <RadioGroupItem
      description="عناصر تحكم أساسية للفرق الصغيرة."
      label="البداية"
      value="starter"
    />
    <RadioGroupItem
      description="إعدادات مشتركة وموافقات وضوابط مساحة العمل."
      label="الفريق"
      value="team"
    />
    <RadioGroupItem
      description="حوكمة متقدمة ودعم تعاقدي."
      disabled
      label="المؤسسة"
      value="enterprise"
    />
  </RadioGroup>

  <RadioGroup
    defaultValue="monthly"
    description="اختر دورة الدفع المناسبة."
    dir="rtl"
    label="مدة الفوترة"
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
            label="Workspace plan"
            name="radio-group-base"
          >
            <RadioGroupItem label="Starter" value="starter" />
            <RadioGroupItem label="Team" value="team" />
            <RadioGroupItem label="Enterprise" value="enterprise" />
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
                ? "Shared settings and approvals."
                : undefined
            }
            disabled={selection.state === "disabled"}
            invalid={selection.state === "invalid"}
            label="Label"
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
            ? "حدد المستوى المناسب لإعدادات مساحة العمل."
            : "Choose the right level for workspace settings.")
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
            label="Default plan"
            name="radio-field-default"
            value="default"
          />
          <RadioField
            controlPosition="end"
            description="Route invoices through approval before sending."
            label="Require approval"
            name="radio-field-approval"
            value="approval"
          />
          <RadioField
            description="This option is not available for the selected workspace."
            disabled
            label="Archived workspace"
            name="radio-field-disabled"
            value="archived"
          />
          <RadioField
            description="Resolve the billing address before selecting this method."
            invalid
            label="Invoice account"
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
            label="Workspace plan"
            orientation="vertical"
          />
          <RadioGroupPreview
            direction={direction}
            label="Workspace plan"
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
            errorMessage="Choose one plan before continuing."
            label="Plan required"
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
            label={"خطة مساحة العمل"}
            orientation="vertical"
          />
          <RadioGroupPreview
            defaultValue="monthly"
            description={"اختر دورة الدفع المناسبة."}
            direction="rtl"
            label={"مدة الفوترة"}
            options={rtlBillingOptions}
            orientation="horizontal"
          />
        </div>
      ),
    },
  ]
}
