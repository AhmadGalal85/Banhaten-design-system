import * as React from "react"
import {
  ArrowOutward as ArrowOutwardIcon,
  CheckCircle as CheckCircleIcon,
  Circle as CircleIcon,
  MoreHoriz as MoreHorizIcon,
  Search as SearchIcon,
  SouthEast as SouthEastIcon,
  VitalSigns as VitalSignsIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  XAxis,
} from "recharts"

import { Avatar, AvatarFallback, AvatarGroup, AvatarImage } from "@/components/ui/avatar"
import { Badge, type BadgeColor } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { CardSurface } from "@/components/ui/card"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"
import { Input } from "@/components/ui/input"
import { Item, ItemActions, ItemContent, ItemGroup, ItemTitle } from "@/components/ui/item"
import { Progress } from "@/components/ui/progress"
import { Toggle } from "@/components/ui/toggle"
import { cn } from "@/lib/utils"

import { cast } from "../../lib/portraits"
import type { TemplateDefinition } from "./catalog"

const chartData = [
  { name: "1", primary: 36, secondary: 28 },
  { name: "2", primary: 48, secondary: 34 },
  { name: "3", primary: 42, secondary: 39 },
  { name: "4", primary: 66, secondary: 45 },
  { name: "5", primary: 58, secondary: 52 },
  { name: "6", primary: 78, secondary: 61 },
  { name: "7", primary: 72, secondary: 68 },
]

// Unnamed avatars show the first four cast members, each with their own initials.
const people = cast.slice(0, 4).map((person) => ({
  initials: person.name.split(" ").map((part) => part[0]).join(""),
  portrait: person.portrait,
}))

export function TemplateCanvasFrame({
  children,
  className,
  expanded = false,
  showHeader = true,
  template,
}: {
  children: React.ReactNode
  className?: string
  expanded?: boolean
  showHeader?: boolean
  template: TemplateDefinition
}) {
  return (
    <section
      aria-label={`${template.title} template preview`}
      className={cn("bh-template-canvas", className)}
      data-expanded={expanded ? "true" : "false"}
      data-layout={template.layout}
    >
      {showHeader && template.kind !== "widget" ? <CanvasHeader template={template} /> : null}
      <div className="bh-template-canvas__body">{children}</div>
    </section>
  )
}

export function CanvasHeader({ template }: { template: TemplateDefinition }) {
  return (
    <header className="bh-template-canvas__header">
      <div className="flex min-w-0 items-center gap-[var(--bh-space-md-8)]">
        <span className="grid size-[var(--bh-space-6xl-32)] shrink-0 place-items-center rounded-[var(--bh-control-md)] bg-[var(--bh-bg-brand-subtle)] text-[var(--bh-content-brand-default)]">
          <VitalSignsIcon aria-hidden="true" className="size-[var(--bh-icon-size-default)]" />
        </span>
        <span className="min-w-0">
          <span className="block truncate text-[length:var(--bh-text-body-xs-medium-font-size)] font-[var(--bh-text-body-xs-medium-font-weight)] text-[var(--bh-content-default)]">
            {template.eyebrow}
          </span>
          <span className="block truncate text-[length:var(--bh-text-body-3xs-regular-font-size)] text-[var(--bh-content-muted)]">
            {template.category}
          </span>
        </span>
      </div>
      <div className="flex shrink-0 items-center gap-[var(--bh-space-xs-4)]">
        <Badge badgeStyle="light" color={getCategoryBadgeColor(template.layout)}>
          {template.kind}
        </Badge>
        <Button aria-label="More template actions" size="icon-sm" variant="ghost">
          <MoreHorizIcon aria-hidden="true" />
        </Button>
      </div>
    </header>
  )
}

export function MetricCard({
  change,
  className,
  label,
  value,
}: {
  change?: string
  className?: string
  label: React.ReactNode
  value: React.ReactNode
}) {
  const isNegative = change?.trim().startsWith("−") || change?.trim().startsWith("-")

  return (
    <CardSurface className={cn("bh-template-surface bh-template-metric", className)}>
      <span className="text-[length:var(--bh-text-body-3xs-medium-font-size)] font-[var(--bh-text-body-3xs-medium-font-weight)] text-[var(--bh-content-subtle)]">
        {label}
      </span>
      <strong className="truncate text-[length:var(--bh-text-heading-sm-semibold-font-size)] font-[var(--bh-text-heading-sm-semibold-font-weight)] leading-[var(--bh-text-heading-sm-semibold-line-height)] text-[var(--bh-content-default)]">
        {value}
      </strong>
      {change ? (
        <span
          className={cn(
            "inline-flex items-center gap-[var(--bh-space-xxs-2)] text-[length:var(--bh-text-body-3xs-medium-font-size)] font-[var(--bh-text-body-3xs-medium-font-weight)]",
            isNegative
              ? "text-[var(--bh-content-danger-default)]"
              : "text-[var(--bh-content-success-default)]"
          )}
        >
          {isNegative ? (
            <SouthEastIcon aria-hidden="true" className="size-[var(--bh-space-xl-12)]" />
          ) : (
            <ArrowOutwardIcon aria-hidden="true" className="size-[var(--bh-space-xl-12)]" />
          )}
          {change}
        </span>
      ) : null}
    </CardSurface>
  )
}

