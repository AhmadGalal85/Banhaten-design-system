import * as React from "react"

import { Button } from "@/components/ui/button"
import {
  Timeline,
  type TimelineItemState,
  type TimelineOrientation,
  type TimelineVariant,
} from "@/banban-components/Timeline"
import { TimelineShowcase } from "@/banban-components/TimelineShowcase"
import {
  ComponentInspector,
  ControlGroup,
  InspectorPropertyRows,
  PropertySection,
  SectionHeader,
  ZoomControl,
  ZoomStage,
} from "../../playground/shared"
import { MatrixFrame } from "./shared"

const timelineOrientations: TimelineOrientation[] = ["vertical", "horizontal"]
const timelineVariants: TimelineVariant[] = ["default", "icon"]
const timelineStates: TimelineItemState[] = ["finished", "active", "inactive"]

export function TimelinePage() {
  return (
    <div className="grid min-w-0 grid-cols-[minmax(0,1fr)] gap-8">
      <TimelineInspector />

      <section>
        <SectionHeader
          title="Timeline Matrix"
          description="Vertical and horizontal timeline matrices with dates, captions, active states, finished states, and item variants."
        />
        <div className="mt-5">
          <MatrixFrame label="Timeline matrix">
            <TimelineShowcase />
          </MatrixFrame>
        </div>
      </section>
    </div>
  )
}

function TimelineInspector() {
  const [orientation, setOrientation] =
    React.useState<TimelineOrientation>("vertical")
  const [variant, setVariant] = React.useState<TimelineVariant>("default")
  const [state, setState] = React.useState<TimelineItemState>("finished")
  const [rtl, setRtl] = React.useState(false)
  const [zoom, setZoom] = React.useState(1.2)
  const steps = React.useMemo(
    () =>
      Array.from({ length: orientation === "vertical" ? 5 : 4 }, (_, index) => ({
        caption: rtl ? "\u062a\u0633\u0645\u064a\u0629" : "Caption",
        date: "Mar 15. 2050",
        id: `timeline-inspector-${index}`,
        label: rtl ? "\u0645\u0644\u0635\u0642" : "Label",
        state: index === 1 ? state : "finished" as TimelineItemState,
        showTopDate: orientation === "horizontal",
      })),
    [orientation, rtl, state]
  )

  return (
    <ComponentInspector
      id="timeline-inspector"
      description="Inspect one Timeline with orientation, variant, item state, and direction controls."
      canvasTitle="Timeline Canvas"
      canvasSummary={`${orientation} / ${variant} / item ${state} / ${rtl ? "RTL" : "LTR"}`}
      selectedNode="Timeline"
      controls={
        <>
          <ControlGroup label="Orientation">
            {timelineOrientations.map((item) => (
              <Button
                key={item}
                type="button"
                variant={orientation === item ? "default" : "outline"}
                size="sm"
                onClick={() => setOrientation(item)}
              >
                {item}
              </Button>
            ))}
          </ControlGroup>
          <ControlGroup label="Variant">
            {timelineVariants.map((item) => (
              <Button
                key={item}
                type="button"
                variant={variant === item ? "default" : "outline"}
                size="sm"
                onClick={() => setVariant(item)}
              >
                {item}
              </Button>
            ))}
          </ControlGroup>
          <ControlGroup label="Item state">
            {timelineStates.map((item) => (
              <Button
                key={item}
                type="button"
                variant={state === item ? "default" : "outline"}
                size="sm"
                onClick={() => setState(item)}
              >
                {item}
              </Button>
            ))}
          </ControlGroup>
          <ControlGroup label="Direction">
            {[false, true].map((item) => (
              <Button
                key={String(item)}
                type="button"
                variant={rtl === item ? "default" : "outline"}
                size="sm"
                onClick={() => setRtl(item)}
              >
                {item ? "RTL" : "LTR"}
              </Button>
            ))}
          </ControlGroup>
          <ZoomControl value={zoom} onChange={setZoom} min={0.75} max={2} />
        </>
      }
      properties={
        <>
          <PropertySection title="Component">
            <InspectorPropertyRows
              rows={[
                ["Orientation", orientation],
                ["Variant", variant],
                ["Inspected state", state],
                ["Direction", rtl ? "RTL" : "LTR"],
              ]}
            />
          </PropertySection>
          <PropertySection title="Structure">
            <InspectorPropertyRows
              rows={[
                ["Items", String(steps.length)],
                ["Dates", orientation === "horizontal" ? "Top dates" : "Leading dates"],
                ["Marker", variant === "icon" ? "Icon marker" : "Dot marker"],
              ]}
            />
          </PropertySection>
        </>
      }
    >
      <ZoomStage
        zoom={zoom}
        baseWidth={orientation === "horizontal" ? 780 : 480}
        baseHeight={orientation === "horizontal" ? 200 : 520}
        direction={rtl ? "rtl" : "ltr"}
      >
        <div className={orientation === "horizontal" ? "w-[720px]" : "w-[420px]"}>
          <Timeline
            ariaLabel="Timeline"
            dir={rtl ? "rtl" : "ltr"}
            orientation={orientation}
            steps={steps}
            variant={variant}
          />
        </div>
      </ZoomStage>
    </ComponentInspector>
  )
}
