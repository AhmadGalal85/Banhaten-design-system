import * as React from "react"
import {
  CalendarMonth as CalendarMonthIcon,
  FilterList as FilterListIcon,
  SwapVert as SwapVertIcon,
  ViewKanban as ViewKanbanIcon,
  ViewList as ViewListIcon,
} from "@nine-thirty-five/material-symbols-react/sharp/500"

import { Button } from "@/components/ui/button"
import { Divider } from "@/components/ui/divider"
import { Select, SelectMenuItem } from "@/components/ui/select"
import { TabsList, TabsRoot, TabsTrigger } from "@/components/ui/tabs"
import { ToggleField } from "@/components/ui/toggle"
import { blockClass } from "../../shared/block"

export const meta = {
  summary: "A board display settings panel: layout switch, group and sort pickers, and which fields show on cards.",
  components: ["Button", "Tabs", "Select", "Divider", "Toggle"],
}

const fields = [
  { id: "assignee", label: "Assignee", on: true },
  { id: "due", label: "Due date", on: true },
  { id: "labels", label: "Labels", on: false },
  { id: "subtasks", label: "Subtasks", on: true },
  { id: "time", label: "Time tracked", on: false },
]

const defaults = Object.fromEntries(fields.map((field) => [field.id, field.on]))

export function Screen() {
  const [layout, setLayout] = React.useState("board")
  const [values, setValues] = React.useState<Record<string, boolean>>(defaults)

  return (
    <section
      aria-label="Display"
      className={`${blockClass} flex w-full max-w-[320px] flex-col gap-[var(--bh-space-3xl-16)] rounded-[var(--bh-radius-3xl-16)] border border-[var(--bh-border-default)] bg-[var(--bh-bg-default)] p-[var(--bh-space-3xl-16)] shadow-[var(--elevation-03)]`}
    >
      <header className="flex items-center justify-between">
        <h2 className="m-0 bh-text-body-md-semibold text-[var(--bh-content-default)]">Display</h2>
        <Button
          inline
          onClick={() => {
            setLayout("board")
            setValues(defaults)
          }}
          size="default"
          variant="link"
        >
          Reset
        </Button>
      </header>

      <TabsRoot onValueChange={setLayout} value={layout}>
        <TabsList aria-label="Layout" fullWidth size="md" variant="segment">
          {/* TabsTrigger has no icon slot; the docs ("With icons") wrap icon + label in an inline-flex span. */}
          <TabsTrigger value="board">
            <span className="flex items-center gap-[var(--bh-space-xs-4)]">
              <ViewKanbanIcon aria-hidden="true" className="size-[18px]" />
              Board
            </span>
          </TabsTrigger>
          <TabsTrigger value="list">
            <span className="flex items-center gap-[var(--bh-space-xs-4)]">
              <ViewListIcon aria-hidden="true" className="size-[18px]" />
              List
            </span>
          </TabsTrigger>
          <TabsTrigger value="calendar">
            <span className="flex items-center gap-[var(--bh-space-xs-4)]">
              <CalendarMonthIcon aria-hidden="true" className="size-[18px]" />
              Calendar
            </span>
          </TabsTrigger>
        </TabsList>
      </TabsRoot>

      <Select
        defaultSelectValue="status"
        label="Group by"
        leadingIcon={<FilterListIcon aria-hidden="true" />}
        size="md"
        state="filled"
      >
        <SelectMenuItem label="Status" value="status" />
        <SelectMenuItem label="Assignee" value="assignee" />
        <SelectMenuItem label="Priority" value="priority" />
      </Select>

      <Select
        defaultSelectValue="due"
        label="Sort by"
        leadingIcon={<SwapVertIcon aria-hidden="true" />}
        size="md"
        state="filled"
      >
        <SelectMenuItem label="Due date" value="due" />
        <SelectMenuItem label="Created" value="created" />
        <SelectMenuItem label="Priority" value="priority" />
      </Select>

      <Divider className="w-full" />

      <h3 className="m-0 bh-text-body-sm-semibold text-[var(--bh-content-subtle)]">Show on cards</h3>

      <div className="flex flex-col gap-[var(--bh-space-xl-12)]">
        {fields.map((field) => (
          <ToggleField
            key={field.id}
            checked={values[field.id]}
            className="w-full"
            controlPosition="end"
            label={field.label}
            onCheckedChange={(checked) => setValues((current) => ({ ...current, [field.id]: checked }))}
            size="md"
          />
        ))}
      </div>
    </section>
  )
}
