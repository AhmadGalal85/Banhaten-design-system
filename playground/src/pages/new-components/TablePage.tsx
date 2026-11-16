import * as React from "react"

import {
  DataTable,
  Table,
  type DataTableFilter,
  type DataTableLabels,
  type TableColumn,
  type TableDirection,
  type TableItem,
  type TableRowBase,
  type TableSize,
  type TableSortState,
} from "@/banban-components/Table"
import { Badge } from "@/components/ui/badge"
import { arabicPaginationMessages } from "@/components/ui/pagination"
import {
  TableBody,
  TableCell,
  TableCellLink,
  TableCellText,
  TableContainer,
  TableHead,
  TableHeader,
  TableRoot,
  TableRowElement,
} from "@/components/ui/table-elements"
import {
  ComponentDocPage,
  type DocAlternative,
} from "../shared/component-doc-page"
import { portraits } from "../../lib/portraits"

// Everyone on this page keeps one library portrait, matched to them.
const peoplePortraits: Record<string, string> = {
  "Ahmed Galal": portraits[0],
  "Salma Nabil": portraits[5],
  "Wesam Tarek Abdelrahman Abdelaziz El-Sayed Abdelghany": portraits[4],
  "Menna Hassan": portraits[1],
  "Laila Mansour": portraits[3],
  "Malek Adel": portraits[2],
  "Naguib Fawzy": portraits[6],
}

function portraitFor(name: string) {
  return peoplePortraits[name]
}

type VariantRow = TableRowBase & {
  example: TableItem
  note: string
  variant: string
}

type VariantGroup = {
  code: string
  columns?: TableColumn<VariantRow>[]
  description: string
  dir?: TableDirection
  id: string
  previewStyle?: React.CSSProperties
  rows: VariantRow[]
  title: string
}

const previewImageBlue = "/component-previews/image-media-variations.png"
const previewImageAmber = "/component-previews/chart-variations.png"
const previewImageGreen = "/component-previews/avatar-variations.png"

const compactTableStyle = {
  "--ds-table-min-width": "0px",
} as React.CSSProperties

/**
 * The base and anatomy examples render a two-column table at its natural width
 * so the measured root stays the same size in the inspector rack and in the
 * scaled diagram.
 */
const fittedTableStyle = {
  "--bh-table-min-width": "0px",
  width: 340,
} as React.CSSProperties

/** The line + subline example fits its three columns without the 960px table minimum. */
const sublineTableStyle = {
  "--bh-table-min-width": "0px",
} as React.CSSProperties

