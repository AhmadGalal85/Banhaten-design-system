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
  <CheckboxField label="Order updates" />
  <CheckboxField defaultChecked label="Friday market deals" description="New prices every Thursday night." />
  <CheckboxField controlPosition="end" label="Pay cash on delivery" />
  <CheckboxField controlPosition="end" label="Send me a reminder" description="We text you a day before delivery." />
  <CheckboxField disabled label="Mango season alerts" description="Turns on again next summer." />
  <div dir="rtl">
    <CheckboxField label="عروض سوق الجمعة" description="أسعار جديدة كل خميس مساءً." />
  </div>
</div>`

const cardStatesCode = `<div className="grid gap-4 lg:grid-cols-2">
  <CheckboxCard
    label="Mango box"
    description="5 kg from Moshtohor, EGP 180"
    media={<UserIcon aria-hidden="true" focusable="false" strokeWidth={2.1} />}
  />
  <CheckboxCard
    checked
    label="Mango box"
    description="5 kg from Moshtohor, EGP 180"
    media={<UserIcon aria-hidden="true" focusable="false" strokeWidth={2.1} />}
  />
  <CheckboxCard
    disabled
    label="Mango box"
    description="5 kg from Moshtohor, EGP 180"
    media={<UserIcon aria-hidden="true" focusable="false" strokeWidth={2.1} />}
  />
</div>`

const cardLayoutsCode = `<div className="grid gap-4 lg:grid-cols-2">
  <CheckboxCard
    label="Mango box"
    description="5 kg from Moshtohor, EGP 180"
    media={<UserIcon aria-hidden="true" focusable="false" strokeWidth={2.1} />}
  />
  <CheckboxCard
    controlPosition="start"
    label="Herb bundle"
    description="Free on orders over EGP 300"
  />
  <CheckboxCard checked label="Cash on delivery" />
  <CheckboxCard checked controlPosition="start" label="Leave at the door" />
</div>`

const rtlCode = `<div dir="rtl" className="grid gap-4 lg:grid-cols-2">
  <CheckboxCard
    checked
    label="صندوق مانجو"
    description="5 كجم من مشتهر، 180 ج.م"
    media={<UserIcon aria-hidden="true" focusable="false" strokeWidth={2.1} />}
  />
  <CheckboxCard
    controlPosition="start"
    label="صندوق مانجو"
    description="5 كجم من مشتهر، 180 ج.م"
  />
</div>`

// A Qalyubia Fresh order in Arabic: the mango box card and the Friday deals alert.
const arabicLabel = "صندوق مانجو"
const arabicDescription = "5 كجم من مشتهر، 180 ج.م"
const arabicFieldLabel = "عروض سوق الجمعة"
const arabicSupportText = "أسعار جديدة كل خميس مساءً."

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
              label="Cash on delivery"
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
        label="Mango box"
        description="5 kg from Moshtohor, EGP 180"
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
          <CheckboxField data-audit-checkbox-field label="Order updates" />
          <CheckboxField
            data-audit-checkbox-field
            defaultChecked
            description="New prices every Thursday night."
            label="Friday market deals"
          />
          <CheckboxField
            data-audit-checkbox-field
            disabled
            description="Turns on again next summer."
            label="Mango season alerts"
          />
        </div>
        <div className="grid content-start gap-4">
          <CheckboxField
            controlPosition="end"
            data-audit-checkbox-field
            label="Pay cash on delivery"
          />
          <CheckboxField
            controlPosition="end"
            data-audit-checkbox-field
            description="We text you a day before delivery."
            label="Send me a reminder"
          />
          <div dir="rtl">
            <CheckboxField
              data-audit-checkbox-field
              description={arabicSupportText}
              label={arabicFieldLabel}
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
          label="Mango box"
          description="5 kg from Moshtohor, EGP 180"
          media={<UserLineIcon />}
        />
        <CheckboxCard
          data-audit-checkbox
          controlPosition="start"
          label="Herb bundle"
          description="Free on orders over EGP 300"
        />
        <CheckboxCard data-audit-checkbox checked label="Cash on delivery" />
        <CheckboxCard
          data-audit-checkbox
          checked
          controlPosition="start"
          label="Leave at the door"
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
