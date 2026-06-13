import * as React from "react"

import { Button } from "@/components/ui/button"
import {
  DataTable,
  Table,
  type DataTableFilter,
  type TableColumn,
  type TableDirection,
  type TableItem,
  type TableRowBase,
  type TableSize,
  type TableSortState,
} from "@/banban-components/Table"
import {
  ComponentInspector,
  ControlGroup,
  InspectorPropertyRows,
  PropertySection,
  SectionHeader,
  ZoomControl,
  ZoomStage,
} from "../../playground/shared"
import { DemoCard } from "./shared"

type VariantRow = TableRowBase & {
  example: TableItem
  note: string
  variant: string
}

type VariantGroup = {
  columns?: TableColumn<VariantRow>[]
  dir?: TableDirection
  id: string
  rows: VariantRow[]
  title: string
}

const previewImageBlue =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='44' height='44' viewBox='0 0 44 44'%3E%3Crect width='44' height='44' rx='10' fill='%23EBF5FF'/%3E%3Ccircle cx='16' cy='17' r='5' fill='%233276FF'/%3E%3Cpath d='M7 35 20 24l7 6 5-5 5 10H7Z' fill='%230BAE45'/%3E%3C/svg%3E"
const previewImageAmber =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='44' height='44' viewBox='0 0 44 44'%3E%3Crect width='44' height='44' rx='10' fill='%23FFF5D1'/%3E%3Cpath d='M11 31 21 11l12 20H11Z' fill='%23F7C407'/%3E%3Ccircle cx='29' cy='15' r='4' fill='%23E8172C'/%3E%3C/svg%3E"
const previewImageGreen =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='44' height='44' viewBox='0 0 44 44'%3E%3Crect width='44' height='44' rx='10' fill='%23DBFFE8'/%3E%3Cpath d='M12 29c6-14 16-14 20 0' fill='none' stroke='%230BAE45' stroke-width='5' stroke-linecap='round'/%3E%3Ccircle cx='22' cy='20' r='5' fill='%2303A980'/%3E%3C/svg%3E"

const compactTableStyle = {
  "--ds-table-min-width": "0px",
} as React.CSSProperties

const baseVariantColumns: TableColumn<VariantRow>[] = [
  {
    id: "variant",
    header: "Use case",
    width: 170,
    sortable: true,
    item: (row) => ({ type: "text", value: row.variant, weight: "medium" }),
  },
  {
    id: "example",
    header: "Example",
    width: "fill",
    minWidth: 220,
    item: (row) => row.example,
  },
  {
    id: "note",
    header: "State",
    width: 140,
    item: (row) => ({ type: "text", value: row.note, tone: "subtle" }),
  },
]

const selectableVariantColumns: TableColumn<VariantRow>[] = [
  { id: "selection", width: 42, kind: "selection" },
  ...baseVariantColumns,
]

const identityRows: VariantRow[] = [
  {
    id: "identity-checkbox",
    variant: "Checkbox item",
    example: { type: "checkbox", checked: true, indeterminate: true },
    note: "Mixed state",
  },
  {
    id: "identity-avatar-text",
    variant: "Avatar + text",
    example: { type: "avatarText", name: "Maya Chen", caption: "Product designer" },
    note: "Name + caption",
  },
  {
    id: "identity-only-avatar",
    variant: "Only avatar",
    example: { type: "onlyAvatar", alt: "Ahmed Galal" },
    note: "Initials fallback",
  },
  {
    id: "identity-avatar-stack",
    variant: "Avatar stack",
    example: {
      type: "avatarStack",
      avatars: [{ alt: "Maya Chen" }, { alt: "Nora Ali" }, { alt: "Sam Rivera" }],
      canAdd: true,
      count: 4,
    },
    note: "Group + add",
  },
]

