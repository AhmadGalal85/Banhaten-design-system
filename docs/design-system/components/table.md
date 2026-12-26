# Table

<!-- component-status:start -->
> **Stable** pattern, available since 0.1.1. See the [release policy](../release-policy.md) for what each lifecycle promises.
>
> **Figma:** [library page](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=436-22788), main components [Table item 1.2](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=438-41157), [Table header item](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=447-2083).
<!-- component-status:end -->

The table component family includes `Table` and `DataTable`.

`Table` is the composable data surface. It owns layout, headers, row states, selection, sortable header affordances, and RTL mirroring. Cells are filled by table item variants, so new content can be added without creating one-off row layouts.

`DataTable` is the dataset workflow wrapper. It composes the existing Banhaten `Table`, `Toolbar`, `Pagination`, and `Spinner` components to provide search, filters, sorting, selection summary, bulk actions, pagination, and empty/loading/error states.

Figma references:

- `Table Example`, node `449:2354`
- `Table item 1.2`, node `438:41157`

<!-- usage-guidance:start -->
## When to use

Generated from `recommendedFor` and `avoidWhen` in the component's registry contract.

### Use it for

- Records compared across several columns, such as employees, invoices, or requests
- Data tables with sorting, search, filters, bulk actions, selection, and pagination through DataTable

### Avoid

- One record's details; use Attribute
- Simple lists with one or two lines per row; use Item
- Layout of non-tabular content
<!-- usage-guidance:end -->

## Structure

```tsx
<Table
  dir="ltr"
  columns={columns}
  rows={rows}
  selectedRowIds={selectedRowIds}
  onSelectedRowIdsChange={setSelectedRowIds}
/>

<DataTable
  title="Client projects"
  description="Track client work from brief to launch."
  columns={columns}
  rows={rows}
  selectedRowIds={selectedRowIds}
  onSelectedRowIdsChange={setSelectedRowIds}
  search={{ label: "Search projects", placeholder: "Search projects..." }}
  filters={filters}
  pagination={{ pageSize: 10 }}
/>

<TableRoot aria-label="Team activity">
  <TableHeader>
    <TableRowElement>
      <TableHead>Activity</TableHead>
    </TableRowElement>
  </TableHeader>
  <TableBody>
    <TableRowElement>
      <TableCell>Laila invited Seif</TableCell>
    </TableRowElement>
  </TableBody>
</TableRoot>
```

The table is composed from these parts:

- `Table`: scroll container and semantic table/grid root.
- `TableHeader`: one header row with sortable header cells.
- `TableRow`: one data row with `default`, `selected`, and `disabled` states plus native hover styling.
- `TableCell`: the layout shell for any table item.
- `TableItem`: the content variant rendered inside a cell.
- `DataTable`: composed workflow shell for search, filters, actions, pagination, and table states.
- `DataTableSurface`: ARIA table surface for bespoke CSS-grid rows while keeping the table root owned by Banhaten.
- `TableRoot`, `TableHeader`, `TableBody`, `TableRowElement`, `TableHead`, and `TableCell`: owned semantic elements for product-specific read-only tables that do not fit the data-column API. They are unstyled unless `TableRoot` has `size="comfortable"`.
- `TableContainer`: the rounded, bordered frame for the owned elements.
- `TableCellText`: line + subline content for an owned `TableCell`, with an optional caption and leading icon or avatar.
- `TableCellLink`: a flush text action for a cell label that opens a record.

Use semantic `<table>` markup when the table is mostly read-only data. Use an ARIA grid only when the product needs cell-level keyboard navigation. Interactive content inside cells, such as checkboxes, toggles, and actions, must remain real controls.

## Layout

The Figma sample is `1024px` wide, but the implementation should be responsive. Fixed columns keep their design widths and the primary text column fills the remaining space.

```ts
const exampleColumns = [
  { id: "select", width: 36, kind: "selection" },
  { id: "project", header: "Project Name", width: "fill", sortable: true },
  { id: "leader", header: "Project Leader", width: 203, sortable: true },
  { id: "status", header: "Status", width: 147, sortable: true },
  { id: "progress", header: "Progress", width: 160, sortable: true },
  { id: "deadline", header: "Deadline", width: 155, sortable: true },
  { id: "actions", width: 52, kind: "actions" },
];
```

