import * as React from "react"
import { PlusIcon } from "lucide-react"
import {
  ComponentPageHeader,
  PropertySection,
  SectionHeader,
  type Direction,
} from "./shared/inspector"
import { RegistryComponentDocs } from "./shared/registry-docs"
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
  { id: "active", label: "Active" },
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

      <RegistryComponentDocs componentId="button-group" omitSections={["visualReference"]} />

      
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

          </section>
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
        >
          <PlusIcon data-icon="inline-start" />
          {mode === "default" ? label : null}
          {mode === "default" ? <PlusIcon data-icon="inline-end" /> : null}
        </ButtonGroupItem>
      ))}
    </ButtonGroup>
  )
}
function getButtonGroupLabel(direction: ButtonGroupDirection) {
  return (
    buttonGroupDirections.find((item) => item.id === direction)?.text ||
    "Button"
  )
}

function getButtonGroupStateSummary(state: ButtonGroupState) {
  if (state === "active") return "Active ghost fill with default content."
  if (state === "disabled") return "Transparent fill with disabled content."
  return "Transparent fill with subtle content."
}

function getButtonGroupStateAttributeLabel(state: ButtonGroupState) {
  if (state === "active") return `aria-pressed="true"`
  if (state === "disabled") return "disabled"
  return "semantic state omitted"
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