const contentRows: VariantRow[] = [
  {
    id: "content-leading",
    variant: "Base leading",
    example: { type: "text", value: "Component audit", weight: "medium" },
    note: "Strong text",
  },
  {
    id: "content-regular",
    variant: "Base regular",
    example: { type: "text", value: "Design review" },
    note: "Default text",
  },
  {
    id: "content-subtle",
    variant: "Subtle",
    example: { type: "text", value: "Updated 2 min ago", tone: "subtle" },
    note: "Muted text",
  },
  {
    id: "content-file",
    variant: "File",
    example: { type: "file", label: "Report.pdf" },
    note: "File row",
  },
  {
    id: "content-brand",
    variant: "Brand logo + text",
    example: { type: "brandLogoText", label: "Banhaten" },
    note: "Logo cell",
  },
  {
    id: "content-image",
    variant: "Image",
    example: { type: "image", src: previewImageBlue, label: "Workspace" },
    note: "Media cell",
  },
]

const labelRows: VariantRow[] = [
  {
    id: "labels-badges",
    variant: "Badges",
    example: {
      type: "badges",
      items: [
        { dot: true, label: "Label", tone: "blue" },
        { label: "Label", tone: "fuchsia" },
        { label: "Label", tone: "amber" },
        { label: "Label", tone: "neutral" },
      ],
      maxVisible: 3,
    },
    note: "Overflow +1",
  },
  {
    id: "labels-status",
    variant: "Status badges",
    example: {
      type: "badges",
      items: [
        { dot: true, label: "Label", tone: "success" },
        { dot: true, label: "Label", tone: "warning" },
        { dot: true, label: "Label", tone: "danger" },
      ],
    },
    note: "Token tones",
  },
  {
    id: "labels-tags",
    variant: "Tags",
    example: { type: "tags", items: ["Label", "Label", "Label"] },
    note: "Inline chips",
  },
  {
    id: "labels-tags-overflow",
    variant: "Tags overflow",
    example: { type: "tags", items: ["Label", "Label", "Label", "Label", "Label"], maxVisible: 3 },
    note: "Overflow +2",
  },
]

const controlRows: VariantRow[] = [
  {
    id: "controls-rating",
    variant: "Rating",
    example: { type: "rating", value: 4 },
    note: "4 of 5",
  },
  {
    id: "controls-progress-brand",
    variant: "Progress",
    example: { type: "progress", value: 40, label: "40%", tone: "brand" },
    note: "Brand meter",
  },
  {
    id: "controls-progress-success",
    variant: "Progress success",
    example: { type: "progress", value: 82, label: "82%", tone: "success" },
    note: "Success meter",
  },
  {
    id: "controls-toggle-on",
    variant: "Toggle on",
    example: { type: "toggle", checked: true },
    note: "Active",
  },
  {
    id: "controls-toggle-off",
    variant: "Toggle off",
    example: { type: "toggle", checked: false },
    note: "Default",
  },
  {
    id: "controls-disabled",
    variant: "Disabled row",
    example: { type: "toggle", checked: false, disabled: true },
    note: "Read only",
    state: "disabled",
  },
]

const commerceActionRows: VariantRow[] = [
  {
    id: "commerce-payment",
    variant: "Payment",
    example: { type: "payment", brand: "maestro", label: "Maestro" },
    note: "Card brand",
  },
  {
    id: "commerce-payment-alt",
    variant: "Payment alt",
    example: { type: "payment", brand: "visa", label: "Visa" },
    note: "Second brand",
  },
  {
    id: "commerce-image-alt",
    variant: "Image alt",
    example: { type: "image", src: previewImageAmber, label: "Dashboard" },
    note: "Thumbnail",
  },
  {
    id: "commerce-action",
    variant: "Action",
    example: { type: "action", icon: "more", label: "Open row actions" },
    note: "Single icon",
  },
  {
    id: "commerce-action-group",
    variant: "Action Group",
    example: {
      type: "actionGroup",
      actions: [
        { icon: "view", label: "View row" },
        { icon: "edit", label: "Edit row" },
        { icon: "delete", label: "Delete row" },
      ],
    },
    note: "View / edit / delete",
  },
]

