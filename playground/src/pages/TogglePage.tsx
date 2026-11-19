import * as React from "react"

import { ComponentDocPage, type DocAlternative } from "./shared/component-doc-page"
import { Button } from "@/components/ui/button"
import { Toggle, ToggleField } from "@/components/ui/toggle"
import { type Direction } from "./shared/inspector"
import {
  toggleSizes,
  toggleStates,
  type ToggleSize,
  type ToggleState,
} from "./shared/specs"

// Installation, usage, composition, API reference, RTL, and live variants come
// from the shared RegistryComponentDocs sections that ComponentDocPage renders.

const baseCode = `import { Toggle } from "@/components/ui/toggle"

export function ToggleBase() {
  return <Toggle aria-label="Train delay alerts" />
}`

const defaultSelectedCode = `<Toggle aria-label="Train delay alerts" defaultChecked />`

const disabledCode = `<div className="flex flex-wrap items-center gap-4">
  <Toggle aria-label="Disabled toggle" disabled />
  <Toggle aria-label="Disabled active toggle" defaultChecked disabled />
</div>`

const sizesCode = `<div className="flex flex-wrap items-center gap-4">
  <Toggle size="sm" aria-label="Small toggle" defaultChecked />
  <Toggle size="md" aria-label="Medium toggle" defaultChecked />
</div>`

const iconCode = `<div className="flex flex-wrap items-center gap-4">
  <Toggle aria-label="Icon toggle off" showIcon />
  <Toggle aria-label="Icon toggle on" defaultChecked showIcon />
</div>`

const labelCode = `<ToggleField label="Train delay alerts" />`

const descriptionCode = `<ToggleField
  label="Train delay alerts"
  description="Get a text when your train is late."
/>`

const controlPositionCode = `<div className="grid w-full max-w-md gap-4">
  <ToggleField
    controlPosition="end"
    defaultChecked
    description="Get a text when your train is late."
    label="Train delay alerts"
  />
  <ToggleField
    controlPosition="end"
    description="Alert me when my platform changes."
    label="Platform changes"
  />
</div>`

const fieldDisabledCode = `<div className="grid w-full max-w-md gap-4">
  <ToggleField disabled label="Weekly summary" description="Every Sunday at 9:00." />
  <ToggleField
    defaultChecked
    disabled
    label="Train delay alerts"
    description="Get a text when your train is late."
  />
</div>`

const controlledCode = `const [enabled, setEnabled] = React.useState(true)

return (
  <div className="flex flex-wrap items-center gap-3">
    <Toggle
      aria-label="Train delay alerts"
      checked={enabled}
      onCheckedChange={setEnabled}
    />
    <span className="text-sm text-muted-foreground">
      {enabled ? "Delay alerts on" : "Delay alerts off"}
    </span>
  </div>
)`

const formCode = `const [saved, setSaved] = React.useState<string[] | null>(null)

return (
  <form
    className="grid gap-4"
    onSubmit={(event) => {
      event.preventDefault()
      const data = new FormData(event.currentTarget)
      setSaved(data.getAll("alerts").map(String))
    }}
  >
    <ToggleField defaultChecked label="Train delay alerts" name="alerts" value="delays" />
    <ToggleField label="Platform changes" name="alerts" value="platform" />
    <div className="flex flex-wrap items-center gap-3">
      <Button size="sm" type="submit">Save alerts</Button>
      {saved && (
        <p className="text-sm text-[var(--bh-content-subtle)]" role="status">
          Alerts: {saved.length > 0 ? saved.join(", ") : "none"}
        </p>
      )}
    </div>
  </form>
)`

const statesMatrixCode = `function ToggleStatePreview({ checked, showIcon, size, state }) {
  return (
    <Toggle
      aria-label={size + " " + state + " toggle"}
      checked={checked}
      className={getToggleStateClassName(state)}
      disabled={state === "disabled"}
      showIcon={showIcon}
      size={size}
    />
  )
}

function getToggleStateClassName(state) {
  if (state === "hover") {
    return "[&[data-state=unchecked]]:bg-[var(--bh-interactive-switch-hover)] [&[data-state=checked]]:bg-[var(--bh-interactive-switch-active-hover)]"
  }

  if (state === "focused") {
    return "shadow-[var(--elevation-social-button-focus-ring)]"
  }

  return undefined
}

<div className="grid grid-cols-[7rem_4.5rem_repeat(4,minmax(0,1fr))] gap-px bg-border text-sm">
  {/* Header cells: Size, Active, then one column per state. */}
  {toggleSizes.flatMap((size) =>
    [false, true].flatMap((checked) =>
      toggleStates.map((state) => (
        <ToggleStatePreview
          key={size.id + "-" + checked + "-" + state.id}
          checked={checked}
          showIcon
          size={size.id}
          state={state.id}
        />
      ))
    )
  )}
</div>`

