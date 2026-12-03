import * as React from "react"
import {
  AccessibilityNew as AccessibilityNewIcon,
  Add as AddIcon,
  CenterFocusWeak as CenterFocusWeakIcon,
  CheckCircle as CheckCircleIcon,
  ChevronRight as ChevronRightIcon,
  Computer as ComputerIcon,
  ContentCopy as ContentCopyIcon,
  CropFree as CropFreeIcon,
  DesktopWindows as DesktopWindowsIcon,
  Fullscreen as FullscreenIcon,
  Mobile as MobileIcon,
  ModeComment as ModeCommentIcon,
  Remove as RemoveIcon,
  RightPanelClose as RightPanelCloseIcon,
  RotateLeft as RotateLeftIcon,
  Search as SearchIcon,
  Splitscreen as SplitscreenIcon,
  TabletMac as TabletMacIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"
import { Circle as CircleFilledIcon } from "@nine-thirty-five/material-symbols-react/rounded/500/filled"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"

import { brandThemes, radiusModes } from "../navigation"
import type { Direction, RadiusMode } from "../types"
import {
  categoryOrder,
  defaultLabContext,
  getScenario,
  scenarios,
  visualStates,
  type LabContext,
  type LabDensity,
  type LabMode,
  type LabViewport,
  type ScenarioCategory,
  type VisualState,
} from "./data"
import { InlineCheck, LabField, LabSegment, LabSelect, ScopeFrame } from "./lab-controls"
import { ScenarioPreview } from "./scenario-preview"

type InspectorCategory = "All" | ScenarioCategory

const viewportOptions: { icon: React.ElementType; label: string; value: LabViewport }[] = [
  { icon: DesktopWindowsIcon, label: "Desktop", value: "desktop" },
  { icon: TabletMacIcon, label: "Tablet", value: "tablet" },
  { icon: MobileIcon, label: "Mobile", value: "mobile" },
]

const viewportWidths: Record<LabViewport, string> = {
  desktop: "min(100%, 60rem)",
  mobile: "min(100%, 23rem)",
  tablet: "min(100%, 43rem)",
}

export function InspectorView({
  onScenarioChange,
  selectedScenarioId,
}: {
  onScenarioChange: (scenarioId: string) => void
  selectedScenarioId: string
}) {
  const [search, setSearch] = React.useState("")
  const [category, setCategory] = React.useState<InspectorCategory>("All")
  const [context, setContext] = React.useState<LabContext>(defaultLabContext)
  const [visualState, setVisualState] = React.useState<VisualState>("default")
  const [zoom, setZoom] = React.useState(100)
  const [split, setSplit] = React.useState(false)
  const [inspectorOpen, setInspectorOpen] = React.useState(true)
  const [locale, setLocale] = React.useState("en-US")
  const [captureStatus, setCaptureStatus] = React.useState("No baseline captured in this session")
  const scenario = getScenario(selectedScenarioId)

  const filteredScenarios = scenarios.filter((item) => {
    const query = search.trim().toLowerCase()
    const matchesCategory = category === "All" || item.category === category
    const matchesQuery =
      !query ||
      [item.name, item.category, ...item.tags].join(" ").toLowerCase().includes(query)
    return matchesCategory && matchesQuery
  })

  function updateContext<K extends keyof LabContext>(key: K, value: LabContext[K]) {
    setContext((current) => ({ ...current, [key]: value }))
  }

  function captureBaseline() {
    setCaptureStatus("Capturing current configuration…")
    window.setTimeout(() => {
      setCaptureStatus(`Baseline captured for ${scenario.name} just now`)
    }, 650)
  }

  const comparisonContext: LabContext = {
    ...context,
    direction: context.direction === "ltr" ? "rtl" : "ltr",
    mode: context.mode === "light" ? "dark" : "light",
  }

  return (
    <div
      className={cn(
        "grid h-full min-h-0 bg-muted/35",
        inspectorOpen
          ? "lg:grid-cols-[13.5rem_minmax(0,1fr)_16.5rem] 2xl:grid-cols-[15rem_minmax(0,1fr)_18rem]"
          : "lg:grid-cols-[13.5rem_minmax(0,1fr)] 2xl:grid-cols-[15rem_minmax(0,1fr)]"
      )}
    >
      <aside className="hidden min-h-0 flex-col border-e border-border bg-background lg:flex">
        <div className="shrink-0 border-b border-border p-3">
          <div className="flex items-center justify-start gap-2">
            <div>
              <p className="text-xs font-semibold">Scenarios</p>
              <p className="mt-0.5 text-[10px] text-muted-foreground">Choose a composed surface</p>
            </div>
            <Badge size="sm" variant="secondary">{scenarios.length}</Badge>
          </div>
          <Input
            aria-label="Search inspector scenarios"
            className="mt-3 [--bh-input-width:100%]"
            density="compact"
            leadingIcon={<SearchIcon />}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search scenarios"
            value={search}
            variant="soft"
          />
          <div className="mt-2 flex gap-1 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {["All", ...categoryOrder].map((item) => (
              <button
                key={item}
                aria-pressed={category === item}
                className={cn(
                  "shrink-0 rounded-full border px-2 py-1 text-[9px] font-medium outline-none focus-visible:ring-[3px] focus-visible:ring-ring",
                  category === item
                    ? "border-[var(--bh-border-brand-subtle)] bg-[var(--bh-bg-brand-subtle)] text-[var(--bh-content-brand-default)]"
                    : "border-border bg-background text-muted-foreground hover:bg-muted"
                )}
                type="button"
                onClick={() => setCategory(item as InspectorCategory)}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <div className="min-h-0 flex-1 overflow-auto p-2 [scrollbar-gutter:stable]">
          <div className="grid gap-1">
            {filteredScenarios.map((item) => {
              const active = item.id === scenario.id
              const Icon = item.icon

              return (
                <button
                  key={item.id}
                  aria-current={active ? "true" : undefined}
                  className={cn(
                    "group flex min-w-0 items-center gap-2 rounded-lg border px-2 py-2 text-start outline-none transition-colors focus-visible:ring-[3px] focus-visible:ring-ring",
                    active
                      ? "border-[var(--bh-border-brand-subtle)] bg-[var(--bh-bg-brand-subtle)]"
                      : "border-transparent hover:border-border hover:bg-muted/55"
                  )}
                  type="button"
                  onClick={() => onScenarioChange(item.id)}
                >
                  <span className={cn("grid size-7 shrink-0 place-items-center rounded-md", active ? "bg-background text-[var(--bh-content-brand-default)]" : "bg-muted text-muted-foreground")}>
                    <Icon className="size-3.5" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[11px] font-medium">{item.name}</span>
                    <span className="mt-0.5 block truncate text-[9px] text-muted-foreground">{item.category} · {item.componentCount} parts</span>
                  </span>
                  <ChevronRightIcon className={cn("size-3 shrink-0 opacity-0 transition-opacity group-hover:opacity-100", active && "opacity-100")} />
                </button>
              )
            })}
          </div>
        </div>
      </aside>

      <main className="flex min-h-0 min-w-0 flex-col">
        <div className="flex shrink-0 flex-wrap items-center justify-start gap-2 border-b border-border bg-background px-3 py-2">
          <div className="flex min-w-0 items-center gap-2">
            <span className="grid size-7 shrink-0 place-items-center rounded-md bg-[var(--bh-bg-brand-subtle)] text-[var(--bh-content-brand-default)]">
              <scenario.icon className="size-3.5" />
            </span>
            <div className="min-w-0">
              <h2 className="truncate text-xs font-semibold">{scenario.name}</h2>
              <p className="hidden truncate text-[9px] text-muted-foreground sm:block">{scenario.description}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-1">
            <div aria-label="Preview viewport" className="flex items-center rounded-md border border-border bg-muted/50 p-0.5" role="group">
              {viewportOptions.map((option) => {
                const Icon = option.icon
                const active = context.viewport === option.value
                return (
                  <button
                    key={option.value}
                    aria-label={option.label}
                    aria-pressed={active}
                    className={cn("grid size-7 place-items-center rounded outline-none focus-visible:ring-[3px] focus-visible:ring-ring", active ? "bg-background text-foreground shadow-[var(--elevation-02)]" : "text-muted-foreground hover:text-foreground")}
                    type="button"
                    onClick={() => updateContext("viewport", option.value)}
                  >
                    <Icon className="size-3.5" />
                  </button>
                )
              })}
            </div>
            <div className="flex items-center rounded-md border border-border bg-background">
              <button aria-label="Zoom out" className="grid size-7 place-items-center text-muted-foreground hover:text-foreground" type="button" onClick={() => setZoom((current) => Math.max(50, current - 8))}><RemoveIcon className="size-3" /></button>
              <span className="w-10 text-center text-[9px] font-medium tabular-nums">{zoom}%</span>
              <button aria-label="Zoom in" className="grid size-7 place-items-center text-muted-foreground hover:text-foreground" type="button" onClick={() => setZoom((current) => Math.min(120, current + 8))}><AddIcon className="size-3" /></button>
            </div>
            <Button aria-label="Toggle split comparison" aria-pressed={split} size="icon-sm" type="button" variant={split ? "soft" : "ghost"} onClick={() => setSplit((current) => !current)}>
              <SplitscreenIcon />
            </Button>
            <Button aria-label="Reset preview" size="icon-sm" type="button" variant="ghost" onClick={() => { setContext(defaultLabContext); setVisualState("default"); setZoom(100); setSplit(false) }}>
              <RotateLeftIcon />
            </Button>
            <Button aria-label={inspectorOpen ? "Hide inspector" : "Show inspector"} size="icon-sm" type="button" variant={inspectorOpen ? "soft" : "ghost"} onClick={() => setInspectorOpen((current) => !current)}>
              <RightPanelCloseIcon />
            </Button>
          </div>
        </div>

        <div className="min-h-0 flex-1 overflow-auto p-4 [scrollbar-gutter:stable] xl:p-6">
          <div className={cn("mx-auto grid min-h-full place-items-center gap-4", split && "2xl:grid-cols-2")}>
            <PreviewCanvas
              context={context}
              label={`${scenario.name} primary preview`}
              scenario={scenario}
              state={visualState}
              width={viewportWidths[context.viewport]}
              zoom={zoom}
            />
            {split ? (
              <PreviewCanvas
                context={comparisonContext}
                label={`${scenario.name} comparison preview`}
                scenario={scenario}
                state={visualState}
                width={viewportWidths[context.viewport]}
                zoom={zoom}
              />
            ) : null}
          </div>
        </div>

        <div className="shrink-0 border-t border-border bg-background p-3">
          <div className="mb-2 flex items-center justify-start gap-3">
            <div>
              <p className="text-[10px] font-semibold">Interaction states</p>
              <p className="text-[9px] text-muted-foreground">Select a state to inspect in the main canvas.</p>
            </div>
            <Badge size="sm" variant="secondary">{visualState}</Badge>
          </div>
          <div className="grid grid-cols-5 gap-2">
            {visualStates.map((item) => (
              <article
                key={item.id}
                className={cn(
                  "relative min-w-0 overflow-hidden rounded-lg border bg-muted/35 p-1.5 text-start transition-[border-color,box-shadow]",
                  visualState === item.id ? "border-[var(--bh-border-brand-strong)] shadow-[var(--elevation-02)]" : "border-border hover:border-[var(--bh-border-strong)]"
                )}
              >
                <button
                  aria-label={`Inspect ${scenario.name} in ${item.label} state`}
                  aria-pressed={visualState === item.id}
                  className="absolute inset-0 z-10 rounded-lg outline-none focus-visible:ring-[3px] focus-visible:ring-ring"
                  type="button"
                  onClick={() => setVisualState(item.id)}
                />
                <div className="pointer-events-none">
                  <ScopeFrame context={context}>
                    <ScenarioPreview density={context.density} scenario={scenario} size="matrix" state={item.id} />
                  </ScopeFrame>
                </div>
                <span className="pointer-events-none mt-1.5 block truncate px-0.5 text-[9px] font-medium">{item.label}</span>
              </article>
            ))}
          </div>
        </div>
      </main>

      {inspectorOpen ? (
        <aside className="hidden min-h-0 flex-col border-s border-border bg-background lg:flex">
          <div className="flex shrink-0 items-center justify-start gap-2 border-b border-border px-3 py-2.5">
            <div className="flex items-center gap-2">
              <CenterFocusWeakIcon className="size-3.5 text-muted-foreground" />
              <p className="text-xs font-semibold">Inspector</p>
            </div>
            <Badge size="sm" variant="outline">Live</Badge>
          </div>
          <div className="min-h-0 flex-1 overflow-auto p-3 [scrollbar-gutter:stable]">
            <section className="grid gap-3" aria-labelledby="inspector-appearance">
              <h3 id="inspector-appearance" className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">Appearance</h3>
              <LabField label="Theme">
                <LabSelect
                  ariaLabel="Inspector theme"
                  onChange={(value) => updateContext("theme", value)}
                  options={brandThemes.map((theme) => ({ label: theme.label, value: theme.id }))}
                  value={context.theme}
                />
              </LabField>
              <LabField label="Color mode">
                <LabSegment<LabMode>
                  ariaLabel="Inspector color mode"
                  className="w-full [&>button]:flex-1"
                  onChange={(value) => updateContext("mode", value)}
                  options={[{ label: "Light", value: "light" }, { label: "Dark", value: "dark" }]}
                  value={context.mode}
                />
              </LabField>
              <LabField label="Density">
                <LabSelect
                  ariaLabel="Inspector density"
                  onChange={(value) => updateContext("density", value)}
                  options={[
                    { label: "Compact", value: "compact" },
                    { label: "Default", value: "default" },
                    { label: "Comfortable", value: "comfortable" },
                  ] satisfies { label: string; value: LabDensity }[]}
                  value={context.density}
                />
              </LabField>
              <LabField label="Radius">
                <LabSelect
                  ariaLabel="Inspector radius"
                  onChange={(value) => updateContext("radius", value)}
                  options={radiusModes.map((radius) => ({ label: radius.label, value: radius.id }))}
                  value={context.radius}
                />
              </LabField>
              <LabField label="Direction">
                <LabSegment<Direction>
                  ariaLabel="Inspector direction"
                  className="w-full [&>button]:flex-1"
                  onChange={(value) => updateContext("direction", value)}
                  options={[{ label: "LTR", value: "ltr" }, { label: "RTL", value: "rtl" }]}
                  value={context.direction}
                />
              </LabField>
              <LabField label="State">
                <LabSelect
                  ariaLabel="Inspector visual state"
                  onChange={setVisualState}
                  options={visualStates.map((item) => ({ label: item.label, value: item.id }))}
                  value={visualState}
                />
              </LabField>
              <LabField label="Locale">
                <LabSelect
                  ariaLabel="Inspector locale"
                  onChange={setLocale}
                  options={[
                    { label: "English · US", value: "en-US" },
                    { label: "Arabic · Egypt", value: "ar-EG" },
                    { label: "French · France", value: "fr-FR" },
                  ]}
                  value={locale}
                />
              </LabField>
            </section>

            <div className="my-4 h-px bg-border" />

            <section aria-labelledby="inspector-accessibility">
              <div className="flex items-center justify-start gap-2">
                <h3 id="inspector-accessibility" className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wide text-muted-foreground"><AccessibilityNewIcon className="size-3" />Accessibility</h3>
                <Badge size="sm" variant="soft-success">6 / 6</Badge>
              </div>
              <div className="mt-3 grid gap-2">
                <InlineCheck>Accessible names present</InlineCheck>
                <InlineCheck>Keyboard path complete</InlineCheck>
                <InlineCheck>Contrast meets AA</InlineCheck>
                <InlineCheck>Focus order is logical</InlineCheck>
              </div>
            </section>

            <div className="my-4 h-px bg-border" />

            <section aria-labelledby="inspector-baseline">
              <h3 id="inspector-baseline" className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">Baseline</h3>
              <p className="mt-2 text-[10px] leading-4 text-muted-foreground">{captureStatus}</p>
              <Button className="mt-3 w-full" size="md" type="button" onClick={captureBaseline}>
                <CropFreeIcon data-icon="inline-start" />Capture baseline
              </Button>
              <div className="mt-2 grid grid-cols-2 gap-2">
                <Button size="sm" type="button" variant="outline"><ContentCopyIcon data-icon="inline-start" />Copy link</Button>
                <Button size="sm" type="button" variant="outline"><ModeCommentIcon data-icon="inline-start" />Comment</Button>
              </div>
            </section>
          </div>
        </aside>
      ) : null}
    </div>
  )
}

function PreviewCanvas({
  context,
  label,
  scenario,
  state,
  width,
  zoom,
}: {
  context: LabContext
  label: string
  scenario: ReturnType<typeof getScenario>
  state: VisualState
  width: string
  zoom: number
}) {
  return (
    <div className="flex w-full min-w-0 flex-col items-center">
      <div className="mb-2 flex w-full max-w-4xl items-center justify-start gap-3 px-1 text-[9px] text-muted-foreground">
        <span className="flex items-center gap-1.5"><CircleFilledIcon className="size-2.5 text-[var(--bh-bg-success-default)]" />{context.mode} · {context.theme} · {context.direction.toUpperCase()}</span>
        <span className="flex items-center gap-1"><ComputerIcon className="size-3" />{context.viewport} · {zoom}%</span>
      </div>
      <div
        className="relative grid min-h-[30rem] w-full place-items-center overflow-auto rounded-xl border border-border bg-muted/70 p-6 shadow-inner [scrollbar-gutter:stable]"
        style={{ maxWidth: width }}
      >
        <div
          className={cn(
            "w-full origin-center transition-transform duration-200",
            ["payout", "preferences", "investment", "transfer", "bank", "sync", "upload", "empty", "confirmation", "billing", "usage"].includes(scenario.kind)
              ? "max-w-[32rem]"
              : "max-w-[50rem]"
          )}
          style={{ transform: `scale(${zoom / 100})` }}
        >
          <ScopeFrame context={context} label={label}>
            <ScenarioPreview density={context.density} scenario={scenario} size="canvas" state={state} />
          </ScopeFrame>
        </div>
        <Button aria-label="Open preview fullscreen" className="absolute end-2 top-2" size="icon-sm" type="button" variant="white"><FullscreenIcon /></Button>
      </div>
    </div>
  )
}
