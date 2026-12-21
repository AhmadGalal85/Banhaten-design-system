import * as React from "react"
import {
  Description as DescriptionIcon,
  FilterAlt as FilterAltIcon,
  Search as SearchIcon,
} from "@nine-thirty-five/material-symbols-react/sharp/500"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Divider } from "@/components/ui/divider"
import type { TableColumn, TableRowBase } from "@/components/ui/expanded/Table"
import { RecordTable } from "../../shared/record-table"
import { Input } from "@/components/ui/input"
import { StatusDot } from "@/components/ui/status-dot"
import { TabsList, TabsRoot, TabsTrigger } from "@/components/ui/tabs"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { blockClass } from "../../shared/block"

export const meta = {
  summary:
    "Where an enterprise plan's credits went this month: a usage bar by category, four headline numbers and a searchable table of agents.",
  components: ["Tabs", "Tooltip", "Button", "Status dot", "Divider", "Input", "Table", "Badge"],
}

type Category = "Content creation" | "Research" | "Content optimization" | "Reporting & monitoring"

const categories: {
  name: Category
  short: string
  credits: string
  share: string
  width: number
  bar: string
  dot: "blue" | "warning" | "purple" | "success"
  badge: "blue" | "amber" | "purple" | "green"
}[] = [
  { name: "Content creation", short: "142.9k", credits: "142,900", share: "29.3%", width: 208, bar: "bg-[var(--bh-bg-accent-blue-default)]", dot: "blue", badge: "blue" },
  { name: "Research", short: "168.4k", credits: "168,400", share: "34.6%", width: 245, bar: "bg-[var(--bh-bg-accent-amber-default)]", dot: "warning", badge: "amber" },
  { name: "Content optimization", short: "96.5k", credits: "96,500", share: "19.8%", width: 140, bar: "bg-[var(--bh-bg-accent-purple-default)]", dot: "purple", badge: "purple" },
  { name: "Reporting & monitoring", short: "79.5k", credits: "79,500", share: "16.3%", width: 116, bar: "bg-[var(--bh-bg-accent-lime-default)]", dot: "success", badge: "green" },
]

const badgeFor = Object.fromEntries(categories.map((c) => [c.name, c.badge])) as Record<Category, (typeof categories)[number]["badge"]>

const kpis = [
  { value: "1,171", label: "Hours saved" },
  { value: "15", label: "Agents used" },
  { value: "4,690", label: "Agent runs" },
  { value: "173", label: "Runs per week" },
]

type AgentRow = TableRowBase & {
  agent: string
  category: Category
  runs: string
  hours: string
  credits: string
  share: string
}

const agents: AgentRow[] = [
  { id: "1", agent: "FAQ generator", category: "Content creation", runs: "990", hours: "198", credits: "19,517", share: "4.0%" },
  { id: "2", agent: "Competitor teardown", category: "Research", runs: "1,245", hours: "312", credits: "24,832", share: "5.1%" },
  { id: "3", agent: "Content impact scoring", category: "Content optimization", runs: "3,430", hours: "1,020", credits: "50,120", share: "10.3%" },
  { id: "4", agent: "Exit opportunity finder", category: "Research", runs: "2,110", hours: "540", credits: "33,200", share: "6.8%" },
  { id: "5", agent: "PDP keyword scanner", category: "Research", runs: "1,890", hours: "470", credits: "27,430", share: "5.6%" },
  { id: "6", agent: "Topic cluster report", category: "Reporting & monitoring", runs: "1,280", hours: "1,285", credits: "71,280", share: "14.6%" },
  { id: "7", agent: "Landing page refresher", category: "Content optimization", runs: "1,014", hours: "342", credits: "21,900", share: "4.5%" },
  { id: "8", agent: "Weekly rank digest", category: "Reporting & monitoring", runs: "704", hours: "96", credits: "8,220", share: "1.7%" },
]

