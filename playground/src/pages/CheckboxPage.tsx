import * as React from "react"
import { UserIcon } from "lucide-react"

import { ComponentDocPage, type DocAlternative } from "./shared/component-doc-page"
import { Checkbox, CheckboxCard, CheckboxField } from "@/components/ui/checkbox"
import { checkboxCardStates, type CheckboxCardState } from "./shared/specs"

const baseCode = `import { Checkbox } from "@/components/ui/checkbox"

export function CheckboxBase() {
  return <Checkbox aria-label="Checkbox" />
}`

const primitiveCode = `const [checked, setChecked] = React.useState(true)

return (
  <div className="flex flex-wrap items-center gap-5">
    <Checkbox
      checked={checked}
      onCheckedChange={(value) => setChecked(value === true)}
      aria-label="Toggle checkbox"
    />
    <Checkbox checked aria-label="Checked checkbox" />
    <Checkbox aria-label="Unchecked checkbox" />
    <Checkbox disabled aria-label="Disabled checkbox" />
  </div>
)`

const indeterminateCode = `<div className="flex flex-wrap items-center gap-5">
  <Checkbox checked="indeterminate" aria-label="Some rows selected" />
  <Checkbox checked="indeterminate" disabled aria-label="Disabled mixed selection" />
</div>`

const fieldCode = `<div className="grid gap-4">
  <CheckboxField label="Label" />
  <CheckboxField defaultChecked label="Label" description="Support text" />
  <CheckboxField controlPosition="end" label="Label" />
  <CheckboxField controlPosition="end" label="Label" description="Support text" />
  <CheckboxField disabled label="Label" description="Support text" />
  <div dir="rtl">
    <CheckboxField label="التسمية" description="نص مساعد" />
  </div>
</div>`

const cardStatesCode = `<div className="grid gap-4 lg:grid-cols-2">
  <CheckboxCard
    label="Label"
    description="checkbox card description"
    media={<UserIcon aria-hidden="true" focusable="false" strokeWidth={2.1} />}
  />
  <CheckboxCard
    checked
    label="Label"
    description="checkbox card description"
    media={<UserIcon aria-hidden="true" focusable="false" strokeWidth={2.1} />}
  />
  <CheckboxCard
    disabled
    label="Label"
    description="checkbox card description"
    media={<UserIcon aria-hidden="true" focusable="false" strokeWidth={2.1} />}
  />
</div>`

const cardLayoutsCode = `<div className="grid gap-4 lg:grid-cols-2">
  <CheckboxCard
    label="Label"
    description="checkbox card description"
    media={<UserIcon aria-hidden="true" focusable="false" strokeWidth={2.1} />}
  />
  <CheckboxCard
    controlPosition="start"
    label="Label"
    description="checkbox card description"
  />
  <CheckboxCard checked label="Label" />
  <CheckboxCard checked controlPosition="start" label="Label" />
</div>`

const rtlCode = `<div dir="rtl" className="grid gap-4 lg:grid-cols-2">
  <CheckboxCard
    checked
    label="التسمية"
    description="وصف بطاقة مربع الاختيار"
    media={<UserIcon aria-hidden="true" focusable="false" strokeWidth={2.1} />}
  />
  <CheckboxCard
    controlPosition="start"
    label="التسمية"
    description="وصف بطاقة مربع الاختيار"
  />
</div>`

const arabicLabel = "التسمية"
const arabicDescription = "وصف بطاقة مربع الاختيار"
const arabicSupportText = "نص مساعد"

export function CheckboxPage({ tokens }: { tokens: Record<string, string> }) {
  return (
    <ComponentDocPage
      componentId="checkbox"
      title="Checkbox"
      description="The Figma checkbox primitive and checkbox card: control geometry, checked, mixed, and disabled states, card padding and media layout, start and end control placement, and RTL layout."
      tokens={tokens}
      base={{
        children: <Checkbox data-audit-checkbox aria-label="Checkbox" />,
        code: baseCode,
        description:
          "The unchecked primitive with no options applied. The 20px root centers a 16px visual control that carries a 12px check-fill icon when selected.",
      }}
      anatomy={{
        description:
          "Measured from the checkbox card, the in-flow root of this component. The card's indicator is the same 20px root and 16px control the bare primitive renders, which has no in-flow children of its own to measure.",
        options: [
          {
            id: "control-position",
            label: "Control",
            values: [
              { id: "end", label: "End" },
              { id: "start", label: "Start" },
            ],
          },
          {
            id: "checked",
            label: "Checked",
            values: [
              { id: "unchecked", label: "Unchecked" },
              { id: "checked", label: "Checked" },
              { id: "indeterminate", label: "Mixed" },
            ],
          },
        ],
        render: (selection) => {
          const isIndeterminate = selection.checked === "indeterminate"
          const checked = isIndeterminate
            ? ("indeterminate" as const)
            : selection.checked === "checked"

          return (
            <CheckboxCard
              checked={checked}
              controlPosition={selection["control-position"] as "start" | "end"}
              label="Label"
            />
          )
        },
      }}
      alternatives={checkboxAlternatives}
    />
  )
}

