import * as React from "react"
import {
  ArrowOutward as ArrowOutwardIcon,
  Computer as ComputerIcon,
  Flight as FlightIcon,
  KeyboardArrowDown as KeyboardArrowDownIcon,
} from "@nine-thirty-five/material-symbols-react/sharp/500"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { DataChart } from "@/components/ui/data-chart"
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemTitle,
} from "@/components/ui/item"
import { Tabs } from "@/components/ui/tabs"
import { blockClass } from "../../shared/block"

export const meta = {
  summary:
    "A savings widget: what was saved this month, saved against spent by month, and two goals with their progress.",
  components: ["Button", "Tabs", "Badge", "Data chart", "Item"],
}

const chartData = [
  { month: "Jan", saved: 185, spent: 80 },
  { month: "Feb", saved: 305, spent: 200 },
  { month: "Mar", saved: 237, spent: 120 },
  { month: "Apr", saved: 173, spent: 190 },
  { month: "May", saved: 209, spent: 130 },
  { month: "Jun", saved: 285, spent: 140 },
]

const goals = [
  { title: "Summer trip", description: "62% of EGP 40,000", amount: "EGP 24,800", icon: <FlightIcon /> },
  { title: "New laptop", description: "35% of EGP 52,000", amount: "EGP 18,200", icon: <ComputerIcon /> },
]

export function Screen() {
  const [range, setRange] = React.useState("week")
  const spec = React.useMemo(
    () => ({
      categoryKey: "month",
      curve: "linear" as const,
      data: chartData,
      family: "area" as const,
      legend: true,
      legendIndicator: "rounded-square" as const,
      series: [
        { key: "saved", label: "Saved" },
        { key: "spent", label: "Spent" },
      ],
      variant: "gradient" as const,
    }),
    []
  )

  return (
    <section
      aria-label="Savings goals"
      className={`${blockClass} flex w-full max-w-[448px] flex-col gap-[var(--bh-space-4xl-20)] rounded-[var(--bh-radius-3xl-16)] border border-[var(--bh-border-default)] bg-[var(--bh-bg-default)] p-[clamp(16px,5%,24px)] shadow-[var(--elevation-02)]`}
    >
      <div className="flex items-center justify-between">
        <Button size="md" variant="soft">
          All goals
          <KeyboardArrowDownIcon aria-hidden="true" data-icon="inline-end" />
        </Button>
        <Tabs
          ariaLabel="Range"
          items={[
            { label: "Week", value: "week" },
            { label: "Month", value: "month" },
          ]}
          onValueChange={setRange}
          size="sm"
          value={range}
          variant="segment"
        />
      </div>

      <div className="flex flex-col gap-[var(--bh-space-md-8)]">
        <p className="m-0 bh-text-body-sm-medium text-[var(--bh-content-subtle)]">Saved this month</p>
        <div className="flex flex-col gap-[var(--bh-space-xs-4)]">
          <p className="m-0 bh-text-heading-xl-bold text-[var(--bh-content-default)]">EGP 24,500</p>
          <div className="flex items-center gap-[var(--bh-space-sm-6)]">
            <Badge badgeStyle="light" color="green" size="sm" type="leading-icon">
              <ArrowOutwardIcon aria-hidden="true" />
              12.4%
            </Badge>
            <span className="bh-text-body-xs-regular text-[var(--bh-content-muted)]">more than February</span>
          </div>
        </div>
      </div>

      <DataChart className="w-full" label="Saved and spent by month" spec={spec} style={{ height: 300 }} />

      <ItemGroup dividers={false} size="sm">
        {goals.map((goal) => (
          <Item key={goal.title} role="listitem">
            <ItemMedia>{goal.icon}</ItemMedia>
            <ItemContent>
              <ItemTitle>{goal.title}</ItemTitle>
              <ItemDescription>{goal.description}</ItemDescription>
            </ItemContent>
            <ItemActions>
              <span className="bh-text-body-sm-semibold text-[var(--bh-content-default)]">{goal.amount}</span>
            </ItemActions>
          </Item>
        ))}
      </ItemGroup>
    </section>
  )
}