`Table` and `DataTable` draw their own 1px border and radius. Inside a Card or panel that already draws an edge, pass `framed={false}` so the table sits flush with no nested outline: it drops the border and radius (`.ds-table-wrap--flush`) and keeps everything else. `DataTable` passes `framed` to its table. A table also keeps a 960px minimum width and scrolls sideways below it; in a narrow card or side panel pass `minWidth={0}` (or any width) so a few columns fit.

```tsx
<Card>
  <Table columns={columns} framed={false} rows={rows} />
</Card>
```

RTL tables reverse the visual column order and align cell content to the end. The selection cell moves to the far right, and the action cell moves to the far left. The row data order should not change. An `avatarText` name and caption each resolve their own content direction, so an opposing script truncates at its actual end without changing the avatar layout.

## Sizing

| Area | Size | LTR height | RTL height |
| --- | --- | ---: | ---: |
| Header row | `sm` | `44px` | `44px` |
| Body row | `sm` | `48px` | `44px` |
| Body row | `lg` | `56px` | `56px` |
| Header row | `comfortable` | `44px` | `44px` |
| Body row | `comfortable` | `64px` | `64px` |

`sm` and `lg` rows both use body-sm (14/20) text, matching the `sm` and `lg` cells of `Table item 1.2`; `lg` rows are taller. Header cells at every size use body-sm medium (14/20, weight 500) in content/subtle on the `interactive/table/header` fill (`--bh-table-header-bg`, `--bh-table-header-content`), as in the Figma `Table header item`.

Cell padding is `12px` on the inline axis. The fixed `36px` checkbox column has `12px` at the start, toward the table edge, and none at the end, so the checkbox sits `12px` from the edge and the next column's own padding spaces it from the text. The fixed `52px` action column keeps `12px` inline padding around its `28px` action button. Inline content gap is `6px`; header label and sort icon gap is `4px`. The base checkbox and action columns use fixed dimensions so hover, selected, and icon states do not shift the table.

### Comfortable size

`size="comfortable"` follows the `Table item 1.2` spec used in product frames:

- Header cells are `44px` tall with `12px` inline padding, body-sm medium (14/20) labels in `content/subtle`, on the `interactive/table/header` fill.
- Body cells are `64px` tall with `12px` inline padding and body-sm (14/20) text in `content/default`.
- Rows have no dividers.
- The frame has a `12px` radius.

Items inside a comfortable table use the `lg` item sizes. Use `Badge size="lg"` for status badges in comfortable rows.

The owned table elements take the same spec. Set `size="comfortable"` on `TableRoot` and wrap it in `TableContainer`, which draws the `12px` frame with a `1px` subtle border inside its edge and scrolls the table horizontally. Without a size, `TableRoot` and its cells stay unstyled.

```tsx
<TableContainer>
  <TableRoot aria-label="Requisitions" size="comfortable">
    <TableHeader>
      <TableRowElement>
        <TableHead>Request</TableHead>
        <TableHead>Approval</TableHead>
      </TableRowElement>
    </TableHeader>
    <TableBody>
      <TableRowElement>
        <TableCell>Senior Product Designer</TableCell>
        <TableCell><Badge color="amber" size="lg">Your approval</Badge></TableCell>
      </TableRowElement>
    </TableBody>
  </TableRoot>
</TableContainer>
```

### Line + subline cells

`Table item 1.2` gives its `lg` text cells an optional caption (`hasCaption`) under the label. This covers base leading, base regular, subtle, avatar + text, brand logo + text, payment and image cells.

- The label keeps the row's text size: body-sm (14/20) in `lg` and `comfortable` rows.
- The caption is body-2xs (12/16) in `content/subtle`.
- There is no gap between the two lines, so the pair fills `40px`. That leaves `8px` above and below in a `56px` `lg` row, and `12px` in a `64px` comfortable row.
- A leading icon or avatar sits `6px` before the text, and the pair centres on it.
- `sm` cells in Figma are single-line.

In `Table`, set `caption` on a `text`, `avatarText`, `brandLogoText`, `payment` or `image` item. DataTable search also matches captions, while sorting uses the label.

```ts
{ id: "request", header: "Request", width: "fill", item: (row) => ({ type: "text", weight: "medium", value: row.title, caption: row.id }) }
```

