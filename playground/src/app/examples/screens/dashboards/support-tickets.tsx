import * as React from "react"
import {
  Add as AddIcon,
  Cancel as CancelIcon,
  Check as CheckIcon,
  CheckCircle as CheckCircleIcon,
  Bolt as BoltIcon,
  ConfirmationNumber as TicketIcon,
  Forum as ForumIcon,
  Group as GroupIcon,
  Help as HelpIcon,
  Quickreply as MacroIcon,
  Inbox as InboxIcon,
  KeyboardArrowDown as KeyboardArrowDownIcon,
  MoreHoriz as MoreHorizIcon,
  Person as PersonIcon,
  RadioButtonUnchecked as RadioButtonUncheckedIcon,
  Schedule as ScheduleIcon,
  Search as SearchIcon,
  Settings as SettingsIcon,
  Table as TableIcon,
} from "@nine-thirty-five/material-symbols-react/sharp/500"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Divider } from "@/components/ui/divider"
import type { TableColumn, TableRowBase } from "@/components/ui/expanded/Table"
import { RecordTable } from "../../shared/record-table"
import { Timeline, type TimelineItemState } from "@/components/ui/expanded/Timeline"
import { Input } from "@/components/ui/input"
import { Pagination } from "@/components/ui/pagination"
import { TabsList, TabsRoot, TabsTrigger } from "@/components/ui/tabs"
import { castPortrait } from "@/lib/portraits"

import { ExampleAppShell, ExampleSidebar } from "../../shared/app-shell"

export const meta = {
  summary:
    "A support inbox: ticket views, filters and a sortable ticket table whose progress column walks each ticket from received to solved.",
  components: ["Sidebar", "Button", "Tabs", "Input", "Divider", "Table", "Timeline", "Badge", "Pagination"],
}

type Status = "Open" | "Waiting" | "Solved" | "Closed"
type Step = "f" | "a" | "i"

type TicketRow = TableRowBase & {
  ticket: string
  steps: [Step, Step, Step, Step]
  status: Status
  updated: string
  subject: string
  customer: string
}

const tickets: TicketRow[] = [
  { id: "4120", ticket: "TCK-4120", steps: ["f", "a", "i", "i"], status: "Open", updated: "2 min ago", subject: "Card charged twice", customer: "Nour Hany" },
  { id: "4119", ticket: "TCK-4119", steps: ["f", "f", "a", "i"], status: "Waiting", updated: "18 min ago", subject: "Parcel stuck in Tanta", customer: "Wesam Tarek" },
  { id: "4118", ticket: "TCK-4118", steps: ["f", "a", "i", "i"], status: "Open", updated: "1 hour ago", subject: "Change billing email", customer: "Zeina Farouk" },
  { id: "4117", ticket: "TCK-4117", steps: ["f", "f", "f", "a"], status: "Solved", updated: "2 hours ago", subject: "App crashes on login", customer: "Malek Adel" },
  { id: "4116", ticket: "TCK-4116", steps: ["f", "f", "f", "a"], status: "Solved", updated: "3 hours ago", subject: "Add two more seats", customer: "Laila Mansour" },
  { id: "4115", ticket: "TCK-4115", steps: ["f", "f", "a", "i"], status: "Waiting", updated: "Yesterday", subject: "Refund for order #7712", customer: "Seif Mahmoud" },
  { id: "4114", ticket: "TCK-4114", steps: ["f", "a", "i", "i"], status: "Open", updated: "Yesterday", subject: "Invoice shows old address", customer: "Salma Nabil" },
  { id: "4113", ticket: "TCK-4113", steps: ["a", "i", "i", "i"], status: "Closed", updated: "Mon", subject: "Reset email missing", customer: "Farida Mostafa" },
  { id: "4112", ticket: "TCK-4112", steps: ["f", "f", "f", "a"], status: "Solved", updated: "Mon", subject: "Upgrade to yearly plan", customer: "Menna Hassan" },
  { id: "4111", ticket: "TCK-4111", steps: ["f", "a", "i", "i"], status: "Open", updated: "Sun", subject: "Export does not finish", customer: "Naguib Fawzy" },
  { id: "4110", ticket: "TCK-4110", steps: ["f", "f", "a", "i"], status: "Waiting", updated: "Sun", subject: "Wrong VAT on receipt", customer: "Omar Sherif" },
  { id: "4109", ticket: "TCK-4109", steps: ["f", "f", "f", "a"], status: "Solved", updated: "Sat", subject: "Delete my old account", customer: "Hana Youssef" },
]

