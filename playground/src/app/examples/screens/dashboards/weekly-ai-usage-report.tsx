import * as React from "react"
import {
  ArrowUpward as ArrowUpwardIcon,
  Description as DescriptionIcon,
  MoreHoriz as MoreHorizIcon,
} from "@nine-thirty-five/material-symbols-react/sharp/500"

import { Avatar, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Divider } from "@/components/ui/divider"
import { Breadcrumbs } from "@/components/ui/expanded/Breadcrumbs"
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemTitle,
} from "@/components/ui/item"
import { castPortrait } from "@/lib/portraits"
import { blockClass } from "../../shared/block"

export const meta = {
  summary:
    "A one-page weekly AI usage report: headline, three KPIs, what changed in two departments and the next steps to assign.",
  components: ["Breadcrumbs", "Button", "Badge", "Divider", "Item", "Avatar"],
}

const kpis = [
  { label: "Active users", value: "131", change: "7.8%" },
  { label: "Conversations", value: "1,910", change: "12.4%", bars: true },
  { label: "Answered in workflow", value: "73%", change: "4 pts" },
]

const weekBars = [12, 16, 18, 24]

const changes = [
  {
    title: "Finance moved from pilot usage to daily workflow.",
    body: "412 conversations from 22 active users, up 18% week over week. Growth came from monthly close support, variance explanations and first-pass spreadsheet checks.",
    badge: "90%+ seat utilization",
  },
  {
    title: "Customer Service is turning search into resolution.",
    body: "448 conversations, with more answers resolved inside the knowledge workflow. The new policy-search prompts are reducing manual follow-up.",
    badge: "Escalations 19 → 12",
  },
]

const nextSteps = [
  {
    person: "Salma Nabil",
    title: "Check in with 9 quiet power users",
    body: "They sent 60% fewer prompts than their four-week average.",
  },
  {
    person: "Malek Adel",
    title: "Roll the policy-search prompts out to Sales",
    body: "Same knowledge base, similar questions, no setup needed.",
  },
  {
    person: "Laila Mansour",
    title: "Review unused seats in Legal",
    body: "14 of 20 seats had no activity this month.",
  },
]

