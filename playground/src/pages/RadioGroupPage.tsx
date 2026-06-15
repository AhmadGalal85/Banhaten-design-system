import * as React from "react"
import {
  ComponentInspector,
  ComponentPageHeader,
  ControlGroup,
  InspectorPropertyRows,
  PropertySection,
  SectionHeader,
  ZoomControl,
  ZoomStage,
  type Direction,
} from "./shared/inspector"
import { RegistryComponentDocs } from "./shared/registry-docs"
import { Button } from "@/components/ui/button"
import {
  Radio,
  RadioField,
  RadioGroup,
  RadioGroupItem,
} from "@/components/ui/radio-group"
import {
  radioFieldControlPositions,
  radioGroupOrientations,
  radioGroupStates,
  radioGroupTokenNames,
  type RadioFieldControlPosition,
  type RadioGroupOrientation,
  type RadioGroupVisualState,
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
    label: "\u0627\u0644\u0628\u062f\u0627\u064a\u0629",
    description: "\u0639\u0646\u0627\u0635\u0631 \u062a\u062d\u0643\u0645 \u0623\u0633\u0627\u0633\u064a\u0629 \u0644\u0644\u0641\u0631\u0642 \u0627\u0644\u0635\u063a\u064a\u0631\u0629.",
  },
  {
    value: "team",
    label: "\u0627\u0644\u0641\u0631\u064a\u0642",
    description: "\u0625\u0639\u062f\u0627\u062f\u0627\u062a \u0645\u0634\u062a\u0631\u0643\u0629 \u0648\u0645\u0648\u0627\u0641\u0642\u0627\u062a \u0648\u0636\u0648\u0627\u0628\u0637 \u0645\u0633\u0627\u062d\u0629 \u0627\u0644\u0639\u0645\u0644.",
  },
  {
    value: "enterprise",
    label: "\u0627\u0644\u0645\u0624\u0633\u0633\u0629",
    description: "\u062d\u0648\u0643\u0645\u0629 \u0645\u062a\u0642\u062f\u0645\u0629 \u0648\u062f\u0639\u0645 \u062a\u0639\u0627\u0642\u062f\u064a.",
    disabled: true,
  },
]

const rtlBillingOptions = [
  {
    value: "monthly",
    label: "\u0634\u0647\u0631\u064a",
  },
  {
    value: "quarterly",
    label: "\u0631\u0628\u0639 \u0633\u0646\u0648\u064a",
  },
  {
    value: "annual",
    label: "\u0633\u0646\u0648\u064a",
  },
]

