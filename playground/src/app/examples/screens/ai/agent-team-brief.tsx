import * as React from "react"
import {
  Check as CheckIcon,
  Flight as FlightIcon,
  KeyboardArrowDown as KeyboardArrowDownIcon,
  KeyboardArrowUp as KeyboardArrowUpIcon,
  Mail as MailIcon,
  Neurology as NeurologyIcon,
  ReceiptLong as ReceiptLongIcon,
  RobotTwo as Robot2Icon,
  Schedule as ScheduleIcon,
  SmartToy as SmartToyIcon,
  TrendingDown as TrendingDownIcon,
  Warning as WarningIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ProgressSteps } from "@/components/ui/expanded/Steps"
import { FeaturedIcon } from "@/components/ui/featured-icon"
import { ItemGroup, ItemMedia } from "@/components/ui/item"
import { Kbd } from "@/components/ui/kbd"
import { Spinner } from "@/components/ui/spinner"
import { TaskListItems, TaskListRoot } from "@/components/ui/task-list"
import { Toggle } from "@/components/ui/toggle"

export const meta = {
  summary:
    "A morning brief from a team of agents: one decision waiting on you, the gaps they are working on and the bots on trial.",
  components: [
    "Item media",
    "Toggle",
    "Kbd",
    "Badge",
    "Button",
    "Spinner",
    "Task list",
    "Featured icon",
    "Progress steps",
  ],
}

type Gap = {
  title: string
  icon: React.ReactNode
  color: "warning" | "success" | "info"
  /** Rungs climbed on the reuse → install → build → hire ladder. */
  rung: number
  status: string
}

const gaps: Gap[] = [
  { title: "Read PDFs", icon: <WarningIcon />, color: "warning", rung: 2, status: "Needs you" },
  { title: "Watch flight prices", icon: <CheckIcon />, color: "success", rung: 4, status: "Hired a bot" },
  { title: "Post to LinkedIn", icon: <WarningIcon />, color: "warning", rung: 2, status: "Needs you" },
]

const trials: Gap[] = [
  { title: "Expense Sorter", icon: <ReceiptLongIcon />, color: "info", rung: 1, status: "Day 2 of 7" },
  { title: "Inbox Triage", icon: <MailIcon />, color: "info", rung: 3, status: "Day 5 of 7" },
]

const ladderSteps = [{}, {}, {}, {}]

const buildSteps = [
  { id: "reuse", label: "No bot can do it yet", meta: "Reuse", status: "done" as const },
  { id: "install", label: "Found 2, both wanted access to all your files", meta: "Install", status: "skipped" as const },
  { id: "build", label: "Writing a converter in a sandbox", meta: "Build", status: "active" as const },
  { id: "hire", label: "Only if building fails", meta: "Hire", status: "pending" as const },
]

function Ladder({ rung, label }: { rung: number; label: string }) {
  return (
    <ProgressSteps
      activeIndex={rung - 1}
      ariaLabel={label}
      className="w-[var(--bh-space-10xl-80)]"
      items={ladderSteps}
      variant="bars"
    />
  )
}

function SectionHead({ title, end }: { title: string; end: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between px-[var(--bh-space-xs-4)]">
      <h2 className="m-0 bh-text-body-sm-medium text-[var(--bh-content-default)]">{title}</h2>
      {end}
    </div>
  )
}

function GapRow({ gap }: { gap: Gap }) {
  return (
    <button
      aria-expanded={false}
      className="flex w-full cursor-pointer items-center gap-[var(--bh-space-xl-12)] rounded-[var(--bh-radius-3xl-16)] border-0 bg-[var(--bh-bg-subtle)] px-[var(--bh-space-3xl-16)] py-[var(--bh-space-2xl-14)] text-start"
      type="button"
    >
      <FeaturedIcon color={gap.color} size="sm" variant="solid-circle">
        {gap.icon}
      </FeaturedIcon>
      <span className="flex-1 bh-text-body-sm-semibold text-[var(--bh-content-default)]">{gap.title}</span>
      <Ladder label={`${gap.title}: step ${gap.rung} of 4`} rung={gap.rung} />
      <span className="bh-text-body-xs-regular text-[var(--bh-content-subtle)]">{gap.status}</span>
      <KeyboardArrowDownIcon
        aria-hidden="true"
        className="size-[var(--bh-space-4xl-20)] text-[var(--bh-content-subtle)]"
      />
    </button>
  )
}

/** The Figma "Stacked card edge": two slivers under the decision card hint at the queue behind it. */
function StackedEdge({ inset }: { inset: string }) {
  return (
    <div aria-hidden="true" className="flex" style={{ paddingInline: inset }}>
      <span className="h-[var(--bh-space-md-8)] flex-1 rounded-b-[var(--bh-radius-2xl-12)] border border-t-0 border-[var(--bh-border-subtle)] bg-[var(--bh-bg-subtle)]" />
    </div>
  )
}

