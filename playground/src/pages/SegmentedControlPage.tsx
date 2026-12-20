import * as React from "react"
import {
  GridView as GridViewIcon,
  List as ListIcon,
  ViewKanban as ViewKanbanIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"

import {
  SegmentedControl,
  SegmentedControlItem,
  SegmentedControlLabel,
} from "@/components/ui/segmented-control"
import {
  ComponentDocPage,
  type DocAlternative,
} from "./shared/component-doc-page"

const baseCode = `import {
  SegmentedControl,
  SegmentedControlItem,
  SegmentedControlLabel,
} from "@/components/ui/segmented-control"

export function CardsPerRow() {
  return (
    <SegmentedControl tabIndex={-1} aria-label="Cards per row" defaultValue="4">
      <SegmentedControlLabel>Cards / row</SegmentedControlLabel>
      {[3, 4, 5, 6].map((count) => (
        <SegmentedControlItem key={count} data-slot="toggle-group-item" value={String(count)}>
          {count}
        </SegmentedControlItem>
      ))}
    </SegmentedControl>
  )
}`

const densityCode = `<div className="grid gap-4">
  {(["compact", "default", "comfortable"] as const).map((density) => (
    <SegmentedControl
      aria-label={\`View density: \${density}\`}
      defaultValue="grid"
      density={density}
      key={density}
    >
      <SegmentedControlItem value="list">List</SegmentedControlItem>
      <SegmentedControlItem value="grid">Grid</SegmentedControlItem>
      <SegmentedControlItem value="board">Board</SegmentedControlItem>
    </SegmentedControl>
  ))}
</div>`

const iconsCode = `<SegmentedControl aria-label="View" defaultValue="grid">
  <SegmentedControlItem value="list">
    <ListIcon aria-hidden="true" />
    List
  </SegmentedControlItem>
  <SegmentedControlItem value="grid">
    <GridViewIcon aria-hidden="true" />
    Grid
  </SegmentedControlItem>
  <SegmentedControlItem value="board">
    <ViewKanbanIcon aria-hidden="true" />
    Board
  </SegmentedControlItem>
</SegmentedControl>`

const disabledItemCode = `<SegmentedControl aria-label="Delivery day" defaultValue="thu">
  <SegmentedControlItem value="thu">Thursday</SegmentedControlItem>
  <SegmentedControlItem value="fri">Friday</SegmentedControlItem>
  <SegmentedControlItem disabled value="sat">
    Saturday
  </SegmentedControlItem>
</SegmentedControl>`

const disabledCode = `<SegmentedControl aria-label="View" defaultValue="grid" disabled>
  <SegmentedControlItem value="list">List</SegmentedControlItem>
  <SegmentedControlItem value="grid">Grid</SegmentedControlItem>
  <SegmentedControlItem value="board">Board</SegmentedControlItem>
</SegmentedControl>`

const multipleCode = `<SegmentedControl
  aria-label="Text style"
  defaultValue={["bold"]}
  type="multiple"
>
  <SegmentedControlItem value="bold">Bold</SegmentedControlItem>
  <SegmentedControlItem value="italic">Italic</SegmentedControlItem>
  <SegmentedControlItem value="underline">Underline</SegmentedControlItem>
</SegmentedControl>`

const controlledCode = `const [view, setView] = React.useState("grid")

return (
  <div className="grid justify-items-start gap-3">
    <SegmentedControl
      aria-label="View"
      onValueChange={(next) => setView(String(next))}
      value={view}
    >
      <SegmentedControlItem value="list">List</SegmentedControlItem>
      <SegmentedControlItem value="grid">Grid</SegmentedControlItem>
      <SegmentedControlItem value="board">Board</SegmentedControlItem>
    </SegmentedControl>
    <p className="text-sm text-[var(--bh-content-subtle)]">
      Showing: {view || "nothing"}
    </p>
  </div>
)`

const rtlCode = `<div dir="rtl">
  <SegmentedControl tabIndex={-1} aria-label="عدد البطاقات في الصف" defaultValue="4">
    <SegmentedControlLabel>بطاقات / صف</SegmentedControlLabel>
    {[3, 4, 5, 6].map((count) => (
      <SegmentedControlItem key={count} data-slot="toggle-group-item" value={String(count)}>
        {count}
      </SegmentedControlItem>
    ))}
  </SegmentedControl>
</div>`

export function SegmentedControlPage() {
  return (
    <ComponentDocPage
      alternatives={alternatives}
      anatomy={{
        options: [
          {
            id: "density",
            label: "Density",
            values: [
              { id: "compact", label: "Compact" },
              { id: "default", label: "Default" },
              { id: "comfortable", label: "Comfortable" },
            ],
          },
        ],
        render: (selection) => (
          <SegmentedControl
            aria-label="Display mode"
            defaultValue="grid"
            density={
              selection.density as "compact" | "default" | "comfortable"
            }
          >
            <SegmentedControlItem value="list">List</SegmentedControlItem>
            <SegmentedControlItem value="grid">Grid</SegmentedControlItem>
            <SegmentedControlItem value="board">Board</SegmentedControlItem>
          </SegmentedControl>
        ),
      }}
      base={{
        children: <CardsPerRowPreview />,
        code: baseCode,
        description:
          "In 0.15.0, set data-slot=\"toggle-group-item\" on each option for arrow keys, Home and End. Press Space to select the focused option.",
      }}
      componentId="segmented-control"
      description="A row of joined options for switching between views or settings."
      title="Segmented Control"
    />
  )
}

function CardsPerRowPreview() {
  return (
    <SegmentedControl tabIndex={-1} aria-label="Cards per row" defaultValue="4">
      <SegmentedControlLabel>Cards / row</SegmentedControlLabel>
      {[3, 4, 5, 6].map((count) => (
        <SegmentedControlItem key={count} data-slot="toggle-group-item" value={String(count)}>
          {count}
        </SegmentedControlItem>
      ))}
    </SegmentedControl>
  )
}

/* ------------------------------------------------------------------ */
/* Live previews that need state                                       */
/* ------------------------------------------------------------------ */

function ControlledExample() {
  const [view, setView] = React.useState("grid")

  return (
    <div className="grid justify-items-start gap-3">
      <SegmentedControl
        aria-label="View"
        onValueChange={(next) => setView(String(next))}
        value={view}
      >
        <SegmentedControlItem value="list">List</SegmentedControlItem>
        <SegmentedControlItem value="grid">Grid</SegmentedControlItem>
        <SegmentedControlItem value="board">Board</SegmentedControlItem>
      </SegmentedControl>
      <p className="text-sm text-[var(--bh-content-subtle)]">
        Showing: {view || "nothing"}
      </p>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Examples, one per variation                                         */
/* ------------------------------------------------------------------ */

const alternatives: DocAlternative[] = [
  {
    id: "densities",
    title: "Densities",
    code: densityCode,
    children: (
      <div className="grid gap-4">
        {(["compact", "default", "comfortable"] as const).map((density) => (
          <SegmentedControl
            aria-label={`View density: ${density}`}
            defaultValue="grid"
            density={density}
            key={density}
          >
            <SegmentedControlItem value="list">List</SegmentedControlItem>
            <SegmentedControlItem value="grid">Grid</SegmentedControlItem>
            <SegmentedControlItem value="board">Board</SegmentedControlItem>
          </SegmentedControl>
        ))}
      </div>
    ),
  },
  {
    id: "icons",
    title: "With icons",
    code: iconsCode,
    children: (
      <SegmentedControl aria-label="View" defaultValue="grid">
        <SegmentedControlItem value="list">
          <ListIcon aria-hidden="true" />
          List
        </SegmentedControlItem>
        <SegmentedControlItem value="grid">
          <GridViewIcon aria-hidden="true" />
          Grid
        </SegmentedControlItem>
        <SegmentedControlItem value="board">
          <ViewKanbanIcon aria-hidden="true" />
          Board
        </SegmentedControlItem>
      </SegmentedControl>
    ),
  },
  {
    id: "disabled-item",
    title: "Disabled item",
    code: disabledItemCode,
    children: (
      <SegmentedControl aria-label="Delivery day" defaultValue="thu">
        <SegmentedControlItem value="thu">Thursday</SegmentedControlItem>
        <SegmentedControlItem value="fri">Friday</SegmentedControlItem>
        <SegmentedControlItem disabled value="sat">
          Saturday
        </SegmentedControlItem>
      </SegmentedControl>
    ),
  },
  {
    id: "disabled",
    title: "Disabled",
    code: disabledCode,
    children: (
      <SegmentedControl aria-label="View" defaultValue="grid" disabled>
        <SegmentedControlItem value="list">List</SegmentedControlItem>
        <SegmentedControlItem value="grid">Grid</SegmentedControlItem>
        <SegmentedControlItem value="board">Board</SegmentedControlItem>
      </SegmentedControl>
    ),
  },
  {
    id: "multiple",
    title: "Multiple selection",
    code: multipleCode,
    children: (
      <SegmentedControl
        aria-label="Text style"
        defaultValue={["bold"]}
        type="multiple"
      >
        <SegmentedControlItem value="bold">Bold</SegmentedControlItem>
        <SegmentedControlItem value="italic">Italic</SegmentedControlItem>
        <SegmentedControlItem value="underline">Underline</SegmentedControlItem>
      </SegmentedControl>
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
      <div dir="rtl">
        <SegmentedControl tabIndex={-1} aria-label="عدد البطاقات في الصف" defaultValue="4">
          <SegmentedControlLabel>بطاقات / صف</SegmentedControlLabel>
          {[3, 4, 5, 6].map((count) => (
            <SegmentedControlItem key={count} data-slot="toggle-group-item" value={String(count)}>
              {count}
            </SegmentedControlItem>
          ))}
        </SegmentedControl>
      </div>
    ),
  },
]
