import * as React from "react"

import { Button } from "@/components/ui/button"
import { ComponentPageHeader, SectionHeader } from "../playground/shared"
import {
  buildContrastAudit,
  type ContrastAuditResult,
} from "./color-contrast-audit"

type StatusFilter = "all" | "fail" | "pass"
const pageSize = 24

export function ColorContrastPage() {
  const audit = React.useMemo(() => buildContrastAudit(), [])
  const [component, setComponent] = React.useState("all")
  const [mode, setMode] = React.useState("all")
  const [page, setPage] = React.useState(1)
  const [query, setQuery] = React.useState("")
  const [status, setStatus] = React.useState<StatusFilter>("all")
  const [theme, setTheme] = React.useState("all")

  const failing = audit.filter((result) => result.ratio < result.threshold)
  const passing = audit.length - failing.length
  const components = unique(audit.map((result) => result.component))
  const themes = unique(audit.map((result) => result.theme))
  const modes = unique(audit.map((result) => result.mode))
  const filtered = audit.filter((result) => {
    const normalizedQuery = query.trim().toLowerCase()
    const matchesQuery =
      !normalizedQuery ||
      [
        result.name,
        result.component,
        result.state,
        result.theme,
        result.mode,
        result.foregroundToken,
        result.backgroundToken,
      ]
        .join(" ")
        .toLowerCase()
        .includes(normalizedQuery)

    return (
      matchesQuery &&
      (component === "all" || result.component === component) &&
      (mode === "all" || result.mode === mode) &&
      (theme === "all" || result.theme === theme) &&
      (status === "all" ||
        (status === "fail" && result.ratio < result.threshold) ||
        (status === "pass" && result.ratio >= result.threshold))
    )
  })
  const pageCount = Math.max(1, Math.ceil(filtered.length / pageSize))
  const visibleResults = filtered.slice((page - 1) * pageSize, page * pageSize)
  const firstVisibleResult = filtered.length === 0 ? 0 : (page - 1) * pageSize + 1
  const lastVisibleResult = Math.min(page * pageSize, filtered.length)

  React.useEffect(() => {
    setPage(1)
  }, [component, mode, query, status, theme])

  return (
    <div className="space-y-[var(--bh-space-8xl-48)]">
      <ComponentPageHeader
        title="Color Contrast"
        description="A complete generated regression audit of Banhaten text, component-state, badge, alert, social-button, and focus-indicator color pairs across every theme and light/dark mode."
      />

      <section className="space-y-[var(--bh-space-3xl-16)]" aria-labelledby="contrast-summary">
        <SectionHeader
          id="contrast-summary"
          title="Audit summary"
          description="Scores use the WCAG 2.x sRGB contrast formula. Normal text is checked at 4.5:1 and non-text state and focus indicators at 3:1; translucent colors are composited before scoring."
        />
        <div className="grid gap-[var(--bh-space-xl-12)] sm:grid-cols-2 lg:grid-cols-4">
          <SummaryCard label="Scenarios checked" value={audit.length} />
          <SummaryCard label="Needs attention" value={failing.length} tone="danger" />
          <SummaryCard label="Currently passing" value={passing} tone="success" />
          <SummaryCard
            label="Worst score"
            value={`${Math.min(...audit.map((result) => result.ratio)).toFixed(2)}:1`}
            tone="warning"
          />
        </div>
        <div className="rounded-[var(--bh-radius-xl-10)] border-[length:var(--bh-border-width-default)] border-[var(--bh-border-info-subtle)] bg-[var(--bh-bg-info-subtle)] p-[var(--bh-space-3xl-16)] text-[var(--bh-content-information-strong)]">
          The source token corrections are complete. This page now acts as a regression gate:
          every scenario must continue to meet its threshold as themes, modes, and component
          states evolve.
        </div>
      </section>

      <section className="space-y-[var(--bh-space-3xl-16)]" aria-labelledby="contrast-results">
        <SectionHeader
          id="contrast-results"
          title="Contrast results"
          description="All results are shown by default. Filter by component, theme, mode, status, token, or state."
        />

        <div className="grid gap-[var(--bh-space-xl-12)] rounded-[var(--bh-radius-xl-10)] border-[length:var(--bh-border-width-default)] border-[var(--bh-border-subtle)] bg-[var(--bh-bg-raised)] p-[var(--bh-space-3xl-16)] md:grid-cols-2 xl:grid-cols-5">
          <FilterField className="xl:col-span-2" label="Search" htmlFor="contrast-search">
            <input
              className={filterControlClassName}
              id="contrast-search"
              onChange={(event) => setQuery(event.currentTarget.value)}
              placeholder="Button, muted, --bh-content…"
              type="search"
              value={query}
            />
          </FilterField>
          <FilterField label="Component" htmlFor="contrast-component">
            <select
              className={filterControlClassName}
              id="contrast-component"
              onChange={(event) => setComponent(event.currentTarget.value)}
              value={component}
            >
              <option value="all">All components</option>
              {components.map((value) => (
                <option key={value} value={value}>
                  {value}
                </option>
              ))}
            </select>
          </FilterField>
          <FilterField label="Theme" htmlFor="contrast-theme">
            <select
              className={filterControlClassName}
              id="contrast-theme"
              onChange={(event) => setTheme(event.currentTarget.value)}
              value={theme}
            >
              <option value="all">All themes</option>
              {themes.map((value) => (
                <option key={value} value={value}>
                  {titleCase(value)}
                </option>
              ))}
            </select>
          </FilterField>
          <FilterField label="Mode" htmlFor="contrast-mode">
            <select
              className={filterControlClassName}
              id="contrast-mode"
              onChange={(event) => setMode(event.currentTarget.value)}
              value={mode}
            >
              <option value="all">All modes</option>
              {modes.map((value) => (
                <option key={value} value={value}>
                  {titleCase(value)}
                </option>
              ))}
            </select>
          </FilterField>
          <FilterField label="Status" htmlFor="contrast-status">
            <select
              className={filterControlClassName}
              id="contrast-status"
              onChange={(event) => setStatus(event.currentTarget.value as StatusFilter)}
              value={status}
            >
              <option value="fail">Needs attention</option>
              <option value="pass">Passing</option>
              <option value="all">All results</option>
            </select>
          </FilterField>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-[var(--bh-space-md-8)]">
          <p className="text-[length:var(--bh-text-body-sm-regular-font-size)] text-[var(--bh-content-subtle)]">
            Showing {filtered.length} of {audit.length} theme/mode results.
          </p>
          <a
            className="text-[length:var(--bh-text-body-sm-medium-font-size)] text-[var(--bh-content-link)] underline"
            href="https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html"
            rel="noreferrer"
            target="_blank"
          >
            WCAG contrast guidance
          </a>
        </div>

        <div className="grid gap-[var(--bh-space-3xl-16)]">
          {visibleResults.length > 0 ? (
            visibleResults.map((result) => <ContrastResultCard key={result.id} result={result} />)
          ) : (
            <div className="rounded-[var(--bh-radius-xl-10)] border-[length:var(--bh-border-width-default)] border-dashed border-[var(--bh-border-subtle)] p-[var(--bh-space-7xl-40)] text-center text-[var(--bh-content-subtle)]">
              No contrast results match these filters.
            </div>
          )}
        </div>

        {filtered.length > pageSize ? (
          <nav
            aria-label="Contrast result pages"
            className="flex flex-wrap items-center justify-between gap-[var(--bh-space-xl-12)] rounded-[var(--bh-radius-xl-10)] border-[length:var(--bh-border-width-default)] border-[var(--bh-border-subtle)] bg-[var(--bh-bg-raised)] p-[var(--bh-space-xl-12)]"
          >
            <p className="text-[length:var(--bh-text-body-xs-regular-font-size)] text-[var(--bh-content-muted)]">
              Showing {firstVisibleResult}–{lastVisibleResult} of {filtered.length} filtered results
            </p>
            <div className="flex items-center gap-[var(--bh-space-md-8)]">
              <Button
                disabled={page === 1}
                onClick={() => setPage((value) => Math.max(1, value - 1))}
                size="md"
                type="button"
                variant="outline"
              >
                Previous
              </Button>
              <span className="min-w-[var(--bh-space-8xl-48)] text-center text-[length:var(--bh-text-body-xs-medium-font-size)] text-[var(--bh-content-subtle)]">
                {page} / {pageCount}
              </span>
              <Button
                disabled={page === pageCount}
                onClick={() => setPage((value) => Math.min(pageCount, value + 1))}
                size="md"
                type="button"
                variant="outline"
              >
                Next
              </Button>
            </div>
          </nav>
        ) : null}
      </section>

      <section className="space-y-[var(--bh-space-3xl-16)]">
        <SectionHeader
          title="How to use this page"
          description="Treat each row as a semantic token contract, not a component-local override."
        />
        <ol className="grid gap-[var(--bh-space-xl-12)] ps-[var(--bh-space-5xl-24)] text-[var(--bh-content-subtle)]">
          <li>Review semantic foreground/background pairs across all seven themes and both modes.</li>
          <li>Keep interaction states on intent-specific background and on-color tokens.</li>
          <li>Reject changes that make any normal text, non-text state, or focus-indicator scenario fail.</li>
          <li>Update canonical sources, rebuild generated CSS, and rerun this audit after approved color changes.</li>
        </ol>
      </section>
    </div>
  )
}

