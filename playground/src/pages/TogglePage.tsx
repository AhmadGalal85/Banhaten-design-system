import * as React from "react"
import {
  ComponentInspector,
  ComponentPageHeader,
  ControlGroup,
  InspectorPropertyRows,
  PropertySection,
  SectionHeader,
  SummaryChip,
  ZoomControl,
  ZoomStage,
  type Direction,
} from "./shared/inspector"
import {
  ApiTable,
  DocsAnchorNav,
  DocsCodePanel,
  DocsDataTable,
  DocsExampleCard,
  DocsSection,
  InlineCode,
  type DocsAnchorNavItem,
} from "./shared/docs"
import { RegistryComponentRtlApi } from "./shared/registry-docs"
import { Button } from "@/components/ui/button"
import { Toggle, ToggleField } from "@/components/ui/toggle"
import {
  toggleFieldControlPositions,
  toggleSizes,
  toggleStates,
  toggleTokenNames,
  type ToggleFieldControlPosition,
  type ToggleSize,
  type ToggleState,
} from "./shared/specs"

const toggleDocNavItems = [
  { label: "Preview", href: "#toggle-preview" },
  { label: "Installation", href: "#toggle-installation" },
  { label: "Usage", href: "#toggle-usage" },
  { label: "Examples", href: "#toggle-examples" },
  { label: "Composition", href: "#toggle-composition" },
  { label: "API Reference", href: "#toggle-api" },
  { label: "Inspector", href: "#toggle-inspector" },
  { label: "Visual Reference", href: "#toggle-matrix" },
] satisfies DocsAnchorNavItem[]

const toggleInstallCode = `npx banhaten add toggle`

const toggleImportCode = `import { Toggle, ToggleField } from "@/components/ui/toggle"`

const toggleUsageCode = `import * as React from "react"

import { Toggle } from "@/components/ui/toggle"

export function Example() {
  const [enabled, setEnabled] = React.useState(false)

  return (
    <Toggle
      aria-label="Enable notifications"
      checked={enabled}
      onCheckedChange={setEnabled}
    />
  )
}`

const togglePreviewCode = `import { Toggle, ToggleField } from "@/components/ui/toggle"

export function TogglePreview() {
  return (
    <div className="grid gap-4">
      <div className="flex flex-wrap items-center gap-4">
        <Toggle aria-label="Inactive toggle" />
        <Toggle aria-label="Active toggle" defaultChecked />
        <Toggle aria-label="Icon toggle" defaultChecked showIcon />
      </div>
      <ToggleField
        defaultChecked
        label="Label"
        description="Supporting text"
      />
    </div>
  )
}`

const toggleSizeExampleCode = `<div className="flex flex-wrap items-center gap-4">
  <Toggle size="sm" aria-label="Small toggle" />
  <Toggle aria-label="Medium toggle" />
  <Toggle size="sm" showIcon defaultChecked aria-label="Small icon toggle" />
  <Toggle showIcon defaultChecked aria-label="Medium icon toggle" />
</div>`

const toggleFieldExampleCode = `<div className="grid gap-4 sm:grid-cols-2">
  <ToggleField label="Label" description="Supporting text" />
  <ToggleField controlPosition="end" className="w-56" label="Label" />
</div>`

const toggleRtlExampleCode = `<div dir="rtl" className="grid gap-4 sm:grid-cols-2">
  <ToggleField
    defaultChecked
    label={"\u0627\u0644\u062a\u0633\u0645\u064a\u0629"}
    description={"\u0646\u0635 \u0645\u0633\u0627\u0639\u062f"}
  />
  <ToggleField
    className="w-56"
    controlPosition="end"
    label={"\u0627\u0644\u062a\u0633\u0645\u064a\u0629"}
  />
</div>`

const toggleCompositionCode = `function NotificationSetting({
  enabled,
  onEnabledChange,
}: {
  enabled: boolean
  onEnabledChange: (enabled: boolean) => void
}) {
  return (
    <ToggleField
      checked={enabled}
      controlPosition="end"
      description="Send product updates and billing activity."
      label="Email notifications"
      onCheckedChange={onEnabledChange}
    />
  )
}`