const rtlRows: VariantRow[] = [
  {
    id: "rtl-avatar-text",
    variant: "Avatar + text",
    example: { type: "avatarText", name: "Nora Ali", caption: "Localization lead" },
    note: "RTL",
  },
  {
    id: "rtl-tags",
    variant: "Tags",
    example: { type: "tags", items: ["Label", "Label", "Label"] },
    note: "Mirrored",
  },
  {
    id: "rtl-progress",
    variant: "Progress",
    example: { type: "progress", value: 64, label: "64%", tone: "brand" },
    note: "RTL fill",
  },
  {
    id: "rtl-image",
    variant: "Image",
    example: { type: "image", src: previewImageGreen, label: "Profile" },
    note: "Media",
  },
  {
    id: "rtl-actions",
    variant: "Action Group",
    example: {
      type: "actionGroup",
      actions: [
        { icon: "view", label: "View row" },
        { icon: "edit", label: "Edit row" },
        { icon: "delete", label: "Delete row" },
      ],
    },
    note: "Mirrored",
  },
]

const variantGroups: VariantGroup[] = [
  {
    id: "identity",
    title: "Selection and Identity",
    columns: selectableVariantColumns,
    rows: identityRows,
  },
  {
    id: "content",
    title: "Text and Media",
    rows: contentRows,
  },
  {
    id: "labels",
    title: "Labels and Tags",
    rows: labelRows,
  },
  {
    id: "controls",
    title: "Progress and Controls",
    rows: controlRows,
  },
  {
    id: "commerce-actions",
    title: "Payment and Actions",
    rows: commerceActionRows,
  },
  {
    id: "rtl",
    title: "RTL Mirror",
    dir: "rtl",
    rows: rtlRows,
  },
]

const tableSizes: TableSize[] = ["sm", "lg"]

type ProjectDataRow = TableRowBase & {
  owner: string
  priority: "High" | "Medium" | "Low"
  progress: number
  project: string
  status: "Ready" | "Review" | "Blocked"
  updated: string
}

type ProjectDataFilter = "All" | ProjectDataRow["status"]

const dataTableRows: ProjectDataRow[] = [
  {
    id: "token-contract",
    owner: "Maya Chen",
    priority: "High",
    progress: 92,
    project: "Token contract",
    status: "Ready",
    updated: "Today",
  },
  {
    id: "rtl-matrix",
    owner: "Nora Ali",
    priority: "High",
    progress: 74,
    project: "RTL matrix",
    status: "Review",
    updated: "Yesterday",
  },
  {
    id: "data-table",
    owner: "Ahmed Galal",
    priority: "Medium",
    progress: 58,
    project: "Data table",
    status: "Review",
    updated: "Jun 12",
  },
  {
    id: "registry-cli",
    owner: "Sam Rivera",
    priority: "Medium",
    progress: 86,
    project: "Registry CLI",
    status: "Ready",
    updated: "Jun 11",
  },
  {
    id: "audit-backgrounds",
    owner: "Leila Haddad",
    priority: "Low",
    progress: 41,
    project: "Audit backgrounds",
    status: "Blocked",
    updated: "Jun 10",
  },
  {
    id: "component-docs",
    owner: "Maya Chen",
    priority: "Low",
    progress: 68,
    project: "Component docs",
    status: "Ready",
    updated: "Jun 09",
  },
]