function ContrastResultCard({ result }: { result: ContrastAuditResult }) {
  const passes = result.ratio >= result.threshold
  const bestSuggestion = result.suggestedForeground
  const suggestionPasses =
    bestSuggestion && bestSuggestion.ratio >= result.threshold

  return (
    <article className="overflow-hidden rounded-[var(--bh-radius-xl-10)] border-[length:var(--bh-border-width-default)] border-[var(--bh-border-subtle)] bg-[var(--bh-bg-raised)] shadow-[var(--elevation-component-default)]">
      <div className="grid lg:grid-cols-[minmax(0,1fr)_minmax(16rem,0.72fr)]">
        <div className="grid gap-[var(--bh-space-3xl-16)] p-[var(--bh-space-4xl-20)]">
          <div className="flex flex-wrap items-start justify-between gap-[var(--bh-space-xl-12)]">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-[var(--bh-space-md-8)]">
                <span
                  className={
                    passes
                      ? "rounded-[var(--bh-radius-full)] bg-[var(--bh-bg-success-subtle)] px-[var(--bh-space-md-8)] py-[var(--bh-space-xxs-2)] text-[length:var(--bh-text-body-2xs-medium-font-size)] text-[var(--bh-content-success-strong)]"
                      : "rounded-[var(--bh-radius-full)] bg-[var(--bh-bg-danger-subtle)] px-[var(--bh-space-md-8)] py-[var(--bh-space-xxs-2)] text-[length:var(--bh-text-body-2xs-medium-font-size)] text-[var(--bh-content-danger-strong)]"
                  }
                >
                  {passes ? "Pass" : "Needs attention"}
                </span>
                <span className="text-[length:var(--bh-text-body-xs-regular-font-size)] text-[var(--bh-content-muted)]">
                  {titleCase(result.theme)} / {titleCase(result.mode)} / {result.state}
                </span>
              </div>
              <h3 className="mt-[var(--bh-space-md-8)] text-[length:var(--bh-text-heading-sm-semibold-font-size)] font-[var(--bh-text-heading-sm-semibold-font-weight)] text-[var(--bh-content-default)]">
                {result.name}
              </h3>
              <p className="mt-[var(--bh-space-xs-4)] text-[length:var(--bh-text-body-sm-regular-font-size)] text-[var(--bh-content-subtle)]">
                {result.component} · {result.kind === "focus"
                  ? "Non-text focus indicator"
                  : result.kind === "non-text"
                    ? "Non-text state indicator"
                    : "Normal text"}
              </p>
            </div>
            <div className="text-end">
              <p className="text-[length:var(--bh-text-heading-lg-semibold-font-size)] font-[var(--bh-text-heading-lg-semibold-font-weight)] text-[var(--bh-content-default)]">
                {result.ratio.toFixed(2)}:1
              </p>
              <p className="text-[length:var(--bh-text-body-xs-regular-font-size)] text-[var(--bh-content-muted)]">
                Required {result.threshold.toFixed(1)}:1
              </p>
            </div>
          </div>

          <div className="grid gap-[var(--bh-space-xl-12)] sm:grid-cols-2">
            <ColorValue
              color={result.foreground}
              label={
                result.foregroundOpacity < 1
                  ? `Foreground · ${Math.round(result.foregroundOpacity * 100)}% opacity`
                  : "Foreground"
              }
              token={result.foregroundToken}
            />
            <ColorValue
              color={result.background}
              label="Background"
              token={result.backgroundToken}
            />
          </div>

          <div className="rounded-[var(--bh-radius-lg-8)] bg-[var(--bh-bg-subtle)] p-[var(--bh-space-xl-12)]">
            <p className="text-[length:var(--bh-text-body-xs-medium-font-size)] font-[var(--bh-text-body-xs-medium-font-weight)] text-[var(--bh-content-default)]">
              Recommended direction
            </p>
            <p className="mt-[var(--bh-space-xs-4)] text-[length:var(--bh-text-body-sm-regular-font-size)] text-[var(--bh-content-subtle)]">
              {result.recommendation}
            </p>
            {!passes && bestSuggestion ? (
              <p className="mt-[var(--bh-space-md-8)] text-[length:var(--bh-text-body-xs-regular-font-size)] text-[var(--bh-content-muted)]">
                Best existing foreground candidate: <code>{bestSuggestion.token}</code> at{" "}
                {bestSuggestion.ratio.toFixed(2)}:1 ({suggestionPasses ? "passes" : "still fails"}).
              </p>
            ) : null}
          </div>
        </div>

        <div
          className="flex min-h-[var(--bh-space-18xl-320)] items-center justify-center p-[var(--bh-space-5xl-24)]"
          style={{ backgroundColor: result.background }}
        >
          <div className="max-w-[var(--bh-space-19xl-384)] text-center">
            <p
              className="text-[length:var(--bh-text-body-md-medium-font-size)] font-[var(--bh-text-body-md-medium-font-weight)]"
              style={{ color: result.renderedForeground }}
            >
              Banhaten contrast preview
            </p>
            <p
              className="mt-[var(--bh-space-md-8)] text-[length:var(--bh-text-body-xs-regular-font-size)]"
              style={{ color: result.renderedForeground }}
            >
              معاينة تباين الألوان في نظام بنهاتن
            </p>
          </div>
        </div>
      </div>
    </article>
  )
}