function PrimitiveCheckboxes() {
  const [checked, setChecked] = React.useState(true)

  return (
    <div className="flex flex-wrap items-center gap-5">
      <Checkbox
        data-audit-checkbox
        checked={checked}
        onCheckedChange={(value) => setChecked(value === true)}
        aria-label="Toggle checkbox"
      />
      <Checkbox data-audit-checkbox checked aria-label="Checked checkbox" />
      <Checkbox data-audit-checkbox aria-label="Unchecked checkbox" />
      <Checkbox data-audit-checkbox disabled aria-label="Disabled checkbox" />
    </div>
  )
}

function CheckboxCardStatePreview({ state }: { state: CheckboxCardState }) {
  return (
    <div className="rounded-md border border-border bg-card p-4">
      <div className="mb-3 flex items-center justify-between gap-3">
        <p className="text-sm font-medium">{state.label}</p>
        <p className="text-xs text-muted-foreground">{state.id}</p>
      </div>
      <CheckboxCard
        data-audit-checkbox
        checked={state.checked}
        disabled={state.id === "disabled"}
        label="Label"
        description="checkbox card description"
        media={<UserLineIcon />}
      />
    </div>
  )
}

function UserLineIcon() {
  return <UserIcon aria-hidden="true" focusable="false" strokeWidth={2.1} />
}

const checkboxAlternatives: DocAlternative[] = [
  {
    id: "primitive",
    title: "Primitive",
    description:
      "The bare control: a controlled toggle, the two resting states, and the disabled state. The root is 20px with the 16px visual control centered inside it.",
    code: primitiveCode,
    children: <PrimitiveCheckboxes />,
  },
  {
    id: "indeterminate",
    title: "Mixed",
    description:
      "`checked=\"indeterminate\"` swaps the check glyph for a minus while keeping the filled control, for parent rows whose children are partly selected.",
    code: indeterminateCode,
    children: (
      <div className="flex flex-wrap items-center gap-5">
        <Checkbox
          data-audit-checkbox
          checked="indeterminate"
          aria-label="Some rows selected"
        />
        <Checkbox
          data-audit-checkbox
          checked="indeterminate"
          disabled
          aria-label="Disabled mixed selection"
        />
      </div>
    ),
  },
  {
    id: "field",
    title: "Checkbox label",
    description:
      "`CheckboxField` is the Figma Checkbox Label: a label element wrapping the checkbox, 8px from the text on either side. The label is body-sm regular, and turns medium when a description (body-xs, content-subtle) sits under it. `controlPosition=\"end\"` puts the checkbox after the text; the whole row toggles it.",
    code: fieldCode,
    children: (
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="grid content-start gap-4">
          <CheckboxField data-audit-checkbox-field label="Label" />
          <CheckboxField
            data-audit-checkbox-field
            defaultChecked
            description="Support text"
            label="Label"
          />
          <CheckboxField
            data-audit-checkbox-field
            disabled
            description="Support text"
            label="Label"
          />
        </div>
        <div className="grid content-start gap-4">
          <CheckboxField
            controlPosition="end"
            data-audit-checkbox-field
            label="Label"
          />
          <CheckboxField
            controlPosition="end"
            data-audit-checkbox-field
            description="Support text"
            label="Label"
          />
          <div dir="rtl">
            <CheckboxField
              data-audit-checkbox-field
              description={arabicSupportText}
              label={arabicLabel}
            />
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "card-states",
    title: "Checkbox card states",
    description:
      "Default, selected, and disabled card states from the linked Figma component set. Selection swaps the inset border for the brand stroke.",
    code: cardStatesCode,
    children: (
      <div className="grid w-full gap-4 lg:grid-cols-2">
        {checkboxCardStates.map((state) => (
          <CheckboxCardStatePreview key={state.id} state={state} />
        ))}
      </div>
    ),
  },
  {
    id: "card-layouts",
    title: "Card layouts",
    description:
      "The card supports end and start checkbox placement, with optional media and single-line compact labels.",
    code: cardLayoutsCode,
    children: (
      <div className="grid w-full gap-4 lg:grid-cols-2">
        <CheckboxCard
          data-audit-checkbox
          label="Label"
          description="checkbox card description"
          media={<UserLineIcon />}
        />
        <CheckboxCard
          data-audit-checkbox
          controlPosition="start"
          label="Label"
          description="checkbox card description"
        />
        <CheckboxCard data-audit-checkbox checked label="Label" />
        <CheckboxCard
          data-audit-checkbox
          checked
          controlPosition="start"
          label="Label"
        />
      </div>
    ),
  },
  {
    id: "rtl",
    title: "RTL",
    description:
      "Cards inherit document direction and keep text alignment, media placement, and checkbox placement mirrored through logical layout.",
    code: rtlCode,
    children: (
      <div dir="rtl" className="grid w-full gap-4 lg:grid-cols-2">
        <CheckboxCard
          data-audit-checkbox
          checked
          label={arabicLabel}
          description={arabicDescription}
          media={<UserLineIcon />}
        />
        <CheckboxCard
          data-audit-checkbox
          controlPosition="start"
          label={arabicLabel}
          description={arabicDescription}
        />
      </div>
    ),
  },
]