const mixedDirectionTableStyle = {
  "--bh-table-min-width": "0px",
  maxWidth: 560,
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
  { id: "selection", width: 36, kind: "selection" },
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
    example: {
      type: "avatarText",
      name: "Menna Hassan",
      caption: "Engineering manager",
      src: portraitFor("Menna Hassan"),
    },
    note: "Name + caption",
  },
  {
    id: "identity-only-avatar",
    variant: "Only avatar",
    example: { type: "onlyAvatar", alt: "Ahmed Galal", src: portraitFor("Ahmed Galal") },
    note: "Portrait",
  },
  {
    id: "identity-avatar-stack",
    variant: "Avatar stack",
    example: {
      type: "avatarStack",
      avatars: ["Menna Hassan", "Laila Mansour", "Malek Adel"].map((alt) => ({
        alt,
        src: portraitFor(alt),
      })),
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
    example: { type: "text", value: "Atrib Clinics", weight: "medium" },
    note: "Strong text",
  },
  {
    id: "content-regular",
    variant: "Base regular",
    example: { type: "text", value: "Booking flow" },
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
    example: { type: "file", label: "Clinic brief.pdf" },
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
        { dot: true, label: "Web", tone: "blue" },
        { label: "Arabic", tone: "fuchsia" },
        { label: "Mobile", tone: "amber" },
        { label: "Maps", tone: "neutral" },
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
        { dot: true, label: "On track", tone: "success" },
        { dot: true, label: "At risk", tone: "warning" },
        { dot: true, label: "Overdue", tone: "danger" },
      ],
    },
    note: "Token tones",
  },
  {
    id: "labels-tags",
    variant: "Tags",
    example: { type: "tags", items: ["Banha", "Qalyub", "Toukh"] },
    note: "Inline chips",
  },
  {
    id: "labels-tags-overflow",
    variant: "Tags overflow",
    example: { type: "tags", items: ["Banha", "Qalyub", "Toukh", "Kafr Shukr", "Shibin El Qanater"], maxVisible: 3 },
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
    example: {
      type: "avatarText",
      name: "Wesam Tarek Abdelrahman Abdelaziz El-Sayed Abdelghany",
      caption: "wesam.tarek.abdelrahman@qalyubia-industrial-procurement.example.com",
      src: portraitFor("Wesam Tarek Abdelrahman Abdelaziz El-Sayed Abdelghany"),
    },
    note: "Mixed direction",
  },
  {
    id: "rtl-tags",
    variant: "Tags",
    example: { type: "tags", items: ["بنها", "قليوب", "طوخ"] },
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

const identityCode = `const rows: VariantRow[] = [
  { id: "identity-checkbox", variant: "Checkbox item", note: "Mixed state",
    example: { type: "checkbox", checked: true, indeterminate: true } },
  { id: "identity-avatar-text", variant: "Avatar + text", note: "Name + caption",
    example: { type: "avatarText", name: "Menna Hassan", caption: "Engineering manager", src: portraits[1] } },
  { id: "identity-only-avatar", variant: "Only avatar", note: "Portrait",
    example: { type: "onlyAvatar", alt: "Ahmed Galal", src: portraits[0] } },
  { id: "identity-avatar-stack", variant: "Avatar stack", note: "Group + add",
    example: {
      type: "avatarStack",
      avatars: [
        { alt: "Menna Hassan", src: portraits[1] },
        { alt: "Laila Mansour", src: portraits[3] },
        { alt: "Malek Adel", src: portraits[2] },
      ],
      canAdd: true,
      count: 4,
    } },
]

<Table
  columns={[{ id: "selection", width: 36, kind: "selection" }, ...baseVariantColumns]}
  onSelectedRowIdsChange={setSelectedRows}
  rows={rows}
  selectedRowIds={selectedRows}
/>`

const contentCode = `const rows: VariantRow[] = [
  { id: "content-leading", variant: "Base leading", note: "Strong text",
    example: { type: "text", value: "Atrib Clinics", weight: "medium" } },
  { id: "content-regular", variant: "Base regular", note: "Default text",
    example: { type: "text", value: "Booking flow" } },
  { id: "content-subtle", variant: "Subtle", note: "Muted text",
    example: { type: "text", value: "Updated 2 min ago", tone: "subtle" } },
  { id: "content-file", variant: "File", note: "File row",
    example: { type: "file", label: "Clinic brief.pdf" } },
  { id: "content-brand", variant: "Brand logo + text", note: "Logo cell",
    example: { type: "brandLogoText", label: "Banhaten" } },
  { id: "content-image", variant: "Image", note: "Media cell",
    example: { type: "image", src: "/component-previews/image-media-variations.png", label: "Workspace" } },
]

<Table columns={baseVariantColumns} rows={rows} />`

const labelsCode = `const rows: VariantRow[] = [
  { id: "labels-badges", variant: "Badges", note: "Overflow +1",
    example: {
      type: "badges",
      items: [
        { dot: true, label: "Web", tone: "blue" },
        { label: "Arabic", tone: "fuchsia" },
        { label: "Mobile", tone: "amber" },
        { label: "Maps", tone: "neutral" },
      ],
      maxVisible: 3,
    } },
  { id: "labels-status", variant: "Status badges", note: "Token tones",
    example: {
      type: "badges",
      items: [
        { dot: true, label: "On track", tone: "success" },
        { dot: true, label: "At risk", tone: "warning" },
        { dot: true, label: "Overdue", tone: "danger" },
      ],
    } },
  { id: "labels-tags", variant: "Tags", note: "Inline chips",
    example: { type: "tags", items: ["Banha", "Qalyub", "Toukh"] } },
  { id: "labels-tags-overflow", variant: "Tags overflow", note: "Overflow +2",
    example: { type: "tags", items: ["Banha", "Qalyub", "Toukh", "Kafr Shukr", "Shibin El Qanater"], maxVisible: 3 } },
]

<Table columns={baseVariantColumns} rows={rows} />`

const controlsCode = `const rows: VariantRow[] = [
  { id: "controls-rating", variant: "Rating", note: "4 of 5",
    example: { type: "rating", value: 4 } },
  { id: "controls-progress-brand", variant: "Progress", note: "Brand meter",
    example: { type: "progress", value: 40, label: "40%", tone: "brand" } },
  { id: "controls-progress-success", variant: "Progress success", note: "Success meter",
    example: { type: "progress", value: 82, label: "82%", tone: "success" } },
  { id: "controls-toggle-on", variant: "Toggle on", note: "Active",
    example: { type: "toggle", checked: true } },
  { id: "controls-toggle-off", variant: "Toggle off", note: "Default",
    example: { type: "toggle", checked: false } },
  { id: "controls-disabled", variant: "Disabled row", note: "Read only", state: "disabled",
    example: { type: "toggle", checked: false, disabled: true } },
]

<Table columns={baseVariantColumns} rows={rows} />`

const commerceActionsCode = `const rows: VariantRow[] = [
  { id: "commerce-payment", variant: "Payment", note: "Card brand",
    example: { type: "payment", brand: "maestro", label: "Maestro" } },
  { id: "commerce-payment-alt", variant: "Payment alt", note: "Second brand",
    example: { type: "payment", brand: "visa", label: "Visa" } },
  { id: "commerce-image-alt", variant: "Image alt", note: "Thumbnail",
    example: { type: "image", src: "/component-previews/chart-variations.png", label: "Dashboard" } },
  { id: "commerce-action", variant: "Action", note: "Single icon",
    example: { type: "action", icon: "more", label: "Open row actions" } },
  { id: "commerce-action-group", variant: "Action Group", note: "View / edit / delete",
    example: {
      type: "actionGroup",
      actions: [
        { icon: "view", label: "View row" },
        { icon: "edit", label: "Edit row" },
        { icon: "delete", label: "Delete row" },
      ],
    } },
]

<Table columns={baseVariantColumns} rows={rows} />`

const rtlGroupCode = `const rows: VariantRow[] = [
  { id: "rtl-avatar-text", variant: "Avatar + text", note: "Mixed direction",
    example: {
      type: "avatarText",
      name: "Wesam Tarek Abdelrahman Abdelaziz El-Sayed Abdelghany",
      caption: "wesam.tarek.abdelrahman@qalyubia-industrial-procurement.example.com",
    } },
  { id: "rtl-tags", variant: "Tags", note: "Mirrored",
    example: { type: "tags", items: ["بنها", "قليوب", "طوخ"] } },
  { id: "rtl-progress", variant: "Progress", note: "RTL fill",
    example: { type: "progress", value: 64, label: "64%", tone: "brand" } },
  { id: "rtl-image", variant: "Image", note: "Media",
    example: { type: "image", src: "/component-previews/avatar-variations.png", label: "Profile" } },
  { id: "rtl-actions", variant: "Action Group", note: "Mirrored",
    example: {
      type: "actionGroup",
      actions: [
        { icon: "view", label: "View row" },
        { icon: "edit", label: "Edit row" },
        { icon: "delete", label: "Delete row" },
      ],
    } },
]

<Table columns={baseVariantColumns} dir="rtl" rows={rows} />`

const variantGroups: VariantGroup[] = [
  {
    id: "identity",
    title: "Selection and Identity",
    description:
      "Selection checkboxes plus the identity cell items: avatar with text, avatar only, and an avatar stack with an add affordance.",
    code: identityCode,
    columns: selectableVariantColumns,
    rows: identityRows,
  },
  {
    id: "content",
    title: "Text and Media",
    description:
      "Text weights and tones alongside the file, brand logo, and image cell items.",
    code: contentCode,
    rows: contentRows,
  },
  {
    id: "labels",
    title: "Labels and Tags",
    description:
      "Badge and tag cells, including accent tones, status tones, and the maxVisible overflow counter.",
    code: labelsCode,
    rows: labelRows,
  },
  {
    id: "controls",
    title: "Progress and Controls",
    description:
      "Rating, progress meters, toggles, and a disabled row that dims its cells and blocks selection.",
    code: controlsCode,
    rows: controlRows,
  },
  {
    id: "commerce-actions",
    title: "Payment and Actions",
    description:
      "Payment brand cells, thumbnails, a single icon action, and the view/edit/delete action group.",
    code: commerceActionsCode,
    rows: commerceActionRows,
  },
  {
    id: "rtl",
    title: "RTL Mirror",
    description:
      "The same cell items with dir=\"rtl\": layout mirrors while each truncated name and caption resolves its own content direction.",
    code: rtlGroupCode,
    dir: "rtl",
    previewStyle: mixedDirectionTableStyle,
    rows: rtlRows,
  },
]

const tableSizes: TableSize[] = ["sm", "lg", "comfortable"]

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
    owner: "Menna Hassan",
    priority: "High",
    progress: 92,
    project: "Nile Shipping tracker",
    status: "Ready",
    updated: "Today",
  },
  {
    id: "rtl-matrix",
    owner: "Laila Mansour",
    priority: "High",
    progress: 74,
    project: "Moshtohor Farms launch",
    status: "Review",
    updated: "Yesterday",
  },
  {
    id: "data-table",
    owner: "Ahmed Galal",
    priority: "Medium",
    progress: 58,
    project: "Atrib Clinics booking",
    status: "Review",
    updated: "Nov 12",
  },
  {
    id: "registry-cli",
    owner: "Malek Adel",
    priority: "Medium",
    progress: 86,
    project: "Al-Fellal Bookshop site",
    status: "Ready",
    updated: "Nov 11",
  },
  {
    id: "audit-backgrounds",
    owner: "Salma Nabil",
    priority: "Low",
    progress: 41,
    project: "Qalyubia Fresh dashboard",
    status: "Blocked",
    updated: "Nov 10",
  },
  {
    id: "component-docs",
    owner: "Menna Hassan",
    priority: "Low",
    progress: 68,
    project: "Farid Nada Pharmacy chat",
    status: "Ready",
    updated: "Nov 09",
  },
]