const rtlCode = `<div dir="rtl" className="grid gap-4">
  <div className="flex flex-wrap items-center gap-4">
    <Toggle aria-label="مفعل" defaultChecked showIcon />
    <Toggle aria-label="غير مفعل" />
  </div>
  <div className="grid gap-4 sm:grid-cols-2">
    <ToggleField
      defaultChecked
      label="تنبيهات تأخير القطار"
      description="استلم رسالة عند تأخر قطارك."
    />
    <ToggleField className="w-56" controlPosition="end" label="تغيير الرصيف" />
  </div>
</div>`

export function TogglePage({
  direction,
  tokens,
}: {
  direction: Direction
  tokens: Record<string, string>
}) {
  return (
    <ComponentDocPage
      componentId="toggle"
      title="Toggle"
      description="A switch that turns a setting on or off right away."
      tokens={tokens}
      base={{
        children: <Toggle aria-label="Train delay alerts" />,
        code: baseCode,
        description:
          "An unchecked md switch with no options applied. Everything below adds one axis of variation to this component.",
      }}
      anatomy={{
        description:
          "Track, padding, and handle travel measured from the live switch. The handle offset appears as the gap between the track padding and the handle.",
        options: [
          {
            id: "size",
            label: "Size",
            values: toggleSizes.map((size) => ({
              id: size.id,
              label: size.label,
            })),
          },
          {
            id: "state",
            label: "State",
            values: [
              { id: "unchecked", label: "Off" },
              { id: "checked", label: "On" },
            ],
          },
          {
            id: "icon",
            label: "Icon",
            values: [
              { id: "hidden", label: "None" },
              { id: "shown", label: "Handle icon" },
            ],
          },
        ],
        render: (selection) => (
          <Toggle
            aria-label="Toggle anatomy preview"
            checked={selection.state === "checked"}
            showIcon={selection.icon === "shown"}
            size={selection.size as ToggleSize}
          />
        ),
      }}
      alternatives={toggleAlternatives}
    />
  )
}

function ToggleControlledExample() {
  const [enabled, setEnabled] = React.useState(true)

  return (
    <div className="flex flex-wrap items-center gap-3">
      <Toggle
        aria-label="Train delay alerts"
        checked={enabled}
        onCheckedChange={setEnabled}
      />
      <span className="text-sm text-muted-foreground">
        {enabled ? "Delay alerts on" : "Delay alerts off"}
      </span>
    </div>
  )
}

function ToggleFormExample() {
  const [saved, setSaved] = React.useState<string[] | null>(null)

  return (
    <form
      className="grid gap-4"
      onSubmit={(event) => {
        event.preventDefault()
        const data = new FormData(event.currentTarget)
        setSaved(data.getAll("alerts").map(String))
      }}
    >
      <ToggleField defaultChecked label="Train delay alerts" name="alerts" value="delays" />
      <ToggleField label="Platform changes" name="alerts" value="platform" />
      <div className="flex flex-wrap items-center gap-3">
        <Button size="sm" type="submit">Save alerts</Button>
        {saved && (
          <p className="text-sm text-[var(--bh-content-subtle)]" role="status">
            Alerts: {saved.length > 0 ? saved.join(", ") : "none"}
          </p>
        )}
      </div>
    </form>
  )
}

function ToggleStatePreview({
  checked,
  showIcon,
  size,
  state,
}: {
  checked: boolean
  showIcon?: boolean
  size: ToggleSize
  state: ToggleState
}) {
  return (
    <Toggle
      aria-label={`${size} ${checked ? "active" : "inactive"} ${state} toggle`}
      checked={checked}
      className={getToggleStateClassName(state)}
      disabled={state === "disabled"}
      showIcon={showIcon}
      size={size}
    />
  )
}

function getToggleStateClassName(state: ToggleState) {
  if (state === "hover") {
    return "[&[data-state=unchecked]]:bg-[var(--bh-interactive-switch-hover)] [&[data-state=checked]]:bg-[var(--bh-interactive-switch-active-hover)]"
  }

  if (state === "focused") {
    return "shadow-[var(--elevation-social-button-focus-ring)]"
  }

  return undefined
}

