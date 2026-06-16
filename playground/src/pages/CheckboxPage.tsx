import * as React from "react"
import { UserIcon } from "lucide-react"
import {
  ComponentPageHeader,
  PropertySection,
  SectionHeader,
  type Direction,
} from "./shared/inspector"
import { RegistryComponentDocs } from "./shared/registry-docs"
import { Button } from "@/components/ui/button"
import {
  Checkbox,
  CheckboxCard,
} from "@/components/ui/checkbox"
import {
  checkboxCardStates,
  checkboxTokenNames,
  type CheckboxCardState,
} from "./shared/specs"

export function CheckboxPage({ tokens }: { tokens: Record<string, string> }) {
  const [checked, setChecked] = React.useState(true)

  return (
    <section id="checkbox" className="pb-8">
      <ComponentPageHeader
        title="Checkbox"
        description="Focused inspection page for the Figma checkbox primitive and checkbox card: control geometry, selected and disabled states, card padding, body typography, component shadow, and RTL layout."
      />

      <RegistryComponentDocs componentId="checkbox" />

      
      <section id="checkbox-control" className="border-b border-border pb-8">
        <SectionHeader
          title="Primitive"
          description="The root is 20px, with the 16px visual control centered inside it and a 12px check-fill icon."
        />
        <div className="mt-5 flex flex-wrap items-center gap-5 rounded-md border border-border bg-card p-4">
          <Checkbox
            data-audit-checkbox
            checked={checked}
            onCheckedChange={(value) => setChecked(value === true)}
            aria-label="Toggle checkbox"
          />
          <Checkbox data-audit-checkbox checked aria-label="Checked checkbox" />
          <Checkbox data-audit-checkbox aria-label="Unchecked checkbox" />
          <Checkbox
            data-audit-checkbox
            disabled
            aria-label="Disabled checkbox"
          />
        </div>
      </section>

      <section id="checkbox-card-states" className="border-b border-border py-8">
        <SectionHeader
          title="Checkbox Card States"
          description="Default, selected, and disabled card states from the linked Figma component set."
        />
        <div className="mt-5 grid gap-4 lg:grid-cols-2">
          {checkboxCardStates.map((state) => (
            <CheckboxCardStatePreview key={state.id} state={state} />
          ))}
        </div>
      </section>

      <section id="checkbox-card-layouts" className="border-b border-border py-8">
        <SectionHeader
          title="Card Layouts"
          description="The card supports end and start checkbox placement, with optional media and single-line compact labels."
        />
        <div className="mt-5 grid gap-4 lg:grid-cols-2">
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
          <CheckboxCard
            data-audit-checkbox
            checked
            label="Label"
          />
          <CheckboxCard
            data-audit-checkbox
            checked
            controlPosition="start"
            label="Label"
          />
        </div>
      </section>

      <section id="checkbox-rtl" className="border-b border-border py-8">
        <SectionHeader
          title="Arabic And RTL"
          description="Cards inherit document direction and keep text alignment, icon placement, and checkbox placement mirrored through logical layout."
        />
        <div dir="rtl" className="mt-5 grid gap-4 lg:grid-cols-2">
          <CheckboxCard
            data-audit-checkbox
            checked
            label={"\u0627\u0644\u062a\u0633\u0645\u064a\u0629"}
            description={"\u0648\u0635\u0641 \u0628\u0637\u0627\u0642\u0629 \u0645\u0631\u0628\u0639 \u0627\u0644\u0627\u062e\u062a\u064a\u0627\u0631"}
            media={<UserLineIcon />}
          />
          <CheckboxCard
            data-audit-checkbox
            controlPosition="start"
            label={"\u0627\u0644\u062a\u0633\u0645\u064a\u0629"}
            description={"\u0648\u0635\u0641 \u0628\u0637\u0627\u0642\u0629 \u0645\u0631\u0628\u0639 \u0627\u0644\u0627\u062e\u062a\u064a\u0627\u0631"}
          />
        </div>
      </section>

          </section>
  )
}

type CheckboxInspectorMode = "primitive" | "card"
type CheckboxInspectorControlPosition = "start" | "end"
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