const dataTableColumns: TableColumn<ProjectDataRow>[] = [
  { id: "selection", width: 36, kind: "selection" },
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
    item: (row) => ({
      type: "avatarText",
      name: row.owner,
      caption: row.priority,
      src: portraitFor(row.owner),
    }),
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
  { id: "actions", width: 52, kind: "actions", item: () => ({ type: "action", icon: "more", label: "Open row actions" }) },
]

const densityColumns: TableColumn<ProjectDataRow>[] = [
  {
    id: "project",
    header: "Project",
    width: "fill",
    minWidth: 200,
    item: (row) => ({ type: "text", value: row.project, weight: "medium" }),
  },
  {
    id: "owner",
    header: "Owner",
    width: 180,
    item: (row) => ({
      type: "avatarText",
      name: row.owner,
      caption: row.priority,
      src: portraitFor(row.owner),
    }),
  },
  {
    id: "updated",
    header: "Updated",
    width: 118,
    item: (row) => ({ type: "text", value: row.updated, tone: "subtle" }),
  },
]

const densityRows = dataTableRows.slice(0, 3)

const emptyDataRows: ProjectDataRow[] = []

type RowStateRow = TableRowBase & {
  note: string
  project: string
}

const rowStateColumns: TableColumn<RowStateRow>[] = [
  { id: "selection", width: 36, kind: "selection" },
  {
    id: "project",
    header: "Project",
    width: "fill",
    minWidth: 200,
    item: (row) => ({ type: "text", value: row.project, weight: "medium" }),
  },
  {
    id: "note",
    header: "Row state",
    width: 140,
    item: (row) => ({ type: "text", value: row.note, tone: "subtle" }),
  },
]