const togglePropRows = [
  {
    name: "checked",
    type: "boolean",
    defaultValue: "-",
    description: "Controls the switch state. Pair with onCheckedChange.",
  },
  {
    name: "defaultChecked",
    type: "boolean",
    defaultValue: "false",
    description: "Initial uncontrolled switch state.",
  },
  {
    name: "onCheckedChange",
    type: "(checked: boolean) => void",
    defaultValue: "-",
    description: "Called when the user toggles the switch.",
  },
  {
    name: "size",
    type: '"sm" | "md"',
    defaultValue: '"md"',
    description: "Controls track and handle geometry. The md size maps to the Figma label lg size.",
  },
  {
    name: "showIcon",
    type: "boolean",
    defaultValue: "false",
    description: "Shows check and close glyphs inside the handle.",
  },
  {
    name: "disabled",
    type: "boolean",
    defaultValue: "false",
    description: "Applies Radix disabled behavior and tokenized disabled colors.",
  },
  {
    name: "className",
    type: "string",
    defaultValue: "-",
    description: "Appends local layout or state-preview classes to the primitive.",
  },
]

const toggleFieldPropRows = [
  {
    name: "label",
    type: "ReactNode",
    defaultValue: "-",
    description: "Visible label associated with the switch control.",
  },
  {
    name: "description",
    type: "ReactNode",
    defaultValue: "-",
    description: "Optional supporting text rendered below the label.",
  },
  {
    name: "controlPosition",
    type: '"start" | "end"',
    defaultValue: '"start"',
    description: "Places the toggle before or after the text using logical order.",
  },
  {
    name: "toggleClassName",
    type: "string",
    defaultValue: "-",
    description: "Passes local classes to the nested Toggle.",
  },
]

export function TogglePage({
  direction,
  tokens,
}: {
  direction: Direction
  tokens: Record<string, string>
}) {
  return (
    <section id="toggle" className="pb-8">
      <ComponentPageHeader
        title="Toggle"
        description="Radix-backed switch toggle with Figma-matched sm/md geometry, active and disabled states, optional handle icons, labeled leading/trailing compositions, RTL behavior, and token-only styling."
      />

      <div className="-mt-4 mb-8 flex flex-wrap gap-2">
        <SummaryChip label="Sizes" value={String(toggleSizes.length)} />
        <SummaryChip label="States" value={String(toggleStates.length)} />
        <SummaryChip label="Icons" value="Optional" />
        <SummaryChip label="RTL" value="Ready" tone="success" />
        <SummaryChip label="Tokens" value="Switch" tone="neutral" />
      </div>

      <DocsAnchorNav items={toggleDocNavItems} />

      <ToggleDocsPreview />
      <ToggleInstallationDocs />
      <ToggleUsageDocs />
      <ToggleExamplesDocs />
      <ToggleCompositionDocs />
      <ToggleApiReference />
      <ToggleZoomInspector direction={direction} tokens={tokens} />
      <ToggleVisualReference tokens={tokens} />
    </section>
  )
}

function ToggleDocsPreview() {
  return (
    <DocsSection
      id="toggle-preview"
      title="Preview"
      description="The common Toggle compositions are shown first, with the production snippet beside the rendered component."
    >
      <DocsExampleCard
        id="toggle-main-example"
        title="Default Toggle Set"
        description="Inactive, active, icon, and labeled switch compositions."
        code={togglePreviewCode}
        defaultView="preview"
      >
        <div className="grid gap-4">
          <div className="flex flex-wrap items-center gap-4">
            <Toggle aria-label="Inactive toggle" />
            <Toggle aria-label="Active toggle" defaultChecked />
            <Toggle aria-label="Icon toggle" defaultChecked showIcon />
          </div>
          <ToggleField
            defaultChecked
            label="Label"
            description="Supporting text"
          />
        </div>
      </DocsExampleCard>
    </DocsSection>
  )
}

function ToggleInstallationDocs() {
  return (
    <DocsSection
      id="toggle-installation"
      title="Installation"
      description="Install the registry item and import the primitive or labeled composition from your UI folder."
    >
      <div className="grid gap-4">
        <DocsCodePanel title="CLI" code={toggleInstallCode} language="bash" />
        <DocsCodePanel title="Imports" code={toggleImportCode} />
      </div>
    </DocsSection>
  )
}

function ToggleUsageDocs() {
  return (
    <DocsSection
      id="toggle-usage"
      title="Usage"
      description="Import Toggle and render it with controlled or uncontrolled Radix switch props."
    >
      <DocsCodePanel title="Controlled Usage" code={toggleUsageCode} />
    </DocsSection>
  )
}

