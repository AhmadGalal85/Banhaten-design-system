import * as React from "react"
import {
  ArrowForward as ArrowForwardIcon,
  CenterFocusWeak as CenterFocusWeakIcon,
  CheckCircle as CheckCircleIcon,
  ChevronRight as ChevronRightIcon,
  Close as CloseIcon,
  DesktopWindows as DesktopWindowsIcon,
  FilterAlt as FilterAltIcon,
  Flag as FlagIcon,
  Mobile as MobileIcon,
  ModeComment as ModeCommentIcon,
  PlayArrow as PlayArrowIcon,
  RotateLeft as RotateLeftIcon,
  TabletMac as TabletMacIcon,
  ViewColumn as ViewColumnIcon,
  Visibility as VisibilityIcon,
  Warning as WarningIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Toggle } from "@/components/ui/toggle"
import { cn } from "@/lib/utils"

import { brandThemes } from "../navigation"
import type { Direction } from "../types"
import {
  defaultLabContext,
  getScenario,
  scenarios,
  type LabContext,
  type LabMode,
  type LabViewport,
  type ScenarioSpec,
  type VisualState,
} from "./data"
import { LabSegment, LabSelect, ScopeFrame } from "./lab-controls"
import { ScenarioPreview } from "./scenario-preview"

type SuiteId = "core" | "forms" | "navigation" | "financial"
type SelectedCell = { scenarioId: string; state: VisualState }

type ComparisonIssue = {
  detail: string
  severity: "warning" | "error"
  title: string
}

const comparisonStates: { id: VisualState; label: string; detail: string }[] = [
  { id: "default", label: "Default", detail: "Resting state" },
  { id: "focus", label: "Focus", detail: "Keyboard focus" },
  { id: "error", label: "Error", detail: "Validation state" },
  { id: "disabled", label: "Disabled", detail: "Unavailable state" },
]

const suiteScenarioIds: Record<SuiteId, string[]> = {
  core: [
    "payout-threshold",
    "contribution-history",
    "account-preferences",
    "file-upload",
    "workspace-sidebar",
    "holdings-table",
  ],
  financial: [
    "payout-threshold",
    "contribution-history",
    "recent-transactions",
    "portfolio-allocation",
    "billing-summary",
    "holdings-table",
  ],
  forms: [
    "payout-threshold",
    "account-preferences",
    "investment-order",
    "transfer-funds",
    "connect-bank",
    "file-upload",
  ],
  navigation: [
    "workspace-sidebar",
    "command-palette",
    "filter-toolbar",
    "account-tabs",
    "activity-feed",
  ],
}

const issues = new Map<string, ComparisonIssue>([
  [
    "payout-threshold:error",
    {
      detail: "The helper message adds 16 px of height at tablet width, moving the primary action below the baseline.",
      severity: "error",
      title: "Validation copy changed the layout",
    },
  ],
  [
    "account-preferences:focus",
    {
      detail: "The focus ring is 1 px wider than the approved baseline after the latest token update.",
      severity: "warning",
      title: "Focus ring thickness differs",
    },
  ],
  [
    "file-upload:disabled",
    {
      detail: "Disabled supporting text falls below the minimum contrast threshold in the current theme.",
      severity: "error",
      title: "Disabled contrast needs review",
    },
  ],
  [
    "workspace-sidebar:focus",
    {
      detail: "The selected row shifts horizontally by 2 px when keyboard focus is visible.",
      severity: "warning",
      title: "Focused navigation row shifts",
    },
  ],
  [
    "holdings-table:error",
    {
      detail: "The error badge wraps in Arabic at mobile width, increasing the row height.",
      severity: "warning",
      title: "Localized badge wraps",
    },
  ],
])