const toggleAlternatives: DocAlternative[] = [
  {
    id: "default-selected",
    title: "Default selected",
    code: defaultSelectedCode,
    children: <Toggle aria-label="Train delay alerts" defaultChecked />,
  },
  {
    id: "states",
    title: "Disabled",
    code: disabledCode,
    children: (
      <div className="flex flex-wrap items-center gap-4">
        <Toggle aria-label="Disabled toggle" disabled />
        <Toggle aria-label="Disabled active toggle" defaultChecked disabled />
      </div>
    ),
  },
  {
    id: "sizes",
    title: "Sizes",
    code: sizesCode,
    children: (
      <div className="flex flex-wrap items-center gap-4">
        <Toggle size="sm" aria-label="Small toggle" defaultChecked />
        <Toggle size="md" aria-label="Medium toggle" defaultChecked />
      </div>
    ),
  },
  {
    id: "icon",
    title: "With icon",
    code: iconCode,
    children: (
      <div className="flex flex-wrap items-center gap-4">
        <Toggle aria-label="Icon toggle off" showIcon />
        <Toggle aria-label="Icon toggle on" defaultChecked showIcon />
      </div>
    ),
  },
  {
    id: "fields",
    title: "With label",
    code: labelCode,
    children: <ToggleField label="Train delay alerts" />,
  },
  {
    id: "description",
    title: "With description",
    code: descriptionCode,
    children: (
      <ToggleField
        label="Train delay alerts"
        description="Get a text when your train is late."
      />
    ),
  },
  {
    id: "settings",
    title: "Switch at the end",
    code: controlPositionCode,
    children: (
      <div className="grid w-full max-w-md gap-4">
        <ToggleField
          controlPosition="end"
          defaultChecked
          description="Get a text when your train is late."
          label="Train delay alerts"
        />
        <ToggleField
          controlPosition="end"
          description="Alert me when my platform changes."
          label="Platform changes"
        />
      </div>
    ),
  },
  {
    id: "field-states",
    title: "Field disabled",
    code: fieldDisabledCode,
    children: (
      <div className="grid w-full max-w-md gap-4">
        <ToggleField
          disabled
          label="Weekly summary"
          description="Every Sunday at 9:00."
        />
        <ToggleField
          defaultChecked
          disabled
          label="Train delay alerts"
          description="Get a text when your train is late."
        />
      </div>
    ),
  },
  {
    id: "controlled",
    title: "Controlled",
    code: controlledCode,
    children: <ToggleControlledExample />,
  },
  {
    id: "form",
    title: "Form integration",
    code: formCode,
    children: <ToggleFormExample />,
  },
  {
    id: "rtl",
    title: "Right to left",
    code: rtlCode,
    children: (
      <div dir="rtl" className="grid gap-4">
        <div className="flex flex-wrap items-center gap-4">
          <Toggle aria-label="مفعل" defaultChecked showIcon />
          <Toggle aria-label="غير مفعل" />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <ToggleField
            defaultChecked
            label={"تنبيهات تأخير القطار"}
            description={"استلم رسالة عند تأخر قطارك."}
          />
          <ToggleField
            className="w-56"
            controlPosition="end"
            label={"تغيير الرصيف"}
          />
        </div>
      </div>
    ),
  },
  {
    id: "state-matrix",
    title: "State matrix",
    code: statesMatrixCode,
    children: (
      <div className="w-full min-w-0 overflow-x-auto rounded-md border border-border">
        <div className="grid grid-cols-[7rem_4.5rem_repeat(4,minmax(0,1fr))] gap-px bg-border text-sm">
          <div className="bg-card px-3 py-2 font-medium">Size</div>
          <div className="bg-card px-3 py-2 font-medium">Active</div>
          {toggleStates.map((state) => (
            <div key={state.id} className="bg-card px-3 py-2 font-medium">
              {state.label}
            </div>
          ))}
          {toggleSizes.flatMap((size) =>
            [false, true].map((checked) => (
              <React.Fragment key={`${size.id}-${checked}`}>
                <div className="bg-card px-3 py-3">
                  <p className="font-medium">{size.label}</p>
                  <p className="text-xs text-muted-foreground">
                    {size.figmaLabel}
                  </p>
                </div>
                <div className="bg-card px-3 py-3 text-xs text-muted-foreground">
                  {checked ? "True" : "False"}
                </div>
                {toggleStates.map((state) => (
                  <div
                    key={`${size.id}-${checked}-${state.id}`}
                    className="flex items-center bg-background px-3 py-3"
                  >
                    <ToggleStatePreview
                      checked={checked}
                      showIcon
                      size={size.id}
                      state={state.id}
                    />
                  </div>
                ))}
              </React.Fragment>
            ))
          )}
        </div>
      </div>
    ),
  },
]
