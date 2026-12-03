import * as React from "react"
import { Search as SearchIcon } from "@nine-thirty-five/material-symbols-react/rounded/500"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Popover,
  PopoverBody,
  PopoverContent,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover"
import {
  SegmentedControl,
  SegmentedControlItem,
} from "@/components/ui/segmented-control"
import { cn } from "@/lib/utils"
import { SectionHeader } from "../playground/shared"
import { copyTextToClipboard } from "./token-pages"

/** Shared building blocks for the Foundation pages (Spacing, Radius, Typography...). */

export type FilterOption<Value extends string> = { label: React.ReactNode; value: Value }

export function FoundationToolbar<Filter extends string, Extra extends string>({
  count,
  extra,
  extraLabel,
  extraOptions,
  extraValue,
  filter,
  filterLabel = "Group",
  filterOptions,
  note,
  onExtraChange,
  onFilterChange,
  onQueryChange,
  placeholder = "Search by name, value, or CSS variable",
  query,
  total,
  unit = "tokens",
}: {
  count: number
  /** A second control on the end of the filter row, such as a mode switch. */
  extra?: React.ReactNode
  extraLabel?: string
  extraOptions?: FilterOption<Extra>[]
  extraValue?: Extra
  filter?: Filter
  filterLabel?: string
  filterOptions?: FilterOption<Filter>[]
  note?: React.ReactNode
  onExtraChange?: (value: Extra) => void
  onFilterChange?: (value: Filter) => void
  onQueryChange: (value: string) => void
  placeholder?: string
  query: string
  total: number
  unit?: string
}) {
  const hasFilterRow = Boolean(filterOptions?.length || extraOptions?.length || extra)

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-3 rounded-lg border border-border bg-card p-4">
      <div className="flex flex-wrap items-center gap-3">
        <Input
          aria-label="Search tokens"
          className="min-w-[min(100%,18rem)] flex-1 [--bh-input-width:100%]"
          controlClassName="text-sm"
          hasHelperText={false}
          hasInformationIcon={false}
          hasLabel={false}
          leadingIcon={<SearchIcon className="size-4" aria-hidden="true" />}
          placeholder={placeholder}
          size="sm"
          state={query ? "filled" : "default"}
          type="search"
          value={query}
          onChange={(event) => onQueryChange(event.currentTarget.value)}
        />
        <p aria-live="polite" className="text-xs text-muted-foreground">
          {count} of {total} {unit}
        </p>
      </div>
      {hasFilterRow && (
        <div className="flex flex-wrap items-center justify-between gap-3">
          {filterOptions?.length ? (
            <div className="min-w-0 max-w-full overflow-x-auto">
              <SegmentedControl
                aria-label={filterLabel}
                density="compact"
                value={filter}
                onValueChange={(value) => value && onFilterChange?.(value as Filter)}
              >
                {filterOptions.map((option) => (
                  <SegmentedControlItem key={option.value} value={option.value}>
                    {option.label}
                  </SegmentedControlItem>
                ))}
              </SegmentedControl>
            </div>
          ) : (
            <span />
          )}
          {extraOptions?.length ? (
            <div className="min-w-0 max-w-full overflow-x-auto">
              <SegmentedControl
                aria-label={extraLabel ?? "Mode"}
                density="compact"
                value={extraValue}
                onValueChange={(value) => value && onExtraChange?.(value as Extra)}
              >
                {extraOptions.map((option) => (
                  <SegmentedControlItem key={option.value} value={option.value}>
                    {option.label}
                  </SegmentedControlItem>
                ))}
              </SegmentedControl>
            </div>
          ) : null}
          {extra}
        </div>
      )}
      {note && (
        <p dir="auto" className="text-xs text-muted-foreground">
          {note}
        </p>
      )}
    </div>
  )
}

export function FoundationSection({
  children,
  description,
  id,
  title,
}: {
  children: React.ReactNode
  description?: string
  id: string
  title: string
}) {
  return (
    <section id={id} className="scroll-mt-20 border-b border-border py-10 last:border-b-0">
      <SectionHeader title={title} description={description} />
      <div className="mt-6">{children}</div>
    </section>
  )
}

