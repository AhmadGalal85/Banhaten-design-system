import * as React from "react"
import { PlusIcon } from "lucide-react"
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
import { Button } from "@/components/ui/button"
import {
  ButtonGroup,
  ButtonGroupItem,
} from "@/components/ui/button-group"
import { Divider } from "@/components/ui/divider"
import {
  buttonGroupDirections,
  buttonGroupModes,
  buttonGroupShadowSpecs,
  buttonGroupSizes,
  buttonGroupTokenNames,
  type ButtonGroupDirection,
  type ButtonGroupMode,
  type ButtonGroupSize,
  type ButtonGroupSizeSpec,
} from "./shared/specs"

const buttonGroupStates = [
  { id: "default", label: "Default" },
  { id: "hover", label: "Hover" },
  { id: "pressed", label: "Pressed" },
  { id: "active", label: "Active" },
  { id: "focused", label: "Focused" },
  { id: "disabled", label: "Disabled" },
] as const

type ButtonGroupState = (typeof buttonGroupStates)[number]["id"]

export function ButtonGroupPage({
  direction,
  tokens,
}: {
  direction: Direction
  tokens: Record<string, string>
}) {
  return (
    <section id="button-group" className="pb-8">
      <ComponentPageHeader
        title="Button Group"
        description="Focused inspection page for Figma node 390:12399: connected Button Group items across default and icon-only modes, md/sm/xs sizing, dividers, shadows, RTL widths, and interaction states."
      />

      <ButtonGroupZoomInspector direction={direction} tokens={tokens} />

      <section id="button-group-matrix" className="border-b border-border py-8">
        <SectionHeader
          title="Figma Matrix"
          description="Button Group size, mode, and direction coverage for connected seven-item rows."
        />

        <div className="mt-5 grid gap-5 xl:grid-cols-2">
          {buttonGroupDirections.map((groupDirection) => (
            <div
              key={groupDirection.id}
              className="min-w-0 rounded-md border border-border bg-card p-4"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="text-sm font-semibold">
                    {groupDirection.label}
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    {groupDirection.id === "rtl"
                      ? "Arabic label with mirrored icon order"
                      : "English label with leading icon"}
                  </p>
                </div>
                <p className="text-xs text-muted-foreground">
                  7 connected items
                </p>
              </div>

              <div className="mt-4 grid gap-4">
                {buttonGroupSizes.map((sizeSpec) => (
                  <React.Fragment key={`${groupDirection.id}-${sizeSpec.id}`}>
                    <ButtonGroupMatrixRow
                      direction={groupDirection.id}
                      mode="default"
                      sizeSpec={sizeSpec}
                    />
                    <ButtonGroupMatrixRow
                      direction={groupDirection.id}
                      mode="iconOnly"
                      sizeSpec={sizeSpec}
                    />
                  </React.Fragment>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="button-group-states" className="border-b border-border py-8">
        <SectionHeader
          title="Interaction States"
          description="Forced state previews matching the Figma item states, plus keyboard focus."
        />

        <div className="mt-5 grid gap-4 xl:grid-cols-2">
          {buttonGroupStates.map((state) => (
            <div
              key={state.id}
              className="min-w-0 rounded-md border border-border bg-card p-4"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="text-sm font-semibold">{state.label}</h3>
                  <p className="text-xs text-muted-foreground">
                    {getButtonGroupStateSummary(state.id)}
                  </p>
                </div>
                <p className="text-xs text-muted-foreground">
                  {getButtonGroupStateAttributeLabel(state.id)}
                </p>
              </div>

              <div className="mt-4 grid gap-3">
                <div className="min-w-0 overflow-x-auto rounded-md bg-background p-3">
                  <ButtonGroupPreview
                    direction="ltr"
                    mode="default"
                    size="md"
                    state={state.id}
                  />
                </div>
                <div className="min-w-0 overflow-x-auto rounded-md bg-background p-3">
                  <ButtonGroupPreview
                    direction="rtl"
                    mode="iconOnly"
                    size="sm"
                    state={state.id}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="button-group-tokens" className="pt-8">
        <SectionHeader
          title="Tokens And Shadows"
          description="Button Group dimensions, dividers, typography, and the reusable group surface shadow from the Figma component."
        />

        <div className="mt-5 grid gap-5 xl:grid-cols-[minmax(0,1fr)_minmax(20rem,0.75fr)]">
          <ButtonGroupShadowTable tokens={tokens} />
          <ButtonGroupTokenTable tokens={tokens} />
        </div>
      </section>
    </section>
  )
}

function ButtonGroupZoomInspector({
  direction,
  tokens,
}: {
  direction: Direction
  tokens: Record<string, string>
}) {
  const [size, setSize] = React.useState<ButtonGroupSize>("md")
  const [mode, setMode] = React.useState<ButtonGroupMode>("default")
  const [previewDirection, setPreviewDirection] =
    React.useState<ButtonGroupDirection>(direction)
  const [state, setState] = React.useState<ButtonGroupState>("default")
  const [zoom, setZoom] = React.useState(1.5)
  const selectedSize =
    buttonGroupSizes.find((item) => item.id === size) || buttonGroupSizes[0]
  const expectedItemWidth = getButtonGroupItemWidth(
    selectedSize,
    mode,
    previewDirection
  )
  const expectedGroupWidth =
    typeof expectedItemWidth === "number" ? expectedItemWidth * 7 : "auto"
  const stageGroupWidth =
    typeof expectedItemWidth === "number"
      ? expectedItemWidth * 7
      : selectedSize.itemWidth * 7
  const shadowToken =
    state === "focused" ? "--shadow-button-group-focus" : "--shadow-button-group"

  React.useEffect(() => {
    setPreviewDirection(direction)
  }, [direction])

  return (
    <ComponentInspector
      id="button-group-inspector"
      description="Inspect one Button Group at a larger scale, including Figma width, item width, direction, dividers, and shadow token."
      canvasTitle="Button Group Canvas"
      canvasSummary={`${selectedSize.label} / ${mode} / ${previewDirection.toUpperCase()} / ${state}`}
      selectedNode="Button Group"
      controls={
        <>
          <ControlGroup label="Size">
            {buttonGroupSizes.map((item) => (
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

          <ControlGroup label="Mode">
            {buttonGroupModes.map((item) => (
              <Button
                key={item.id}
                type="button"
                variant={mode === item.id ? "default" : "outline"}
                size="sm"
                onClick={() => setMode(item.id)}
              >
                {item.label}
              </Button>
            ))}
          </ControlGroup>

          <ControlGroup label="Direction">
            {buttonGroupDirections.map((item) => (
              <Button
                key={item.id}
                type="button"
                variant={previewDirection === item.id ? "default" : "outline"}
                size="sm"
                onClick={() => setPreviewDirection(item.id)}
              >
                {item.label}
              </Button>
            ))}
          </ControlGroup>

          <ControlGroup label="State">
            {buttonGroupStates.map((item) => (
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

          <ZoomControl value={zoom} onChange={setZoom} min={1} max={3} />
        </>
      }
      properties={
        <>
          <PropertySection title="Component">
            <InspectorPropertyRows
              rows={[
                ["Figma node", "390:12399"],
                ["Size", selectedSize.label],
                ["Mode", mode],
                ["Direction", previewDirection.toUpperCase()],
                ["State", state],
              ]}
            />
          </PropertySection>

          <PropertySection title="Geometry">
            <InspectorPropertyRows
              rows={[
                [
                  "Group width",
                  typeof expectedGroupWidth === "number"
                    ? `${expectedGroupWidth}px`
                    : "content-sized",
                ],
                [
                  "Item width",
                  typeof expectedItemWidth === "number"
                    ? `${expectedItemWidth}px`
                    : "auto",
                ],
                ["Height", `${selectedSize.height}px`],
                [
                  "Padding",
                  `${selectedSize.paddingX}px default / ${selectedSize.iconPaddingX}px icon`,
                ],
                ["Gap", `${selectedSize.gap}px`],
                ["Radius", tokens["--bh-button-group-radius"] || "-"],
                ["Divider", tokens["--bh-button-group-divider"] || "-"],
              ]}
            />
          </PropertySection>

          <PropertySection title="Typography">
            <InspectorPropertyRows
              rows={[
                ["Text style", "Body/body-md (base)/medium"],
                ["Font", tokens["--bh-font-family"] || "-"],
                [
                  "Type",
                  `${tokens["--bh-text-button-font-size"] || "-"} / ${tokens["--bh-text-button-line-height"] || "-"}`,
                ],
                ["Weight", tokens["--bh-text-button-font-weight"] || "-"],
              ]}
            />
          </PropertySection>

          <PropertySection title="Effects">
            <InspectorPropertyRows
              rows={[
                ["Shadow token", shadowToken],
                ["Shadow value", tokens[shadowToken] || "-"],
              ]}
            />
          </PropertySection>
        </>
      }
    >
      <ZoomStage
        zoom={zoom}
        direction={previewDirection}
        baseWidth={Math.max(360, stageGroupWidth + 80)}
        baseHeight={96}
      >
        <ButtonGroupPreview
          dataAudit
          direction={previewDirection}
          mode={mode}
          size={size}
          state={state}
        />
      </ZoomStage>
    </ComponentInspector>
  )
}

function ButtonGroupMatrixRow({
  direction,
  mode,
  sizeSpec,
}: {
  direction: ButtonGroupDirection
  mode: ButtonGroupMode
  sizeSpec: ButtonGroupSizeSpec
}) {
  const itemWidth = getButtonGroupItemWidth(sizeSpec, mode, direction)
  const widthSummary =
    typeof itemWidth === "number"
      ? `${itemWidth * 7}px group / ${itemWidth}px item`
      : "content-sized group / auto item"

  return (
    <div className="grid gap-2">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <p className="font-medium">
          {sizeSpec.label} / {mode === "iconOnly" ? "Icon only" : "Default"}
        </p>
        <p className="text-muted-foreground">{widthSummary}</p>
      </div>
      <div className="min-w-0 overflow-x-auto rounded-md bg-background p-3">
        <ButtonGroupPreview
          dataAudit
          direction={direction}
          mode={mode}
          size={sizeSpec.id}
        />
      </div>
    </div>
  )
}

function ButtonGroupPreview({
  size,
  mode,
  direction,
  state = "default",
  dataAudit = false,
}: {
  size: ButtonGroupSize
  mode: ButtonGroupMode
  direction: ButtonGroupDirection
  state?: ButtonGroupState
  dataAudit?: boolean
}) {
  const label = getButtonGroupLabel(direction)
  const forcedState = state === "default" ? undefined : state
  const disabled = state === "disabled"
  const pressed = state === "active"

  return (
    <ButtonGroup
      aria-label={`${direction} ${mode} button group`}
      data-audit-button-group={dataAudit ? true : undefined}
      data-direction={direction}
      dir={direction}
      mode={mode}
      size={size}
    >
      {Array.from({ length: 7 }).map((_, index) => (
        <ButtonGroupItem
          key={`${direction}-${mode}-${size}-${index}`}
          aria-label={mode === "iconOnly" ? `Action ${index + 1}` : undefined}
          aria-pressed={pressed || undefined}
          disabled={disabled}
          state={forcedState}
        >
          <PlusIcon data-icon="inline-start" />
          {mode === "default" ? label : null}
          {mode === "default" ? <PlusIcon data-icon="inline-end" /> : null}
        </ButtonGroupItem>
      ))}
    </ButtonGroup>
  )
}

function ButtonGroupTokenTable({ tokens }: { tokens: Record<string, string> }) {
  return (
    <div className="rounded-md border border-border bg-card p-4">
      <h3 className="text-sm font-semibold">Button Group Tokens</h3>
      <div className="mt-4 grid gap-2">
        {buttonGroupTokenNames.map((token) => (
          <div
            key={token}
            className="grid grid-cols-[13rem_minmax(0,1fr)] gap-3 text-xs"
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

function ButtonGroupShadowTable({ tokens }: { tokens: Record<string, string> }) {
  return (
    <div className="overflow-hidden rounded-md border border-border bg-card">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[720px] text-sm">
          <thead className="bg-muted text-muted-foreground">
            <tr className="[&>th]:px-3 [&>th]:py-2 [&>th]:text-start [&>th]:font-medium">
              <th>Token</th>
              <th>Layers</th>
              <th>Usage</th>
              <th>Current value</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {buttonGroupShadowSpecs.map((shadow) => (
              <tr key={shadow.token} className="[&>td]:px-3 [&>td]:py-2">
                <td className="font-medium">{shadow.token}</td>
                <td>{shadow.layers}</td>
                <td>{shadow.usage}</td>
                <td className="max-w-[24rem] truncate text-muted-foreground">
                  {tokens[shadow.token] || "-"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

function getButtonGroupLabel(direction: ButtonGroupDirection) {
  return (
    buttonGroupDirections.find((item) => item.id === direction)?.text ||
    "Button"
  )
}

function getButtonGroupStateSummary(state: ButtonGroupState) {
  if (state === "hover") return "Light ghost fill with subtle content."
  if (state === "pressed") return "Pressed ghost fill with subtle content."
  if (state === "active") return "Active ghost fill with default content."
  if (state === "focused") return "Keyboard focus ring around the item."
  if (state === "disabled") return "Transparent fill with disabled content."
  return "Transparent fill with subtle content."
}

function getButtonGroupStateAttributeLabel(state: ButtonGroupState) {
  return state === "default" ? "data-state omitted" : `data-state="${state}"`
}

function getButtonGroupItemWidth(
  sizeSpec: ButtonGroupSizeSpec,
  mode: ButtonGroupMode,
  direction: ButtonGroupDirection
) {
  if (mode === "iconOnly") {
    return sizeSpec.iconItemWidth
  }

  return direction === "rtl" ? sizeSpec.rtlItemWidth : sizeSpec.itemWidth
}
