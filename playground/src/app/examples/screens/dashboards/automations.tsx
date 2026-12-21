import * as React from "react"
import {
  AccountTree as AccountTreeIcon,
  Add as AddIcon,
  ArrowForward as ArrowForwardIcon,
  FilterList as FilterListIcon,
  Search as SearchIcon,
} from "@nine-thirty-five/material-symbols-react/sharp/500"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import type { TableColumn, TableRowBase } from "@/components/ui/expanded/Table"
import { RecordTable } from "../../shared/record-table"
import { Input } from "@/components/ui/input"
import { Pagination } from "@/components/ui/pagination"
import { blockClass } from "../../shared/block"

export const meta = {
  summary:
    "A store's automations: status filters, a selectable workflow table with run counts and status, and three featured templates.",
  components: ["Button", "Input", "Table", "Checkbox", "Badge", "Pagination"],
}

type Status = "Active" | "Inactive" | "Draft"

type AutomationRow = TableRowBase & {
  name: string
  trigger: string
  lastRun: string
  runs: number
  status: Status
}

const automations: AutomationRow[] = [
  { id: "a1", name: "Welcome new customers", trigger: "Customer created", lastRun: "Nov 05, 10:30 AM", runs: 128, status: "Active" },
  { id: "a2", name: "Abandoned checkout recovery", trigger: "Checkout abandoned", lastRun: "Nov 05, 09:15 AM", runs: 86, status: "Active" },
  { id: "a3", name: "Low inventory alert", trigger: "Inventory level changed", lastRun: "Never run", runs: 0, status: "Draft" },
  { id: "a4", name: "High-value order notification", trigger: "Order created", lastRun: "Nov 04, 04:20 PM", runs: 42, status: "Active" },
  { id: "a5", name: "Order fulfillment notification", trigger: "Order fulfilled", lastRun: "Nov 04, 02:45 PM", runs: 356, status: "Active" },
  { id: "a6", name: "Customer birthday discount", trigger: "Customer birthday", lastRun: "Nov 03, 08:00 AM", runs: 128, status: "Inactive" },
  { id: "a7", name: "New product announcement", trigger: "Product created", lastRun: "Nov 02, 11:30 AM", runs: 18, status: "Active" },
  { id: "a8", name: "Failed payment notification", trigger: "Payment failed", lastRun: "Nov 05, 08:45 AM", runs: 12, status: "Active" },
  { id: "a9", name: "Review request after delivery", trigger: "Order delivered", lastRun: "Nov 05, 07:10 AM", runs: 204, status: "Active" },
]

const columns: TableColumn<AutomationRow>[] = [
  { id: "select", kind: "selection", width: 48 },
  { id: "name", header: "Automation name", item: (row) => ({ type: "text", value: row.name, weight: "medium" }), width: "fill" },
  { id: "trigger", header: "Trigger", item: (row) => ({ type: "text", value: row.trigger }), width: 240 },
  { id: "lastRun", header: "Last run", item: (row) => ({ type: "text", tone: "subtle", value: row.lastRun }), width: 220 },
  { id: "runs", align: "end", header: "Runs", item: (row) => ({ type: "text", value: String(row.runs) }), width: 90 },
  {
    id: "status",
    header: "Status",
    item: (row) => ({ type: "badges", items: [{ label: row.status, tone: row.status === "Active" ? "success" : "neutral" }] }),
    width: 130,
  },
]

const templates = [
  {
    category: "Marketing",
    title: "Abandoned checkout recovery",
    body: "Automatically send reminder emails to customers who leave their checkout without completing a purchase.",
    usage: "Used by 1,432 stores",
  },
  {
    category: "Orders",
    title: "High-value order notification",
    body: "Alert your team whenever an order exceeds a predefined purchase amount.",
    usage: "Used by 932 stores",
  },
  {
    category: "Inventory",
    title: "Low inventory alert",
    body: "Notify your team when a product’s stock falls below a predefined threshold.",
    usage: "Used by 811 stores",
  },
]

const filters = ["All", "Active", "Inactive", "Draft"]

const cardClass =
  "rounded-[var(--bh-radius-2xl-12)] border border-[var(--bh-border-default)] bg-[var(--bh-bg-default)]"