/** The panel every specimen sits on. `grouped` uses the grouped page color so shadows read. */
export function FoundationCanvas({
  children,
  className,
  tone = "card",
}: {
  children: React.ReactNode
  className?: string
  tone?: "card" | "grouped"
}) {
  return (
    <div
      className={cn(
        "@container min-w-0 rounded-xl border border-border p-4 sm:p-5",
        tone === "grouped" ? "bg-[var(--bh-bg-grouped)]" : "bg-card",
        className
      )}
    >
      {children}
    </div>
  )
}

export function EmptyResult({ query }: { query: string }) {
  return (
    <p className="py-12 text-center text-sm text-muted-foreground">
      Nothing matches “{query.trim()}”.
    </p>
  )
}

export function useCopy() {
  const [copied, setCopied] = React.useState<string | null>(null)

  async function copy(value: string) {
    await copyTextToClipboard(value)
    setCopied(value)
    window.setTimeout(() => setCopied(null), 1500)
  }

  return { copied, copy }
}

export type TokenDetailRow = [label: string, value: React.ReactNode]

/** Values, CSS variable, and copy for one token. Used as popover content. */
export function TokenDetails({
  copyLabel,
  copyValue,
  cssVar,
  preview,
  rows,
  title,
  utility,
}: {
  copyLabel?: string
  copyValue?: string
  cssVar?: string
  preview?: React.ReactNode
  rows: TokenDetailRow[]
  title: string
  utility?: string
}) {
  const { copied, copy } = useCopy()
  const value = copyValue ?? (cssVar ? `var(${cssVar})` : undefined)

  return (
    <>
      <PopoverHeader>
        <PopoverTitle className="break-all">{title}</PopoverTitle>
      </PopoverHeader>
      <PopoverBody className="grid gap-4">
        {preview}
        <dl className="grid gap-1.5 text-sm">
          {rows.map(([label, rowValue]) => (
            <div key={label} className="grid grid-cols-[6rem_minmax(0,1fr)] gap-2">
              <dt className="text-muted-foreground">{label}</dt>
              <dd className="min-w-0 font-medium [overflow-wrap:anywhere]">{rowValue}</dd>
            </div>
          ))}
        </dl>
        {value && (
          <div className="grid gap-2 border-t border-border pt-3">
            <div className="flex min-w-0 items-center gap-2">
              <code className="min-w-0 flex-1 truncate text-xs" title={value}>
                {copyValue ? (cssVar ?? value) : value}
              </code>
              <Button
                aria-label={copyLabel ?? `Copy ${value}`}
                size="sm"
                variant="secondary"
                onClick={() => copy(value)}
              >
                {copied === value ? "Copied" : "Copy"}
              </Button>
            </div>
            {utility && (
              <code className="truncate text-xs text-muted-foreground" title={utility}>
                {utility}
              </code>
            )}
          </div>
        )}
      </PopoverBody>
    </>
  )
}

/** Makes any specimen open its token details on click. */
export function TokenPopover({
  children,
  className,
  details,
  label,
  style,
  triggerClassName,
}: {
  children: React.ReactNode
  className?: string
  details: React.ComponentProps<typeof TokenDetails>
  /** Accessible name of the trigger. */
  label: string
  style?: React.CSSProperties
  triggerClassName?: string
}) {
  return (
    <Popover className={cn("flex w-full min-w-0", className)} style={style}>
      <PopoverTrigger
        aria-label={label}
        className={cn(
          "group/token w-full min-w-0 justify-stretch p-0 text-start [&>*]:w-full [&>*]:min-w-0",
          triggerClassName
        )}
        title={details.title}
      >
        {children}
      </PopoverTrigger>
      <PopoverContent align="start" size="md">
        <TokenDetails {...details} />
      </PopoverContent>
    </Popover>
  )
}

export const checkerboard: React.CSSProperties = {
  backgroundColor: "var(--bh-bg-default)",
  backgroundImage:
    "linear-gradient(45deg, var(--bh-bg-muted) 25%, transparent 25%), linear-gradient(-45deg, var(--bh-bg-muted) 25%, transparent 25%), linear-gradient(45deg, transparent 75%, var(--bh-bg-muted) 75%), linear-gradient(-45deg, transparent 75%, var(--bh-bg-muted) 75%)",
  backgroundPosition: "0 0, 0 8px, 8px -8px, -8px 0",
  backgroundSize: "16px 16px",
}

export function matchesQuery(query: string, ...values: (string | number | null | undefined)[]) {
  if (!query) return true
  return values
    .filter((value) => value !== undefined && value !== null)
    .join(" ")
    .toLowerCase()
    .includes(query)
}