function ToggleExamplesDocs() {
  return (
    <DocsSection
      id="toggle-examples"
      title="Examples"
      description="Use the same primitive for compact controls, icon handles, settings rows, and RTL labels."
    >
      <div className="grid gap-5">
        <DocsExampleCard
          id="toggle-example-sizes"
          title="Sizes And Icons"
          description="The Figma switch matrix covers sm and md primitives, with optional check and close glyphs."
          code={toggleSizeExampleCode}
        >
          <div className="flex flex-wrap items-center gap-4">
            <Toggle size="sm" aria-label="Small toggle" />
            <Toggle aria-label="Medium toggle" />
            <Toggle
              size="sm"
              showIcon
              defaultChecked
              aria-label="Small icon toggle"
            />
            <Toggle
              showIcon
              defaultChecked
              aria-label="Medium icon toggle"
            />
          </div>
        </DocsExampleCard>

        <DocsExampleCard
          id="toggle-example-fields"
          title="Labeled Rows"
          description="ToggleField mirrors the Figma leading and trailing label compositions."
          code={toggleFieldExampleCode}
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <ToggleField label="Label" description="Supporting text" />
            <ToggleField
              controlPosition="end"
              className="w-56"
              label="Label"
            />
          </div>
        </DocsExampleCard>

        <DocsExampleCard
          id="toggle-example-rtl"
          title="RTL"
          description="The same component uses logical order and transforms so handle movement mirrors in RTL."
          code={toggleRtlExampleCode}
        >
          <div dir="rtl" className="grid gap-4 sm:grid-cols-2">
            <ToggleField
              defaultChecked
              label={"\u0627\u0644\u062a\u0633\u0645\u064a\u0629"}
              description={"\u0646\u0635 \u0645\u0633\u0627\u0639\u062f"}
            />
            <ToggleField
              className="w-56"
              controlPosition="end"
              label={"\u0627\u0644\u062a\u0633\u0645\u064a\u0629"}
            />
          </div>
        </DocsExampleCard>
      </div>
    </DocsSection>
  )
}

function ToggleCompositionDocs() {
  return (
    <DocsSection
      id="toggle-composition"
      title="Composition"
      description="ToggleField keeps settings rows explicit while preserving the same primitive state and accessibility contract."
    >
      <div className="grid gap-5 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
        <div className="rounded-lg border border-border bg-background p-4">
          <h3 className="text-sm font-semibold">Pattern Notes</h3>
          <ul className="mt-3 grid gap-2 text-sm leading-6 text-muted-foreground">
            <li>Use Toggle for standalone switch controls with an aria-label.</li>
            <li>Use ToggleField when visible label and supporting text should name the control.</li>
            <li>Use controlPosition for leading or trailing layouts instead of manually reordering children.</li>
          </ul>
        </div>
        <DocsCodePanel title="Settings Composition" code={toggleCompositionCode} />
      </div>
    </DocsSection>
  )
}

function ToggleApiReference() {
  return (
    <DocsSection
      id="toggle-api"
      title="API Reference"
      description="Toggle forwards Radix Switch props. ToggleField adds Banhaten label composition props."
    >
      <div className="grid gap-6">
        <div>
          <h3 className="text-sm font-semibold">Toggle</h3>
          <ApiTable rows={togglePropRows} />
        </div>
        <div>
          <h3 className="text-sm font-semibold">ToggleField</h3>
          <ApiTable rows={toggleFieldPropRows} />
        </div>
        <RegistryComponentRtlApi componentId="toggle" />
        <ToggleSizeTable />
      </div>
    </DocsSection>
  )
}

function ToggleSizeTable() {
  return (
    <div>
      <h3 className="text-sm font-semibold">Size Reference</h3>
      <DocsDataTable
        rows={toggleSizes}
        getRowKey={(row) => row.id}
        minWidth="720px"
        columns={[
          {
            id: "id",
            header: "Size",
            render: (row) => <InlineCode>{row.id}</InlineCode>,
          },
          {
            id: "figma",
            header: "Figma",
            render: (row) => row.figmaLabel,
          },
          {
            id: "track",
            header: "Track",
            render: (row) => `${row.width} x ${row.height}`,
          },
          {
            id: "handle",
            header: "Handle",
            render: (row) => row.handleSize,
          },
          {
            id: "offset",
            header: "Checked Offset",
            render: (row) => row.offset,
          },
        ]}
      />
    </div>
  )
}

