import * as React from "react"

import { Button } from "@/components/ui/button"
import {
  HorizontalStepItem,
  Steps,
  VerticalStepItem,
  type StepAlignment,
  type StepDirection,
  type StepIndicator,
  type StepPosition,
} from "@/banban-components/Steps"
import {
  ComponentInspector,
  ControlGroup,
  InspectorPropertyRows,
  PropertySection,
  SectionHeader,
  ZoomControl,
  ZoomStage,
} from "../../playground/shared"
import { DemoCard } from "./shared"

const stepIndicators: StepIndicator[] = ["icon", "number"]
const stepDirections: StepDirection[] = ["horizontal", "vertical"]
const stepAlignments: Array<Exclude<StepAlignment, "middle">> = ["leading", "trailing"]
const horizontalPositions: StepPosition[] = ["top", "bottom"]

export function StepsPage() {
  return (
    <div className="grid min-w-0 grid-cols-[minmax(0,1fr)] gap-8">
      <StepsInspector />

      <section>
        <SectionHeader
          title="Steps Matrix"
          description="Grouped horizontal and vertical progress indicators, standalone step items, icon markers, number markers, and RTL layouts."
        />
        <div className="mt-5 grid gap-5">
          <DemoCard title="Grouped steps">
            <div className="grid gap-6">
              {stepIndicators.map((indicator) => (
                <div key={indicator} className="grid gap-4">
                  <div className="grid gap-2">
                    <p className="text-xs font-medium uppercase tracking-normal text-muted-foreground">
                      LTR / horizontal / {indicator}
                    </p>
                    <Steps direction="horizontal" indicator={indicator} />
                  </div>
                  <div className="grid gap-2" dir="rtl">
                    <p className="text-xs font-medium uppercase tracking-normal text-muted-foreground">
                      RTL / horizontal / {indicator}
                    </p>
                    <Steps direction="horizontal" indicator={indicator} rtl />
                  </div>
                  <div className="grid max-w-md gap-2">
                    <p className="text-xs font-medium uppercase tracking-normal text-muted-foreground">
                      LTR / vertical / {indicator}
                    </p>
                    <Steps direction="vertical" indicator={indicator} />
                  </div>
                  <div className="grid max-w-md gap-2" dir="rtl">
                    <p className="text-xs font-medium uppercase tracking-normal text-muted-foreground">
                      RTL / vertical / {indicator}
                    </p>
                    <Steps direction="vertical" indicator={indicator} rtl />
                  </div>
                </div>
              ))}
            </div>
          </DemoCard>

          <div className="grid gap-5 xl:grid-cols-2">
            <DemoCard title="Vertical step items">
              <div className="grid gap-5">
                {stepAlignments.map((alignment) => (
                  <VerticalStepItem key={alignment} alignment={alignment} indicator="icon" />
                ))}
                <VerticalStepItem alignment="leading" indicator="number" rtl />
              </div>
            </DemoCard>

            <DemoCard title="Horizontal step items">
              <div className="grid gap-5">
                {horizontalPositions.map((position) => (
                  <HorizontalStepItem
                    key={position}
                    alignment="middle"
                    indicator="icon"
                    position={position}
                  />
                ))}
                <HorizontalStepItem
                  alignment="trailing"
                  indicator="number"
                  position="top"
                  rtl
                />
              </div>
            </DemoCard>
          </div>
        </div>
      </section>
    </div>
  )
}

function StepsInspector() {
  const [direction, setDirection] = React.useState<StepDirection>("horizontal")
  const [indicator, setIndicator] = React.useState<StepIndicator>("icon")
  const [alignment, setAlignment] =
    React.useState<Exclude<StepAlignment, "middle">>("leading")
  const [rtl, setRtl] = React.useState(false)
  const [zoom, setZoom] = React.useState(1.3)

  return (
    <ComponentInspector
      id="steps-inspector"
      description="Inspect a grouped Steps component with direction, indicator style, alignment, and RTL controls."
      canvasTitle="Steps Canvas"
      canvasSummary={`${direction} / ${indicator} / ${alignment} / ${rtl ? "RTL" : "LTR"}`}
      selectedNode="Steps"
      controls={
        <>
          <ControlGroup label="Direction">
            {stepDirections.map((item) => (
              <Button
                key={item}
                type="button"
                variant={direction === item ? "default" : "outline"}
                size="sm"
                onClick={() => setDirection(item)}
              >
                {item}
              </Button>
            ))}
          </ControlGroup>
          <ControlGroup label="Indicator">
            {stepIndicators.map((item) => (
              <Button
                key={item}
                type="button"
                variant={indicator === item ? "default" : "outline"}
                size="sm"
                onClick={() => setIndicator(item)}
              >
                {item}
              </Button>
            ))}
          </ControlGroup>
          <ControlGroup label="Alignment">
            {stepAlignments.map((item) => (
              <Button
                key={item}
                type="button"
                variant={alignment === item ? "default" : "outline"}
                size="sm"
                onClick={() => setAlignment(item)}
              >
                {item}
              </Button>
            ))}
          </ControlGroup>
          <ControlGroup label="Directionality">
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
          <ZoomControl value={zoom} onChange={setZoom} min={1} max={3} />
        </>
      }
      properties={
        <>
          <PropertySection title="Component">
            <InspectorPropertyRows
              rows={[
                ["Direction", direction],
                ["Indicator", indicator],
                ["Alignment", alignment],
                ["Directionality", rtl ? "RTL" : "LTR"],
              ]}
            />
          </PropertySection>
          <PropertySection title="Structure">
            <InspectorPropertyRows
              rows={[
                ["Items", "6"],
                ["Markers", indicator === "icon" ? "Check icons" : "Numbers"],
                ["Role", "Progress indicator"],
              ]}
            />
          </PropertySection>
        </>
      }
    >
      <ZoomStage
        zoom={zoom}
        baseWidth={direction === "horizontal" ? 680 : 340}
        baseHeight={direction === "horizontal" ? 160 : 520}
        direction={rtl ? "rtl" : "ltr"}
      >
        <div className={direction === "horizontal" ? "w-[620px]" : "w-[280px]"}>
          <Steps
            alignment={alignment}
            direction={direction}
            indicator={indicator}
            rtl={rtl}
          />
        </div>
      </ZoomStage>
    </ComponentInspector>
  )
}
