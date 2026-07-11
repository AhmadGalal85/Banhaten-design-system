import * as React from "react"

import { Button } from "@/components/ui/button"
import {
  HorizontalStepItem,
  Steps,
  VerticalStepItem,
  type StepAlignment,
  type StepDirection,
  type StepIndicator,
  type StepItem,
  type StepPosition,
} from "@/banban-components/Steps"
import {
  PropertySection,
  SectionHeader,
} from "../../playground/shared"
import { DemoCard } from "./shared"

const stepIndicators: StepIndicator[] = ["icon", "number"]
const stepDirections: StepDirection[] = ["horizontal", "vertical"]
const stepAlignments: Array<Exclude<StepAlignment, "middle">> = ["leading", "trailing"]
const horizontalPositions: StepPosition[] = ["top", "bottom"]

function getStepItems(rtl: boolean): StepItem[] {
  return Array.from({ length: 6 }, (_, index) => ({
    actions: (
      <>
        <Button size="sm" type="button" variant="default">
          {rtl ? "\u0627\u0646\u0642\u0631 \u0647\u0646\u0627" : "Button"}
        </Button>
        <Button size="sm" type="button" variant="secondary">
          {rtl ? "\u0627\u0646\u0642\u0631 \u0647\u0646\u0627" : "Button"}
        </Button>
      </>
    ),
    caption: rtl ? "\u062a\u0633\u0645\u064a\u0629" : "Caption",
    label: rtl ? "\u0645\u0644\u0635\u0642" : "Label",
    number: index + 1,
    slotContent: (
      <div className="ds-step-slot">
        {rtl ? "\u0645\u062d\u062a\u0648\u0649" : "Slot content"}
      </div>
    ),
    supportText: rtl ? "\u062f\u0639\u0645" : "Support",
  }))
}

export default function StepsPage() {
  return (
    <div className="grid min-w-0 grid-cols-[minmax(0,1fr)] gap-8">
      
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
                    <Steps direction="horizontal" indicator={indicator} items={getStepItems(false)} />
                  </div>
                  <div className="grid gap-2" dir="rtl">
                    <p className="text-xs font-medium uppercase tracking-normal text-muted-foreground">
                      RTL / horizontal / {indicator}
                    </p>
                    <Steps direction="horizontal" dir="rtl" indicator={indicator} items={getStepItems(true)} />
                  </div>
                  <div className="grid max-w-md gap-2">
                    <p className="text-xs font-medium uppercase tracking-normal text-muted-foreground">
                      LTR / vertical / {indicator}
                    </p>
                    <Steps direction="vertical" indicator={indicator} items={getStepItems(false)} />
                  </div>
                  <div className="grid max-w-md gap-2" dir="rtl">
                    <p className="text-xs font-medium uppercase tracking-normal text-muted-foreground">
                      RTL / vertical / {indicator}
                    </p>
                    <Steps direction="vertical" dir="rtl" indicator={indicator} items={getStepItems(true)} />
                  </div>
                </div>
              ))}
            </div>
          </DemoCard>

          <div className="grid gap-5 xl:grid-cols-2">
            <DemoCard title="Vertical step items">
              <div className="grid gap-5">
                {stepAlignments.map((alignment) => (
                  <VerticalStepItem
                    {...getStepItems(false)[0]}
                    key={alignment}
                    alignment={alignment}
                    indicator="icon"
                  />
                ))}
                <VerticalStepItem {...getStepItems(true)[0]} alignment="leading" dir="rtl" indicator="number" />
              </div>
            </DemoCard>

            <DemoCard title="Horizontal step items">
              <div className="grid gap-5">
                {horizontalPositions.map((position) => (
                  <HorizontalStepItem
                    {...getStepItems(false)[0]}
                    key={position}
                    alignment="middle"
                    indicator="icon"
                    position={position}
                  />
                ))}
                <HorizontalStepItem
                  {...getStepItems(true)[0]}
                  alignment="trailing"
                  dir="rtl"
                  indicator="number"
                  position="top"
                />
              </div>
            </DemoCard>
          </div>
        </div>
      </section>
    </div>
  )
}