function ColorValue({
  color,
  label,
  token,
}: {
  color: string
  label: string
  token: string
}) {
  return (
    <div className="flex min-w-0 items-center gap-[var(--bh-space-xl-12)]">
      <span
        aria-hidden="true"
        className="size-[var(--bh-space-7xl-40)] shrink-0 rounded-[var(--bh-radius-lg-8)] border-[length:var(--bh-border-width-default)] border-[var(--bh-border-subtle)]"
        style={{ backgroundColor: color }}
      />
      <span className="min-w-0">
        <span className="block text-[length:var(--bh-text-body-xs-regular-font-size)] text-[var(--bh-content-muted)]">
          {label}
        </span>
        <code className="block truncate text-[length:var(--bh-text-body-xs-medium-font-size)] text-[var(--bh-content-default)]">
          {token}
        </code>
        <span className="block truncate text-[length:var(--bh-text-body-2xs-regular-font-size)] text-[var(--bh-content-muted)]">
          {color}
        </span>
      </span>
    </div>
  )
}

function FilterField({
  children,
  className,
  htmlFor,
  label,
}: {
  children: React.ReactNode
  className?: string
  htmlFor: string
  label: string
}) {
  return (
    <div className={className}>
      <label
        className="mb-[var(--bh-space-xs-4)] block text-[length:var(--bh-text-body-xs-medium-font-size)] font-[var(--bh-text-body-xs-medium-font-weight)] text-[var(--bh-content-subtle)]"
        htmlFor={htmlFor}
      >
        {label}
      </label>
      {children}
    </div>
  )
}

