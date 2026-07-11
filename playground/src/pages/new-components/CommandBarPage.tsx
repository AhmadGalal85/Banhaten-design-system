import {
  CommandBar,
  type CommandBarBreakpoint,
  type CommandBarType,
} from "@/banban-components/CommandBar"
import { AddToolPickerExample } from "../../../../registry/examples/expanded/command-bar-demo"
import { SectionHeader } from "../../playground/shared"
import { DemoCard } from "./shared"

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

export default function CommandBarPage() {
  return (
    <div className="grid min-w-0 grid-cols-[minmax(0,1fr)] gap-[var(--bh-space-6xl-32)]">
      <section className="border-t border-[var(--bh-border-subtle)] pt-[var(--bh-space-5xl-24)]">
        <SectionHeader
          title="Command Examples"
          description="Product command surfaces composed from existing Banhaten components and semantic tokens."
        />
        <div className="mt-[var(--bh-space-3xl-16)] overflow-auto rounded-[var(--bh-radius-lg-8)] bg-[var(--bh-bg-default)] p-[var(--bh-space-xl-12)]">
          <AddToolPickerExample />
        </div>
      </section>

      <section>
        <SectionHeader
          title="Command Bar Matrix"
          description="Default, recent, results, and empty command-palette states across desktop, mobile, LTR, and RTL."
        />
        <div className="mt-[var(--bh-space-3xl-16)] grid gap-[var(--bh-space-3xl-16)] xl:grid-cols-2">
          {commandStates.map((state) => (
            <DemoCard
              key={`${state.type}-${state.breakpoint}-${state.rtl}`}
              title={`${state.type} / ${state.breakpoint}${state.rtl ? " / RTL" : ""}`}
            >
              <div className="overflow-auto rounded-md bg-background p-4">
                <CommandBar
                  breakpoint={state.breakpoint}
                  defaultValue={
                    state.type === "results" || state.type === "no-result"
                      ? state.rtl
                        ? "نص البحث"
                        : "Search text"
                      : undefined
                  }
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