function ToggleZoomInspector({
  direction,
  tokens,
}: {
  direction: Direction
  tokens: Record<string, string>
}) {
  const [mode, setMode] = React.useState<"primitive" | "field">("field")
  const [size, setSize] = React.useState<ToggleSize>("md")
  const [checked, setChecked] = React.useState(true)
  const [showIcon, setShowIcon] = React.useState(false)
  const [state, setState] = React.useState<ToggleState>("default")
  const [controlPosition, setControlPosition] =
    React.useState<ToggleFieldControlPosition>("start")
  const [showDescription, setShowDescription] = React.useState(true)
  const [previewDirection, setPreviewDirection] =
    React.useState<Direction>(direction)
  const [zoom, setZoom] = React.useState(2)
  const selectedSize =
    toggleSizes.find((item) => item.id === size) || toggleSizes[1]
  const disabled = state === "disabled"
  const stateClassName = getToggleStateClassName(state)

  React.useEffect(() => {
    setPreviewDirection(direction)
  }, [direction])

  return (
    <ComponentInspector
      id="toggle-inspector"
      description="Inspect the primitive or labeled Toggle at a larger scale, including state, icon, size, label position, direction, geometry, typography, and shadows."
      canvasTitle="Toggle Canvas"
      canvasSummary={`${mode} / ${selectedSize.label} / ${checked ? "Active" : "Inactive"} / ${state} / ${previewDirection.toUpperCase()}`}
      selectedNode={mode === "field" ? "Toggle Field" : "Toggle"}
      controls={
        <>
          <ControlGroup label="Mode">
            {(["field", "primitive"] as const).map((item) => (
              <Button
                key={item}
                type="button"
                variant={mode === item ? "default" : "outline"}
                size="sm"
                onClick={() => setMode(item)}
              >
                {item === "field" ? "Field" : "Primitive"}
              </Button>
            ))}
          </ControlGroup>

          <ControlGroup label="Size">
            {toggleSizes.map((item) => (
              <Button
                key={item.id}
                type="button"
                variant={size === item.id ? "default" : "outline"}
                size="sm"
                onClick={() => setSize(item.id)}
              >
                {item.label}
              </Button>
            ))}
          </ControlGroup>

          <ControlGroup label="State">
            {toggleStates.map((item) => (
              <Button
                key={item.id}
                type="button"
                variant={state === item.id ? "default" : "outline"}
                size="sm"
                onClick={() => setState(item.id)}
              >
                {item.label}
              </Button>
            ))}
          </ControlGroup>

          <ControlGroup label="Active">
            {[true, false].map((item) => (
              <Button
                key={String(item)}
                type="button"
                variant={checked === item ? "default" : "outline"}
                size="sm"
                onClick={() => setChecked(item)}
              >
                {item ? "True" : "False"}
              </Button>
            ))}
          </ControlGroup>

          <ControlGroup label="Icon">
            {[false, true].map((item) => (
              <Button
                key={String(item)}
                type="button"
                variant={showIcon === item ? "default" : "outline"}
                size="sm"
                onClick={() => setShowIcon(item)}
              >
                {item ? "Shown" : "Hidden"}
              </Button>
            ))}
          </ControlGroup>

          <ControlGroup label="Field">
            {toggleFieldControlPositions.map((item) => (
              <Button
                key={item.id}
                disabled={mode === "primitive"}
                type="button"
                variant={controlPosition === item.id ? "default" : "outline"}
                size="sm"
                onClick={() => setControlPosition(item.id)}
              >
                {item.label}
              </Button>
            ))}
            <Button
              disabled={mode === "primitive"}
              type="button"
              variant={showDescription ? "default" : "outline"}
              size="sm"
              onClick={() => setShowDescription((value) => !value)}
            >
              Text
            </Button>
          </ControlGroup>

          <ControlGroup label="Direction">
            {(["ltr", "rtl"] as Direction[]).map((item) => (
              <Button
                key={item}
                type="button"
                variant={previewDirection === item ? "default" : "outline"}
                size="sm"
                onClick={() => setPreviewDirection(item)}
              >
                {item.toUpperCase()}
              </Button>
            ))}
          </ControlGroup>

          <ZoomControl value={zoom} onChange={setZoom} min={1} max={4} />
        </>
      }
      properties={
        <>
          <PropertySection title="Component">
            <InspectorPropertyRows
              rows={[
                ["Figma node", "175:23379 / 175:23443"],
                ["Mode", mode === "field" ? "Toggle Field" : "Toggle"],
                ["Size", `${selectedSize.label} (${selectedSize.width} x ${selectedSize.height})`],
                ["Active", checked ? "True" : "False"],
                ["State", state],
                ["Direction", previewDirection.toUpperCase()],
              ]}
            />
          </PropertySection>

          <PropertySection title="Geometry">
            <InspectorPropertyRows
              rows={[
                ["Track", `${selectedSize.width} x ${selectedSize.height}`],
                ["Padding", tokens["--bh-menu-switch-padding"] || "-"],
                ["Handle", selectedSize.handleSize],
                ["Offset", selectedSize.offset],
                ["Radius", tokens["--bh-radius-full"] || "-"],
                ["Field gap", tokens["--bh-space-lg-10"] || "-"],
              ]}
            />
          </PropertySection>

          <PropertySection title="Fill">
            <InspectorPropertyRows
              rows={[
                [
                  "Track",
                  checked
                    ? state === "disabled"
                      ? "--bh-interactive-switch-active-disabled"
                      : state === "hover"
                        ? "--bh-interactive-switch-active-hover"
                        : "--bh-interactive-switch-active"
                    : state === "disabled"
                      ? "--bh-interactive-switch-disabled"
                      : state === "hover"
                        ? "--bh-interactive-switch-hover"
                        : "--bh-interactive-switch-default",
                ],
                [
                  "Handle",
                  disabled
                    ? "--bh-interactive-switch-handle-disabled"
                    : "--bh-interactive-switch-handle",
                ],
                ["Icon", "--bh-content-on-light"],
              ]}
            />
          </PropertySection>

          <PropertySection title="Typography">
            <InspectorPropertyRows
              rows={[
                ["Label", showDescription ? "Body/body-md medium" : "Body/body-md regular"],
                ["Description", showDescription ? "Body/body-xs regular" : "-"],
              ]}
            />
          </PropertySection>

          <PropertySection title="Effects">
            <InspectorPropertyRows
              rows={[
                ["Handle shadow", tokens["--shadow-component-default"] || "-"],
                ["Focus ring", tokens["--shadow-social-button-focus-ring"] || "-"],
              ]}
            />
          </PropertySection>
        </>
      }
    >
      <ZoomStage
        zoom={zoom}
        direction={previewDirection}
        baseWidth={mode === "field" ? 360 : 120}
        baseHeight={mode === "field" ? 120 : 80}
      >
        {mode === "field" ? (
          <ToggleField
            checked={checked}
            className={controlPosition === "end" ? "w-56" : undefined}
            controlPosition={controlPosition}
            description={
              showDescription ? getToggleDescription(previewDirection) : undefined
            }
            disabled={disabled}
            label={getToggleLabel(previewDirection)}
            onCheckedChange={setChecked}
            showIcon={showIcon}
            size={size}
            toggleClassName={stateClassName}
          />
        ) : (
          <div className="flex min-h-12 items-center justify-center">
            <Toggle
              aria-label="Inspect toggle"
              checked={checked}
              className={stateClassName}
              disabled={disabled}
              onCheckedChange={setChecked}
              showIcon={showIcon}
              size={size}
            />
          </div>
        )}
      </ZoomStage>
    </ComponentInspector>
  )
}

