import * as React from "react"
import {
  AlternateEmail as AlternateEmailIcon,
  CalendarToday as CalendarTodayIcon,
  Description as DescriptionIcon,
  Folder as FolderIcon,
  History as HistoryIcon,
  HourglassEmpty as HourglassEmptyIcon,
  Info as InfoIcon,
  Language as LanguageIcon,
  LightMode as LightModeIcon,
  Mail as MailIcon,
  ReceiptLong as ReceiptLongIcon,
  Schedule as ScheduleIcon,
} from "@nine-thirty-five/material-symbols-react/sharp/500"
import { Warning as WarningFilledIcon } from "@nine-thirty-five/material-symbols-react/sharp/500/filled"

import { AgentInput, type AgentInputModel, type AgentInputSkill } from "@/components/ui/agent-input"
import { Button, CloseButton } from "@/components/ui/button"
import { ContextMeter } from "@/components/ui/context-meter"
import { SidebarInset } from "@/components/ui/sidebar"
import { Slider } from "@/components/ui/slider"
import { Tag } from "@/components/ui/tag"
import { ResponsiveShell } from "../../shared/responsive-shell"
import { SeasonSidebar } from "../../shared/season-sidebar"

export const meta = {
  summary:
    "A collections team's morning: the monthly goal, outstanding invoices, time to get paid, today's schedule, payments waiting for review and an agent composer.",
  components: [
    "Sidebar",
    "Input",
    "Avatar",
    "Badge",
    "Button",
    "Tag",
    "Slider",
    "Close Button",
    "Agent input",
    "Context meter",
  ],
}

const reviews = [
  { title: "Approve Hartwell escalation", ref: "INV-1048 · Hartwell Labs", amount: "$48,200" },
  { title: "Confirm Greenline payment match", ref: "INV-1062 · Greenline Works", amount: "$12,600" },
]

const models: AgentInputModel[] = [
  { id: "atlas-2", name: "Atlas 2" },
  { id: "atlas-2-mini", name: "Atlas 2 mini" },
]

const skills: AgentInputSkill[] = [
  { icon: <ReceiptLongIcon />, id: "chase-invoice", name: "Chase an invoice" },
  { icon: <MailIcon />, id: "draft-reminder", name: "Draft a reminder" },
]

function Group({
  icon,
  title,
  action,
  children,
  className,
}: {
  icon: React.ReactNode
  title: React.ReactNode
  action?: React.ReactNode
  children: React.ReactNode
  className?: string
}) {
  return (
    <section
      className={`flex flex-col rounded-[var(--bh-radius-3xl-16)] bg-[var(--bh-bg-grouped)] p-[var(--bh-space-xs-4)] ${className ?? ""}`}
    >
      <div className="flex items-center gap-[var(--bh-space-md-8)] px-[var(--bh-space-xl-12)] py-[var(--bh-space-lg-10)] text-[var(--bh-content-subtle)]">
        <span aria-hidden="true" className="flex size-4 items-center [&>svg]:size-4">
          {icon}
        </span>
        <h2 className="m-0 flex-1 bh-text-body-xs-regular">{title}</h2>
        {action}
      </div>
      {children}
    </section>
  )
}

const cardClass =
  "flex min-w-0 flex-1 flex-col gap-[var(--bh-space-md-8)] self-stretch rounded-[var(--bh-radius-2xl-12)] border border-[var(--bh-border-default)] bg-[var(--bh-bg-default)] p-[var(--bh-space-3xl-16)]"

function CardLabel({ icon, children }: { icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <p className="m-0 flex items-center gap-[var(--bh-space-sm-6)] bh-text-body-xs-regular text-[var(--bh-content-subtle)] [&>svg]:size-4">
      {icon}
      {children}
    </p>
  )
}