const rowStateRows: RowStateRow[] = [
  { id: "row-state-default", project: "Nile Shipping tracker", note: "default" },
  { id: "row-state-selected", project: "Moshtohor Farms launch", note: "selected" },
  {
    id: "row-state-disabled",
    project: "Qalyubia Fresh dashboard",
    note: "disabled",
    state: "disabled",
  },
]

type KeyedValueRow = TableRowBase & {
  amount: number
  reference: string
}

const keyedValueColumns: TableColumn<KeyedValueRow>[] = [
  { id: "reference", header: "Reference", width: "fill" },
  { align: "end", id: "amount", header: "Amount", width: 160 },
]

const keyedValueRows: KeyedValueRow[] = [
  { amount: 1250, id: "invoice-1042", reference: "INV-1042" },
  { amount: 0, id: "invoice-1043", reference: "INV-1043" },
]

type AnatomyRow = TableRowBase & {
  name: string
  status: "Ready" | "Review"
}

const anatomyRows: AnatomyRow[] = [
  { id: "anatomy-ready", name: "Nile Shipping tracker", status: "Ready" },
  { id: "anatomy-review", name: "Atrib Clinics booking", status: "Review" },
]

const anatomyColumns: TableColumn<AnatomyRow>[] = [
  {
    id: "name",
    header: "Name",
    width: 200,
    item: (row) => ({ type: "text", value: row.name, weight: "medium" }),
  },
  {
    id: "status",
    header: "Status",
    width: 140,
    item: (row) => ({
      type: "badges",
      items: [
        {
          dot: true,
          label: row.status,
          tone: row.status === "Ready" ? "success" : "amber",
        },
      ],
    }),
  },
]

