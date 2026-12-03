import * as React from "react"
import {
  CheckCircle as CheckCircleIcon,
  ChevronRight as ChevronRightIcon,
  GridView as GridViewIcon,
  PlayArrow as PlayArrowIcon,
  Search as SearchIcon,
  Tune as TuneIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"

import { brandThemes } from "../navigation"
import type { BrandTheme, Direction } from "../types"
import {
  categoryIcons,
  categoryOrder,
  countByCategory,
  defaultLabContext,
  scenarios,
  type LabContext,
  type LabDensity,
  type LabMode,
  type ScenarioCategory,
  type ScenarioSpec,
} from "./data"
import { LabSegment, LabSelect, ScopeFrame } from "./lab-controls"
import { ScenarioPreview } from "./scenario-preview"

type CategoryFilter = "All" | ScenarioCategory

export function NavigatorView({
  onInspect,
}: {
  onInspect: (scenarioId: string) => void
}) {
  const [search, setSearch] = React.useState("")
  const [category, setCategory] = React.useState<CategoryFilter>("All")
  const [context, setContext] = React.useState<LabContext>(defaultLabContext)
  const [running, setRunning] = React.useState(false)
  const [lastRun, setLastRun] = React.useState("All scenarios ready")

  const visibleScenarios = React.useMemo(() => {
    const query = search.trim().toLowerCase()

    return scenarios.filter((scenario) => {
      const matchesCategory = category === "All" || scenario.category === category
      const matchesQuery =
        !query ||
        [scenario.name, scenario.description, scenario.category, ...scenario.tags]
          .join(" ")
          .toLowerCase()
          .includes(query)

      return matchesCategory && matchesQuery
    })
  }, [category, search])

  const visibleGroups = categoryOrder
    .map((group) => ({
      group,
      scenarios: visibleScenarios.filter((scenario) => scenario.category === group),
    }))
    .filter((entry) => entry.scenarios.length > 0)

  function updateContext<K extends keyof LabContext>(key: K, value: LabContext[K]) {
    setContext((current) => ({ ...current, [key]: value }))
  }

  function runSweep() {
    if (running) return
    setRunning(true)
    setLastRun(`Checking ${visibleScenarios.length} scenarios…`)
    window.setTimeout(() => {
      setRunning(false)
      setLastRun(`${visibleScenarios.length} scenarios passed just now`)
    }, 900)
  }

  return (
    <div className="flex h-full min-h-0 flex-col bg-muted/35">
      <div className="shrink-0 border-b border-border bg-background px-4 py-3 xl:px-5">
        <div className="flex flex-wrap items-center gap-2.5">
          <Input
            aria-label="Search scenarios"
            className="min-w-[16rem] flex-1 [--bh-input-width:100%] xl:max-w-md"
            density="compact"
            kind="shortcut"
            leadingIcon={<SearchIcon />}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search scenarios or components"
            shortcutKeys={["Mod", "K"]}
            value={search}
          />

          <div className="hidden h-7 w-px bg-border xl:block" />

          <LabSelect
            ariaLabel="Preview theme"
            className="w-32"
            onChange={(value) => updateContext("theme", value)}
            options={brandThemes.map((theme) => ({ label: theme.label, value: theme.id }))}
            value={context.theme}
          />
          <LabSelect
            ariaLabel="Preview density"
            className="w-32"
            onChange={(value) => updateContext("density", value)}
            options={[
              { label: "Compact", value: "compact" },
              { label: "Default", value: "default" },
              { label: "Comfortable", value: "comfortable" },
            ] satisfies { label: string; value: LabDensity }[]}
            value={context.density}
          />
          <LabSegment<Direction>
            ariaLabel="Preview direction"
            onChange={(value) => updateContext("direction", value)}
            options={[
              { label: "LTR", value: "ltr" },
              { label: "RTL", value: "rtl" },
            ]}
            value={context.direction}
          />
          <LabSegment<LabMode>
            ariaLabel="Preview color mode"
            onChange={(value) => updateContext("mode", value)}
            options={[
              { label: "Light", value: "light" },
              { label: "Dark", value: "dark" },
            ]}
            value={context.mode}
          />

          <Button disabled={running || visibleScenarios.length === 0} size="md" type="button" onClick={runSweep}>
            <PlayArrowIcon className={running ? "animate-pulse" : undefined} data-icon="inline-start" />
            {running ? "Running…" : "Run visual sweep"}
          </Button>
        </div>
      </div>

      <div className="flex min-h-0 flex-1">
        <aside className="hidden w-52 shrink-0 border-e border-border bg-background px-3 py-4 lg:flex lg:flex-col">
          <div className="flex items-center justify-start gap-2 px-2">
            <p className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
              Scenarios
            </p>
            <Badge size="sm" variant="secondary">{scenarios.length}</Badge>
          </div>
          <nav aria-label="Scenario categories" className="mt-3 grid gap-1">
            <CategoryButton
              active={category === "All"}
              count={scenarios.length}
              icon={GridViewIcon}
              label="All scenarios"
              onClick={() => setCategory("All")}
            />
            {categoryOrder.map((item) => (
              <CategoryButton
                key={item}
                active={category === item}
                count={countByCategory(item)}
                icon={categoryIcons[item]}
                label={item}
                onClick={() => setCategory(item)}
              />
            ))}
          </nav>

          <div className="mt-auto rounded-lg border border-border bg-muted/45 p-3">
            <div className="flex items-start gap-2">
              <CheckCircleIcon className="mt-0.5 size-4 shrink-0 text-[var(--bh-content-success-default)]" />
              <div className="min-w-0">
                <p className="text-xs font-medium">Sweep status</p>
                <p className="mt-1 text-[10px] leading-4 text-muted-foreground">{lastRun}</p>
              </div>
            </div>
          </div>
        </aside>

        <main className="min-w-0 flex-1 overflow-auto [scrollbar-gutter:stable]">
          <div className="mx-auto max-w-[104rem] px-4 py-5 xl:px-6">
            <div className="mb-5 flex flex-wrap items-end justify-start gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <TuneIcon className="size-4 text-muted-foreground" />
                  <h2 className="text-lg font-semibold tracking-tight">
                    {category === "All" ? "Scenario navigator" : category}
                  </h2>
                </div>
                <p className="mt-1 text-xs text-muted-foreground">
                  {visibleScenarios.length} composed surfaces · {context.theme} · {context.mode} · {context.direction.toUpperCase()}
                </p>
              </div>
              {search || category !== "All" ? (
                <Button size="sm" type="button" variant="ghost" onClick={() => { setSearch(""); setCategory("All") }}>
                  Clear filters
                </Button>
              ) : null}
            </div>

            {visibleGroups.length > 0 ? (
              <div className="grid gap-8 pb-8">
                {visibleGroups.map(({ group, scenarios: groupScenarios }) => (
                  <section key={group} aria-labelledby={`test-lab-${group.toLowerCase().replace(" ", "-")}`}>
                    <div className="mb-3 flex items-center gap-2">
                      <h3 id={`test-lab-${group.toLowerCase().replace(" ", "-")}`} className="text-sm font-semibold">{group}</h3>
                      <Badge size="sm" variant="secondary">{groupScenarios.length}</Badge>
                      <span className="h-px min-w-8 flex-1 bg-border" />
                    </div>
                    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
                      {groupScenarios.map((scenario) => (
                        <ScenarioCard key={scenario.id} context={context} onInspect={onInspect} scenario={scenario} />
                      ))}
                    </div>
                  </section>
                ))}
              </div>
            ) : (
              <div className="grid min-h-80 place-items-center rounded-xl border border-dashed border-border bg-background p-8 text-center">
                <div>
                  <SearchIcon className="mx-auto size-8 text-muted-foreground" />
                  <h3 className="mt-3 text-sm font-semibold">No matching scenarios</h3>
                  <p className="mt-1 text-xs text-muted-foreground">Try another component name or reset the category.</p>
                  <Button className="mt-4" size="md" type="button" variant="outline" onClick={() => { setSearch(""); setCategory("All") }}>Reset filters</Button>
                </div>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  )
}

function CategoryButton({
  active,
  count,
  icon: Icon,
  label,
  onClick,
}: {
  active: boolean
  count: number
  icon: React.ElementType
  label: string
  onClick: () => void
}) {
  return (
    <button
      aria-current={active ? "page" : undefined}
      className={cn(
        "flex h-9 w-full min-w-0 items-center gap-2 rounded-md px-2 text-start text-xs outline-none transition-colors focus-visible:ring-[3px] focus-visible:ring-ring",
        active
          ? "bg-muted font-semibold text-foreground"
          : "text-muted-foreground hover:bg-muted/60 hover:text-foreground"
      )}
      type="button"
      onClick={onClick}
    >
      <Icon className="size-3.5 shrink-0" />
      <span className="min-w-0 flex-1 truncate">{label}</span>
      <span className="text-[10px] tabular-nums text-muted-foreground">{count}</span>
    </button>
  )
}

function ScenarioCard({
  context,
  onInspect,
  scenario,
}: {
  context: LabContext
  onInspect: (scenarioId: string) => void
  scenario: ScenarioSpec
}) {
  return (
    <article className="group min-w-0 overflow-hidden rounded-xl border border-border bg-background shadow-[var(--elevation-02)] transition-[border-color,box-shadow,transform] hover:-translate-y-0.5 hover:border-[var(--bh-border-strong)] hover:shadow-[var(--elevation-03)]">
      <div className="bg-muted/35 p-2">
        <ScopeFrame context={context} label={`${scenario.name} themed preview`}>
          <ScenarioPreview density={context.density} scenario={scenario} />
        </ScopeFrame>
      </div>
      <div className="flex min-w-0 items-center gap-3 border-t border-border px-3 py-2.5">
        <div className="min-w-0 flex-1">
          <p className="truncate text-xs font-semibold">{scenario.name}</p>
          <p className="mt-0.5 truncate text-[10px] text-muted-foreground">
            {scenario.componentCount} components · {scenario.tags.slice(0, 2).join(" + ")}
          </p>
        </div>
        <Button aria-label={`Inspect ${scenario.name}`} size="icon-sm" type="button" variant="ghost" onClick={() => onInspect(scenario.id)}>
          <ChevronRightIcon className="transition-transform group-hover:translate-x-0.5 rtl:rotate-180" />
        </Button>
      </div>
    </article>
  )
}
