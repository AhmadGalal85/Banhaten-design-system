import * as React from "react"
import {
  Add as AddIcon,
  CalendarMonth as CalendarMonthIcon,
  ChevronLeft as ChevronLeftIcon,
  ChevronRight as ChevronRightIcon,
  FormatAlignCenter as FormatAlignCenterIcon,
  FormatAlignLeft as FormatAlignLeftIcon,
  FormatAlignRight as FormatAlignRightIcon,
  GridView as GridViewIcon,
  List as ListIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"

import { ComponentDocPage, type DocAlternative } from "./shared/component-doc-page"
import type { Direction } from "./shared/inspector"
import {
  ButtonGroup,
  ButtonGroupItem,
  ButtonGroupLabel,
  ToggleGroup,
  ToggleGroupItem,
} from "@/components/ui/button-group"
import {
  buttonGroupSizes,
  type ButtonGroupDirection,
  type ButtonGroupMode,
  type ButtonGroupSize,
} from "./shared/specs"

// A calendar view switch, as on the Figma Button Group page.
const buttonGroupLabels: Record<ButtonGroupDirection, string[]> = {
  ltr: ["Day", "Week", "Month"],
  rtl: ["يوم", "أسبوع", "شهر"],
}

const baseCode = `import { ButtonGroup, ButtonGroupItem } from "@/components/ui/button-group"
import { Add as AddIcon } from "@nine-thirty-five/material-symbols-react/rounded/500"

export function ButtonGroupBase() {
  return (
    <ButtonGroup aria-label="Button group">
      {["Day", "Week", "Month"].map((label) => (
        <ButtonGroupItem key={label}>
          <AddIcon data-icon="inline-start" />
          {label}
          <AddIcon data-icon="inline-end" />
        </ButtonGroupItem>
      ))}
    </ButtonGroup>
  )
}`

const sizesCode = `<div className="flex flex-col items-start gap-4">
  <ButtonGroup aria-label="Calendar view" size="lg">
    <ButtonGroupItem>Day</ButtonGroupItem>
    <ButtonGroupItem>Week</ButtonGroupItem>
    <ButtonGroupItem>Month</ButtonGroupItem>
  </ButtonGroup>
  <ButtonGroup aria-label="Calendar view" size="md">
    <ButtonGroupItem>Day</ButtonGroupItem>
    <ButtonGroupItem>Week</ButtonGroupItem>
    <ButtonGroupItem>Month</ButtonGroupItem>
  </ButtonGroup>
  <ButtonGroup aria-label="Calendar view" size="sm">
    <ButtonGroupItem>Day</ButtonGroupItem>
    <ButtonGroupItem>Week</ButtonGroupItem>
    <ButtonGroupItem>Month</ButtonGroupItem>
  </ButtonGroup>
</div>`

const withIconCode = `<ButtonGroup aria-label="Project view">
  <ButtonGroupItem>
    <ListIcon data-icon="inline-start" />
    List
  </ButtonGroupItem>
  <ButtonGroupItem>
    <GridViewIcon data-icon="inline-start" />
    Board
  </ButtonGroupItem>
  <ButtonGroupItem>
    <CalendarMonthIcon data-icon="inline-start" />
    Calendar
  </ButtonGroupItem>
</ButtonGroup>`

const iconOnlyCode = `<ButtonGroup aria-label="Text alignment" mode="iconOnly">
  <ButtonGroupItem aria-label="Align left">
    <FormatAlignLeftIcon />
  </ButtonGroupItem>
  <ButtonGroupItem aria-label="Align center">
    <FormatAlignCenterIcon />
  </ButtonGroupItem>
  <ButtonGroupItem aria-label="Align right">
    <FormatAlignRightIcon />
  </ButtonGroupItem>
</ButtonGroup>`

const fixedWidthCode = `<ButtonGroup aria-label="Calendar view" itemWidth="fixed">
  <ButtonGroupItem>Day</ButtonGroupItem>
  <ButtonGroupItem>Week</ButtonGroupItem>
  <ButtonGroupItem>Month</ButtonGroupItem>
</ButtonGroup>`

const activeCode = `<ButtonGroup aria-label="Calendar view">
  <ButtonGroupItem>Day</ButtonGroupItem>
  <ButtonGroupItem aria-pressed="true">Week</ButtonGroupItem>
  <ButtonGroupItem>Month</ButtonGroupItem>
</ButtonGroup>`

const disabledCode = `<ButtonGroup aria-label="Calendar view">
  <ButtonGroupItem>Day</ButtonGroupItem>
  <ButtonGroupItem>Week</ButtonGroupItem>
  <ButtonGroupItem disabled>Month</ButtonGroupItem>
</ButtonGroup>`

const labelCode = `<ButtonGroup aria-label="Pages">
  <ButtonGroupItem aria-label="Previous page" mode="iconOnly">
    <ChevronLeftIcon data-rtl-flip="true" />
  </ButtonGroupItem>
  <ButtonGroupLabel>Page 2 of 8</ButtonGroupLabel>
  <ButtonGroupItem aria-label="Next page" mode="iconOnly">
    <ChevronRightIcon data-rtl-flip="true" />
  </ButtonGroupItem>
</ButtonGroup>`

const singleSelectionCode = `<ToggleGroup aria-label="Text alignment" defaultValue="start">
  <ToggleGroupItem value="start">Start</ToggleGroupItem>
  <ToggleGroupItem value="center">Center</ToggleGroupItem>
  <ToggleGroupItem value="end">End</ToggleGroupItem>
</ToggleGroup>`

const multipleSelectionCode = `<ToggleGroup aria-label="Text styles" defaultValue={["bold"]} type="multiple">
  <ToggleGroupItem value="bold">Bold</ToggleGroupItem>
  <ToggleGroupItem value="italic">Italic</ToggleGroupItem>
  <ToggleGroupItem value="underline">Underline</ToggleGroupItem>
</ToggleGroup>`

const controlledCode = `const [view, setView] = React.useState("week")

return (
  <div className="grid gap-3">
    <ToggleGroup
      aria-label="Calendar view"
      onValueChange={(value) => setView(String(value))}
      value={view}
    >
      <ToggleGroupItem value="day">Day</ToggleGroupItem>
      <ToggleGroupItem value="week">Week</ToggleGroupItem>
      <ToggleGroupItem value="month">Month</ToggleGroupItem>
    </ToggleGroup>
    <p className="text-sm text-[var(--bh-content-subtle)]">
      View: {view || "none"}
    </p>
  </div>
)`

const rtlCode = `<div dir="rtl" className="flex flex-col items-start gap-4">
  <ButtonGroup aria-label="عرض التقويم">
    <ButtonGroupItem>يوم</ButtonGroupItem>
    <ButtonGroupItem>أسبوع</ButtonGroupItem>
    <ButtonGroupItem>شهر</ButtonGroupItem>
  </ButtonGroup>
  <ButtonGroup aria-label="محاذاة النص" mode="iconOnly">
    <ButtonGroupItem aria-label="محاذاة لليمين">
      <FormatAlignRightIcon />
    </ButtonGroupItem>
    <ButtonGroupItem aria-label="توسيط">
      <FormatAlignCenterIcon />
    </ButtonGroupItem>
    <ButtonGroupItem aria-label="محاذاة لليسار">
      <FormatAlignLeftIcon />
    </ButtonGroupItem>
  </ButtonGroup>
</div>`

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
      description="A row of joined buttons for related actions or a choice between options."
      tokens={tokens}
      base={{
        children: (
          <ButtonGroup aria-label="Button group">
            {buttonGroupLabels.ltr.map((label) => (
              <ButtonGroupItem key={`base-${label}`}>
                <AddIcon data-icon="inline-start" />
                {label}
                <AddIcon data-icon="inline-end" />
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
              <AddIcon data-anatomy-label="icon" data-icon="inline-start" />
              {selection.mode === "iconOnly" ? null : "Day"}
              {selection.mode === "iconOnly" ? null : (
                <AddIcon data-anatomy-label="icon" data-icon="inline-end" />
              )}
            </ButtonGroupItem>
          </ButtonGroup>
        ),
      }}
      alternatives={buttonGroupAlternatives}
    />
  )
}

/* ------------------------------------------------------------------ */
/* Live previews that need state                                       */
/* ------------------------------------------------------------------ */

function ControlledExample() {
  const [view, setView] = React.useState("week")

  return (
    <div className="grid gap-3">
      <ToggleGroup
        aria-label="Calendar view"
        onValueChange={(value) => setView(String(value))}
        value={view}
      >
        <ToggleGroupItem value="day">Day</ToggleGroupItem>
        <ToggleGroupItem value="week">Week</ToggleGroupItem>
        <ToggleGroupItem value="month">Month</ToggleGroupItem>
      </ToggleGroup>
      <p className="text-sm text-[var(--bh-content-subtle)]">
        View: {view || "none"}
      </p>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Examples, one per variation                                         */
/* ------------------------------------------------------------------ */

const buttonGroupAlternatives: DocAlternative[] = [
  {
    id: "sizes",
    title: "Sizes",
    code: sizesCode,
    children: (
      <div className="flex flex-col items-start gap-4">
        {buttonGroupSizes.map((sizeSpec) => (
          <ButtonGroup
            key={sizeSpec.id}
            aria-label="Calendar view"
            data-audit-button-group
            size={sizeSpec.id}
          >
            {buttonGroupLabels.ltr.map((label) => (
              <ButtonGroupItem key={label}>{label}</ButtonGroupItem>
            ))}
          </ButtonGroup>
        ))}
      </div>
    ),
  },
  {
    id: "icons",
    title: "With icons",
    code: withIconCode,
    children: (
      <ButtonGroup aria-label="Project view">
        <ButtonGroupItem>
          <ListIcon data-icon="inline-start" />
          List
        </ButtonGroupItem>
        <ButtonGroupItem>
          <GridViewIcon data-icon="inline-start" />
          Board
        </ButtonGroupItem>
        <ButtonGroupItem>
          <CalendarMonthIcon data-icon="inline-start" />
          Calendar
        </ButtonGroupItem>
      </ButtonGroup>
    ),
  },
  {
    id: "icon-only",
    title: "Icon only",
    code: iconOnlyCode,
    children: (
      <ButtonGroup aria-label="Text alignment" data-audit-button-group mode="iconOnly">
        <ButtonGroupItem aria-label="Align left">
          <FormatAlignLeftIcon />
        </ButtonGroupItem>
        <ButtonGroupItem aria-label="Align center">
          <FormatAlignCenterIcon />
        </ButtonGroupItem>
        <ButtonGroupItem aria-label="Align right">
          <FormatAlignRightIcon />
        </ButtonGroupItem>
      </ButtonGroup>
    ),
  },
  {
    id: "fixed-width",
    title: "Fixed item width",
    code: fixedWidthCode,
    children: (
      <ButtonGroup aria-label="Calendar view" itemWidth="fixed">
        <ButtonGroupItem>Day</ButtonGroupItem>
        <ButtonGroupItem>Week</ButtonGroupItem>
        <ButtonGroupItem>Month</ButtonGroupItem>
      </ButtonGroup>
    ),
  },
  {
    id: "active",
    title: "Active",
    code: activeCode,
    children: (
      <ButtonGroup aria-label="Calendar view">
        <ButtonGroupItem>Day</ButtonGroupItem>
        <ButtonGroupItem aria-pressed="true">Week</ButtonGroupItem>
        <ButtonGroupItem>Month</ButtonGroupItem>
      </ButtonGroup>
    ),
  },
  {
    id: "disabled",
    title: "Disabled",
    code: disabledCode,
    children: (
      <ButtonGroup aria-label="Calendar view">
        <ButtonGroupItem>Day</ButtonGroupItem>
        <ButtonGroupItem>Week</ButtonGroupItem>
        <ButtonGroupItem disabled>Month</ButtonGroupItem>
      </ButtonGroup>
    ),
  },
  {
    id: "label",
    title: "With label",
    code: labelCode,
    children: (
      <ButtonGroup aria-label="Pages">
        <ButtonGroupItem aria-label="Previous page" mode="iconOnly">
          <ChevronLeftIcon data-rtl-flip="true" />
        </ButtonGroupItem>
        <ButtonGroupLabel>Page 2 of 8</ButtonGroupLabel>
        <ButtonGroupItem aria-label="Next page" mode="iconOnly">
          <ChevronRightIcon data-rtl-flip="true" />
        </ButtonGroupItem>
      </ButtonGroup>
    ),
  },
  {
    id: "toggle-group",
    title: "Single selection",
    code: singleSelectionCode,
    children: (
      <ToggleGroup aria-label="Text alignment" defaultValue="start">
        <ToggleGroupItem value="start">Start</ToggleGroupItem>
        <ToggleGroupItem value="center">Center</ToggleGroupItem>
        <ToggleGroupItem value="end">End</ToggleGroupItem>
      </ToggleGroup>
    ),
  },
  {
    id: "toggle-multiple",
    title: "Multiple selection",
    code: multipleSelectionCode,
    children: (
      <ToggleGroup aria-label="Text styles" defaultValue={["bold"]} type="multiple">
        <ToggleGroupItem value="bold">Bold</ToggleGroupItem>
        <ToggleGroupItem value="italic">Italic</ToggleGroupItem>
        <ToggleGroupItem value="underline">Underline</ToggleGroupItem>
      </ToggleGroup>
    ),
  },
  {
    id: "controlled",
    title: "Controlled",
    code: controlledCode,
    children: <ControlledExample />,
  },
  {
    id: "rtl",
    title: "Right to left",
    code: rtlCode,
    children: (
      <div dir="rtl" className="flex flex-col items-start gap-4">
        <ButtonGroup aria-label="عرض التقويم" data-audit-button-group>
          {buttonGroupLabels.rtl.map((label) => (
            <ButtonGroupItem key={label}>{label}</ButtonGroupItem>
          ))}
        </ButtonGroup>
        <ButtonGroup aria-label="محاذاة النص" data-audit-button-group mode="iconOnly">
          <ButtonGroupItem aria-label="محاذاة لليمين">
            <FormatAlignRightIcon />
          </ButtonGroupItem>
          <ButtonGroupItem aria-label="توسيط">
            <FormatAlignCenterIcon />
          </ButtonGroupItem>
          <ButtonGroupItem aria-label="محاذاة لليسار">
            <FormatAlignLeftIcon />
          </ButtonGroupItem>
        </ButtonGroup>
      </div>
    ),
  },
]