const baseCode = `import { Table, type TableColumn, type TableRowBase } from "@/components/ui/expanded/Table"

type ProjectRow = TableRowBase & { name: string; status: "Ready" | "Review" }

const columns: TableColumn<ProjectRow>[] = [
  {
    id: "name",
    header: "Name",
    width: 200,
    item: (row) => ({ type: "text", value: row.name, weight: "medium" }),
  },
  {
    id: "status",
    header: "Status",
    width: 140,
    item: (row) => ({
      type: "badges",
      items: [{ dot: true, label: row.status, tone: row.status === "Ready" ? "success" : "amber" }],
    }),
  },
]

const rows: ProjectRow[] = [
  { id: "anatomy-ready", name: "Nile Shipping tracker", status: "Ready" },
  { id: "anatomy-review", name: "Atrib Clinics booking", status: "Review" },
]

export function TableBase() {
  return <Table columns={columns} rows={rows} />
}`

const dataTableCode = `const filters: DataTableFilter<ProjectDataRow>[] = [
  { id: "all", label: "All", active: dataFilter === "All", onAction: () => setDataFilter("All") },
  ...(["Ready", "Review", "Blocked"] as const).map((status) => ({
    active: dataFilter === status,
    id: status.toLowerCase(),
    label: "Status",
    onAction: () => setDataFilter(status),
    predicate: (row: ProjectDataRow) => row.status === status,
    value: status,
  })),
]

<DataTable
  actions={[
    { label: "Export", variant: "soft" },
    { label: "Create", variant: "default" },
  ]}
  bulkActions={[{ label: "Archive", variant: "outline" }]}
  columns={dataTableColumns}
  defaultSort={dataSort}
  description="Atrib Labs client work across Banha and Qalyubia, tracked from the first brief to launch day."
  emptyState={{
    description: "Try another search or return to all statuses.",
    title: "No matching projects",
  }}
  filters={filters}
  onSelectedRowIdsChange={setSelectedDataRows}
  onSortChange={setDataSort}
  pagination={{ pageSize: 3, showCaption: true }}
  rows={dataTableRows}
  search={{ label: "Search projects", placeholder: "Search projects..." }}
  selectedRowIds={selectedDataRows}
  sort={dataSort}
  title="Client projects"
/>`

const arabicResultsSummary: DataTableLabels["resultsSummary"] = ({
  from,
  to,
  total,
}) => `عرض ${from} إلى ${to} من ${total} صفوف`

const localizedDataTableCode = `import { DataTable, type DataTableLabels } from "@/components/ui/expanded/Table"
import { arabicPaginationMessages } from "@/components/ui/pagination"

const arabicResultsSummary: DataTableLabels["resultsSummary"] = ({ from, to, total }) =>
  "عرض " + from + " إلى " + to + " من " + total + " صفوف"

<DataTable
  columns={columns}
  dir="rtl"
  labels={{ resultsSummary: arabicResultsSummary }}
  pagination={{
    messages: arabicPaginationMessages,
    pageSize: 3,
    showCaption: true,
    type: "simple",
  }}
  rows={rows}
  search={false}
  title="مشاريع العملاء"
/>`

const keyedValuesCode = `import { Table, type TableColumn, type TableRowBase } from "@/components/ui/expanded/Table"

type InvoiceRow = TableRowBase & { amount: number; reference: string }

const columns: TableColumn<InvoiceRow>[] = [
  { id: "reference", header: "Reference", width: "fill" },
  { align: "end", id: "amount", header: "Amount", width: 160 },
]

const rows: InvoiceRow[] = [
  { amount: 1250, id: "invoice-1042", reference: "INV-1042" },
  { amount: 0, id: "invoice-1043", reference: "INV-1043" },
]

<Table columns={columns} rows={rows} />`

const sizesCode = `<div className="grid gap-4">
  <Table columns={densityColumns} rows={densityRows} size="sm" />
  <Table columns={densityColumns} rows={densityRows} size="lg" />
  <Table columns={densityColumns} rows={densityRows} size="comfortable" />
</div>`

const ownedRows = [
  { approval: "Your approval", color: "amber", department: "Digital", reference: "REQ-1042 · Product", request: "Senior Product Designer" },
  { approval: "Approved", color: "green", department: "Digital", reference: "REQ-1038 · Platform", request: "Frontend Engineer" },
  { approval: "Returned", color: "amber", department: "IT", reference: "REQ-1031 · Operations", request: "IT Specialist" },
] as const