const columns: TableColumn<AgentRow>[] = [
  { id: "agent", header: "Agent", item: (row) => ({ type: "text", value: row.agent, weight: "medium" }), width: "fill" },
  {
    id: "category",
    header: "Category",
    renderCell: (row) => (
      <Badge badgeStyle="outline" color={badgeFor[row.category]} size="xs">
        {row.category}
      </Badge>
    ),
    width: 220,
  },
  { id: "runs", header: "Runs", align: "end", item: (row) => ({ type: "text", value: row.runs }), width: 100 },
  { id: "hours", header: "Hours saved", align: "end", item: (row) => ({ type: "text", value: row.hours }), width: 130 },
  { id: "credits", header: "Credits", align: "end", item: (row) => ({ type: "text", value: row.credits }), width: 110 },
  { id: "share", header: "Share", align: "end", item: (row) => ({ type: "text", value: row.share, weight: "medium" }), width: 90 },
]

export function Screen() {
  const [range, setRange] = React.useState("month")
  const [view, setView] = React.useState("agents")
  const [query, setQuery] = React.useState("")
  const [active, setActive] = React.useState<Category | null>(null)
  const [stage, setStage] = React.useState<HTMLDivElement | null>(null)

  const rows = React.useMemo(
    () => agents.filter((row) => row.agent.toLowerCase().includes(query.trim().toLowerCase())),
    [query]
  )

  return (
    <div className={`${blockClass} flex flex-1 flex-col items-center overflow-hidden rounded-[var(--bh-radius-4xl-20)] border border-[var(--bh-border-default)] bg-[var(--bh-bg-subtle)] py-[var(--bh-space-8xl-48)]`}>
      <div className="flex w-[920px] flex-col gap-[var(--bh-space-6xl-32)] max-w-full @max-5xl/block:px-4">
        <div className="flex items-start flex-wrap gap-3">
          <div className="flex flex-1 flex-col gap-[var(--bh-space-xs-4)] min-w-[200px]">
            <h1 className="m-0 bh-text-heading-md-semibold text-[var(--bh-content-default)]">Credit usage</h1>
            <p className="m-0 bh-text-body-sm-regular text-[var(--bh-content-subtle)]">
              Where credits went, by category and agent.
            </p>
          </div>
          <TabsRoot onValueChange={setRange} value={range}>
            <TabsList aria-label="Range" size="md" variant="segment">
              <TabsTrigger value="day">Day</TabsTrigger>
              <TabsTrigger value="week">Week</TabsTrigger>
              <TabsTrigger value="month">Month</TabsTrigger>
            </TabsList>
          </TabsRoot>
        </div>

        <section
          aria-label="Enterprise plan"
          className="flex flex-col gap-[var(--bh-space-4xl-20)] rounded-[var(--bh-radius-3xl-16)] border border-[var(--bh-border-default)] bg-[var(--bh-bg-default)] p-[var(--bh-space-5xl-24)] @max-[640px]/block:p-4"
        >
          <div ref={setStage} className="relative flex flex-col gap-[var(--bh-space-4xl-20)] [contain:layout]">
            <div className="flex items-end gap-[var(--bh-space-xl-12)] pt-[22px] flex-wrap @max-lg/block:pt-0">
              <div className="flex flex-1 flex-col gap-[var(--bh-space-xxs-2)] min-w-[180px]">
                <h2 className="m-0 bh-text-body-sm-medium text-[var(--bh-content-default)]">Enterprise plan</h2>
                <p className="m-0 bh-text-body-xs-regular text-[var(--bh-content-subtle)]">
                  487,300 of 600,000 credits used this month
                </p>
              </div>
              <Button size="md" variant="secondary">
                Manage plan
              </Button>
            </div>
            <div className="flex flex-col gap-[var(--bh-space-xl-12)]">
              <TooltipProvider delayDuration={0}>
                <div
                  aria-label="487,300 of 600,000 credits used"
                  className="flex h-3 items-center gap-[var(--bh-space-xs-4)]"
                  onMouseLeave={() => setActive(null)}
                  role="img"
                >
                  {categories.map((category) => (
                    <Tooltip key={category.name} open={active === category.name && stage !== null}>
                      <TooltipTrigger asChild>
                        <span
                          aria-label={`${category.name}: ${category.credits} credits`}
                          className={`h-3 rounded-[var(--bh-radius-full)] ${category.bar}`}
                          onBlur={() => setActive(null)}
                          onFocus={() => setActive(category.name)}
                          onMouseEnter={() => setActive(category.name)}
                          style={{ width: category.width }}
                          tabIndex={0}
                        />
                      </TooltipTrigger>
                      {stage && (
                        <TooltipContent
                          avoidCollisions={false}
                          container={stage}
                          pointerPosition="bottom-center"
                          showCloseButton={false}
                          size="lg"
                          supportText={`${category.credits} credits · ${category.share}`}
                          variant="default"
                        >
                          {category.name}
                        </TooltipContent>
                      )}
                    </Tooltip>
                  ))}
                  <span className="h-3 flex-1 rounded-[var(--bh-radius-full)] bg-[var(--bh-bg-muted)]" />
                </div>
              </TooltipProvider>
              <ul className="m-0 flex list-none items-center gap-[var(--bh-space-md-8)] p-0 bh-text-body-xs-regular flex-wrap">
                {categories.map((category) => (
                  <li key={category.name} className="flex items-center gap-[var(--bh-space-sm-6)]">
                    <StatusDot color={category.dot} size="md" />
                    <span className="text-[var(--bh-content-subtle)]">{category.name}</span>
                    <span className="bh-text-body-xs-medium text-[var(--bh-content-default)]">{category.short}</span>
                  </li>
                ))}
                <li className="flex-1" />
                <li className="text-[var(--bh-content-subtle)]">Resets on 1 Oct</li>
              </ul>
            </div>
          </div>
          <Divider className="w-full" />
          <div className="flex gap-[var(--bh-space-4xl-20)] @max-xl/block:grid @max-xl/block:grid-cols-2 @max-xl/block:gap-3 @max-xl/block:[&>[data-slot=divider]]:hidden">
            {kpis.map((kpi, index) => (
              <React.Fragment key={kpi.label}>
                {index > 0 && <Divider className="h-auto self-stretch" direction="vertical" />}
                <div className="flex flex-1 flex-col gap-[var(--bh-space-xs-4)]">
                  <span className="bh-text-heading-md-medium text-[var(--bh-content-default)]">{kpi.value}</span>
                  <span className="bh-text-body-xs-regular text-[var(--bh-content-subtle)]">{kpi.label}</span>
                </div>
              </React.Fragment>
            ))}
          </div>
        </section>

        <section aria-label="Usage by agent" className="flex flex-col gap-[var(--bh-space-3xl-16)]">
          <div className="flex items-center gap-[var(--bh-space-md-8)] flex-wrap">
            <TabsRoot onValueChange={setView} value={view}>
              <TabsList aria-label="Group by" size="md" variant="segment">
                <TabsTrigger value="agents">Agents</TabsTrigger>
                <TabsTrigger value="users">Power users</TabsTrigger>
              </TabsList>
            </TabsRoot>
            <span className="flex-1" />
            <Input
              aria-label="Search agents"
              className="w-[280px] @max-[640px]/block:w-full max-w-full"
              hasLabel={false}
              leadingIcon={<SearchIcon />}
              onChange={(event) => setQuery(event.currentTarget.value)}
              placeholder="Search agents"
              size="md"
              value={query}
            />
            <Button size="md" variant="secondary">
              <DescriptionIcon aria-hidden="true" />
              Export
            </Button>
            <Button size="md" variant="secondary">
              <FilterAltIcon aria-hidden="true" />
              Filter
            </Button>
          </div>
          <div className="overflow-hidden rounded-[var(--bh-radius-3xl-16)] border border-[var(--bh-border-default)] bg-[var(--bh-bg-default)]">
            <RecordTable
              columns={columns}
              framed={false}
              minWidth={918}
              rows={rows}
              size="lg"
              summarize={(row) => ({
                title: row.agent,
                caption: row.category,
                value: row.credits,
                details: [["Runs", row.runs], ["Hours saved", row.hours], ["Share", row.share]],
              })}
            />
          </div>
        </section>
      </div>
    </div>
  )
}