export function ComparisonView({
  onInspect,
}: {
  onInspect: (scenarioId: string) => void
}) {
  const [suite, setSuite] = React.useState<SuiteId>("core")
  const [context, setContext] = React.useState<LabContext>(defaultLabContext)
  const [issuesOnly, setIssuesOnly] = React.useState(false)
  const [running, setRunning] = React.useState(false)
  const [lastRun, setLastRun] = React.useState("Baseline run · 4 minutes ago")
  const [selected, setSelected] = React.useState<SelectedCell>({
    scenarioId: "payout-threshold",
    state: "error",
  })
  const [reviewOpen, setReviewOpen] = React.useState(true)

  const suiteScenarios = suiteScenarioIds[suite]
    .map(getScenario)
    .filter((scenario, index, array) => array.findIndex((item) => item.id === scenario.id) === index)
  const visibleScenarios = issuesOnly
    ? suiteScenarios.filter((scenario) =>
        comparisonStates.some((state) => issues.has(issueKey(scenario.id, state.id)))
      )
    : suiteScenarios
  const suiteIssueCount = suiteScenarios.reduce(
    (count, scenario) =>
      count + comparisonStates.filter((state) => issues.has(issueKey(scenario.id, state.id))).length,
    0
  )
  const selectedScenario = getScenario(selected.scenarioId)
  const selectedIssue = issues.get(issueKey(selected.scenarioId, selected.state))

  React.useEffect(() => {
    if (suiteScenarioIds[suite].includes(selected.scenarioId)) return

    setSelected({
      scenarioId: suiteScenarioIds[suite][0],
      state: "default",
    })
  }, [selected.scenarioId, suite])

  function updateContext<K extends keyof LabContext>(key: K, value: LabContext[K]) {
    setContext((current) => ({ ...current, [key]: value }))
  }

  function runSuite() {
    if (running) return
    setRunning(true)
    setLastRun(`Running ${suiteScenarios.length * comparisonStates.length} captures…`)
    window.setTimeout(() => {
      setRunning(false)
      setLastRun(`${suiteScenarios.length * comparisonStates.length - suiteIssueCount} passed · ${suiteIssueCount} flagged · just now`)
    }, 950)
  }

  function selectCell(scenarioId: string, state: VisualState) {
    setSelected({ scenarioId, state })
    setReviewOpen(true)
  }

  return (
    <div className="flex h-full min-h-0 flex-col bg-muted/35">
      <div className="shrink-0 border-b border-border bg-background px-4 py-3">
        <div className="flex flex-wrap items-center gap-2.5">
          <div className="min-w-[12rem]">
            <div className="flex items-center gap-2">
              <ViewColumnIcon className="size-4 text-muted-foreground" />
              <h2 className="text-sm font-semibold">State comparison board</h2>
              <Badge size="sm" variant={suiteIssueCount > 0 ? "soft-warning" : "soft-success"}>{suiteIssueCount} flagged</Badge>
            </div>
            <p className="mt-1 text-[10px] text-muted-foreground">{lastRun}</p>
          </div>

          <LabSelect<SuiteId>
            ariaLabel="Comparison suite"
            className="w-36"
            onChange={setSuite}
            options={[
              { label: "Core flows", value: "core" },
              { label: "Forms", value: "forms" },
              { label: "Navigation", value: "navigation" },
              { label: "Financial", value: "financial" },
            ]}
            value={suite}
          />
          <LabSelect
            ariaLabel="Comparison theme"
            className="w-28"
            onChange={(value) => updateContext("theme", value)}
            options={brandThemes.map((theme) => ({ label: theme.label, value: theme.id }))}
            value={context.theme}
          />
          <LabSelect<LabViewport>
            ariaLabel="Comparison viewport"
            className="w-32"
            onChange={(value) => updateContext("viewport", value)}
            options={[
              { label: "Desktop", value: "desktop" },
              { label: "Tablet", value: "tablet" },
              { label: "Mobile", value: "mobile" },
            ]}
            value={context.viewport}
          />
          <LabSegment<Direction>
            ariaLabel="Comparison direction"
            onChange={(value) => updateContext("direction", value)}
            options={[{ label: "LTR", value: "ltr" }, { label: "RTL", value: "rtl" }]}
            value={context.direction}
          />
          <LabSegment<LabMode>
            ariaLabel="Comparison color mode"
            onChange={(value) => updateContext("mode", value)}
            options={[{ label: "Light", value: "light" }, { label: "Dark", value: "dark" }]}
            value={context.mode}
          />
          <label className="flex h-8 items-center gap-2 rounded-md border border-border bg-background px-2 text-[10px] font-medium text-muted-foreground">
            <Toggle aria-label="Show issues only" checked={issuesOnly} onCheckedChange={setIssuesOnly} size="sm" />
            Issues only
          </label>
          <Button disabled={running} size="md" type="button" onClick={runSuite}>
            <PlayArrowIcon className={running ? "animate-pulse" : undefined} data-icon="inline-start" />
            {running ? "Running…" : "Run suite"}
          </Button>
        </div>
      </div>

      <div className="min-h-0 flex-1 overflow-auto [scrollbar-gutter:stable]">
        <div className="min-w-[70rem] px-4 py-4">
          <div className="sticky top-0 z-20 grid grid-cols-[11rem_repeat(4,minmax(13rem,1fr))] overflow-hidden rounded-t-xl border border-border bg-muted/95 backdrop-blur-sm">
            <div className="flex items-center gap-2 px-3 text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">
              <FilterAltIcon className="size-3" />Scenario
            </div>
            {comparisonStates.map((state) => (
              <div key={state.id} className="border-s border-border bg-background px-3 py-2">
                <div className="flex items-center justify-start gap-2">
                  <p className="text-[11px] font-semibold">{state.label}</p>
                  {state.id === "focus" ? <CenterFocusWeakIcon className="size-3 text-muted-foreground" /> : null}
                  {state.id === "error" ? <WarningIcon className="size-3 text-[var(--bh-content-warning-default)]" /> : null}
                  {state.id === "disabled" ? <VisibilityIcon className="size-3 text-muted-foreground" /> : null}
                  {state.id === "default" ? <CheckCircleIcon className="size-3 text-[var(--bh-content-success-default)]" /> : null}
                </div>
                <p className="mt-0.5 text-[9px] text-muted-foreground">{state.detail}</p>
              </div>
            ))}
          </div>

          <div className="grid gap-0 pb-4">
            {visibleScenarios.length > 0 ? (
              visibleScenarios.map((scenario) => (
                <ComparisonRow
                  key={scenario.id}
                  context={context}
                  onSelect={selectCell}
                  scenario={scenario}
                  selected={selected}
                />
              ))
            ) : (
              <div className="grid min-h-52 place-items-center rounded-xl border border-dashed border-border bg-background p-8 text-center">
                <div>
                  <CheckCircleIcon className="mx-auto size-7 text-[var(--bh-content-success-default)]" />
                  <h3 className="mt-3 text-sm font-semibold">No flagged cells in this suite</h3>
                  <p className="mt-1 text-xs text-muted-foreground">Turn off “Issues only” to review every state.</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {reviewOpen ? (
        <ReviewDrawer
          issue={selectedIssue}
          onClose={() => setReviewOpen(false)}
          onInspect={() => onInspect(selectedScenario.id)}
          scenario={selectedScenario}
          state={selected.state}
        />
      ) : (
        <button className="flex h-9 shrink-0 items-center justify-start gap-[var(--bh-space-md-8)] border-t border-border bg-background px-4 text-[10px] font-medium hover:bg-muted" type="button" onClick={() => setReviewOpen(true)}>
          <span>Review drawer hidden</span>
          <ChevronRightIcon className="size-3 -rotate-90" />
        </button>
      )}
    </div>
  )
}

function ComparisonRow({
  context,
  onSelect,
  scenario,
  selected,
}: {
  context: LabContext
  onSelect: (scenarioId: string, state: VisualState) => void
  scenario: ScenarioSpec
  selected: SelectedCell
}) {
  const Icon = scenario.icon

  return (
    <div className="grid grid-cols-[11rem_repeat(4,minmax(13rem,1fr))] gap-0">
      <div className="sticky start-0 z-10 flex min-w-0 flex-col justify-between border-x border-b border-border bg-background p-3">
        <div>
          <span className="grid size-7 place-items-center rounded-md bg-[var(--bh-bg-brand-subtle)] text-[var(--bh-content-brand-default)]"><Icon className="size-3.5" /></span>
          <p className="mt-2 truncate text-[11px] font-semibold">{scenario.name}</p>
          <p className="mt-0.5 line-clamp-2 text-[9px] leading-3.5 text-muted-foreground">{scenario.description}</p>
        </div>
        <div className="mt-2 flex items-center justify-start gap-2">
          <Badge size="sm" variant="secondary">{scenario.category}</Badge>
          <span className="text-[9px] text-muted-foreground">{scenario.componentCount} parts</span>
        </div>
      </div>
      {comparisonStates.map((state) => {
        const selectedCell = selected.scenarioId === scenario.id && selected.state === state.id
        const issue = issues.get(issueKey(scenario.id, state.id))

        return (
          <article
            key={state.id}
            className={cn(
              "relative min-w-0 overflow-hidden border-e border-b border-border bg-background p-2 transition-[background-color,box-shadow]",
              selectedCell && "z-[1] bg-[var(--bh-bg-brand-subtle)] shadow-[inset_0_0_0_2px_var(--bh-border-brand-strong)]",
              issue?.severity === "error" && !selectedCell && "bg-[var(--bh-bg-danger-subtle)]",
              issue?.severity === "warning" && !selectedCell && "bg-[var(--bh-bg-warning-subtle)]"
            )}
          >
            <button
              aria-label={`Review ${scenario.name} in ${state.label} state${issue ? `, ${issue.title}` : ""}`}
              className="absolute inset-0 z-10 outline-none focus-visible:ring-[3px] focus-visible:ring-inset focus-visible:ring-ring"
              type="button"
              onClick={() => onSelect(scenario.id, state.id)}
            />
            <div className="pointer-events-none">
              <ScopeFrame context={context}>
                <ScenarioPreview density={context.density} scenario={scenario} size="matrix" state={state.id} />
              </ScopeFrame>
            </div>
            <div className="mt-1.5 flex items-center justify-start gap-2 px-0.5">
              <span className="text-[8px] text-muted-foreground">{context.viewport} · {context.direction.toUpperCase()}</span>
              {issue ? (
                <Badge size="sm" variant={issue.severity === "error" ? "soft-destructive" : "soft-warning"}>
                  <FlagIcon data-icon="inline-start" />1 diff
                </Badge>
              ) : (
                <span className="inline-flex items-center gap-1 text-[8px] font-medium text-[var(--bh-content-success-default)]"><CheckCircleIcon className="size-2.5" />Matched</span>
              )}
            </div>
          </article>
        )
      })}
    </div>
  )
}

function ReviewDrawer({
  issue,
  onClose,
  onInspect,
  scenario,
  state,
}: {
  issue?: ComparisonIssue
  onClose: () => void
  onInspect: () => void
  scenario: ScenarioSpec
  state: VisualState
}) {
  const [resolved, setResolved] = React.useState(false)

  React.useEffect(() => {
    setResolved(false)
  }, [scenario.id, state])

  return (
    <div className="shrink-0 border-t border-border bg-background px-4 py-3 shadow-[0_-8px_24px_rgba(0,0,0,0.04)]">
      <div className="flex min-w-0 flex-wrap items-start gap-4">
        <div className="flex min-w-[12rem] flex-1 items-start gap-3">
          <span className={cn("grid size-9 shrink-0 place-items-center rounded-lg", issue ? (issue.severity === "error" ? "bg-[var(--bh-bg-danger-subtle)] text-[var(--bh-content-danger-default)]" : "bg-[var(--bh-bg-warning-subtle)] text-[var(--bh-content-warning-default)]") : "bg-[var(--bh-bg-success-subtle)] text-[var(--bh-content-success-default)]")}>
            {issue ? <WarningIcon className="size-4" /> : <CheckCircleIcon className="size-4" />}
          </span>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <p className="text-xs font-semibold">{resolved ? "Marked as resolved" : issue?.title ?? "No visual difference detected"}</p>
              <Badge size="sm" variant="secondary">{scenario.name}</Badge>
              <Badge size="sm" variant="outline">{state}</Badge>
            </div>
            <p className="mt-1 max-w-3xl text-[10px] leading-4 text-muted-foreground">
              {resolved
                ? "This result remains in the run history and will be checked again next time."
                : issue?.detail ?? "The current capture matches its approved baseline within the configured tolerance."}
            </p>
            <div className="mt-2 flex flex-wrap items-center gap-3 text-[9px] text-muted-foreground">
              <span className="flex items-center gap-1"><DesktopWindowsIcon className="size-3" />1440 × 900</span>
              <span>Pixel delta {issue ? (issue.severity === "error" ? "2.8%" : "0.9%") : "0.0%"}</span>
              <span>Threshold 0.5%</span>
            </div>
          </div>
        </div>
        <div className="flex shrink-0 flex-wrap items-center gap-2">
          <Button size="md" type="button" variant="outline"><ModeCommentIcon data-icon="inline-start" />Comment</Button>
          <Button size="md" type="button" variant="outline" onClick={onInspect}>Open inspector<ArrowForwardIcon data-icon="inline-end" /></Button>
          {issue && !resolved ? <Button size="md" type="button" onClick={() => setResolved(true)}><CheckCircleIcon data-icon="inline-start" />Resolve diff</Button> : null}
          <Button aria-label="Close review drawer" size="icon-md" type="button" variant="ghost" onClick={onClose}><CloseIcon /></Button>
        </div>
      </div>
    </div>
  )
}

function issueKey(scenarioId: string, state: VisualState) {
  return `${scenarioId}:${state}`
}
