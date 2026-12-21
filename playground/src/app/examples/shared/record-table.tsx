import type * as React from "react"
import { KeyboardArrowDown as ExpandRowIcon } from "@nine-thirty-five/material-symbols-react/sharp/500"

import { Checkbox } from "@/components/ui/checkbox"
import { Table, type TableProps, type TableRowBase } from "@/components/ui/expanded/Table"

type RecordSummary = {
  title: string
  caption: string
  value: React.ReactNode
  details: [label: string, value: React.ReactNode][]
  actions?: React.ReactNode
}

// Respond to the width of the table's column, which can be much narrower
// than the screen when a navigation rail or a secondary panel is open.
export function RecordTable<Row extends TableRowBase>({
  compact = false,
  summarize,
  ...table
}: TableProps<Row> & {
  /** Short line items can keep their columns in a narrower detail panel. */
  compact?: boolean
  summarize: (row: Row) => RecordSummary
}) {
  const { rows, selectedRowIds = [], onSelectedRowIdsChange } = table
  const tableLayout = compact ? "@max-[640px]/records:hidden" : "@max-[880px]/records:hidden"
  const listLayout = compact ? "@min-[640px]/records:hidden" : "@min-[880px]/records:hidden"
  return (
    <div className="@container/records min-w-0">
      <div className={tableLayout}>
        <Table minWidth={0} {...table} />
      </div>
      <ul className={`m-0 list-none divide-y divide-[var(--bh-border-subtle)] p-0 ${listLayout}`}>
        {rows.map((row) => {
          const { title, caption, value, details, actions } = summarize(row)
          return (
            <li key={row.id} className="flex items-start gap-3 p-4 @max-xs/records:p-3">
              {onSelectedRowIdsChange && (
                <Checkbox
                  aria-label={`Select ${title}`}
                  checked={selectedRowIds.includes(row.id)}
                  className="mt-1"
                  disabled={row.state === "disabled"}
                  onCheckedChange={(checked) => onSelectedRowIdsChange(checked
                    ? [...selectedRowIds, row.id]
                    : selectedRowIds.filter((id) => id !== row.id))}
                />
              )}
              <details className="group/record min-w-0 flex-1">
                <summary className="flex cursor-pointer list-none items-center gap-3 [&::-webkit-details-marker]:hidden">
                  <span className="grid min-w-0 flex-1 gap-1 [overflow-wrap:anywhere]">
                    <span className="bh-text-body-sm-medium text-[var(--bh-content-default)]">{title}</span>
                    <span className="bh-text-body-xs-regular text-[var(--bh-content-subtle)]">{caption}</span>
                  </span>
                  <span className="max-w-[40%] text-end bh-text-body-sm-medium">{value}</span>
                  <ExpandRowIcon className="size-[18px] shrink-0 text-[var(--bh-content-muted)] group-open/record:rotate-180" />
                </summary>
                <dl className="mt-3 grid gap-2 rounded-lg bg-[var(--bh-bg-subtle)] p-3 bh-text-body-sm-regular">
                  {details.map(([label, content]) => (
                    <div className="flex flex-wrap justify-between gap-x-3 gap-y-1" key={label}>
                      <dt className="text-[var(--bh-content-subtle)]">{label}</dt>
                      <dd className="m-0 min-w-0 [overflow-wrap:anywhere]">{content}</dd>
                    </div>
                  ))}
                </dl>
                {actions && <div className="mt-3 flex flex-wrap justify-end gap-2">{actions}</div>}
              </details>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
