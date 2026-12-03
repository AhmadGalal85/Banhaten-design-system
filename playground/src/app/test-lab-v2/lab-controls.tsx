import * as React from "react"
import {
  Check as CheckIcon,
  KeyboardArrowDown as KeyboardArrowDownIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"

import { Select, SelectMenuItem } from "@/components/ui/select"
import { cn } from "@/lib/utils"

import type { LabContext } from "./data"

export type LabOption<T extends string> = {
  label: string
  value: T
}

export function LabSelect<T extends string>({
  ariaLabel,
  className,
  label,
  onChange,
  options,
  value,
}: {
  ariaLabel?: string
  className?: string
  label?: string
  onChange: (value: T) => void
  options: LabOption<T>[]
  value: T
}) {
  const selected = options.find((option) => option.value === value) ?? options[0]

  return (
    <Select
      className={cn("[--bh-select-width:100%]", className)}
      density="compact"
      expandIcon={<KeyboardArrowDownIcon />}
      hasLabel={Boolean(label)}
      label={label}
      onValueChange={(nextValue) => onChange(nextValue as T)}
      selectValue={value}
      size="sm"
      triggerProps={{ "aria-label": ariaLabel ?? label }}
      value={selected.label}
    >
      {options.map((option) => (
        <SelectMenuItem
          key={option.value}
          label={option.label}
          selected={option.value === value}
          value={option.value}
        />
      ))}
    </Select>
  )
}

export function LabSegment<T extends string>({
  ariaLabel,
  className,
  onChange,
  options,
  value,
}: {
  ariaLabel: string
  className?: string
  onChange: (value: T) => void
  options: LabOption<T>[]
  value: T
}) {
  return (
    <div
      aria-label={ariaLabel}
      className={cn(
        "inline-flex min-w-0 items-center gap-0.5 rounded-[var(--bh-control-default)] border border-border bg-muted/70 p-0.5",
        className
      )}
      role="group"
    >
      {options.map((option) => {
        const active = option.value === value

        return (
          <button
            key={option.value}
            aria-pressed={active}
            className={cn(
              "relative inline-flex h-7 min-w-0 items-center justify-center rounded-[calc(var(--bh-control-default)-2px)] px-2.5 text-xs font-medium outline-none transition-colors focus-visible:ring-[3px] focus-visible:ring-ring",
              active
                ? "bg-background text-foreground shadow-[var(--elevation-02)]"
                : "text-muted-foreground hover:bg-background/60 hover:text-foreground"
            )}
            type="button"
            onClick={() => onChange(option.value)}
          >
            {option.label}
          </button>
        )
      })}
    </div>
  )
}

export function LabField({
  children,
  label,
}: {
  children: React.ReactNode
  label: string
}) {
  return (
    <div className="grid min-w-0 gap-1.5">
      <p className="text-[11px] font-medium leading-4 text-muted-foreground">
        {label}
      </p>
      {children}
    </div>
  )
}

export function ScopeFrame({
  children,
  className,
  context,
  label,
}: {
  children: React.ReactNode
  className?: string
  context: LabContext
  label?: string
}) {
  return (
    <div className={context.mode === "dark" ? "dark" : undefined}>
      <div
        aria-label={label}
        className={cn(
          "min-w-0 bg-[var(--bh-bg-default)] text-[var(--bh-content-default)]",
          className
        )}
        data-density={context.density}
        data-radius={context.radius}
        data-theme={context.theme}
        dir={context.direction}
      >
        {children}
      </div>
    </div>
  )
}

export function InlineCheck({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex min-w-0 items-center gap-1.5 text-xs text-muted-foreground">
      <span className="grid size-4 shrink-0 place-items-center rounded-full bg-[var(--bh-bg-success-subtle)] text-[var(--bh-content-success-default)]">
        <CheckIcon aria-hidden="true" className="size-2.5" />
      </span>
      <span className="truncate">{children}</span>
    </span>
  )
}