function ToggleVisualReference({ tokens }: { tokens: Record<string, string> }) {
  return (
    <section id="toggle-matrix" className="pt-8">
      <SectionHeader
        title="Visual Reference"
        description="State matrix for the installed Toggle component, using the Figma switch token set."
      />

      <div className="mt-5 grid gap-5 xl:grid-cols-[minmax(0,1fr)_minmax(20rem,0.8fr)]">
        <div className="overflow-x-auto rounded-md border border-border">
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
                    <p className="text-xs text-muted-foreground">{size.figmaLabel}</p>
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

        <ToggleTokenTable tokens={tokens} />
      </div>
    </section>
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

function ToggleTokenTable({ tokens }: { tokens: Record<string, string> }) {
  return (
    <div className="rounded-md border border-border bg-card p-4">
      <h3 className="text-sm font-semibold">Toggle Tokens</h3>
      <div className="mt-4 grid gap-2 text-xs">
        {toggleTokenNames.map((token) => (
          <div
            key={token}
            className="grid grid-cols-[14rem_minmax(0,1fr)] gap-3"
          >
            <span className="font-medium">{token}</span>
            <span className="truncate text-muted-foreground" title={tokens[token]}>
              {tokens[token] || "-"}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

function getToggleStateClassName(state: ToggleState) {
  if (state === "hover") {
    return "[&[data-state=unchecked]]:bg-[var(--bh-interactive-switch-hover)] [&[data-state=checked]]:bg-[var(--bh-interactive-switch-active-hover)]"
  }

  if (state === "focused") {
    return "shadow-[var(--shadow-social-button-focus-ring)]"
  }

  return undefined
}

function getToggleLabel(direction: Direction) {
  return direction === "rtl" ? "\u0627\u0644\u062a\u0633\u0645\u064a\u0629" : "Label"
}

function getToggleDescription(direction: Direction) {
  return direction === "rtl" ? "\u0646\u0635 \u0645\u0633\u0627\u0639\u062f" : "Supporting text"
}
