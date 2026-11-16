import * as React from "react"

import { ComponentDocPage, type DocAlternative } from "./shared/component-doc-page"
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

const statesCode = `<div className="flex flex-wrap items-center gap-4">
  <Toggle aria-label="Inactive toggle" />
  <Toggle aria-label="Active toggle" defaultChecked />
  <Toggle aria-label="Icon toggle" defaultChecked showIcon />
  <Toggle aria-label="Disabled toggle" disabled />
  <Toggle aria-label="Disabled active toggle" defaultChecked disabled />
</div>`

const sizesCode = `<div className="flex flex-wrap items-center gap-4">
  <Toggle size="sm" aria-label="Small toggle" />
  <Toggle aria-label="Medium toggle" />
  <Toggle size="sm" showIcon defaultChecked aria-label="Small icon toggle" />
  <Toggle showIcon defaultChecked aria-label="Medium icon toggle" />
</div>`

const fieldsCode = `<div className="grid gap-4 sm:grid-cols-2">
  <ToggleField
    label="Train delay alerts"
    description="Get a text when your train to Ramses is late."
  />
  <ToggleField controlPosition="end" className="w-56" label="Platform changes" />
</div>`

const fieldStatesCode = `<div className="grid gap-4 sm:grid-cols-2">
  <ToggleField disabled label="Weekly summary" description="Every Sunday at 9:00." />
  <ToggleField
    defaultChecked
    disabled
    label="Train delay alerts"
    description="Get a text when your train to Ramses is late."
  />
  <ToggleField defaultChecked showIcon size="sm" label="Dark mode" />
</div>`

const controlledCode = `import * as React from "react"

import { Toggle } from "@/components/ui/toggle"

export function ControlledToggle() {
  const [enabled, setEnabled] = React.useState(true)

  return (
    <div className="flex flex-wrap items-center gap-3">
      <Toggle
        aria-label="Train delay alerts"
        checked={enabled}
        onCheckedChange={setEnabled}
        showIcon
      />
      <span className="text-sm text-muted-foreground">
        {enabled ? "Delay alerts on" : "Delay alerts off"}
      </span>
    </div>
  )
}`

const settingsCode = `<div className="grid w-full max-w-md gap-4 rounded-lg border border-border bg-background p-4">
  <ToggleField
    controlPosition="end"
    defaultChecked
    description="Get a text when your train to Ramses is late."
    label="Train delay alerts"
  />
  <ToggleField
    controlPosition="end"
    description="Alert me when my platform changes."
    label="Platform changes"
  />
  <ToggleField
    controlPosition="end"
    disabled
    description="Starts after your first trip."
    label="Weekly summary"
  />
</div>`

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

<div className="grid min-w-[760px] grid-cols-[8rem_7rem_repeat(4,minmax(7rem,1fr))] gap-px bg-border text-sm">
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
      description="استلم رسالة عند تأخر قطارك إلى رمسيس."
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
      description="Radix-backed switch toggle with Figma-matched sm/md geometry, active and disabled states, optional handle icons, labeled leading/trailing compositions, RTL behavior, and token-only styling."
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
        showIcon
      />
      <span className="text-sm text-muted-foreground">
        {enabled ? "Delay alerts on" : "Delay alerts off"}
      </span>
    </div>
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
    id: "states",
    title: "States",
    description:
      "Inactive, active, icon handle, and both disabled states. Disabled keeps the switch geometry and swaps only the tokenized colors.",
    code: statesCode,
    children: (
      <div className="flex flex-wrap items-center gap-4">
        <Toggle aria-label="Inactive toggle" />
        <Toggle aria-label="Active toggle" defaultChecked />
        <Toggle aria-label="Icon toggle" defaultChecked showIcon />
        <Toggle aria-label="Disabled toggle" disabled />
        <Toggle aria-label="Disabled active toggle" defaultChecked disabled />
      </div>
    ),
  },
  {
    id: "sizes",
    title: "Sizes and icons",
    description:
      "The Figma switch matrix covers sm and md primitives, with optional check and close glyphs inside the handle.",
    code: sizesCode,
    children: (
      <div className="flex flex-wrap items-center gap-4">
        <Toggle size="sm" aria-label="Small toggle" />
        <Toggle aria-label="Medium toggle" />
        <Toggle
          size="sm"
          showIcon
          defaultChecked
          aria-label="Small icon toggle"
        />
        <Toggle showIcon defaultChecked aria-label="Medium icon toggle" />
      </div>
    ),
  },
  {
    id: "fields",
    title: "Labeled rows",
    description:
      "ToggleField mirrors the Figma leading and trailing label compositions and wires the label, description, and control together.",
    code: fieldsCode,
    children: (
      <div className="grid gap-4 sm:grid-cols-2">
        <ToggleField
          label="Train delay alerts"
          description="Get a text when your train to Ramses is late."
        />
        <ToggleField
          controlPosition="end"
          className="w-56"
          label="Platform changes"
        />
      </div>
    ),
  },
  {
    id: "field-states",
    title: "Field states",
    description:
      "Disabled fields dim the label and description with content tokens; size and showIcon pass straight through to the nested switch.",
    code: fieldStatesCode,
    children: (
      <div className="grid gap-4 sm:grid-cols-2">
        <ToggleField
          disabled
          label="Weekly summary"
          description="Every Sunday at 9:00."
        />
        <ToggleField
          defaultChecked
          disabled
          label="Train delay alerts"
          description="Get a text when your train to Ramses is late."
        />
        <ToggleField defaultChecked showIcon size="sm" label="Dark mode" />
      </div>
    ),
  },
  {
    id: "controlled",
    title: "Controlled",
    description:
      "Pair checked with onCheckedChange when the switch state lives in application state.",
    code: controlledCode,
    children: <ToggleControlledExample />,
  },
  {
    id: "settings",
    title: "Settings composition",
    description:
      "Trailing control rows keep the label first and the switch on the inline end, the usual layout for a settings list.",
    code: settingsCode,
    children: (
      <div className="grid w-full max-w-md gap-4 rounded-lg border border-border bg-background p-4">
        <ToggleField
          controlPosition="end"
          defaultChecked
          description="Get a text when your train to Ramses is late."
          label="Train delay alerts"
        />
        <ToggleField
          controlPosition="end"
          description="Alert me when my platform changes."
          label="Platform changes"
        />
        <ToggleField
          controlPosition="end"
          disabled
          description="Starts after your first trip."
          label="Weekly summary"
        />
      </div>
    ),
  },
  {
    id: "state-matrix",
    title: "State matrix",
    description:
      "Every size and checked value across the default, hover, focused, and disabled states, using the Figma switch token set.",
    code: statesMatrixCode,
    children: (
      <div className="min-w-0 overflow-x-auto rounded-md border border-border">
        <div className="grid min-w-[760px] grid-cols-[8rem_7rem_repeat(4,minmax(7rem,1fr))] gap-px bg-border text-sm">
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
  {
    id: "rtl",
    title: "RTL",
    description:
      "Arabic content uses logical order and a mirrored handle transform, so the same component works in both directions with no per-locale overrides.",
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
            description={"استلم رسالة عند تأخر قطارك إلى رمسيس."}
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
]