export function MiniChart({
  className,
  type = "line",
}: {
  className?: string
  type?: "area" | "bar" | "line"
}) {
  const common = (
    <>
      <CartesianGrid strokeDasharray="3 3" vertical={false} />
      <XAxis axisLine={false} dataKey="name" tickLine={false} />
      <ChartTooltip content={<ChartTooltipContent hideLabel />} />
    </>
  )

  return (
    <ChartContainer
      aria-label={`${type} chart preview`}
      className={cn("bh-template-chart", className)}
      config={{
        primary: { color: "var(--bh-chart-categorical-brand)" },
        secondary: { color: "var(--bh-chart-categorical-success)" },
      }}
    >
      {type === "bar" ? (
        <BarChart data={chartData}>
          {common}
          <Bar dataKey="primary" fill="var(--color-primary)" radius={[4, 4, 0, 0]} />
          <Bar dataKey="secondary" fill="var(--color-secondary)" radius={[4, 4, 0, 0]} />
        </BarChart>
      ) : type === "area" ? (
        <AreaChart data={chartData}>
          {common}
          <Area
            dataKey="primary"
            fill="var(--bh-bg-brand-subtle)"
            stroke="var(--color-primary)"
            strokeWidth={2}
            type="monotone"
          />
        </AreaChart>
      ) : (
        <LineChart data={chartData}>
          {common}
          <Line
            dataKey="primary"
            dot={false}
            stroke="var(--color-primary)"
            strokeWidth={2}
            type="monotone"
          />
          <Line
            dataKey="secondary"
            dot={false}
            stroke="var(--color-secondary)"
            strokeWidth={2}
            type="monotone"
          />
        </LineChart>
      )}
    </ChartContainer>
  )
}

export function TemplateList({
  activeIndex,
  items,
  numbered = false,
  withAvatars = false,
}: {
  activeIndex?: number
  items: readonly string[]
  numbered?: boolean
  withAvatars?: boolean
}) {
  return (
    <CardSurface className="bh-template-surface overflow-hidden p-[var(--bh-space-xs-4)]">
      <ItemGroup variant="plain">
        {items.map((item, index) => (
          <Item
            aria-current={activeIndex === index ? "true" : undefined}
            key={`${item}-${index}`}
            role="listitem"
            size="md"
            variant={activeIndex === index ? "muted" : "default"}
          >
            {withAvatars ? (
              <Avatar size="sm">
                <AvatarImage alt="" src={people[index % people.length].portrait} />
                <AvatarFallback size="sm">{people[index % people.length].initials}</AvatarFallback>
              </Avatar>
            ) : numbered ? (
              <Badge number={index + 1} showNumber />
            ) : index === activeIndex ? (
              <CheckCircleIcon
                aria-hidden="true"
                className="size-[var(--bh-icon-size-default)] shrink-0 text-[var(--bh-content-success-default)]"
              />
            ) : (
              <CircleIcon
                aria-hidden="true"
                className="size-[var(--bh-icon-size-default)] shrink-0 text-[var(--bh-content-muted)]"
              />
            )}
            <ItemContent>
              <ItemTitle className="truncate">{item}</ItemTitle>
            </ItemContent>
            <ItemActions>
            <Badge
              badgeStyle="light"
              color={index === activeIndex ? "blue" : index === items.length - 1 ? "amber" : "neutral"}
            >
              {index === activeIndex ? "Active" : index === items.length - 1 ? "Next" : "Ready"}
            </Badge>
            </ItemActions>
          </Item>
        ))}
      </ItemGroup>
    </CardSurface>
  )
}

export function TemplateForm({
  action,
  fields,
  secondaryAction,
}: {
  action: string
  fields: readonly string[]
  secondaryAction?: string
}) {
  return (
    <CardSurface className="bh-template-surface grid gap-[var(--bh-space-xl-12)]">
      {fields.slice(0, 3).map((field, index) => (
        <Input
          className="w-full"
          hasLabel
          key={field}
          label={field}
          placeholder={index === 0 ? "Enter details" : "••••••••"}
        />
      ))}
      <div className="flex flex-wrap items-center gap-[var(--bh-space-md-8)] pt-[var(--bh-space-xs-4)]">
        <Button size="md">{action}</Button>
        {secondaryAction ? (
          <Button size="md" variant="ghost">
            {secondaryAction}
          </Button>
        ) : null}
      </div>
    </CardSurface>
  )
}