const stepState: Record<Step, TimelineItemState> = { a: "active", f: "finished", i: "inactive" }
const stepIcons = [InboxIcon, PersonIcon, ForumIcon, CheckIcon]
const stepLabels = ["Received", "Assigned", "Replied", "Solved"]

const statusBadge: Record<Status, { color: "blue" | "amber" | "green" | "neutral"; icon: React.ReactNode }> = {
  Closed: { color: "neutral", icon: <CancelIcon aria-hidden="true" /> },
  Open: { color: "blue", icon: <RadioButtonUncheckedIcon aria-hidden="true" /> },
  Solved: { color: "green", icon: <CheckCircleIcon aria-hidden="true" /> },
  Waiting: { color: "amber", icon: <ScheduleIcon aria-hidden="true" /> },
}

function progressText({ steps }: TicketRow) {
  return `${steps.filter((step) => step === "f").length} of ${steps.length} complete`
}

const columns: TableColumn<TicketRow>[] = [
  { id: "ticket", header: "Ticket", sortable: true, item: (row) => ({ type: "text", value: row.ticket }), width: 100 },
  {
    id: "progress",
    header: "Progress",
    sortable: true,
    // Let the timeline absorb width changes while keeping the actions in view.
    renderCell: (row) => (
      <div className="w-full max-w-[248px]">
        <span className="@min-[930px]/records:hidden">{progressText(row)}</span>
        <Timeline
          className="@max-[930px]/records:hidden!"
          ariaLabel={`${row.ticket} progress`}
          orientation="horizontal"
          steps={row.steps.map((step, index) => {
            const Icon = stepIcons[index]
            return {
              icon: <Icon aria-hidden="true" className="size-[var(--bh-space-3xl-16)]" />,
              id: stepLabels[index],
              showLine: index < 3,
              state: stepState[step],
            }
          })}
          variant="icon"
        />
      </div>
    ),
    width: "fill",
  },
  {
    id: "status",
    header: "Status",
    sortable: true,
    renderCell: (row) => (
      <Badge badgeStyle="light" color={statusBadge[row.status].color} size="xs" type="leading-icon">
        {statusBadge[row.status].icon}
        {row.status}
      </Badge>
    ),
    width: 106,
  },
  { id: "updated", header: "Updated", sortable: true, item: (row) => ({ type: "text", value: row.updated }), width: 112 },
  { id: "subject", header: "Subject", sortable: true, item: (row) => ({ type: "text", value: row.subject }), width: 204 },
  {
    id: "customer",
    header: "Customer",
    sortable: true,
    item: (row) => ({ type: "avatarText", name: row.customer, src: castPortrait(row.customer, Number(row.id)) }),
    width: 169,
  },
  {
    id: "actions",
    kind: "actions",
    item: (row) => ({ type: "action", icon: "more", label: `More for ${row.ticket}`, onAction: () => {} }),
    width: 56,
  },
]

// TabsTrigger does not lay out a leading icon itself; the Tabs docs wrap icon + label in an inline-flex span.
const tabLabel = "inline-flex items-center gap-[var(--bh-space-md-8)]"
const tabIcon = "size-[18px] text-[var(--bh-content-muted)]"

