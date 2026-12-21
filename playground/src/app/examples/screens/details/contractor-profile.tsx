import * as React from "react"
import { Check as CheckIcon, MoreHoriz as MoreHorizIcon } from "@nine-thirty-five/material-symbols-react/sharp/500"

import { Avatar, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { TabsList, TabsRoot, TabsTrigger } from "@/components/ui/tabs"
import { castPortrait } from "@/lib/portraits"
import { blockClass } from "../../shared/block"

export const meta = {
  summary:
    "An independent contractor's profile: time-off requests to approve, recent payroll and the contract terms.",
  components: ["Avatar", "Button", "Tabs"],
}

const tabs = ["Overview", "Time off", "Payroll", "Contract", "Documents"]

const timeOff = [
  { month: "SEP", day: "14", title: "Personal · 5 days", dates: "14 – 18 Sep", pending: true },
  { month: "NOV", day: "2", title: "Sham El-Nessim · 1 day", dates: "2 Nov · Public holiday, Egypt", pending: false },
  { month: "DEC", day: "22", title: "Personal · 8 days", dates: "22 Dec – 2 Jan", pending: false },
]

const payroll = [
  { title: "September invoice", note: "Paid 1 Sep", amount: "$8,533.76" },
  { title: "August invoice", note: "Paid 1 Aug", amount: "$8,539.20" },
]

const contract = [
  { label: "Rate", value: "$8,500.00" },
  { label: "Employment type", value: "Full-time" },
  { label: "Start date", value: "3 Mar 2025" },
  { label: "End date", value: "19 Oct 2026", note: "in 14 days" },
]

const listCard =
  "flex flex-col overflow-hidden rounded-[var(--bh-radius-2xl-12)] border border-[var(--bh-border-default)] bg-[var(--bh-bg-default)]"
const listRow = "flex items-center gap-[var(--bh-space-xl-12)] border-b border-[var(--bh-border-subtle)] last:border-b-0"

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section aria-label={title} className="flex flex-col gap-[var(--bh-space-xl-12)]">
      <h2 className="m-0 bh-text-body-sm-regular text-[var(--bh-content-subtle)]">{title}</h2>
      {children}
    </section>
  )
}