const dataTableColumns: TableColumn<ProjectDataRow>[] = [
  { id: "selection", width: 42, kind: "selection" },
  {
    id: "project",
    header: "Project",
    width: "fill",
    minWidth: 220,
    sortable: true,
    searchValue: (row) => row.project,
    sortValue: (row) => row.project,
    item: (row) => ({ type: "text", value: row.project, weight: "medium" }),
  },
  {
    id: "owner",
    header: "Owner",
    width: 180,
    sortable: true,
    searchValue: (row) => row.owner,
    sortValue: (row) => row.owner,
    item: (row) => ({ type: "avatarText", name: row.owner, caption: row.priority }),
  },
  {
    id: "status",
    header: "Status",
    width: 132,
    sortable: true,
    searchValue: (row) => row.status,
    sortValue: (row) => row.status,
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
  },
  {
    id: "progress",
    header: "Progress",
    width: 150,
    sortable: true,
    sortValue: (row) => row.progress,
    item: (row) => ({ type: "progress", value: row.progress, label: `${row.progress}%` }),
  },
  {
    id: "updated",
    header: "Updated",
    width: 118,
    sortable: true,
    searchValue: (row) => row.updated,
    sortValue: (row) => row.updated,
    item: (row) => ({ type: "text", value: row.updated, tone: "subtle" }),
  },
  { id: "actions", width: 44, kind: "actions", item: () => ({ type: "action", icon: "more", label: "Open row actions" }) },
]

export function TablePage() {
  const [selectedRows, setSelectedRows] = React.useState<string[]>([])
  const [selectedDataRows, setSelectedDataRows] = React.useState<string[]>(["token-contract"])
  const [dataFilter, setDataFilter] = React.useState<ProjectDataFilter>("All")
  const [dataSort, setDataSort] = React.useState<TableSortState>({
    columnId: "project",
    direction: "asc",
  })
  const dataFilters: DataTableFilter<ProjectDataRow>[] = [
    {
      active: dataFilter === "All",
      id: "all",
      label: "All",
      onAction: () => setDataFilter("All"),
    },
    ...(["Ready", "Review", "Blocked"] as const).map((status) => ({
      active: dataFilter === status,
      id: status.toLowerCase(),
      label: "Status",
      onAction: () => setDataFilter(status),
      predicate: (row: ProjectDataRow) => row.status === status,
      value: status,
    })),
  ]

  return (
    <div className="grid min-w-0 grid-cols-[minmax(0,1fr)] gap-8">
      <TableInspector />

      <section>
        <SectionHeader
          title="Data Table Workflow"
          description="Composed dataset controls for search, filters, sorting, selection, bulk actions, pagination, and empty states."
        />
        <DemoCard title="Operational dataset">
          <DataTable
            actions={[
              { label: "Export", variant: "soft" },
              { label: "Create", variant: "default" },
            ]}
            bulkActions={[{ label: "Archive", variant: "outline" }]}
            columns={dataTableColumns}
            defaultSort={dataSort}
            description="A complete table workflow built from Banhaten Table, Toolbar, Pagination, Spinner, and tokens."
            emptyState={{
              description: "Try another search or return to all statuses.",
              title: "No matching projects",
            }}
            filters={dataFilters}
            onSelectedRowIdsChange={setSelectedDataRows}
            onSortChange={setDataSort}
            pagination={{ pageSize: 3 }}
            rows={dataTableRows}
            search={{ label: "Search projects", placeholder: "Search projects..." }}
            selectedRowIds={selectedDataRows}
            sort={dataSort}
            title="Component Operations"
          />
        </DemoCard>
      </section>

      <section>
        <SectionHeader
          title="Table Matrix"
          description="Figma table item coverage is grouped into vertical rows so each use case can be reviewed by scrolling down."
        />
        <div className="mt-5 grid gap-5">
          {variantGroups.map((group) => (
            <DemoCard key={group.id} title={group.title}>
              <div style={compactTableStyle}>
                <Table
                  columns={group.columns ?? baseVariantColumns}
                  dir={group.dir}
                  rows={group.rows}
                  selectedRowIds={selectedRows}
                  onSelectedRowIdsChange={setSelectedRows}
                />
              </div>
            </DemoCard>
          ))}
        </div>
      </section>
    </div>
  )
}