export function Screen() {
  const [assigned, setAssigned] = React.useState<string[]>([])

  return (
    <div className={`${blockClass} flex flex-1 flex-col items-center overflow-hidden rounded-[var(--bh-radius-4xl-20)] border border-[var(--bh-border-default)] bg-[var(--bh-bg-subtle)] pt-[var(--bh-space-8xl-48)]`}>
      <div className="flex w-[880px] flex-1 flex-col rounded-t-[var(--bh-radius-3xl-16)] border border-b-0 border-[var(--bh-border-default)] bg-[var(--bh-bg-default)] max-w-full">
        <div className="flex items-center gap-[var(--bh-space-md-8)] border-b border-[var(--bh-border-subtle)] px-[var(--bh-space-4xl-20)] py-[var(--bh-space-xl-12)] flex-wrap">
          <DescriptionIcon aria-hidden="true" className="size-[18px] text-[var(--bh-content-subtle)]" />
          <Breadcrumbs
            items={[{ label: "Reports" }, { current: true, label: "Weekly AI usage" }]}
            separator="chevron"
            size="sm"
          />
          <span className="flex-1" />
          <span className="bh-text-body-xs-regular text-[var(--bh-content-subtle)]">Updated Mar 21</span>
          <Button size="sm" variant="secondary">
            Share
          </Button>
          <Button aria-label="More actions" size="icon-sm" variant="ghost">
            <MoreHorizIcon aria-hidden="true" />
          </Button>
        </div>

        <main className="flex justify-center py-[var(--bh-space-9xl-64)] @max-5xl/block:px-6 @max-[640px]/block:p-4">
          <article className="flex w-[736px] flex-col gap-[var(--bh-space-8xl-48)] max-w-full @max-[640px]/block:gap-7">
            <header className="flex flex-col gap-[var(--bh-space-4xl-20)]">
              <div className="flex flex-col gap-[var(--bh-space-md-8)]">
                <p className="m-0 bh-text-body-xs-regular text-[var(--bh-content-subtle)]">
                  Weekly report · Mar 15 – 21, 2026
                </p>
                <h1 className="m-0 bh-text-heading-xl-bold text-[var(--bh-content-default)]">
                  Weekly AI usage report: adoption stabilized.
                </h1>
              </div>
              <div className="flex items-center gap-[var(--bh-space-md-8)] flex-wrap">
                <Badge badgeStyle="outline" color="green" size="lg" type="dot">
                  Stable
                </Badge>
                <Badge badgeStyle="outline" color="neutral" size="lg">
                  175 licensed seats
                </Badge>
                <Badge badgeStyle="outline" color="neutral" size="lg">
                  8 departments
                </Badge>
              </div>
              <p className="m-0 max-w-[640px] bh-text-body-lg-regular text-[var(--bh-content-subtle)]">
                Usage rose for the third straight week across 175 licensed employees. Finance and Customer Service
                drove most of the lift, while a small group of power users went quiet and should be checked before
                churn spreads.
              </p>
            </header>

            <section
              aria-label="This week in numbers"
              className="flex rounded-[var(--bh-radius-2xl-12)] border border-[var(--bh-border-default)] bg-[var(--bh-bg-default)] shadow-[var(--elevation-01)] @max-2xl/block:flex-col @max-2xl/block:divide-y @max-2xl/block:divide-[var(--bh-border-subtle)]"
            >
              {kpis.map((kpi, index) => (
                <React.Fragment key={kpi.label}>
                  {index > 0 && <Divider className="h-auto self-stretch @max-2xl/block:hidden" direction="vertical" />}
                  <div className="flex min-w-0 flex-1 flex-col gap-[var(--bh-space-md-8)] p-[var(--bh-space-4xl-20)]">
                    <p className="m-0 bh-text-body-sm-regular text-[var(--bh-content-subtle)]">{kpi.label}</p>
                    <div className="flex flex-col gap-[var(--bh-space-xs-4)]">
                      <div className="flex items-end justify-between gap-2 flex-wrap">
                        <span className="bh-text-heading-xl-medium text-[var(--bh-content-default)]">{kpi.value}</span>
                        {kpi.bars && (
                          <span aria-hidden="true" className="flex h-6 items-end gap-[var(--bh-space-xxs-2)]">
                            {weekBars.map((height, barIndex) => (
                              <span
                                key={height}
                                className={`w-[6px] rounded-[var(--bh-radius-xs-2)] ${barIndex === weekBars.length - 1 ? "bg-[var(--bh-bg-brand-default)]" : "bg-[var(--bh-bg-neutral-medium)]"}`}
                                style={{ height }}
                              />
                            ))}
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-[var(--bh-space-md-8)] flex-wrap">
                        <Badge badgeStyle="light" color="green" size="sm" type="leading-icon">
                          <ArrowUpwardIcon aria-hidden="true" />
                          {kpi.change}
                        </Badge>
                        <span className="bh-text-body-xs-regular text-[var(--bh-content-subtle)]">vs. last week</span>
                      </div>
                    </div>
                  </div>
                </React.Fragment>
              ))}
            </section>

            <section aria-labelledby="what-changed" className="flex flex-col gap-[var(--bh-space-3xl-16)]">
              <h2 className="m-0 bh-text-heading-sm-medium text-[var(--bh-content-default)]" id="what-changed">
                What changed
              </h2>
              <div className="flex gap-[var(--bh-space-xl-12)] @max-2xl/block:flex-col">
                {changes.map((change) => (
                  <div
                    key={change.title}
                    className="flex min-h-[232px] min-w-0 flex-1 flex-col gap-[var(--bh-space-xl-12)] rounded-[var(--bh-radius-2xl-12)] border border-[var(--bh-border-default)] bg-[var(--bh-bg-default)] p-[var(--bh-space-4xl-20)] @max-2xl/block:min-h-0"
                  >
                    <h3 className="m-0 bh-text-body-lg-medium text-[var(--bh-content-default)]">{change.title}</h3>
                    <p className="m-0 bh-text-body-sm-regular text-[var(--bh-content-subtle)]">{change.body}</p>
                    <div className="flex-1" />
                    <div>
                      <Badge badgeStyle="light" color="neutral" size="sm">
                        {change.badge}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section aria-labelledby="what-next" className="flex flex-col gap-[var(--bh-space-3xl-16)]">
              <h2 className="m-0 bh-text-heading-sm-medium text-[var(--bh-content-default)]" id="what-next">
                What to do next
              </h2>
              <ItemGroup size="md">
                {nextSteps.map((step) => (
                  <Item key={step.title} role="listitem">
                    <ItemMedia variant="default">
                      <Avatar size="lg">
                        <AvatarImage alt="" src={castPortrait(step.person)} />
                      </Avatar>
                    </ItemMedia>
                    <ItemContent>
                      <ItemTitle>{step.title}</ItemTitle>
                      <ItemDescription>{step.body}</ItemDescription>
                    </ItemContent>
                    <ItemActions>
                      <Button
                        onClick={() =>
                          setAssigned((list) =>
                            list.includes(step.title) ? list.filter((t) => t !== step.title) : [...list, step.title]
                          )
                        }
                        size="sm"
                        variant="secondary"
                      >
                        {assigned.includes(step.title) ? "Assigned" : "Assign"}
                      </Button>
                    </ItemActions>
                  </Item>
                ))}
              </ItemGroup>
            </section>
          </article>
        </main>
      </div>
    </div>
  )
}