export function RadioGroupPage({
  direction,
  tokens,
}: {
  direction: Direction
  tokens: Record<string, string>
}) {
  const [primitiveValue, setPrimitiveValue] = React.useState("selected")

  return (
    <section id="radio-group" className="pb-8">
      <ComponentPageHeader
        title="Radio Group"
        description="Native-input radio primitives with grouped labels, descriptions, error messaging, disabled states, horizontal and vertical layouts, and RTL-safe text using Banhaten tokens only."
      />

      <RegistryComponentDocs componentId="radio-group" />

      <RadioGroupZoomInspector direction={direction} tokens={tokens} />

      <section id="radio-group-primitive" className="border-b border-border py-8">
        <SectionHeader
          title="Primitive"
          description="The radio primitive uses the same 20px root, 16px control, and 6px selected dot geometry used by Radio Card."
        />
        <div className="mt-5 flex flex-wrap items-center gap-5 rounded-md border border-border bg-card p-4">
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
      </section>

      <section id="radio-group-fields" className="border-b border-border py-8">
        <SectionHeader
          title="Fields"
          description="RadioField composes the primitive with tokenized body copy, optional descriptions, and start or end control placement."
        />
        <div className="mt-5 grid gap-4 lg:grid-cols-2">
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
      </section>

      <section id="radio-group-layouts" className="border-b border-border py-8">
        <SectionHeader
          title="Group Layouts"
          description="RadioGroup provides group label, description, native shared name, controlled or uncontrolled value, and vertical or horizontal item layout."
        />
        <div className="mt-5 grid gap-6 lg:grid-cols-2">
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
      </section>

      <section id="radio-group-states" className="border-b border-border py-8">
        <SectionHeader
          title="Group States"
          description="Group-level error and disabled states propagate to the native inputs and visual controls."
        />
        <div className="mt-5 grid gap-6 lg:grid-cols-2">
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
      </section>

      <section id="radio-group-rtl" className="border-b border-border py-8">
        <SectionHeader
          title="Arabic And RTL"
          description="The group inherits document direction, mirrors layout with logical spacing, and keeps item labels self-directed."
        />
        <div dir="rtl" className="mt-5 grid gap-6 lg:grid-cols-2">
          <RadioGroupPreview
            direction="rtl"
            label={"\u062e\u0637\u0629 \u0645\u0633\u0627\u062d\u0629 \u0627\u0644\u0639\u0645\u0644"}
            orientation="vertical"
          />
          <RadioGroupPreview
            defaultValue="monthly"
            description={"\u0627\u062e\u062a\u0631 \u062f\u0648\u0631\u0629 \u0627\u0644\u062f\u0641\u0639 \u0627\u0644\u0645\u0646\u0627\u0633\u0628\u0629."}
            direction="rtl"
            label={"\u0645\u062f\u0629 \u0627\u0644\u0641\u0648\u062a\u0631\u0629"}
            options={rtlBillingOptions}
            orientation="horizontal"
          />
        </div>
      </section>

      <section id="radio-group-tokens" className="pt-8">
        <SectionHeader
          title="Radio Group Tokens"
          description="Resolved existing Banhaten colors, typography, spacing, radius, and shadow aliases used by the primitive and grouped fields."
        />
        <div className="mt-5 rounded-md border border-border bg-card p-4">
          <div className="grid gap-2 text-xs md:grid-cols-2">
            {radioGroupTokenNames.map((token) => (
              <div
                key={token}
                className="grid grid-cols-[15rem_minmax(0,1fr)] gap-3"
              >
                <span className="font-medium">{token}</span>
                <span
                  className="truncate text-muted-foreground"
                  title={tokens[token]}
                >
                  {tokens[token] || "-"}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </section>
  )
}

function RadioGroupZoomInspector({
  direction,
  tokens,
}: {
  direction: Direction
  tokens: Record<string, string>
}) {
  const [orientation, setOrientation] =
    React.useState<RadioGroupOrientation>("vertical")
  const [state, setState] = React.useState<RadioGroupVisualState>("default")
  const [controlPosition, setControlPosition] =
    React.useState<RadioFieldControlPosition>("start")
  const [previewDirection, setPreviewDirection] =
    React.useState<Direction>(direction)
  const [value, setValue] = React.useState("team")
  const [zoom, setZoom] = React.useState(1.5)

  React.useEffect(() => {
    setPreviewDirection(direction)
  }, [direction])

  return (
    <ComponentInspector
      id="radio-group-inspector"
      description="Inspect Radio Group layout, state, direction, control placement, selected value, native input geometry, and tokenized copy."
      canvasTitle="Radio Group Canvas"
      canvasSummary={`${orientation} / ${state} / ${previewDirection.toUpperCase()}`}
      selectedNode="Radio Group"
      controls={
        <>
          <ControlGroup label="State">
            {radioGroupStates.map((item) => (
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

          <ControlGroup label="Layout">
            {radioGroupOrientations.map((item) => (
              <Button
                key={item.id}
                type="button"
                variant={orientation === item.id ? "default" : "outline"}
                size="sm"
                onClick={() => setOrientation(item.id)}
              >
                {item.label}
              </Button>
            ))}
          </ControlGroup>

          <ControlGroup label="Control">
            {radioFieldControlPositions.map((item) => (
              <Button
                key={item.id}
                type="button"
                variant={controlPosition === item.id ? "default" : "outline"}
                size="sm"
                onClick={() => setControlPosition(item.id)}
              >
                {item.label}
              </Button>
            ))}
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

          <ZoomControl value={zoom} onChange={setZoom} min={1} max={3} />
        </>
      }
      properties={
        <>
          <PropertySection title="Component">
            <InspectorPropertyRows
              rows={[
                ["State", state],
                ["Orientation", orientation],
                ["Control placement", controlPosition],
                ["Selected value", value],
                ["Direction", previewDirection.toUpperCase()],
              ]}
            />
          </PropertySection>

          <PropertySection title="Geometry">
            <InspectorPropertyRows
              rows={[
                ["Radio root", tokens["--bh-space-4xl-20"] || "-"],
                ["Radio control", tokens["--bh-space-3xl-16"] || "-"],
                ["Selected dot", tokens["--bh-space-sm-6"] || "-"],
                ["Item gap", tokens["--bh-space-lg-10"] || "-"],
                ["Group gap", tokens["--bh-space-xl-12"] || "-"],
              ]}
            />
          </PropertySection>

          <PropertySection title="Typography">
            <InspectorPropertyRows
              rows={[
                ["Group label", "Body/body-sm/medium"],
                ["Item label", "Body/body-md/regular or medium"],
                ["Description", "Body/body-sm/regular"],
                ["Helper text", "Body/body-xs/regular"],
              ]}
            />
          </PropertySection>

          <PropertySection title="Effects">
            <InspectorPropertyRows
              rows={[
                ["Control shadow", tokens["--shadow-radio-control"] || "-"],
                ["Focus shadow", tokens["--shadow-button-focus"] || "-"],
              ]}
            />
          </PropertySection>
        </>
      }
    >
      <ZoomStage
        zoom={zoom}
        direction={previewDirection}
        baseWidth={orientation === "horizontal" ? 620 : 420}
        baseHeight={orientation === "horizontal" ? 190 : 260}
      >
        <RadioGroupPreview
          controlPosition={controlPosition}
          direction={previewDirection}
          disabled={state === "disabled"}
          errorMessage={
            state === "error" ? "Choose one plan before continuing." : undefined
          }
          label={
            previewDirection === "rtl"
              ? "\u062e\u0637\u0629 \u0645\u0633\u0627\u062d\u0629 \u0627\u0644\u0639\u0645\u0644"
              : "Workspace plan"
          }
          onValueChange={setValue}
          orientation={orientation}
          state={state}
          value={value}
        />
      </ZoomStage>
    </ComponentInspector>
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
            ? "\u062d\u062f\u062f \u0627\u0644\u0645\u0633\u062a\u0648\u0649 \u0627\u0644\u0645\u0646\u0627\u0633\u0628 \u0644\u0625\u0639\u062f\u0627\u062f\u0627\u062a \u0645\u0633\u0627\u062d\u0629 \u0627\u0644\u0639\u0645\u0644."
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
