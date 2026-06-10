import * as React from "react"

import { Button } from "@/components/ui/button"
import {
  OnboardingStepListItem,
  type OnboardingStepState,
} from "@/banban-components/OnboardingStepListItem"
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

const onboardingStates: OnboardingStepState[] = ["finished", "active", "inactive"]

export function OnboardingStepPage() {
  return (
    <div className="grid min-w-0 grid-cols-[minmax(0,1fr)] gap-8">
      <OnboardingStepInspector />

      <section>
        <SectionHeader
          title="Onboarding Step Matrix"
          description="Finished, active, and inactive onboarding rows in LTR and RTL direction modes."
        />
        <div className="mt-5 grid gap-5 md:grid-cols-2">
          {[false, true].map((rtl) => (
            <DemoCard key={String(rtl)} title={rtl ? "RTL" : "LTR"}>
              <div className="grid max-w-sm gap-4">
                {onboardingStates.map((state) => (
                  <OnboardingStepListItem
                    key={state}
                    dir={rtl ? "rtl" : "ltr"}
                    label={rtl ? "\u062e\u0637\u0648\u0629" : state}
                    state={state}
                  />
                ))}
              </div>
            </DemoCard>
          ))}
        </div>
      </section>
    </div>
  )
}

function OnboardingStepInspector() {
  const [state, setState] = React.useState<OnboardingStepState>("finished")
  const [rtl, setRtl] = React.useState(false)
  const [showLeadingLine, setShowLeadingLine] = React.useState(true)
  const [showTrailingLine, setShowTrailingLine] = React.useState(true)
  const [zoom, setZoom] = React.useState(2)

  return (
    <ComponentInspector
      id="onboarding-step-inspector"
      description="Inspect one onboarding step item with completion state, direction, and connector line controls."
      canvasTitle="Onboarding Step Canvas"
      canvasSummary={`${state} / ${rtl ? "RTL" : "LTR"} / ${showLeadingLine ? "leading line" : "no leading line"} / ${showTrailingLine ? "trailing line" : "no trailing line"}`}
      selectedNode="Onboarding Step List Item"
      controls={
        <>
          <ControlGroup label="State">
            {onboardingStates.map((item) => (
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
          <ControlGroup label="Lines">
            <Button
              type="button"
              variant={showLeadingLine ? "default" : "outline"}
              size="sm"
              onClick={() => setShowLeadingLine((value) => !value)}
            >
              Leading
            </Button>
            <Button
              type="button"
              variant={showTrailingLine ? "default" : "outline"}
              size="sm"
              onClick={() => setShowTrailingLine((value) => !value)}
            >
              Trailing
            </Button>
          </ControlGroup>
          <ZoomControl value={zoom} onChange={setZoom} min={1} max={4} />
        </>
      }
      properties={
        <>
          <PropertySection title="Component">
            <InspectorPropertyRows
              rows={[
                ["State", state],
                ["Direction", rtl ? "RTL" : "LTR"],
                ["Leading line", showLeadingLine ? "Shown" : "Hidden"],
                ["Trailing line", showTrailingLine ? "Shown" : "Hidden"],
              ]}
            />
          </PropertySection>
          <PropertySection title="Structure">
            <InspectorPropertyRows
              rows={[
                ["Marker", state === "finished" ? "Check circle" : "Line marker"],
                ["Label", rtl ? "RTL label" : "Label"],
              ]}
            />
          </PropertySection>
        </>
      }
    >
      <ZoomStage zoom={zoom} baseWidth={280} baseHeight={88} direction={rtl ? "rtl" : "ltr"}>
        <OnboardingStepListItem
          dir={rtl ? "rtl" : "ltr"}
          label={rtl ? "\u062a\u0633\u0645\u064a\u0629" : "Label"}
          showLeadingLine={showLeadingLine}
          showTrailingLine={showTrailingLine}
          state={state}
        />
      </ZoomStage>
    </ComponentInspector>
  )
}
