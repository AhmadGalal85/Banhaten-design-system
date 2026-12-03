import * as React from "react"
import { ArrowForward as ArrowForwardIcon } from "@nine-thirty-five/material-symbols-react/rounded/500"
import { Button } from "@/components/ui/button"
import { CardSurface } from "@/components/ui/card"
import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control"

export function WidgetCard({ children, tone = "blue", label, className = "" }: {
  children: React.ReactNode
  tone?: "blue" | "purple" | "green" | "aqua" | "amber" | "neutral"
  label: string
  className?: string
}) {
  return <CardSurface aria-label={label} className={`bh-widget ${className}`} data-tone={tone}>{children}</CardSurface>
}

export function WidgetHeader({ icon, title, subtitle, action }: {
  icon: React.ReactNode
  title: string
  subtitle: string
  action?: React.ReactNode
}) {
  return (
    <header className="bh-widget__header">
      <div className="bh-widget__identity">
        <span className="bh-widget__icon">{icon}</span>
        <div><h2>{title}</h2><p className="bh-widget__muted">{subtitle}</p></div>
      </div>
      {action}
    </header>
  )
}

export function WidgetSwitch({ label, options, value, onChange }: {
  label: string
  options: readonly string[]
  value: string
  onChange: (value: string) => void
}) {
  return (
    <SegmentedControl aria-label={label} density="compact" type="single" value={value}
      onValueChange={(next) => { if (typeof next === "string" && next) onChange(next) }}>
      {options.map((option) => <SegmentedControlItem key={option} value={option}>{option}</SegmentedControlItem>)}
    </SegmentedControl>
  )
}

export function WidgetFooter({ children, action, expanded, onAction, controls }: {
  children: React.ReactNode
  action: string
  expanded: boolean
  onAction: () => void
  controls: string
}) {
  return (
    <footer className="bh-widget__footer">
      <span className="bh-widget__muted"><span dir="auto">{children}</span></span>
      <Button size="md" variant="ghost" aria-expanded={expanded} aria-controls={controls} onClick={onAction}>
        {action}<ArrowForwardIcon aria-hidden="true" data-rtl-flip="true" />
      </Button>
    </footer>
  )
}

export function WidgetStats({ items }: { items: { label: string; value: string }[] }) {
  return <dl className="bh-widget__stats">{items.map(({ label, value }) => (
    <div key={label}><dt>{label}</dt><dd dir="ltr">{value}</dd></div>
  ))}</dl>
}

export function StatusDot() { return <span className="bh-widget__status-dot" aria-hidden="true" /> }

export const formatMoney = (value: number) => new Intl.NumberFormat("en-US", {
  style: "currency", currency: "EGP", maximumFractionDigits: 0,
}).format(value)