With the owned elements, put `TableCellText` inside `TableCell`. Its children are the label. Set `weight="medium"` for a leading label and `tone="subtle"` for secondary text. When the label opens the record, make it a `TableCellLink`, not a link `Button`. A Button brings its control padding, which moves the label off the caption's start edge and adds space above the pair. `TableCellLink` keeps the cell's text style and colour and sits flush with the cell padding. It underlines on hover and focus and draws the focus ring 2px outside the text. It renders a button by default; with `asChild` it styles an anchor or router link.

```tsx
<TableCell>
  <TableCellText caption="REQ-1042 · Product">
    <TableCellLink onClick={() => openRequest("1042")}>Senior Product Designer</TableCellLink>
  </TableCellText>
</TableCell>

<TableCellText caption="REQ-1038 · Platform">
  <TableCellLink asChild>
    <a href="#/requisitions/1038">Frontend Engineer</a>
  </TableCellLink>
</TableCellText>
```

## States

| State | Treatment |
| --- | --- |
| `default` | Default background with a subtle bottom divider. |
| Native hover | Ghost hover background across the full row. |
| `selected` | Ghost hover background (`--bh-table-row-bg-selected`, the same fill as hover in Figma) and checked selection control. |
| `disabled` | Disabled content color and no row actions. |

The selected checkbox uses the brand or checkbox fill and a mode-aware contrasting check icon. Header checkbox supports checked, unchecked, and indeterminate states.

## Token Mapping

The Figma nodes use names such as `interactive/table/header`, `interactive/ghost/hover`, and `bg/neutral/soft`. In this documentation set, map those to the semantic token contract:

| Figma intent | Design-system token |
| --- | --- |
| Table header background | `background.muted` |
| Row hover background | `background.hover` |
| Row selected background | `background.selected` |
| Row divider | `border.subtle` |
| Body text | `content.default` |
| Header text and secondary labels | `content.subtle` |
| Checkbox active fill | `background.brand` |
| Progress track | `background.muted` |
| Progress fill | `background.success` or component success fill |
| Row height | `density.tableRowHeight` |
| Control radius | `shape.control` |
| Avatar, badge, and progress radius | `shape.badge` |

Do not hard-code preset-specific values in the table. Appearance presets may change density, radius, borders, and hover treatment while preserving the same component API.

## Column API

Use semantic names in code even if the Figma variant labels are title-cased.

```ts
type TableDirection = "ltr" | "rtl";
type TableSize = "sm" | "lg";
type TableRowState = "default" | "selected" | "disabled";

type TableColumn<Row> = {
  id: string;
  header?: string;
  width?: number | "fill";
  minWidth?: number;
  align?: "start" | "center" | "end";
  sortable?: boolean;
  sortValue?: (row: Row) => TableSortValue;
  searchValue?: (row: Row) => string;
  kind?: "data" | "selection" | "actions";
  item?: TableItemFactory<Row>;
  renderCell?: (row: Row) => React.ReactNode;
};

type TableItemFactory<Row> = (row: Row) => TableItem;
type TableSortValue = string | number | boolean | Date | null | undefined;
type TableSortState = { columnId: string; direction: "asc" | "desc" } | null;
```

Use `item` for standard content variants and `renderCell` only for custom product-specific cells. Custom cells still render inside `TableCell`, so spacing, alignment, row height, truncation, RTL behavior, and disabled state stay consistent.

Cell content resolves in this order: `renderCell`, `item`, then an own row field whose key matches the column `id`. The implicit row-field fallback applies only to ordinary data columns and renders string or number values—including `0`—through the standard text item. Use `item` or `renderCell` for formatted values, booleans, dates, objects, and custom nodes. Selection and action columns never read an implicit row value; return `null` from `renderCell` when a deliberately blank data cell is required.

Use `sortValue` when the visible cell content should sort by an underlying value, such as dates, percentages, status rank, or formatted numbers. Use `searchValue` when the cell should contribute searchable text that is different from the visible content.

## Table Items

The item catalog in Figma supports these cell content variants. Code may normalize visual variants into semantic item types; for example, `baseLeading`, `baseRegular`, and `subtle` all map to the `text` item with different `weight` and `tone` values.