export function Screen() {
  const [view, setView] = React.useState("all")
  const [page, setPage] = React.useState(2)

  return (
    <ExampleAppShell
      sidebar={
        <ExampleSidebar
          groups={[
            {
              label: "Support",
              items: [
                { label: "Inbox", icon: <InboxIcon /> },
                { label: "Tickets", icon: <TicketIcon />, active: true, badge: "New 2" },
                { label: "Customers", icon: <GroupIcon /> },
              ],
            },
            {
              label: "Settings",
              items: [
                { label: "Macros", icon: <MacroIcon /> },
                { label: "Help center", icon: <HelpIcon /> },
                { label: "Automations", icon: <BoltIcon /> },
              ],
            },
          ]}
          labelsOnly
          showSearch={false}
          user={false}
        />
      }
    >
      <main className="flex flex-1 flex-col gap-[var(--bh-space-4xl-20)] p-[var(--bh-space-5xl-24)] min-w-0 @max-[640px]/block:p-4">
        <header className="flex items-center justify-between flex-wrap gap-3">
          <div className="flex items-center gap-[var(--bh-space-xl-12)] flex-wrap @max-md/block:gap-2">
            <h1 className="m-0 bh-text-heading-md-semibold text-[var(--bh-content-default)]">Tickets</h1>
            <MoreHorizIcon aria-hidden="true" className="size-[18px] text-[var(--bh-content-subtle)]" />
          </div>
          <div className="flex items-center gap-[var(--bh-space-xl-12)] flex-wrap">
            <Button size="lg" variant="soft">
              <SettingsIcon aria-hidden="true" data-icon="inline-start" />
              View settings
            </Button>
            <Button size="lg">
              <AddIcon aria-hidden="true" data-icon="inline-start" />
              New ticket
            </Button>
          </div>
        </header>

        <div className="flex flex-col gap-[var(--bh-space-3xl-16)] min-w-0">
          <TabsRoot onValueChange={setView} value={view}>
            <TabsList aria-label="Ticket views" size="md" variant="underline">
              <TabsTrigger value="all">
                <span className={tabLabel}>
                  <InboxIcon aria-hidden="true" className={tabIcon} />
                  All tickets
                </span>
              </TabsTrigger>
              <TabsTrigger value="waiting">
                <span className={tabLabel}>
                  <ScheduleIcon aria-hidden="true" className={tabIcon} />
                  Waiting
                </span>
              </TabsTrigger>
              <TabsTrigger value="solved">
                <span className={tabLabel}>
                  <CheckCircleIcon aria-hidden="true" className={tabIcon} />
                  Solved
                </span>
              </TabsTrigger>
              <TabsTrigger value="new-view">
                <span className={tabLabel}>
                  <AddIcon aria-hidden="true" className={tabIcon} />
                  View
                </span>
              </TabsTrigger>
            </TabsList>
          </TabsRoot>

          <div className="flex items-center justify-between flex-wrap gap-3">
            <div className="flex items-center gap-[var(--bh-space-xl-12)] flex-wrap">
              <Input
                aria-label="Search tickets"
                className="w-[190px] @max-[640px]/block:w-full max-w-full"
                hasLabel={false}
                leadingIcon={<SearchIcon aria-hidden="true" />}
                placeholder="Search"
                size="sm"
                type="search"
              />
              <Button size="sm" variant="secondary">
                1 Mar - 31 Mar
                <KeyboardArrowDownIcon aria-hidden="true" data-icon="inline-end" />
              </Button>
              <Button size="sm" variant="secondary">
                All statuses
                <KeyboardArrowDownIcon aria-hidden="true" data-icon="inline-end" />
              </Button>
              <Button size="sm" variant="secondary">
                More filters
                <KeyboardArrowDownIcon aria-hidden="true" data-icon="inline-end" />
              </Button>
              <Divider className="h-[var(--bh-space-6xl-32)]" direction="vertical" />
              <Button inline size="default" underline variant="link">
                Clear
              </Button>
            </div>
            <Button size="sm" variant="secondary">
              <TableIcon aria-hidden="true" data-icon="inline-start" />
              Manage table
            </Button>
          </div>
        </div>

        <RecordTable
          columns={columns}
          framed={false}
          rows={tickets}
          size="sm"
          summarize={(row) => ({
            title: row.subject,
            caption: row.customer,
            value: row.status,
            details: [["Ticket", row.ticket], ["Updated", row.updated], ["Progress", progressText(row)]],
          })}
        />

        <Pagination aria-label="Tickets pagination" className="max-w-full @max-[640px]/block:overflow-x-auto" onPageChange={setPage} page={page} />
      </main>
    </ExampleAppShell>
  )
}