type SublineRow = TableRowBase & {
  department: string
  location: string
  manager: string
  managerRole: string
  reference: string
  request: string
}

const sublineRows: SublineRow[] = [
  { department: "Digital", id: "req-1042", location: "Banha", manager: "Ahmed Galal", managerRole: "Product designer", reference: "REQ-1042 · Product", request: "Senior Product Designer" },
  { department: "Digital", id: "req-1038", location: "Cairo", manager: "Menna Hassan", managerRole: "Engineering manager", reference: "REQ-1038 · Platform", request: "Frontend Engineer" },
  { department: "IT", id: "req-1031", location: "Banha", manager: "Naguib Fawzy", managerRole: "Head of operations", reference: "REQ-1031 · Operations", request: "IT Specialist" },
]

const sublineColumns: TableColumn<SublineRow>[] = [
  {
    id: "request",
    header: "Request",
    width: "fill",
    minWidth: 220,
    item: (row) => ({ type: "text", caption: row.reference, value: row.request, weight: "medium" }),
  },
  {
    id: "manager",
    header: "Hiring manager",
    width: 220,
    item: (row) => ({
      type: "avatarText",
      caption: row.managerRole,
      name: row.manager,
      src: portraitFor(row.manager),
    }),
  },
  {
    id: "department",
    header: "Department",
    width: 150,
    item: (row) => ({ type: "text", caption: row.location, tone: "subtle", value: row.department }),
  },
]

const sublineCode = `// Table: set caption on text, avatarText, brandLogoText, payment, or image items.
const columns: TableColumn<RequestRow>[] = [
  { id: "request", header: "Request", width: "fill", item: (row) => ({ type: "text", weight: "medium", value: row.request, caption: row.reference }) },
  { id: "manager", header: "Hiring manager", width: 220, item: (row) => ({ type: "avatarText", name: row.manager, caption: row.managerRole, src: portraitFor(row.manager) }) },
  { id: "department", header: "Department", width: 150, item: (row) => ({ type: "text", tone: "subtle", value: row.department, caption: row.location }) },
]

<Table columns={columns} rows={rows} size="lg" />

// Owned elements: TableCellText inside TableCell, with TableCellLink when the label opens the record.
<TableCell>
  <TableCellText caption={row.reference}>
    <TableCellLink onClick={() => openRequest(row.id)}>{row.request}</TableCellLink>
  </TableCellText>
</TableCell>`

const ownedCode = `<TableContainer>
  <TableRoot aria-label="Requisitions" size="comfortable">
    <TableHeader>
      <TableRowElement>
        <TableHead>Request</TableHead>
        <TableHead>Department</TableHead>
        <TableHead>Approval</TableHead>
      </TableRowElement>
    </TableHeader>
    <TableBody>
      {rows.map((row) => (
        <TableRowElement key={row.request}>
          <TableCell>{row.request}</TableCell>
          <TableCell>{row.department}</TableCell>
          <TableCell>
            <Badge color={row.color} size="lg">{row.approval}</Badge>
          </TableCell>
        </TableRowElement>
      ))}
    </TableBody>
  </TableRoot>
</TableContainer>`

const statesCode = `{/* Row states: default, selected, and disabled. */}
<Table
  columns={rowStateColumns}
  rows={[
    { id: "row-state-default", project: "Nile Shipping tracker", note: "default" },
    { id: "row-state-selected", project: "Moshtohor Farms launch", note: "selected" },
    { id: "row-state-disabled", project: "Qalyubia Fresh dashboard", note: "disabled", state: "disabled" },
  ]}
  selectedRowIds={["row-state-selected"]}
/>

{/* Dataset states: loading, empty, and error. */}
<DataTable columns={densityColumns} loading pagination={false} rows={densityRows} search={false} title="Loading" />
<DataTable
  columns={densityColumns}
  emptyState={{ description: "Try another search or return to all statuses.", title: "No matching projects" }}
  pagination={false}
  rows={[]}
  search={false}
  title="Empty"
/>
<DataTable
  columns={densityColumns}
  error="The projects service did not respond."
  pagination={false}
  rows={densityRows}
  search={false}
  title="Error"
/>`