| Figma item type | Use for | Notes |
| --- | --- | --- |
| `checkbox` | Row selection | Fixed `36px` selection column: `12px` start padding, none at the end. |
| `baseLeading` | Primary label | Medium body label; `lg` may include caption. |
| `baseRegular` | Standard body text | Regular body label; `lg` may include caption. |
| `subtle` | Secondary text | Uses subtle content color; `lg` may include caption. |
| `avatarText` | Person, owner, assignee | Avatar plus medium label; `lg` may include caption. Name and caption resolve direction independently. |
| `rating` | Star rating | Five 20px stars with full, half, and empty states. |
| `progress` | Percent completion | 8px track, percent label, mirrored fill in RTL. |
| `toggle` | Binary row setting | 32px switch in `sm`; preserve native button semantics. |
| `badges` | Status and categorical chips | Supports multiple badges and overflow count. |
| `onlyAvatar` | Compact person cell | Single avatar centered or aligned by column. |
| `avatarStack` | Team or group membership | Overlapped avatars (24px in `sm` rows, 40px in `lg`), optional count and add button. |
| `tags` | Neutral labels | Bordered tags with compact 24px height. |
| `file` | Attachment indicator | Icon-only file cell. |
| `brandLogoText` | Brand or account identity | Logo plus medium label; `lg` may include caption. |
| `payment` | Payment method | Payment icon plus optional medium label; `lg` may include caption. |
| `image` | Thumbnail item | Image thumbnail plus medium label; `lg` may include caption. |
| `action` | Single row menu | Icon button, usually overflow menu. |
| `actionGroup` | Multiple row actions | View, edit, delete group; reverse order in RTL. |

```ts
type TableItem =
  | { type: "checkbox"; checked: boolean; indeterminate?: boolean }
  | { type: "text"; tone?: "default" | "subtle"; weight?: "regular" | "medium"; value: string; caption?: string }
  | { type: "avatarText"; name: string; caption?: string; src?: string; status?: "top" | "bottom" }
  | { type: "rating"; value: number; max?: 5 }
  | { type: "progress"; value: number; label?: string; tone?: "success" | "brand" }
  | { type: "toggle"; checked: boolean; disabled?: boolean }
  | { type: "badges"; items: BadgeItem[]; maxVisible?: number }
  | { type: "onlyAvatar"; src?: string; alt: string }
  | { type: "avatarStack"; avatars: AvatarItem[]; count?: number; canAdd?: boolean }
  | { type: "tags"; items: string[]; maxVisible?: number }
  | { type: "file"; label?: string }
  | { type: "brandLogoText"; label: string; caption?: string; logoSrc?: string }
  | { type: "payment"; brand: "maestro" | "mastercard" | "visa" | string; label?: string; caption?: string }
  | { type: "image"; label: string; caption?: string; src: string }
  | { type: "action"; label: string; icon: "more"; onAction: () => void }
  | { type: "actionGroup"; actions: TableAction[] };

type BadgeItem = {
  label: string;
  tone?: "blue" | "fuchsia" | "amber" | "neutral" | "success" | "warning" | "danger";
  dot?: boolean;
};

type AvatarItem = {
  src?: string;
  alt: string;
};

type TableAction = {
  label: string;
  icon: "view" | "edit" | "delete" | "more";
  onAction: () => void;
};
```

The item union intentionally describes content, not layout. `TableCell` decides padding, alignment, truncation, and RTL mirroring.

## Adding Items

Add a new table item by defining it on a column. The row supplies content values; the column controls presentation.

```tsx
const columns: TableColumn<Project>[] = [
  {
    id: "project",
    header: "Project Name",
    width: "fill",
    sortable: true,
    item: (project) => ({
      type: "text",
      value: project.name,
      weight: "regular",
    }),
  },
  {
    id: "leader",
    header: "Project Leader",
    width: 203,
    sortable: true,
    item: (project) => ({
      type: "avatarText",
      name: project.leader.name,
      src: project.leader.avatarUrl,
    }),
  },
  {
    id: "status",
    header: "Status",
    width: 147,
    sortable: true,
    item: (project) => ({
      type: "badges",
      items: [{ label: project.status, tone: "blue", dot: true }],
    }),
  },
  {
    id: "progress",
    header: "Progress",
    width: 160,
    sortable: true,
    item: (project) => ({
      type: "progress",
      value: project.progress,
      label: `${project.progress}%`,
      tone: "success",
    }),
  },
  {
    id: "deadline",
    header: "Deadline",
    width: 155,
    sortable: true,
    item: (project) => ({
      type: "text",
      value: project.deadlineLabel,
    }),
  },
  {
    id: "actions",
    width: 52,
    kind: "actions",
    item: (project) => ({
      type: "action",
      label: `Open actions for ${project.name}`,
      icon: "more",
      onAction: () => openProjectActions(project.id),
    }),
  },
];
```