export function Screen() {
  const [tab, setTab] = React.useState("overview")
  const [decision, setDecision] = React.useState<"pending" | "approved" | "declined">("pending")

  return (
    <div className={`${blockClass} flex min-h-full flex-1 flex-col items-center bg-[var(--bh-bg-default)] py-[var(--bh-space-8xl-48)]`}>
      <div className="flex w-[560px] flex-col gap-[var(--bh-space-7xl-40)] max-w-full">
        <div className="flex flex-col gap-[var(--bh-space-3xl-16)]">
          <div className="relative h-[152px]">
            <div className="h-[112px] rounded-[var(--bh-radius-3xl-16)] bg-[var(--bh-bg-accent-rose-subtle)]" />
            <Avatar className="absolute start-[var(--bh-space-6xl-32)] top-[80px]" size="4xl">
              <AvatarImage alt="Seif Mansour" src={castPortrait("Seif Mahmoud")} />
            </Avatar>
          </div>
          <div className="flex flex-col gap-[var(--bh-space-xl-12)] px-[var(--bh-space-6xl-32)] @max-lg/block:px-4">
            <div className="flex flex-col gap-[var(--bh-space-xs-4)]">
              <h1 className="m-0 bh-text-heading-xs-medium text-[var(--bh-content-default)]">Seif Mansour</h1>
              <p className="m-0 flex gap-[var(--bh-space-xl-12)] bh-text-body-sm-regular text-[var(--bh-content-subtle)]">
                <span>Senior Backend Engineer</span>
                <span>Independent contractor</span>
                <span>Egypt</span>
              </p>
            </div>
            <div className="flex items-center gap-[var(--bh-space-md-8)]">
              <Button size="sm" variant="secondary">
                Edit contract
              </Button>
              <Button aria-label="More actions" size="icon-sm" variant="ghost">
                <MoreHorizIcon />
              </Button>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-[var(--bh-space-6xl-32)] px-[var(--bh-space-6xl-32)] @max-lg/block:px-4">
          <TabsRoot onValueChange={setTab} value={tab}>
            <div className="border-b border-[var(--bh-border-default)]">
              <TabsList aria-label="Contractor sections" size="md" variant="underline">
                {tabs.map((label) => (
                  <TabsTrigger key={label} value={label.toLowerCase().replace(" ", "-")}>
                    {label}
                  </TabsTrigger>
                ))}
              </TabsList>
            </div>
          </TabsRoot>

          <Section title="Time off">
            <div className={listCard}>
              {timeOff.map((item) => (
                <div key={item.title} className={`${listRow} p-[var(--bh-space-3xl-16)]`}>
                  <div className="flex size-[44px] shrink-0 flex-col items-center justify-center rounded-[var(--bh-radius-lg-8)] border border-[var(--bh-border-default)]">
                    <span className="bh-text-body-3xs-medium text-[var(--bh-content-subtle)]">{item.month}</span>
                    <span className="bh-text-body-sm-semibold text-[var(--bh-content-default)]">{item.day}</span>
                  </div>
                  <div className="flex min-w-0 flex-1 flex-col gap-[var(--bh-space-xxs-2)]">
                    <span className="bh-text-body-sm-medium text-[var(--bh-content-default)]">{item.title}</span>
                    <span className="bh-text-body-2xs-regular text-[var(--bh-content-subtle)]">{item.dates}</span>
                  </div>
                  {item.pending && decision === "pending" ? (
                    <>
                      <Button onClick={() => setDecision("declined")} size="sm" variant="ghost">
                        Decline
                      </Button>
                      <Button onClick={() => setDecision("approved")} size="sm">
                        Approve
                      </Button>
                    </>
                  ) : item.pending && decision === "declined" ? (
                    <span className="bh-text-body-xs-medium text-[var(--bh-content-danger-default)]">Declined</span>
                  ) : (
                    <span className="flex items-center gap-[var(--bh-space-xs-4)] text-[var(--bh-content-success-default)]">
                      <span className="bh-text-body-xs-medium">Approved</span>
                      <CheckIcon aria-hidden="true" className="size-[var(--bh-space-3xl-16)]" />
                    </span>
                  )}
                </div>
              ))}
            </div>
          </Section>

          <Section title="Payroll">
            <div className={listCard}>
              {payroll.map((item) => (
                <div key={item.title} className={`${listRow} p-[var(--bh-space-3xl-16)]`}>
                  <div className="flex min-w-0 flex-1 flex-col gap-[var(--bh-space-xxs-2)]">
                    <span className="bh-text-body-sm-medium text-[var(--bh-content-default)]">{item.title}</span>
                    <span className="bh-text-body-2xs-regular text-[var(--bh-content-subtle)]">{item.note}</span>
                  </div>
                  <span className="bh-text-body-sm-medium text-[var(--bh-content-default)]">{item.amount}</span>
                </div>
              ))}
            </div>
          </Section>

          <Section title="Contract">
            <dl className={`m-0 ${listCard}`}>
              {contract.map((item) => (
                <div key={item.label} className={`${listRow} px-[var(--bh-space-3xl-16)] py-[var(--bh-space-xl-12)]`}>
                  <dt className="flex-1 bh-text-body-sm-medium text-[var(--bh-content-default)]">{item.label}</dt>
                  <dd className="m-0 flex flex-col items-end">
                    <span className="bh-text-body-sm-regular text-[var(--bh-content-default)]">{item.value}</span>
                    {item.note && (
                      <span className="bh-text-body-2xs-regular text-[var(--bh-content-subtle)]">{item.note}</span>
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </Section>
        </div>
      </div>
    </div>
  )
}