export function Screen() {
  const [filter, setFilter] = React.useState("All")
  const [selected, setSelected] = React.useState<string[]>([])
  const [page, setPage] = React.useState(1)

  return (
    <div className={`${blockClass} flex flex-1 flex-col bg-[var(--bh-bg-default)]`}>
      <div className="flex items-center gap-[var(--bh-space-md-8)] border-b border-[var(--bh-border-subtle)] bg-[var(--bh-bg-subtle)] px-[var(--bh-space-3xl-16)] py-[var(--bh-space-md-8)] flex-wrap">
        <ArrowForwardIcon aria-hidden="true" className="size-[var(--bh-space-3xl-16)] text-[var(--bh-content-subtle)]" />
        <Button size="sm" variant="white">
          <AccountTreeIcon aria-hidden="true" data-icon="inline-start" />
          Automations
        </Button>
        <Button aria-label="New tab" size="icon-sm" variant="ghost">
          <AddIcon aria-hidden="true" />
        </Button>
      </div>

      <main className="flex flex-col gap-[var(--bh-space-4xl-20)] px-[var(--bh-space-6xl-32)] py-[var(--bh-space-5xl-24)] @max-[640px]/block:p-4">
        <header className="flex flex-col gap-[var(--bh-space-xxs-2)]">
          <h1 className="m-0 bh-text-heading-sm-medium text-[var(--bh-content-default)]">Automations</h1>
          <p className="m-0 bh-text-body-sm-regular text-[var(--bh-content-subtle)]">
            Manage your workflows and discover templates to automate your store operations.
          </p>
        </header>

        <section aria-label="Automations" className={`${cardClass} flex flex-col overflow-hidden`}>
          <div className="flex items-center gap-[var(--bh-space-xs-4)] border-b border-[var(--bh-border-subtle)] p-[var(--bh-space-xl-12)] flex-wrap">
            {filters.map((name) => (
              <Button
                aria-pressed={filter === name}
                key={name}
                onClick={() => setFilter(name)}
                size="sm"
                variant={filter === name ? "soft" : "ghost"}
              >
                {name}
              </Button>
            ))}
            <span className="flex-1" />
            <Button aria-label="Filter" size="icon-sm" variant="secondary">
              <FilterListIcon aria-hidden="true" />
            </Button>
            <Input
              aria-label="Search automations"
              className="w-[260px] @max-[640px]/block:w-full max-w-full"
              hasLabel={false}
              leadingIcon={<SearchIcon aria-hidden="true" />}
              placeholder="Search by name"
              size="sm"
              type="search"
            />
          </div>
          <RecordTable
            columns={columns}
            framed={false}
            onSelectedRowIdsChange={setSelected}
            rows={automations}
            selectedRowIds={selected}
            size="sm"
            summarize={(row) => ({
              title: row.name,
              caption: row.trigger,
              value: row.status,
              details: [["Last run", row.lastRun], ["Runs", row.runs]],
            })}
          />
          <div className="flex items-center justify-between border-t border-[var(--bh-border-subtle)] px-[var(--bh-space-3xl-16)] py-[var(--bh-space-xl-12)] flex-wrap gap-2">
            <p className="m-0 bh-text-body-xs-regular text-[var(--bh-content-subtle)]">Viewing 1 to 9 of 145 automations</p>
            <Pagination
              aria-label="Automations pagination"
              onPageChange={setPage}
              page={page}
              showCaption={false}
              variant="ghost"
            />
          </div>
        </section>

        <section
          aria-labelledby="featured-title"
          className={`${cardClass} flex flex-col gap-[var(--bh-space-xl-12)] p-[var(--bh-space-3xl-16)]`}
        >
          <div className="flex flex-col gap-[var(--bh-space-xxs-2)]">
            <h2 className="m-0 bh-text-body-sm-medium text-[var(--bh-content-default)]" id="featured-title">
              Featured automation templates
            </h2>
            <p className="m-0 bh-text-body-xs-regular text-[var(--bh-content-subtle)]">
              Get started quickly with ready-to-use workflows for your store.
            </p>
          </div>
          <div className="grid grid-cols-3 gap-[var(--bh-space-xl-12)] @max-4xl/block:grid-cols-2 @max-xl/block:grid-cols-1">
            {templates.map((template) => (
              <article
                className={`${cardClass} flex flex-col items-start gap-[var(--bh-space-md-8)] p-[var(--bh-space-3xl-16)]`}
                key={template.title}
              >
                <Badge badgeStyle="light" color="neutral" size="sm">
                  {template.category}
                </Badge>
                <div className="flex flex-col gap-[var(--bh-space-xxs-2)]">
                  <h3 className="m-0 bh-text-body-lg-medium text-[var(--bh-content-default)]">{template.title}</h3>
                  <p className="m-0 bh-text-body-xs-regular text-[var(--bh-content-subtle)]">{template.body}</p>
                </div>
                <div className="flex w-full items-center justify-between bh-text-body-2xs-regular text-[var(--bh-content-subtle)]">
                  <span>By Store Platform</span>
                  <span>{template.usage}</span>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
    </div>
  )
}
