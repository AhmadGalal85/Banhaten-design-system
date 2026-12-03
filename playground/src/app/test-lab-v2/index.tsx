import * as React from "react"
import {
  CenterFocusWeak as CenterFocusWeakIcon,
  GridView as GridViewIcon,
  History as HistoryIcon,
  Science as ScienceIcon,
  ViewColumn as ViewColumnIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"

import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

import { ThemeTestPage } from "../theme-test"
import { ComparisonView } from "./comparison-view"
import { InspectorView } from "./inspector-view"
import { NavigatorView } from "./navigator-view"
import type { LabView } from "./data"

const views: {
  description: string
  icon: React.ElementType
  id: LabView
  label: string
}[] = [
  {
    description: "Browse composed product scenarios",
    icon: GridViewIcon,
    id: "navigator",
    label: "1 · Navigator",
  },
  {
    description: "Inspect one scenario in depth",
    icon: CenterFocusWeakIcon,
    id: "inspector",
    label: "2 · Inspector",
  },
  {
    description: "Compare states in a review matrix",
    icon: ViewColumnIcon,
    id: "compare",
    label: "3 · Compare",
  },
  {
    description: "Open the original card wall",
    icon: HistoryIcon,
    id: "old",
    label: "Old",
  },
]

export function TestLabV2Page() {
  const [view, setView] = React.useState<LabView>("navigator")
  const [selectedScenarioId, setSelectedScenarioId] = React.useState("payout-threshold")

  function inspectScenario(scenarioId: string) {
    setSelectedScenarioId(scenarioId)
    setView("inspector")
  }

  return (
    <section
      id="test-lab-v2"
      aria-labelledby="test-lab-v2-title"
      className="flex h-[calc(100vh-3.5rem)] min-h-[44rem] min-w-0 flex-col overflow-hidden bg-background text-foreground"
    >
      <header className="shrink-0 border-b border-border bg-background px-4 py-3 xl:px-5">
        <div className="flex flex-wrap items-center justify-start gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-[var(--bh-bg-brand-subtle)] text-[var(--bh-content-brand-default)]">
              <ScienceIcon className="size-4.5" />
            </span>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h1 id="test-lab-v2-title" className="truncate text-base font-semibold tracking-tight">
                  Test Lab
                </h1>
                <Badge size="sm" variant="soft">V2</Badge>
              </div>
              <p className="mt-0.5 hidden truncate text-[11px] text-muted-foreground sm:block">
                Explore, inspect, and compare real component compositions.
              </p>
            </div>
          </div>

          <nav aria-label="Test Lab views" className="flex min-w-0 items-center gap-1 rounded-lg border border-border bg-muted/55 p-1">
            {views.map((item) => {
              const active = view === item.id
              const Icon = item.icon

              return (
                <button
                  key={item.id}
                  aria-current={active ? "page" : undefined}
                  aria-label={`${item.label}: ${item.description}`}
                  className={cn(
                    "inline-flex h-8 min-w-0 items-center gap-1.5 rounded-md px-2.5 text-xs font-medium outline-none transition-colors focus-visible:ring-[3px] focus-visible:ring-ring",
                    active
                      ? "bg-background text-foreground shadow-[var(--elevation-02)]"
                      : "text-muted-foreground hover:bg-background/70 hover:text-foreground"
                  )}
                  type="button"
                  onClick={() => setView(item.id)}
                >
                  <Icon className="size-3.5 shrink-0" />
                  <span className={cn(item.id !== "old" && "hidden sm:inline")}>{item.label}</span>
                </button>
              )
            })}
          </nav>
        </div>
      </header>

      <div className="min-h-0 flex-1">
        {view === "navigator" ? <NavigatorView onInspect={inspectScenario} /> : null}
        {view === "inspector" ? (
          <InspectorView
            onScenarioChange={setSelectedScenarioId}
            selectedScenarioId={selectedScenarioId}
          />
        ) : null}
        {view === "compare" ? (
          <ComparisonView onInspect={inspectScenario} />
        ) : null}
        {view === "old" ? (
          <div className="h-full min-h-0 overflow-hidden [&>#theme-test]:!h-full [&>#theme-test]:!min-h-0">
            <ThemeTestPage />
          </div>
        ) : null}
      </div>
    </section>
  )
}
