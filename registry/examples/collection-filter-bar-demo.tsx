"use client"

import * as React from "react"

import { CardSurface } from "@/components/ui/card"
import { DatePicker } from "@/components/ui/date-picker"
import { Field, FieldLabel } from "@/components/ui/field"
import {
  Select,
  SelectMenuItem,
} from "@/components/ui/select"
import {
  ToolbarButton,
  ToolbarSearch,
} from "@/components/ui/toolbar"

const typeLabels = {
  everything: "Everything",
  articles: "Textbooks",
  videos: "Novels",
}

const orderLabels = {
  recent: "Recently added",
  oldest: "Oldest first",
  title: "Title",
}

export function CollectionFilterBarDemo() {
  const [typeFilter, setTypeFilter] = React.useState<keyof typeof typeLabels>(
    "everything"
  )
  const [order, setOrder] = React.useState<keyof typeof orderLabels>("recent")
  const [dateRevision, setDateRevision] = React.useState(0)

  return (
    <CardSurface className="w-full p-[var(--bh-space-3xl-16)]">
    <form
      aria-label="Collection filters"
      data-recipe="collection-filter-bar"
      className="grid w-full min-w-0 gap-[var(--bh-space-xl-12)]"
      onReset={() => {
        setTypeFilter("everything")
        setOrder("recent")
        setDateRevision((revision) => revision + 1)
      }}
    >
      <ToolbarSearch
        aria-label="Search books"
        density="default"
        placeholder="Search titles, authors, or shelves"
        shortcutKeys={["Mod", "F"]}
        width="full"
      />

      <div className="flex min-w-0 flex-wrap items-end gap-[var(--bh-space-xl-12)]">
        <Field
          className="flex-[1_1_var(--bh-date-trigger-width)]"
          controlId="collection-filter-from"
        >
          <FieldLabel tone="subtle">From</FieldLabel>
          <DatePicker
            key={`from-${dateRevision}`}
            className="w-full"
            density="default"
            placeholder="dd/mm/yyyy"
            triggerClassName="w-full"
            triggerProps={{ id: "collection-filter-from" }}
          />
        </Field>

        <Field
          className="flex-[1_1_var(--bh-date-trigger-width)]"
          controlId="collection-filter-to"
        >
          <FieldLabel tone="subtle">To</FieldLabel>
          <DatePicker
            key={`to-${dateRevision}`}
            className="w-full"
            density="default"
            placeholder="dd/mm/yyyy"
            triggerClassName="w-full"
            triggerProps={{ id: "collection-filter-to" }}
          />
        </Field>

        <Field
          className="flex-[1_1_var(--bh-date-trigger-width)]"
          controlId="collection-filter-type"
        >
          <FieldLabel tone="subtle">Type</FieldLabel>
          <Select
            className="w-full"
            density="default"
            onValueChange={(value) =>
              setTypeFilter(value as keyof typeof typeLabels)
            }
            selectValue={typeFilter}
            triggerId="collection-filter-type"
            value={typeLabels[typeFilter]}
          >
            <SelectMenuItem label="Everything" value="everything" />
            <SelectMenuItem label="Textbooks" value="articles" />
            <SelectMenuItem label="Novels" value="videos" />
          </Select>
        </Field>

        <Field
          className="flex-[1_1_var(--bh-date-trigger-width)]"
          controlId="collection-filter-order"
        >
          <FieldLabel tone="subtle">Order</FieldLabel>
          <Select
            className="w-full"
            density="default"
            onValueChange={(value) =>
              setOrder(value as keyof typeof orderLabels)
            }
            selectValue={order}
            triggerId="collection-filter-order"
            value={orderLabels[order]}
          >
            <SelectMenuItem label="Recently added" value="recent" />
            <SelectMenuItem label="Oldest first" value="oldest" />
            <SelectMenuItem label="Title" value="title" />
          </Select>
        </Field>

        <div className="flex items-end">
          <ToolbarButton density="default" type="reset" variant="link">
            Reset
          </ToolbarButton>
        </div>
      </div>
    </form>
    </CardSurface>
  )
}
