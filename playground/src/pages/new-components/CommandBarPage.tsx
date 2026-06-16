import * as React from "react"

import { Button } from "@/components/ui/button"
import {
  CommandBar,
  type CommandBarBreakpoint,
  type CommandBarType,
} from "@/banban-components/CommandBar"
import {
  PropertySection,
  SectionHeader,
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