export function Screen() {
  const [autonomy, setAutonomy] = React.useState(true)
  const [buildOpen, setBuildOpen] = React.useState(true)

  return (
    <div className="flex flex-1 flex-col items-center bg-[var(--bh-bg-default)] py-[var(--bh-space-8xl-48)]">
      <main className="flex w-[688px] flex-col gap-[var(--bh-space-6xl-32)]">
        <header className="flex flex-col gap-[var(--bh-space-3xl-16)]">
          <div className="flex items-center gap-[var(--bh-space-md-8)]">
            <ItemGroup className="flex items-center gap-[var(--bh-space-md-8)]" role="none" size="md" variant="plain">
              <ItemMedia variant="tile">
                <SmartToyIcon />
              </ItemMedia>
              <ItemMedia variant="tile">
                <Robot2Icon />
              </ItemMedia>
              <ItemMedia variant="tile">
                <NeurologyIcon />
              </ItemMedia>
            </ItemGroup>
            <ItemGroup
              className="flex items-center gap-[var(--bh-space-xxs-2)] rounded-[var(--bh-radius-xl-10)] border border-[var(--bh-border-default)] p-[var(--bh-space-xxs-2)]"
              role="none"
              size="sm"
              variant="plain"
            >
              <ItemMedia variant="tile">
                <SmartToyIcon />
              </ItemMedia>
              <ItemMedia variant="tile">
                <Robot2Icon />
              </ItemMedia>
            </ItemGroup>
            <span className="flex-1" />
            <span className="bh-text-body-sm-medium text-[var(--bh-content-default)]" id="autonomy-label">
              Autonomy on
            </span>
            <Toggle aria-labelledby="autonomy-label" checked={autonomy} onCheckedChange={setAutonomy} size="md" />
          </div>
          <div className="flex flex-col gap-[var(--bh-space-xs-4)]">
            <h1 className="m-0 bh-text-heading-sm-semibold text-[var(--bh-content-default)]">
              While you slept, your team grew
            </h1>
            <p className="m-0 bh-text-body-sm-regular text-[var(--bh-content-subtle)]">
              5 decisions for you · 1 gap closed · $0.84 spent
            </p>
          </div>
        </header>

        <section aria-label="Only you can decide" className="flex flex-col gap-[var(--bh-space-xl-12)]">
          <SectionHead
            end={
              <div className="flex items-center gap-[var(--bh-space-xl-12)] bh-text-body-2xs-regular text-[var(--bh-content-subtle)]">
                {[
                  ["Y", "yes"],
                  ["N", "no"],
                  ["S", "later"],
                ].map(([key, label]) => (
                  <span key={key} className="flex items-center gap-[var(--bh-space-xs-4)]">
                    <Kbd>{key}</Kbd>
                    {label}
                  </span>
                ))}
              </div>
            }
            title="Only you can decide"
          />
          <div className="flex flex-col">
            <div className="flex flex-col rounded-[var(--bh-radius-3xl-16)] bg-[var(--bh-bg-subtle)] p-[var(--bh-space-xs-4)]">
              <div className="flex items-center gap-[var(--bh-space-md-8)] px-[var(--bh-space-xl-12)] py-[var(--bh-space-lg-10)]">
                <ItemGroup role="none" size="sm" variant="plain">
                  <ItemMedia variant="tile">
                    <FlightIcon />
                  </ItemMedia>
                </ItemGroup>
                <span className="bh-text-body-sm-semibold text-[var(--bh-content-default)]">Hi, I’m Flight Watcher</span>
                <Badge badgeStyle="light" color="blue" size="sm">
                  New bot
                </Badge>
                <span className="flex-1" />
                <span className="bh-text-body-xs-regular text-[var(--bh-content-subtle)]">1 of 5</span>
              </div>
              <div className="flex flex-col gap-[var(--bh-space-xl-12)] rounded-[var(--bh-radius-2xl-12)] border border-[var(--bh-border-subtle)] bg-[var(--bh-bg-default)] p-[var(--bh-space-3xl-16)] shadow-[var(--elevation-01)]">
                <div className="flex items-center gap-[var(--bh-space-sm-6)]">
                  <SmartToyIcon aria-hidden="true" className="size-[var(--bh-space-3xl-16)] text-[var(--bh-content-subtle)]" />
                  <span className="bh-text-body-xs-medium text-[var(--bh-content-default)]">Chief of staff</span>
                  <span className="bh-text-body-xs-regular text-[var(--bh-content-subtle)]">· made this bot 6 days ago</span>
                </div>
                <p className="m-0 bh-text-body-sm-regular text-[var(--bh-content-default)]">
                  You checked CAI → DXB four times this month, so I was made to watch it every morning. Today it
                  dropped.
                </p>
                <div className="flex items-center gap-[var(--bh-space-xl-12)] rounded-[var(--bh-radius-xl-10)] bg-[var(--bh-bg-subtle)] px-[var(--bh-space-3xl-16)] py-[var(--bh-space-xl-12)]">
                  <div className="flex flex-1 flex-col gap-[var(--bh-space-xxs-2)]">
                    <span className="bh-text-body-2xs-regular text-[var(--bh-content-subtle)]">
                      CAI → DXB · 12–26 Mar · 1 stop
                    </span>
                    <div className="flex items-end gap-[var(--bh-space-md-8)]">
                      <span className="bh-text-heading-xs-semibold text-[var(--bh-content-default)]">$512</span>
                      <span className="bh-text-body-xs-regular text-[var(--bh-content-muted)]">$734</span>
                      <span className="bh-text-body-xs-medium text-[var(--bh-content-success-default)]">−30%</span>
                    </div>
                  </div>
                  <TrendingDownIcon
                    aria-hidden="true"
                    className="size-[var(--bh-space-5xl-24)] text-[var(--bh-content-success-default)]"
                  />
                </div>
                <div className="flex items-center gap-[var(--bh-space-md-8)]">
                  <Button size="sm" variant="ghost">
                    <ScheduleIcon aria-hidden="true" />
                    Later
                  </Button>
                  <span className="flex-1" />
                  <Button size="sm" variant="secondary">
                    Let me go
                  </Button>
                  <Button size="sm">Keep me</Button>
                </div>
              </div>
            </div>
            <StackedEdge inset="var(--bh-space-xl-12)" />
            <StackedEdge inset="var(--bh-space-5xl-24)" />
          </div>
        </section>

        <section aria-label="Working on it" className="flex flex-col gap-[var(--bh-space-xl-12)]">
          <SectionHead
            end={
              <span className="bh-text-body-2xs-regular text-[var(--bh-content-subtle)]">
                Every “I can’t” gets a try
              </span>
            }
            title="Working on it"
          />
          <div className="flex flex-col gap-[var(--bh-space-md-8)]">
            <div className="flex flex-col rounded-[var(--bh-radius-3xl-16)] bg-[var(--bh-bg-subtle)] p-[var(--bh-space-xs-4)]">
              <button
                aria-expanded={buildOpen}
                className="flex w-full cursor-pointer items-center gap-[var(--bh-space-md-8)] border-0 bg-transparent px-[var(--bh-space-xl-12)] py-[var(--bh-space-lg-10)] text-start"
                onClick={() => setBuildOpen((open) => !open)}
                type="button"
              >
                <Spinner className="size-[var(--bh-space-4xl-20)] text-[var(--bh-content-default)]" />
                <span className="flex-1 bh-text-body-sm-semibold text-[var(--bh-content-default)]">
                  Turn iPhone photos into JPGs
                </span>
                <Ladder label="Turn iPhone photos into JPGs: step 3 of 4" rung={3} />
                <span className="bh-text-body-xs-regular text-[var(--bh-content-subtle)]">Building…</span>
                {buildOpen ? (
                  <KeyboardArrowUpIcon aria-hidden="true" className="size-[var(--bh-space-4xl-20)] text-[var(--bh-content-subtle)]" />
                ) : (
                  <KeyboardArrowDownIcon aria-hidden="true" className="size-[var(--bh-space-4xl-20)] text-[var(--bh-content-subtle)]" />
                )}
              </button>
              {buildOpen && (
                <div className="rounded-[var(--bh-radius-2xl-12)] border border-[var(--bh-border-subtle)] bg-[var(--bh-bg-default)] p-[var(--bh-space-3xl-16)] shadow-[var(--elevation-01)]">
                  <TaskListRoot surface="plain">
                    <TaskListItems aria-label="Turn iPhone photos into JPGs" items={buildSteps} />
                  </TaskListRoot>
                </div>
              )}
            </div>
            {gaps.map((gap) => (
              <GapRow key={gap.title} gap={gap} />
            ))}
          </div>
          <p className="m-0 bh-text-body-2xs-regular text-[var(--bh-content-subtle)]">
            Each gap climbs the same ladder: reuse a tool, install one, build one, or hire a bot. Installs always ask
            you first.
          </p>
        </section>

        <section aria-label="On trial" className="flex flex-col gap-[var(--bh-space-xl-12)]">
          <SectionHead
            end={<span className="bh-text-body-2xs-regular text-[var(--bh-content-subtle)]">Read-only · $2 each</span>}
            title="On trial"
          />
          <div className="flex flex-col gap-[var(--bh-space-md-8)]">
            {trials.map((gap) => (
              <GapRow key={gap.title} gap={gap} />
            ))}
          </div>
        </section>
      </main>
    </div>
  )
}
