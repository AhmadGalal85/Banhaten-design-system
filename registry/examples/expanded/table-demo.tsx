import * as React from "react"

import {
  DataTable,
  type TableColumn,
  type TableRowBase,
  type TableSortState,
} from "@/components/ui/expanded/Table"

type ProjectRow = TableRowBase & {
  owner: string
  progress: number
  project: string
  status: "Ready" | "Review" | "Blocked"
  updated: string
}

const rows: ProjectRow[] = [
  {
    id: "token-contract",
    owner: "Maya Chen",
    progress: 92,
    project: "Token contract",
    status: "Ready",
    updated: "Today",
  },
  {
    id: "rtl-matrix",
    owner: "Nora Ali",
    progress: 74,
    project: "RTL matrix",
    status: "Review",
    updated: "Yesterday",
  },
  {
    id: "data-table",
    owner: "Ahmed Galal",
    progress: 58,
    project: "Data table",
    status: "Review",
    updated: "Jun 12",
  },
  {
    id: "audit-backgrounds",
    owner: "Leila Haddad",
    progress: 41,
    project: "Audit backgrounds",
    status: "Blocked",
    updated: "Jun 10",
  },
]

const columns: TableColumn<ProjectRow>[] = [
  { id: "selection", kind: "selection", width: 36 },
  {
    id: "project",
    header: "Project",
    item: (row) => ({ type: "text", value: row.project, weight: "medium" }),
    minWidth: 220,
    searchValue: (row) => row.project,
    sortable: true,
    sortValue: (row) => row.project,
    width: "fill",
  },
  {
    id: "owner",
    header: "Owner",
    item: (row) => ({ type: "avatarText", name: row.owner, caption: row.status }),
    searchValue: (row) => row.owner,
    sortable: true,
    sortValue: (row) => row.owner,
    width: 180,
  },
  {
    id: "status",
    header: "Status",
    item: (row) => ({
      type: "badges",
      items: [
        {
          dot: true,
          label: row.status,
          tone:
            row.status === "Ready"
              ? "success"
              : row.status === "Review"
                ? "amber"
                : "danger",
        },
      ],
    }),
    searchValue: (row) => row.status,
    sortable: true,
    sortValue: (row) => row.status,
    width: 132,
  },
  {
    id: "progress",
    header: "Progress",
    item: (row) => ({ type: "progress", value: row.progress, label: `${row.progress}%` }),
    sortable: true,
    sortValue: (row) => row.progress,
    width: 150,
  },
  {
    id: "updated",
    header: "Updated",
    item: (row) => ({ type: "text", value: row.updated, tone: "subtle" }),
    searchValue: (row) => row.updated,
    sortable: true,
    sortValue: (row) => row.updated,
    width: 118,
  },
]

export function TableDemo() {
  const [selectedRows, setSelectedRows] = React.useState<string[]>(["token-contract"])
  const [sort, setSort] = React.useState<TableSortState>({
    columnId: "project",
    direction: "asc",
  })

  return (
    <DataTable
      actions={[
        { label: "Export", variant: "soft" },
        { label: "Create", variant: "default" },
      ]}
      bulkActions={[{ label: "Archive", variant: "outline" }]}
      columns={columns}
      description="Search, sort, select, paginate, and act on a compact operational dataset."
      onSelectedRowIdsChange={setSelectedRows}
      onSortChange={setSort}
      pagination={{ pageSize: 3 }}
      rows={rows}
      search={{ label: "Search projects", placeholder: "Search projects..." }}
      selectedRowIds={selectedRows}
      sort={sort}
      title="Component Operations"
    />
  )
}
