import * as React from "react"

import {
  DataTable,
  type TableColumn,
  type TableRowBase,
  type TableSortState,
} from "@/components/ui/expanded/Table"

// Each owner keeps one library portrait.
const ownerPortraits: Record<string, string> = {
  "Ahmed Galal": new URL("../../assets/avatars/avatar-01.jpg", import.meta.url).href,
  "Salma Nabil": new URL("../../assets/avatars/avatar-06.jpg", import.meta.url).href,
  "Menna Hassan": new URL("../../assets/avatars/avatar-02.jpg", import.meta.url).href,
  "Laila Mansour": new URL("../../assets/avatars/avatar-04.jpg", import.meta.url).href,
}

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
    owner: "Menna Hassan",
    progress: 92,
    project: "Nile Shipping tracker",
    status: "Ready",
    updated: "Today",
  },
  {
    id: "rtl-matrix",
    owner: "Laila Mansour",
    progress: 74,
    project: "Moshtohor Farms launch",
    status: "Review",
    updated: "Yesterday",
  },
  {
    id: "data-table",
    owner: "Ahmed Galal",
    progress: 58,
    project: "Atrib Clinics booking",
    status: "Review",
    updated: "Nov 12",
  },
  {
    id: "audit-backgrounds",
    owner: "Salma Nabil",
    progress: 41,
    project: "Qalyubia Fresh dashboard",
    status: "Blocked",
    updated: "Nov 10",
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
    item: (row) => ({
      type: "avatarText",
      name: row.owner,
      caption: row.status,
      src: ownerPortraits[row.owner],
    }),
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
      description="Atrib Labs client work across Banha and Qalyubia, from first brief to launch day."
      onSelectedRowIdsChange={setSelectedRows}
      onSortChange={setSort}
      pagination={{ pageSize: 3 }}
      rows={rows}
      search={{ label: "Search projects", placeholder: "Search projects..." }}
      selectedRowIds={selectedRows}
      sort={sort}
      title="Client projects"
    />
  )
}
