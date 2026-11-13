import * as React from "react"
import { PlusIcon } from "lucide-react"

import { ComponentDocPage, type DocAlternative } from "./shared/component-doc-page"
import type { Direction } from "./shared/inspector"
import {
  ButtonGroup,
  ButtonGroupItem,
  ToggleGroup,
  ToggleGroupItem,
} from "@/components/ui/button-group"
import {
  buttonGroupDirections,
  buttonGroupSizes,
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

const baseCode = `import { ButtonGroup, ButtonGroupItem } from "@/components/ui/button-group"
import { PlusIcon } from "lucide-react"

export function ButtonGroupBase() {
  return (
    <ButtonGroup aria-label="Button group">
      {Array.from({ length: 3 }).map((_, index) => (
        <ButtonGroupItem key={index}>
          <PlusIcon data-icon="inline-start" />
          Button
          <PlusIcon data-icon="inline-end" />
        </ButtonGroupItem>
      ))}
    </ButtonGroup>
  )
}`

const sizesCode = `{/* md | sm | xs, seven connected items each */}
<ButtonGroup aria-label="ltr default button group" dir="ltr" mode="default" size="md">
  {Array.from({ length: 7 }).map((_, index) => (
    <ButtonGroupItem key={index}>
      <PlusIcon data-icon="inline-start" />
      Button
      <PlusIcon data-icon="inline-end" />
    </ButtonGroupItem>
  ))}
</ButtonGroup>`

const iconOnlyCode = `{/* md | sm | xs, square items keyed off the group height */}
<ButtonGroup aria-label="ltr iconOnly button group" dir="ltr" mode="iconOnly" size="sm">
  {Array.from({ length: 7 }).map((_, index) => (
    <ButtonGroupItem key={index} aria-label={\`Action \${index + 1}\`}>
      <PlusIcon data-icon="inline-start" />
    </ButtonGroupItem>
  ))}
</ButtonGroup>`

const statesCode = `{/* Default */}
<ButtonGroupItem>…</ButtonGroupItem>

{/* Active */}
<ButtonGroupItem aria-pressed="true">…</ButtonGroupItem>

{/* Disabled */}
<ButtonGroupItem disabled>…</ButtonGroupItem>`

const toggleGroupCode = `<ToggleGroup aria-label="Text alignment" defaultValue="start">
  <ToggleGroupItem value="start">Start</ToggleGroupItem>
  <ToggleGroupItem value="center">Center</ToggleGroupItem>
  <ToggleGroupItem value="end">End</ToggleGroupItem>
</ToggleGroup>

<ToggleGroup aria-label="Text styles" defaultValue={["bold"]} type="multiple">
  <ToggleGroupItem value="bold">Bold</ToggleGroupItem>
  <ToggleGroupItem value="italic">Italic</ToggleGroupItem>
  <ToggleGroupItem value="underline">Underline</ToggleGroupItem>
</ToggleGroup>`

const rtlCode = `<ButtonGroup
  aria-label="rtl default button group"
  data-direction="rtl"
  dir="rtl"
  mode="default"
  size="md"
>
  {Array.from({ length: 7 }).map((_, index) => (
    <ButtonGroupItem key={index}>
      <PlusIcon data-icon="inline-start" />
      انقر هنا
      <PlusIcon data-icon="inline-end" />
    </ButtonGroupItem>
  ))}
</ButtonGroup>`

export function ButtonGroupPage({
  direction,
  tokens,
}: {
  direction: Direction
  tokens: Record<string, string>
}) {
  return (
    <ComponentDocPage
      componentId="button-group"
      title="Button Group"
      description="Connected action rows from Figma node 390:12399: md/sm/xs sizing, default and icon-only modes, dividers and shadows, RTL item widths, interaction states, and single/multiple toggle selection."
      tokens={tokens}
      base={{
        children: (
          <ButtonGroup aria-label="Button group">
            {Array.from({ length: 3 }).map((_, index) => (
              <ButtonGroupItem key={`base-${index}`}>
                <PlusIcon data-icon="inline-start" />
                Button
                <PlusIcon data-icon="inline-end" />
              </ButtonGroupItem>
            ))}
          </ButtonGroup>
        ),
        code: baseCode,
        description:
          "A medium group in default mode with no options applied. Items share one surface, one shadow, and a hairline divider between neighbours.",
      }}
      anatomy={{
        description:
          "Measured from a single connected item, the unit that carries the size scale. Hover a spec to highlight it on the diagram.",
        measureSelector: "[data-slot=button-group-item]",
        options: [
          {
            id: "size",
            label: "Size",
            values: buttonGroupSizes.map((size) => ({
              id: size.id,
              label: size.id,
            })),
          },
          {
            id: "mode",
            label: "Mode",
            values: [
              { id: "default", label: "default" },
              { id: "iconOnly", label: "icon only" },
            ],
          },
        ],
        render: (selection) => (
          <ButtonGroup
            aria-label="Button group anatomy"
            mode={selection.mode as ButtonGroupMode}
            size={selection.size as ButtonGroupSize}
          >
            <ButtonGroupItem aria-label="Add">
              <PlusIcon data-anatomy-label="icon" data-icon="inline-start" />
              {selection.mode === "iconOnly" ? null : "Button"}
              {selection.mode === "iconOnly" ? null : (
                <PlusIcon data-anatomy-label="icon" data-icon="inline-end" />
              )}
            </ButtonGroupItem>
          </ButtonGroup>
        ),
      }}
      alternatives={buttonGroupAlternatives}
    />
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
  const itemWidth = getButtonGroupItemWidth(sizeSpec, mode)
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
  mode: ButtonGroupMode
) {
  if (mode === "iconOnly") {
    return sizeSpec.iconItemWidth
  }

  // Text items hug their content by default, like Figma's Button Group Item.
  // The fixed matrix widths remain available through itemWidth="fixed".
  return "auto" as const
}

const buttonGroupAlternatives: DocAlternative[] = [
  {
    id: "sizes",
    title: "Sizes",
    description:
      "md, sm, and xs in default mode. Each item is width-locked so a seven-item group lands on a predictable total width.",
    code: sizesCode,
    children: (
      <div className="grid w-full gap-4">
        {buttonGroupSizes.map((sizeSpec) => (
          <ButtonGroupMatrixRow
            key={`ltr-default-${sizeSpec.id}`}
            direction="ltr"
            mode="default"
            sizeSpec={sizeSpec}
          />
        ))}
      </div>
    ),
  },
  {
    id: "icon-only",
    title: "Icon only",
    description:
      "The same size scale with `mode=\"iconOnly\"`: items become squares of the group height and each one requires an explicit `aria-label`.",
    code: iconOnlyCode,
    children: (
      <div className="grid w-full gap-4">
        {buttonGroupSizes.map((sizeSpec) => (
          <ButtonGroupMatrixRow
            key={`ltr-icon-${sizeSpec.id}`}
            direction="ltr"
            mode="iconOnly"
            sizeSpec={sizeSpec}
          />
        ))}
      </div>
    ),
  },
  {
    id: "states",
    title: "Interaction states",
    description:
      "Default, active, and disabled items from the Figma component set. Hover, pressed, and focus-visible remain native CSS states.",
    code: statesCode,
    children: (
      <div className="grid w-full gap-4 xl:grid-cols-2">
        {buttonGroupStates.map((state) => (
          <div
            key={state.id}
            className="min-w-0 rounded-md border border-border bg-card p-4"
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h4 className="text-sm font-semibold">{state.label}</h4>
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
    ),
  },
  {
    id: "toggle-group",
    title: "Toggle selection",
    description:
      "`ToggleGroup` layers selection on the same surface: single-select by default, or `type=\"multiple\"` for independent toggles, with roving arrow-key focus.",
    code: toggleGroupCode,
    children: (
      <div className="grid w-full gap-4">
        <div className="min-w-0 overflow-x-auto rounded-md bg-background p-3">
          <ToggleGroup aria-label="Text alignment" defaultValue="start">
            <ToggleGroupItem value="start">Start</ToggleGroupItem>
            <ToggleGroupItem value="center">Center</ToggleGroupItem>
            <ToggleGroupItem value="end">End</ToggleGroupItem>
          </ToggleGroup>
        </div>
        <div className="min-w-0 overflow-x-auto rounded-md bg-background p-3">
          <ToggleGroup
            aria-label="Text styles"
            defaultValue={["bold"]}
            type="multiple"
          >
            <ToggleGroupItem value="bold">Bold</ToggleGroupItem>
            <ToggleGroupItem value="italic">Italic</ToggleGroupItem>
            <ToggleGroupItem value="underline">Underline</ToggleGroupItem>
          </ToggleGroup>
        </div>
      </div>
    ),
  },
  {
    id: "rtl",
    title: "RTL",
    description:
      "Arabic labels mirror item order, divider side, and icon placement, and swap to the narrower RTL item widths without any per-locale override.",
    code: rtlCode,
    children: (
      <div dir="rtl" className="grid w-full gap-4">
        {buttonGroupSizes.map((sizeSpec) => (
          <React.Fragment key={`rtl-${sizeSpec.id}`}>
            <ButtonGroupMatrixRow
              direction="rtl"
              mode="default"
              sizeSpec={sizeSpec}
            />
            <ButtonGroupMatrixRow
              direction="rtl"
              mode="iconOnly"
              sizeSpec={sizeSpec}
            />
          </React.Fragment>
        ))}
      </div>
    ),
  },
]