For a custom item, first check whether the content can be represented by the existing union. Add a new item type only when the content appears in more than one table or needs shared behavior such as keyboard handling, truncation, or overflow.

## Header Behavior

Sortable headers render the label plus the expand-up-down icon. When sorted, the header cell sets `aria-sort` to `ascending` or `descending`; otherwise it uses `none`. Header controls must have a clear label such as `Sort by Project Name`.

`Table` accepts `sort` and `onSortChange` when the host owns sorting. `DataTable` can own sorting internally with `defaultSort`, or operate as a controlled component with `sort` and `onSortChange`.

The select-all checkbox announces:

- unchecked when no visible rows are selected;
- checked when all visible rows are selected;
- indeterminate when some visible rows are selected.

## Data Table

Use `DataTable` when the product needs the complete dataset browsing workflow instead of only rows and columns.

```tsx
const filters = [
  {
    id: "review",
    label: "Status",
    value: "Review",
    active: statusFilter === "Review",
    onAction: () => setStatusFilter("Review"),
    predicate: (row) => row.status === "Review",
  },
];

<DataTable
  actions={[{ label: "Export", variant: "soft" }]}
  bulkActions={[{ label: "Archive", variant: "outline" }]}
  columns={columns}
  defaultSort={{ columnId: "project", direction: "asc" }}
  emptyState={{
    title: "No matching projects",
    description: "Try another search or return to all statuses.",
  }}
  filters={filters}
  pagination={{ pageSize: 10 }}
  rows={rows}
  search={{ label: "Search projects", placeholder: "Search projects..." }}
/>
```

`DataTable` applies active filter predicates, searches row text from `getRowSearchText`, column `searchValue`, or table item text, sorts by column `sortValue` or table item value, and paginates the resulting rows. Set `pagination={false}` for unpaginated datasets. When `pagination.showCaption` is enabled, the Pagination caption receives the same measured visible range and total as the DataTable footer summary; the standalone Pagination demo default is never used for table data.

Direction does not choose language. Pass `pagination.messages` to localize Pagination controls and accessible names, and pass `labels.resultsSummary` to format the measured DataTable range and total. An explicit `pagination.ariaLabel` overrides the message catalog's navigation label.

<!-- accessibility-status:start -->
## Accessibility status

Generated from the test suite by `npm run a11y:status`. A check reads Tested only when a test case backs it.

| Check | Status | Evidence |
| --- | --- | --- |
| Automated scan | Covered by CI | axe-core scans the component's playground page on every run in `playground/e2e/component-quality.spec.ts`. |
| Keyboard | Not tested | No component test presses keys yet. |
| Roles, names and states | Tested, 11 tests | `playground/e2e/components.spec.ts` (1), `playground/e2e/data-table-pagination.spec.ts` (2), `playground/e2e/table-avatar-direction.spec.ts` (1), `playground/e2e/table-cell-fallback.spec.ts` (1), `playground/src/test/data-table-pagination.test.tsx` (1), `playground/src/test/table-caption.test.tsx` (3), `playground/src/test/table-cell-fallback.test.tsx` (2) |
| Right to left | Covered by CI | `playground/e2e/component-quality.spec.ts` renders the page right to left at 324px and checks the direction and overflow. Plus `playground/e2e/components.spec.ts` (2), `playground/e2e/data-table-pagination.spec.ts` (1), `playground/e2e/table-avatar-direction.spec.ts` (1), `playground/src/test/table-direction.test.tsx` (1). |
| Screen reader | Not tested | No manual pass with NVDA, JAWS or VoiceOver is recorded yet. |
<!-- accessibility-status:end -->

## Accessibility