export function TemplateProgressList({
  items,
  values = [88, 64, 42],
}: {
  items: readonly string[]
  values?: readonly number[]
}) {
  return (
    <CardSurface className="bh-template-surface grid gap-[var(--bh-space-xl-12)]">
      {items.slice(0, 3).map((item, index) => (
        <Progress
          key={item}
          label={item}
          labelPosition="top"
          size="sm"
          value={values[index % values.length]}
        />
      ))}
    </CardSurface>
  )
}

export function ToggleList({ items }: { items: readonly string[] }) {
  return (
    <CardSurface className="bh-template-surface overflow-hidden p-0">
      <div className="divide-y divide-[var(--bh-border-subtle)]">
        {items.slice(0, 3).map((item, index) => (
          <div
            className="flex items-center justify-between gap-[var(--bh-space-xl-12)] px-[var(--bh-space-xl-12)] py-[var(--bh-space-lg-10)]"
            key={item}
          >
            <span className="min-w-0 truncate text-[length:var(--bh-text-body-xs-medium-font-size)] font-[var(--bh-text-body-xs-medium-font-weight)] text-[var(--bh-content-default)]">
              {item}
            </span>
            <Toggle aria-label={String(item)} defaultChecked={index !== 2} size="sm" />
          </div>
        ))}
      </div>
    </CardSurface>
  )
}

export function PeopleRow({ count = 4 }: { count?: number }) {
  return (
    <AvatarGroup aria-label={`${count} collaborators`}>
      {people.slice(0, count).map((person) => (
        <Avatar key={person.initials} size="sm">
          <AvatarImage alt="" src={person.portrait} />
          <AvatarFallback size="sm">{person.initials}</AvatarFallback>
        </Avatar>
      ))}
    </AvatarGroup>
  )
}

export function SearchField({ label = "Search" }: { label?: string }) {
  return (
    <Input
      aria-label={label}
      className="w-full"
      leadingIcon={<SearchIcon aria-hidden="true" />}
      placeholder={label}
    />
  )
}

export function SectionHeading({
  action,
  eyebrow,
  title,
}: {
  action?: string
  eyebrow?: string
  title: React.ReactNode
}) {
  return (
    <div className="flex min-w-0 flex-wrap items-end justify-start gap-[var(--bh-space-lg-10)]">
      <div className="min-w-0">
        {eyebrow ? (
          <span className="block text-[length:var(--bh-text-body-3xs-medium-font-size)] font-[var(--bh-text-body-3xs-medium-font-weight)] uppercase tracking-[var(--bh-text-body-3xs-medium-letter-spacing)] text-[var(--bh-content-muted)]">
            {eyebrow}
          </span>
        ) : null}
        <h3 className="m-0 truncate text-[length:var(--bh-text-heading-sm-semibold-font-size)] font-[var(--bh-text-heading-sm-semibold-font-weight)] leading-[var(--bh-text-heading-sm-semibold-line-height)] text-[var(--bh-content-default)]">
          {title}
        </h3>
      </div>
      {action ? (
        <Button size="sm" variant="ghost-primary">
          {action}
        </Button>
      ) : null}
    </div>
  )
}

export function ActionPanel({
  action,
  description,
  title,
}: {
  action: string
  description: React.ReactNode
  title: React.ReactNode
}) {
  return (
    <CardSurface className="bh-template-surface flex flex-wrap items-center justify-start gap-[var(--bh-space-xl-12)] bg-[var(--bh-bg-brand-subtle)]">
      <div className="min-w-0 flex-1">
        <strong className="block text-[length:var(--bh-text-body-sm-semibold-font-size)] font-[var(--bh-text-body-sm-semibold-font-weight)] text-[var(--bh-content-default)]">
          {title}
        </strong>
        <span className="block text-[length:var(--bh-text-body-3xs-regular-font-size)] text-[var(--bh-content-subtle)]">
          {description}
        </span>
      </div>
      <Button size="sm">{action}</Button>
    </CardSurface>
  )
}

export function StatusIcon({ status = "success" }: { status?: "danger" | "success" | "warning" }) {
  const color =
    status === "danger"
      ? "text-[var(--bh-content-danger-default)] bg-[var(--bh-bg-danger-subtle)]"
      : status === "warning"
        ? "text-[var(--bh-content-warning-strong)] bg-[var(--bh-bg-warning-subtle)]"
        : "text-[var(--bh-content-success-default)] bg-[var(--bh-bg-success-subtle)]"

  return (
    <span
      className={cn(
        "grid size-[var(--bh-space-6xl-32)] shrink-0 place-items-center rounded-[var(--bh-radius-full)]",
        color
      )}
    >
      <CheckCircleIcon aria-hidden="true" className="size-[var(--bh-icon-size-default)]" />
    </span>
  )
}

function getCategoryBadgeColor(layout: TemplateDefinition["layout"]): BadgeColor {
  if (layout === "finance") return "green"
  if (layout === "commerce") return "amber"
  if (layout === "collaboration") return "purple"
  if (layout === "operations") return "danger"
  if (layout === "marketing") return "fuchsia"
  if (layout === "widget") return "sky"
  return "blue"
}