export default function TablePage() {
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

  const alternatives: DocAlternative[] = [
    {
      id: "data-table",
      title: "Data table workflow",
      description:
        "Composed dataset controls with a Pagination caption derived from the same measured range as the footer summary.",
      code: dataTableCode,
      children: (
        <div className="w-full min-w-0">
          <DataTable
            actions={[
              { label: "Export", variant: "soft" },
              { label: "Create", variant: "default" },
            ]}
            bulkActions={[{ label: "Archive", variant: "outline" }]}
            columns={dataTableColumns}
            defaultSort={dataSort}
            description="Atrib Labs client work across Banha and Qalyubia, tracked from the first brief to launch day."
            emptyState={{
              description: "Try another search or return to all statuses.",
              title: "No matching projects",
            }}
            filters={dataFilters}
            onSelectedRowIdsChange={setSelectedDataRows}
            onSortChange={setDataSort}
            pagination={{ pageSize: 3, showCaption: true }}
            rows={dataTableRows}
            search={{ label: "Search projects", placeholder: "Search projects..." }}
            selectedRowIds={selectedDataRows}
            sort={dataSort}
            title="Client projects"
          />
        </div>
      ),
    },
    {
      id: "localized-data-table",
      title: "Localized pagination",
      description:
        "Direction and language stay independent: the Pagination message catalog localizes controls and accessible names, while the DataTable results formatter owns the measured row count.",
      code: localizedDataTableCode,
      children: (
        <div className="w-full min-w-0">
          <DataTable
            columns={densityColumns}
            dir="rtl"
            labels={{ resultsSummary: arabicResultsSummary }}
            pagination={{
              messages: arabicPaginationMessages,
              pageSize: 3,
              showCaption: true,
              type: "simple",
            }}
            rows={dataTableRows}
            search={false}
            title="مشاريع العملاء"
          />
        </div>
      ),
    },
    {
      id: "keyed-values",
      title: "Keyed primitive values",
      description:
        "A data column without item or renderCell safely reads a matching string or number field from the row. Use an explicit renderer for formatted or complex values.",
      code: keyedValuesCode,
      children: (
        <div className="w-full min-w-0" style={compactTableStyle}>
          <Table columns={keyedValueColumns} rows={keyedValueRows} />
        </div>
      ),
    },
    ...variantGroups.map((group) => ({
      id: group.id,
      title: group.title,
      description: group.description,
      code: group.code,
      children: (
        <div
          className="w-full min-w-0"
          style={group.previewStyle ?? compactTableStyle}
        >
          <Table
            columns={group.columns ?? baseVariantColumns}
            dir={group.dir}
            rows={group.rows}
            selectedRowIds={selectedRows}
            onSelectedRowIdsChange={setSelectedRows}
          />
        </div>
      ),
    })),
    {
      id: "sizes",
      title: "Sizes",
      description:
        "`lg` adds one space step to every body row of `sm` and uses body-md text, as the Figma lg cells do. `comfortable` follows Table item 1.2: a 44px header in body-sm medium on the table-header fill, 64px rows with 12px cells and body-md text, no row rules, and a 12px radius. The measured numbers are in Anatomy above.",
      code: sizesCode,
      children: (
        <div className="grid w-full min-w-0 gap-4">
          {tableSizes.map((size) => (
            <div key={size} className="grid min-w-0 gap-2">
              <p className="font-mono text-[11px] uppercase tracking-normal text-muted-foreground">
                {size}
              </p>
              <div className="w-full min-w-0" style={compactTableStyle}>
                <Table columns={densityColumns} rows={densityRows} size={size} />
              </div>
            </div>
          ))}
        </div>
      ),
    },
    {
      id: "line-subline",
      title: "Line + subline",
      description:
        "Table item 1.2 lg cells take an optional caption under the label: body-2xs in content/subtle with no gap, so the pair fills 40px of a 56px lg row. Set `caption` on text, avatarText, brandLogoText, payment, or image items, or use `TableCellText` in owned cells, with `TableCellLink` as a label that opens the record.",
      code: sublineCode,
      children: (
        <div className="grid w-full min-w-0 gap-4">
          <div className="w-full min-w-0" style={sublineTableStyle}>
            <Table columns={sublineColumns} rows={sublineRows} size="lg" />
          </div>
          <div className="w-full min-w-0" style={compactTableStyle}>
            <TableContainer>
              <TableRoot aria-label="Requisitions with references" className="min-w-0" size="comfortable">
                <TableHeader>
                  <TableRowElement>
                    <TableHead>Request</TableHead>
                    <TableHead>Department</TableHead>
                    <TableHead>Approval</TableHead>
                  </TableRowElement>
                </TableHeader>
                <TableBody>
                  {ownedRows.map((row) => (
                    <TableRowElement key={row.request}>
                      <TableCell>
                        <TableCellText caption={row.reference}>
                          <TableCellLink>{row.request}</TableCellLink>
                        </TableCellText>
                      </TableCell>
                      <TableCell>{row.department}</TableCell>
                      <TableCell>
                        <Badge color={row.color} size="lg">{row.approval}</Badge>
                      </TableCell>
                    </TableRowElement>
                  ))}
                </TableBody>
              </TableRoot>
            </TableContainer>
          </div>
        </div>
      ),
    },
    {
      id: "owned-comfortable",
      title: "Owned elements, comfortable",
      description:
        "Product tables written with the owned elements take the same spec through `TableRoot size=\"comfortable\"` inside a `TableContainer`, which draws the 12px frame with its border inside the edge. Status badges use `size=\"lg\"`.",
      code: ownedCode,
      children: (
        <div className="w-full min-w-0" style={compactTableStyle}>
          <TableContainer>
            <TableRoot aria-label="Requisitions" className="min-w-0" size="comfortable">
              <TableHeader>
                <TableRowElement>
                  <TableHead>Request</TableHead>
                  <TableHead>Department</TableHead>
                  <TableHead>Approval</TableHead>
                </TableRowElement>
              </TableHeader>
              <TableBody>
                {ownedRows.map((row) => (
                  <TableRowElement key={row.request}>
                    <TableCell>{row.request}</TableCell>
                    <TableCell>{row.department}</TableCell>
                    <TableCell>
                      <Badge color={row.color} size="lg">{row.approval}</Badge>
                    </TableCell>
                  </TableRowElement>
                ))}
              </TableBody>
            </TableRoot>
          </TableContainer>
        </div>
      ),
    },
    {
      id: "states",
      title: "States",
      description:
        "Row states (default, selected, disabled) and the dataset states the DataTable renders in place of rows: loading, empty, and error.",
      code: statesCode,
      children: (
        <div className="grid w-full min-w-0 gap-4">
          <div className="w-full min-w-0" style={compactTableStyle}>
            <Table
              columns={rowStateColumns}
              rows={rowStateRows}
              selectedRowIds={["row-state-selected"]}
            />
          </div>
          <div className="w-full min-w-0" style={compactTableStyle}>
            <DataTable
              columns={densityColumns}
              loading
              pagination={false}
              rows={densityRows}
              search={false}
              title="Loading"
            />
          </div>
          <div className="w-full min-w-0" style={compactTableStyle}>
            <DataTable
              columns={densityColumns}
              emptyState={{
                description: "Try another search or return to all statuses.",
                title: "No matching projects",
              }}
              pagination={false}
              rows={emptyDataRows}
              search={false}
              title="Empty"
            />
          </div>
          <div className="w-full min-w-0" style={compactTableStyle}>
            <DataTable
              columns={densityColumns}
              error="The projects service did not respond."
              pagination={false}
              rows={densityRows}
              search={false}
              title="Error"
            />
          </div>
        </div>
      ),
    },
  ]

  return (
    <ComponentDocPage
      componentId="table"
      title="Table"
      description="Tabular data surface with typed cell items, sortable headers, selection, row states, two densities, RTL mirroring, and the composed DataTable workflow for search, filters, bulk actions, pagination, and dataset states."
      base={{
        children: (
          <div style={fittedTableStyle}>
            <Table columns={anatomyColumns} rows={anatomyRows} />
          </div>
        ),
        code: baseCode,
        description:
          "A two-column table with the default sm density and no selection, sorting, or toolbar. Every alternative below adds one axis of variation to this component.",
      }}
      anatomy={{
        measureSelector: ".ds-table-wrap",
        options: [
          {
            id: "size",
            label: "Size",
            values: tableSizes.map((size) => ({ id: size, label: size })),
          },
          {
            id: "dir",
            label: "Direction",
            values: [
              { id: "ltr", label: "LTR" },
              { id: "rtl", label: "RTL" },
            ],
          },
        ],
        render: (selection) => (
          <div style={fittedTableStyle}>
            <Table
              columns={anatomyColumns}
              dir={selection.dir as TableDirection}
              rows={anatomyRows}
              size={selection.size as TableSize}
            />
          </div>
        ),
      }}
      alternatives={alternatives}
    />
  )
}