- Preserve native controls for checkbox, toggle, buttons, and menu triggers.
- Use `aria-selected` on selected rows.
- Provide labels for icon-only actions.
- Keep focus outlines visible through `border.focus`.
- Truncate long text visually, but keep the full value available through `title` or an accessible label when useful.
- Do not put multiple unrelated buttons into one unlabeled cell; group row actions with a clear accessible name.

## Usage

```tsx
<Table
  dir="ltr"
  columns={columns}
  rows={projects}
  selectedRowIds={selectedRowIds}
  onSelectedRowIdsChange={setSelectedRowIds}
/>

<Table
  dir="rtl"
  columns={columns}
  rows={projects}
  selectedRowIds={selectedRowIds}
  onSelectedRowIdsChange={setSelectedRowIds}
/>
```

## Preset Impact

- `default`: normal row density, quiet header background, modest control radius.
- `rounded`: slightly taller rows, softer hover treatment, larger badges and control radius.
- `sharp`: denser rows, stronger dividers, square or near-square controls.

## Implementation Notes

- Use Remix icons for Figma icon matches: `expand-up-down-line`, `more-fill`, `check-fill`, `eye-line`, `pencil-line`, and `delete-bin-line`.
- Progress bars are `8px` high and pill-shaped. In RTL, the filled segment grows from the right.
- Badges are `24px` tall, pill-shaped, and use `11px / 14px` medium text.
- Tags are `24px` tall with a 1px border and `13px / 20px` medium text.
- Avatar-with-text, avatar-only, and avatar-stack cells use the shared 24px avatar (`sm`) in `sm` rows and the 40px avatar (`xl`) in `lg` rows, as in Table item 1.2.
- Action buttons are fixed `28px` in `sm` rows and `32px` in `lg` rows.

## Install

```bash
npx banhaten add table
```

## API

Supported runtime exports: `DataTable`, `Table`, `DataTableSurface`, `TableBody`, `TableCell`, `TableCellLink`, `TableCellText`, `TableContainer`, `TableHead`, `TableHeader`, `TableRoot`, `TableRowElement`.

Use the live registry docs for the generated API table and source-backed examples.

## Examples

Primary registry example: `examples/expanded/table-demo.tsx`.

Open the live component page or run `npx banhaten docs table` to inspect source files, install command, and examples.

## Token Contract

Component styles must resolve through Banhaten semantic tokens, component aliases, or documented exception-ledger values.
Do not add raw colors, pixel values, opacity utilities, z-index values, durations, or shadow literals directly to component source.
Covered source files: `components/expanded/table.css`, `components/expanded/Table.tsx`.

## RTL Rules

The table layout inherits document direction and uses logical spacing. Within `avatarText`, the independently truncated name and caption use `dir="auto"`; this preserves the identifying start of Latin content in an RTL table (and Arabic content in an LTR table) while the avatar and columns continue to mirror with the table.

<!-- recent-changes:start -->
## Recent changes

Generated from CHANGELOG.md by `npm run changes:build`. Showing the latest 6 of 10; the [changelog](../../../CHANGELOG.md) has the rest.

### 0.15.0 (2026-12-20)

- **Added:** `Table` and `DataTable` take `framed` (default `true`). `framed={false}` drops the table's own border and radius so it sits flush inside a Card or panel that already draws the edge, with no nested outline.
- **Added:** `Table` and `DataTable` take `minWidth`, the width in px before the table scrolls sideways (default 960). `minWidth={0}` lets a few columns fit a narrow card or side panel.

### 0.12.0 (2026-11-17)

- **Changed:** **Table** avatars are 24px in small rows and 40px in large rows, in avatar-and-text, avatar-only and stack cells, and the stack's count and add circles match.
- **Changed:** **Table**:
  - Headers use body-sm medium (14/20) on `--bh-table-header-bg` at every size.
  - Selected rows use `--bh-table-row-bg-selected` (the hover gray) instead of the brand tint.
- **Changed:** Table checkbox cells have 12px padding at the start and none at the end (`.ds-table__cell--selection`), matching the Table item 1.2 checkbox cell in Figma. The checkbox sits 12px from the table edge, and the documented selection column is 36px wide instead of 42px.

### 0.6.0 (2026-10-28)

- **Added:** Table `size="comfortable"` follows Table item 1.2: 44px headers in body-sm medium on the table-header fill, 64px rows with 8px cells and body-md text, no row dividers, and a 12px radius. `sm` and `lg` are unchanged.
<!-- recent-changes:end -->