function SummaryCard({
  label,
  tone = "neutral",
  value,
}: {
  label: string
  tone?: "danger" | "neutral" | "success" | "warning"
  value: number | string
}) {
  const toneClassName = {
    danger: "text-[var(--bh-content-danger-strong)]",
    neutral: "text-[var(--bh-content-default)]",
    success: "text-[var(--bh-content-success-strong)]",
    warning: "text-[var(--bh-content-warning-strong)]",
  }[tone]

  return (
    <div className="rounded-[var(--bh-radius-xl-10)] border-[length:var(--bh-border-width-default)] border-[var(--bh-border-subtle)] bg-[var(--bh-bg-raised)] p-[var(--bh-space-3xl-16)] shadow-[var(--elevation-component-default)]">
      <p className={`text-[length:var(--bh-text-heading-lg-semibold-font-size)] font-[var(--bh-text-heading-lg-semibold-font-weight)] ${toneClassName}`}>
        {value}
      </p>
      <p className="mt-[var(--bh-space-xs-4)] text-[length:var(--bh-text-body-xs-regular-font-size)] text-[var(--bh-content-muted)]">
        {label}
      </p>
    </div>
  )
}

const filterControlClassName =
  "h-[var(--bh-input-md-height)] w-full rounded-[var(--bh-input-radius)] border-[length:var(--bh-border-width-default)] border-[var(--bh-border-input)] bg-[var(--bh-interactive-input-default)] px-[var(--bh-input-md-padding-x)] text-[length:var(--bh-text-body-sm-regular-font-size)] text-[var(--bh-content-default)] outline-none focus-visible:border-[var(--bh-border-focus)] focus-visible:shadow-[var(--elevation-component-focus-ring)]"

function unique(values: string[]) {
  return [...new Set(values)].sort((a, b) => a.localeCompare(b))
}

function titleCase(value: string) {
  return value.charAt(0).toUpperCase() + value.slice(1)
}