function TableInspector() {
  const [size, setSize] = React.useState<TableSize>("sm")
  const [rtl, setRtl] = React.useState(false)
  const [selectedGroupId, setSelectedGroupId] = React.useState(variantGroups[0].id)
  const [selectedRows, setSelectedRows] = React.useState<string[]>([])
  const [zoom, setZoom] = React.useState(0.88)
  const selectedGroup =
    variantGroups.find((group) => group.id === selectedGroupId) ?? variantGroups[0]
  const rows = selectedGroup.rows
  const columns = selectedGroup.columns ?? baseVariantColumns
  const selectedExampleRow = rows.find((row) => row.state !== "disabled")?.id ?? rows[0]?.id
  const direction = rtl ? "rtl" : selectedGroup.dir ?? "ltr"
  const baseHeight = Math.max(360, 76 + rows.length * (size === "lg" ? 64 : 56))

  return (
    <ComponentInspector
      id="table-inspector"
      description="Inspect the Figma table item set with size, direction, selection, and grouped row examples."
      canvasTitle="Table Canvas"
      canvasSummary={`${size} / ${direction.toUpperCase()} / ${selectedGroup.title}`}
      selectedNode="Table item coverage"
      controls={
        <>
          <ControlGroup label="Group">
            {variantGroups.map((group) => (
              <Button
                key={group.id}
                type="button"
                variant={selectedGroupId === group.id ? "default" : "outline"}
                size="sm"
                onClick={() => {
                  setSelectedGroupId(group.id)
                  setSelectedRows([])
                }}
              >
                {group.title.split(" ")[0]}
              </Button>
            ))}
          </ControlGroup>
          <ControlGroup label="Size">
            {tableSizes.map((item) => (
              <Button
                key={item}
                type="button"
                variant={size === item ? "default" : "outline"}
                size="sm"
                onClick={() => setSize(item)}
              >
                {item}
              </Button>
            ))}
          </ControlGroup>
          <ControlGroup label="Direction">
            <Button
              type="button"
              variant={!rtl ? "default" : "outline"}
              size="sm"
              onClick={() => setRtl(false)}
            >
              LTR
            </Button>
            <Button
              type="button"
              variant={rtl ? "default" : "outline"}
              size="sm"
              onClick={() => setRtl(true)}
            >
              RTL
            </Button>
          </ControlGroup>
          <ControlGroup label="Rows">
            <Button
              type="button"
              variant={selectedRows.length > 0 ? "default" : "outline"}
              size="sm"
              onClick={() =>
                setSelectedRows((value) =>
                  value.length > 0 || !selectedExampleRow ? [] : [selectedExampleRow]
                )
              }
            >
              Selected
            </Button>
          </ControlGroup>
          <ZoomControl value={zoom} onChange={setZoom} min={0.72} max={1.08} />
        </>
      }
      properties={
        <>
          <PropertySection title="Component">
            <InspectorPropertyRows
              rows={[
                ["Group", selectedGroup.title],
                ["Size", size],
                ["Direction", direction.toUpperCase()],
                ["Rows", String(rows.length)],
                ["Selected rows", String(selectedRows.length)],
              ]}
            />
          </PropertySection>
          <PropertySection title="Figma Coverage">
            <InspectorPropertyRows
              rows={[
                ["Identity", "Checkbox, avatars, stack"],
                ["Content", "Base, subtle, file, media"],
                ["Metadata", "Badges, tags, rating"],
                ["Controls", "Progress, toggle"],
                ["Actions", "Payment, action group"],
              ]}
            />
          </PropertySection>
        </>
      }
    >
      <ZoomStage zoom={zoom} baseWidth={720} baseHeight={baseHeight} direction={direction}>
        <div className="w-[680px]" style={compactTableStyle}>
          <Table
            columns={columns}
            dir={direction}
            rows={rows}
            selectedRowIds={selectedRows}
            size={size}
            onSelectedRowIdsChange={setSelectedRows}
          />
        </div>
      </ZoomStage>
    </ComponentInspector>
  )
}