<!-- registry-contract:start -->
## Registry Contract

This table is generated from `registry/index.json`; edit the component-owned source under `registry/catalog/components/`, not this table or the compiled index.
`supportedExports` is the exhaustive runtime import contract grouped by source module. `parts` is an ordered, non-exhaustive anatomy list.

| Field | Values |
| --- | --- |
| `lifecycle` | `stable` |
| `since` | `0.1.1` |
| `supportedExports` | `components/expanded/Table.tsx: DataTable, Table`, `components/table-elements.tsx: DataTableSurface, TableBody, TableCell, TableCellLink, TableCellText, TableContainer, TableHead, TableHeader, TableRoot, TableRowElement` |
| `parts` | `Table`, `DataTable`, `DataTableSurface`, `TableContainer`, `TableRoot`, `TableHeader`, `TableBody`, `TableRowElement`, `TableHead`, `TableCell`, `TableCellText`, `TableCellLink` |
| `registryDependencies` | `avatar`, `badge`, `button`, `checkbox`, `pagination`, `progress`, `spinner`, `tag`, `toggle`, `toolbar` |
| `props.Table.size` | `"sm" \| "lg" \| "comfortable"; default "sm"; sm and lg are 48px and 56px rows; sm and lg both use body-sm text, as in the Table item 1.2 sm and lg cells; lg rows are taller. Every size has 44px headers in body-sm medium on the table-header fill. comfortable follows Table item 1.2: 64px rows with 12px cells and body-sm text, no row rules, and a 12px radius.` |
| `props.Table.framed` | `boolean; default true; false drops the table's own 1px border and radius so it sits flush inside a Card or panel that already draws the edge, with no nested outline. DataTable passes it to its Table.; since 0.15.0` |
| `props.Table.minWidth` | `number; default 960; Width in px before the table scrolls sideways. 0 lets a few columns fit a narrow card or side panel. DataTable passes it to its Table.; since 0.15.0` |
| `props.TableItem.caption` | `string; default null; Second line under the label on text, avatarText, brandLogoText, payment and image items (Table item 1.2 hasCaption): body-2xs in content/subtle with no gap. Use it in lg or comfortable rows; the two lines fill 40px of a 56px row. Search matches captions; sorting uses the label.; since 0.6.0` |
| `props.TableRoot.size` | `"comfortable"; default null; Applies the comfortable spec to TableHead and TableCell. Without a size the owned elements stay unstyled.` |
| `props.TableContainer` | `div; default null; Frame for the owned elements: 12px radius, default background, and a 1px subtle border drawn inside the edge. The table scrolls horizontally inside it.` |
| `props.TableCellText` | `span; default null; Text content for an owned TableCell: children are the label, caption adds the second line, leading adds an icon or avatar 6px before the text, and tone (default \| subtle) and weight (regular \| medium) set the label. The label keeps the cell text size; use TableCellLink when it opens a record.; since 0.6.0` |
| `props.TableCellLink` | `button; default null; A cell label that opens a record: it keeps the cell text style and colour, sits flush with the cell padding, underlines on hover and focus, and shows the focus ring 2px outside the text. Renders a button, or its child (such as an anchor) with asChild. Use it as the TableCellText label instead of a padded Button.; since 0.6.0` |
| `features` | `measured DataTable pagination captions`, `explicit DataTable pagination message catalogs`, `safe row-key cell fallback`, `comfortable size with 44px headers, 64px rows, 12px cells, body-sm text, and no row rules`, `TableContainer frame with a 12px radius and an inside border`, `comfortable size on the owned table elements through TableRoot size`, `line + subline cells: an optional caption under text, avatarText, brandLogoText, payment and image items, and TableCellText for the owned elements`, `TableCellLink for flush record links in owned cells` |
| `modes` | `table`, `data-table` |
| `sizes` | `sm`, `lg`, `comfortable` |
| `states` | `default`, `selected`, `disabled`, `loading`, `empty`, `error` |
| `tokens` | `--bh-avatar-fallback-font-size-sm`, `--bh-avatar-fallback-font-size-xl`, `--bh-avatar-size-sm`, `--bh-avatar-size-xl`, `--bh-bg-accent-amber-subtle`, `--bh-bg-accent-fuchsia-subtle`, `--bh-bg-accent-golden-default`, `--bh-bg-brand-default`, `--bh-bg-brand-soft`, `--bh-bg-danger-subtle`, `--bh-bg-default`, `--bh-bg-muted`, `--bh-bg-neutral-medium`, `--bh-bg-neutral-soft`, `--bh-bg-neutral-subtle`, `--bh-bg-raised`, `--bh-bg-success-default`, `--bh-bg-success-subtle`, `--bh-bg-warning-default`, `--bh-bg-warning-subtle`, `--bh-border-brand-strong`, `--bh-border-default`, `--bh-border-focus`, `--bh-border-subtle`, `--bh-border-width-default`, `--bh-checkbox-control-size`, `--bh-checkbox-root-size`, `--bh-content-accent-amber-strong`, `--bh-content-accent-fuchsia-strong`, `--bh-content-brand-default`, `--bh-content-danger-strong`, `--bh-content-default`, `--bh-content-muted`, `--bh-content-on-brand`, `--bh-content-subtle`, `--bh-content-success-default`, `--bh-content-warning-strong`, `--bh-control-default`, `--bh-duration-default`, `--bh-duration-moderate`, `--bh-duration-state`, `--bh-easing-emphasized`, `--bh-easing-pop`, `--bh-easing-standard`, `--bh-font-family`, `--bh-font-weight-medium`, `--bh-font-weight-regular`, `--bh-font-weight-semibold`, `--bh-icon-size-default`, `--bh-icon-slot-size-default`, `--bh-input-width`, `--bh-interactive-ghost-hover`, `--bh-opacity-0`, `--bh-opacity-100`, `--bh-opacity-muted`, `--bh-radius-full`, `--bh-radius-lg-8`, `--bh-radius-md-6`, `--bh-radius-sm-4`, `--bh-space-12xl-128`, `--bh-space-16xl-256`, `--bh-space-19xl-384`, `--bh-space-2xl-14`, `--bh-space-3xl-16`, `--bh-space-4xl-20`, `--bh-space-5xl-24`, `--bh-space-6xl-32`, `--bh-space-7xl-40`, `--bh-space-8xl-48`, `--bh-space-md-8`, `--bh-space-none`, `--bh-space-sm-6`, `--bh-space-xl-12`, `--bh-space-xs-4`, `--bh-space-xxs-2`, `--bh-space-xxxs-1`, `--bh-table-caption-content`, `--bh-table-cell-text-gap`, `--bh-table-comfortable-cell-content`, `--bh-table-comfortable-cell-padding-x`, `--bh-table-comfortable-header-bg`, `--bh-table-comfortable-header-content`, `--bh-table-comfortable-header-height`, `--bh-table-comfortable-min-width`, `--bh-table-comfortable-radius`, `--bh-table-comfortable-row-height`, `--bh-table-container-bg`, `--bh-table-container-border`, `--bh-table-container-radius`, `--bh-table-header-bg`, `--bh-table-header-content`, `--bh-table-min-width`, `--bh-table-row-bg-selected`, `--bh-table-selection-column-min-width`, `--bh-text-base-letter-spacing`, `--bh-text-body-2xs-regular-font-size`, `--bh-text-body-2xs-regular-font-weight`, `--bh-text-body-2xs-regular-letter-spacing`, `--bh-text-body-2xs-regular-line-height`, `--bh-text-body-3xs-regular-font-size`, `--bh-text-body-3xs-regular-line-height`, `--bh-text-body-lg-semibold-font-size`, `--bh-text-body-lg-semibold-font-weight`, `--bh-text-body-lg-semibold-line-height`, `--bh-text-body-md-semibold-font-size`, `--bh-text-body-md-semibold-font-weight`, `--bh-text-body-md-semibold-line-height`, `--bh-text-body-sm-medium-font-size`, `--bh-text-body-sm-medium-font-weight`, `--bh-text-body-sm-medium-letter-spacing`, `--bh-text-body-sm-medium-line-height`, `--bh-text-body-sm-regular-font-size`, `--bh-text-body-sm-regular-font-weight`, `--bh-text-body-sm-regular-letter-spacing`, `--bh-text-body-sm-regular-line-height`, `--elevation-component-focus-outline-halo`, `--elevation-component-focus-ring` |
<!-- registry-contract:end -->
