import * as React from "react"

import { Button } from "@/components/ui/button"
import {
  CommandBar,
  type CommandBarBreakpoint,
  type CommandBarType,
} from "@/banban-components/CommandBar"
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

const commandTypes: CommandBarType[] = ["default", "recent", "results", "no-result"]
const commandBreakpoints: CommandBarBreakpoint[] = ["desktop", "mobile"]

const commandStates: Array<{
  breakpoint: CommandBarBreakpoint
  rtl: boolean
  type: CommandBarType
}> = [
  { type: "default", breakpoint: "desktop", rtl: false },
  { type: "recent", breakpoint: "desktop", rtl: false },
  { type: "recent", breakpoint: "desktop", rtl: true },
  { type: "results", breakpoint: "desktop", rtl: false },
  { type: "no-result", breakpoint: "desktop", rtl: false },
  { type: "default", breakpoint: "mobile", rtl: false },
  { type: "results", breakpoint: "mobile", rtl: true },
  { type: "no-result", breakpoint: "mobile", rtl: true },
]

export function CommandBarPage() {
  return (
    <div className="grid min-w-0 grid-cols-[minmax(0,1fr)] gap-8">
      <CommandBarInspector />

      <section>
        <SectionHeader
          title="Command Bar Matrix"
          description="Default, recent, results, and empty command-palette states across desktop, mobile, LTR, and RTL."
        />
        <div className="mt-5 grid gap-5 xl:grid-cols-2">
          {commandStates.map((state) => (
            <DemoCard
              key={`${state.type}-${state.breakpoint}-${state.rtl}`}
              title={`${state.type} / ${state.breakpoint}${state.rtl ? " / RTL" : ""}`}
            >
              <div className="overflow-auto rounded-md bg-background p-4">
                <CommandBar
                  breakpoint={state.breakpoint}
                  dir={state.rtl ? "rtl" : "ltr"}
                  type={state.type}
                />
              </div>
            </DemoCard>
          ))}
        </div>
      </section>
    </div>
  )
}

function CommandBarInspector() {
  const [type, setType] = React.useState<CommandBarType>("recent")
  const [breakpoint, setBreakpoint] =
    React.useState<CommandBarBreakpoint>("desktop")
  const [rtl, setRtl] = React.useState(false)
  const [zoom, setZoom] = React.useState(1)

  return (
    <ComponentInspector
      id="command-bar-inspector"
      description="Inspect one Command Bar state with type, breakpoint, and direction controls."
      canvasTitle="Command Bar Canvas"
      canvasSummary={`${type} / ${breakpoint} / ${rtl ? "RTL" : "LTR"}`}
      selectedNode="Command Bar"
      controls={
        <>
          <ControlGroup label="Type">
            {commandTypes.map((item) => (
              <Button
                key={item}
                type="button"
                variant={type === item ? "default" : "outline"}
                size="sm"
                onClick={() => setType(item)}
              >
                {item}
              </Button>
            ))}
          </ControlGroup>
          <ControlGroup label="Breakpoint">
            {commandBreakpoints.map((item) => (
              <Button
                key={item}
                type="button"
                variant={breakpoint === item ? "default" : "outline"}
                size="sm"
                onClick={() => setBreakpoint(item)}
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
                ["Type", type],
                ["Breakpoint", breakpoint],
                ["Direction", rtl ? "RTL" : "LTR"],
                ["Search", type === "default" || type === "recent" ? "Empty" : "Filled"],
              ]}
            />
          </PropertySection>
          <PropertySection title="Structure">
            <InspectorPropertyRows
              rows={[
                ["Panel", type === "default" ? "Hidden" : "Shown"],
                ["Footer", breakpoint === "desktop" && (type === "recent" || type === "results") ? "Shown" : "Hidden"],
                ["Results", type === "no-result" ? "Empty state" : type],
              ]}
            />
          </PropertySection>
        </>
      }
    >
      <ZoomStage
        zoom={zoom}
        baseWidth={breakpoint === "mobile" ? 390 : 680}
        baseHeight={type === "default" ? 120 : 520}
        direction={rtl ? "rtl" : "ltr"}
      >
        <div className={breakpoint === "mobile" ? "w-[360px]" : "w-[620px]"}>
          <CommandBar breakpoint={breakpoint} dir={rtl ? "rtl" : "ltr"} type={type} />
        </div>
      </ZoomStage>
    </ComponentInspector>
  )
}