export function Screen() {
  const [tabs, setTabs] = React.useState([
    { label: "Hartwell Health", icon: <DescriptionIcon /> },
    { label: "Last quarter", icon: <FolderIcon /> },
  ])
  const [showTip, setShowTip] = React.useState(true)

  return (
    <ResponsiveShell sidebar={<SeasonSidebar active="Overview" />} className="overflow-hidden rounded-[var(--bh-radius-4xl-20)] border border-[var(--bh-border-default)] bg-[var(--bh-bg-subtle)]">
      <SidebarInset className="flex min-w-0 flex-1 flex-col bg-[var(--bh-bg-subtle)] py-[var(--bh-space-md-8)] pe-[var(--bh-space-md-8)]">
        <div className="flex flex-1 flex-col overflow-hidden rounded-[var(--bh-radius-2xl-12)] border border-[var(--bh-border-default)] bg-[var(--bh-bg-default)]">
          <div className="flex items-center gap-[var(--bh-space-md-8)] border-b border-[var(--bh-border-subtle)] px-[var(--bh-space-3xl-16)] py-[var(--bh-space-md-8)] flex-wrap">
            <HistoryIcon aria-label="History" className="size-[18px] text-[var(--bh-content-subtle)]" role="img" />
            {tabs.map((tab) => (
              <Tag
                key={tab.label}
                closeLabel={`Close ${tab.label}`}
                icon={tab.icon}
                onClose={() => setTabs((list) => list.filter((item) => item.label !== tab.label))}
                showCloseButton
                size="md"
                type="icon"
              >
                {tab.label}
              </Tag>
            ))}
          </div>

          <main className="flex flex-1 justify-center py-[var(--bh-space-8xl-48)] min-w-0 @max-[640px]/block:py-6">
            <div className="flex w-[720px] flex-col gap-[var(--bh-space-5xl-24)] max-w-full @max-6xl/block:px-6 @max-[640px]/block:px-4">
              <div className="flex flex-col gap-[var(--bh-space-xs-4)]">
                <h1 className="m-0 bh-text-heading-sm-semibold text-[var(--bh-content-default)]">Good morning, Seif</h1>
                <p className="m-0 bh-text-body-sm-regular text-[var(--bh-content-subtle)]">
                  Here is what is moving today, what is blocked, and where a person still needs to decide
                </p>
              </div>

              <Group
                action={
                  <Button size="sm" variant="secondary">
                    Modify goal
                  </Button>
                }
                icon={<LightModeIcon />}
                title="Morning brief"
              >
                <div className="flex flex-col gap-[var(--bh-space-6xl-32)] rounded-[var(--bh-radius-2xl-12)] border border-[var(--bh-border-subtle)] bg-[var(--bh-bg-default)] p-[var(--bh-space-3xl-16)]">
                  <p className="m-0 flex items-end gap-[var(--bh-space-xs-4)] bh-text-body-sm-regular text-[var(--bh-content-subtle)] flex-wrap">
                    <span className="bh-text-heading-xs-semibold text-[var(--bh-content-default)]">$312.4k</span>
                    collected this month and
                    <span className="bh-text-body-sm-semibold text-[var(--bh-content-default)]">2 decisions</span>
                    need a human review
                  </p>
                  <div className="h-12" />
                  <div className="flex flex-col gap-[var(--bh-space-md-8)]">
                    <div className="flex items-center justify-between bh-text-body-xs-regular text-[var(--bh-content-subtle)] flex-wrap gap-2">
                      <span className="flex items-center gap-[var(--bh-space-xs-4)]">
                        <span className="bh-text-body-xs-semibold text-[var(--bh-content-default)]">78%</span>
                        of September goal
                      </span>
                      <span>$400k goal</span>
                    </div>
                    <Slider aria-label="September goal" className="[--bh-slider-width:100%]" defaultValue={[78]} max={100} />
                  </div>
                </div>
              </Group>

              <div className="flex gap-[var(--bh-space-md-8)] @max-3xl/block:flex-col">
                <section aria-label="Outstanding invoices" className={`${cardClass} min-h-[200px]`}>
                  <CardLabel icon={<ReceiptLongIcon aria-hidden="true" />}>Outstanding invoices</CardLabel>
                  <p className="m-0 bh-text-heading-xs-semibold text-[var(--bh-content-default)]">$343,586</p>
                  <div className="flex-1" />
                  <p className="m-0 flex items-center gap-[var(--bh-space-xs-4)] bh-text-body-xs-regular text-[var(--bh-content-subtle)]">
                    <span className="bh-text-body-xs-semibold text-[var(--bh-content-default)]">$284,786</span>
                    is past due
                  </p>
                  <div>
                    <Button size="sm">View invoices</Button>
                  </div>
                </section>
                <section aria-label="Average time to get paid" className={`${cardClass} min-h-[200px]`}>
                  <CardLabel icon={<HourglassEmptyIcon aria-hidden="true" />}>Avg time to get paid</CardLabel>
                  <p className="m-0 bh-text-heading-xs-semibold text-[var(--bh-content-default)]">38.2 days</p>
                  <div className="flex-1" />
                  <p className="m-0 bh-text-body-xs-regular text-[var(--bh-content-subtle)]">
                    3.8 days faster than the previous 90-day average.
                  </p>
                </section>
                <section aria-label="Today's schedule" className={`${cardClass} min-h-[200px]`}>
                  <CardLabel icon={<CalendarTodayIcon aria-hidden="true" />}>Today’s schedule</CardLabel>
                  <div className="flex flex-col items-start gap-[var(--bh-space-md-8)]">
                    <Tag icon={<ScheduleIcon />} size="md" type="icon">
                      Check payment
                    </Tag>
                    <Tag icon={<MailIcon />} size="md" type="icon">
                      Follow up Alverston
                    </Tag>
                  </div>
                  <span className="bh-text-body-2xs-regular text-[var(--bh-content-subtle)]">+6</span>
                  <div className="flex-1" />
                  <div>
                    <Button size="sm">View all</Button>
                  </div>
                </section>
              </div>

              <Group icon={<InfoIcon />} title="For review">
                <ul className="m-0 flex list-none flex-col rounded-[var(--bh-radius-2xl-12)] border border-[var(--bh-border-subtle)] bg-[var(--bh-bg-default)] p-[var(--bh-space-xs-4)]">
                  {reviews.map((review) => (
                    <li
                      key={review.title}
                      className="grid grid-cols-[auto_1fr_auto_auto] items-center gap-x-2 gap-y-1 px-2 py-1.5 bh-text-body-xs-regular @max-xl/block:grid-cols-[auto_1fr_auto]"
                    >
                      <WarningFilledIcon aria-label="Needs review" className="size-4 text-[var(--bh-content-warning-default)]" role="img" />
                      <span className="text-[var(--bh-content-default)] @max-xl/block:col-span-2">{review.title}</span>
                      <span className="text-[var(--bh-content-subtle)] @max-xl/block:col-start-2">{review.ref}</span>
                      <span className="bh-text-body-xs-semibold text-[var(--bh-content-default)]">{review.amount}</span>
                    </li>
                  ))}
                </ul>
              </Group>

              <div className="flex justify-center">
                <Group
                  action={
                    showTip ? (
                      <CloseButton label="Hide tip" onClick={() => setShowTip(false)} size="xs" />
                    ) : undefined
                  }
                  className="w-[552px] max-w-full"
                  icon={<AlternateEmailIcon />}
                  title={showTip ? "Tag an agent to ask what they’re up to or give them work" : "Ask an agent"}
                >
                  <AgentInput
                    defaultModel="atlas-2"
                    labels={{ placeholder: "Ask anything or type / to see commands" }}
                    models={models}
                    skills={skills}
                    toolLabels="hide"
                    toolbarEnd={<span className="flex @max-sm/block:hidden"><ContextMeter value={18} /></span>}
                    toolbarStart={
                      <Button aria-label="Search the web" size="icon-sm" variant="ghost">
                        <LanguageIcon aria-hidden="true" />
                      </Button>
                    }
                    voice={{ onCancel: () => {}, onConfirm: () => {}, onStart: () => {}, recording: false }}
                  />
                </Group>
              </div>
            </div>
          </main>
        </div>
      </SidebarInset>
    </ResponsiveShell>
  )
}
