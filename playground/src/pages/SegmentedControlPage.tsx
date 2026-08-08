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
    <SegmentedControl aria-label="Cards per row" defaultValue="4">
      <SegmentedControlLabel>Cards / row</SegmentedControlLabel>
      {[3, 4, 5, 6].map((count) => (
        <SegmentedControlItem key={count} value={String(count)}>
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

const rtlCode = `<div dir="rtl">
  <SegmentedControl aria-label="عدد البطاقات في الصف" defaultValue="4">
    <SegmentedControlLabel>بطاقات / صف</SegmentedControlLabel>
    {[3, 4, 5, 6].map((count) => (
      <SegmentedControlItem key={count} value={String(count)}>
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
          "Content-width values and an optional visible label share one connected, keyboard-navigable surface.",
      }}
      componentId="segmented-control"
      description="A compact selection control for a small set of related values, with shared control density and an optional non-interactive label segment."
      title="Segmented Control"
    />
  )
}

function CardsPerRowPreview() {
  return (
    <SegmentedControl aria-label="Cards per row" defaultValue="4">
      <SegmentedControlLabel>Cards / row</SegmentedControlLabel>
      {[3, 4, 5, 6].map((count) => (
        <SegmentedControlItem key={count} value={String(count)}>
          {count}
        </SegmentedControlItem>
      ))}
    </SegmentedControl>
  )
}

const alternatives: DocAlternative[] = [
  {
    id: "densities",
    title: "Semantic densities",
    description:
      "Compact, default, and comfortable align to the same 32px, 36px, and 40px contract as fields and actions.",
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
    id: "rtl",
    title: "RTL",
    description:
      "Logical dividers, content-width padding, item order, and arrow-key movement follow the inherited direction.",
    code: rtlCode,
    children: (
      <div dir="rtl">
        <SegmentedControl aria-label="عدد البطاقات في الصف" defaultValue="4">
          <SegmentedControlLabel>بطاقات / صف</SegmentedControlLabel>
          {[3, 4, 5, 6].map((count) => (
            <SegmentedControlItem key={count} value={String(count)}>
              {count}
            </SegmentedControlItem>
          ))}
        </SegmentedControl>
      </div>
    ),
  },
]
