import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import "./table.css";

export type TableDirection = "ltr" | "rtl";
export type TableSize = "sm" | "lg";
export type TableRowState = "default" | "selected" | "disabled";

export type TableRowBase = {
  id: string;
  state?: TableRowState;
};

export type TableColumn<Row extends TableRowBase> = {
  align?: "start" | "center" | "end";
  header?: string;
  id: string;
  item?: TableItemFactory<Row>;
  kind?: "data" | "selection" | "actions";
  minWidth?: number;
  renderCell?: (row: Row) => ReactNode;
  sortable?: boolean;
  width?: number | "fill";
};

export type TableItemFactory<Row extends TableRowBase> = (row: Row) => TableItem;

export type BadgeItem = {
  dot?: boolean;
  label: string;
  tone?: "blue" | "fuchsia" | "amber" | "neutral" | "success" | "warning" | "danger";
};

export type AvatarItem = {
  alt: string;
  src?: string;
};

export type TableAction = {
  icon: "view" | "edit" | "delete" | "more";
  label: string;
  onAction?: () => void;
};

export type TableItem =
  | { type: "checkbox"; checked: boolean; indeterminate?: boolean }
  | { type: "text"; tone?: "default" | "subtle"; value: string; weight?: "regular" | "medium" }
  | { type: "avatarText"; caption?: string; name: string; src?: string; status?: "top" | "bottom" }
  | { type: "rating"; max?: 5; value: number }
  | { type: "progress"; label?: string; tone?: "success" | "brand"; value: number }
  | { type: "toggle"; checked: boolean; disabled?: boolean }
  | { type: "badges"; items: BadgeItem[]; maxVisible?: number }
  | { type: "onlyAvatar"; alt: string; src?: string }
  | { type: "avatarStack"; avatars: AvatarItem[]; canAdd?: boolean; count?: number }
  | { type: "tags"; items: string[]; maxVisible?: number }
  | { type: "file"; label?: string }
  | { type: "brandLogoText"; label: string; logoSrc?: string }
  | { type: "payment"; brand: string; label?: string }
  | { type: "image"; label: string; src: string }
  | { type: "action"; icon: TableAction["icon"]; label: string; onAction?: () => void }
  | { type: "actionGroup"; actions: TableAction[] };

export type TableProps<Row extends TableRowBase> = {
  columns: TableColumn<Row>[];
  dir?: TableDirection;
  onSelectedRowIdsChange?: (rowIds: string[]) => void;
  rows: Row[];
  selectedRowIds?: string[];
  size?: TableSize;
};

function cx(...classes: Array<string | false | undefined>) {
  return classes.filter(Boolean).join(" ");
}

export function Table<Row extends TableRowBase>({
  columns,
  dir = "ltr",
  onSelectedRowIdsChange,
  rows,
  selectedRowIds = [],
  size = "sm",
}: TableProps<Row>) {
  const selectableRows = rows.filter((row) => row.state !== "disabled");
  const allSelected = selectableRows.length > 0 && selectableRows.every((row) => selectedRowIds.includes(row.id));
  const someSelected = selectableRows.some((row) => selectedRowIds.includes(row.id)) && !allSelected;

  function toggleAll(checked: boolean) {
    onSelectedRowIdsChange?.(checked ? selectableRows.map((row) => row.id) : []);
  }

  function toggleRow(row: Row, checked: boolean) {
    if (row.state === "disabled") return;
    const next = checked
      ? Array.from(new Set([...selectedRowIds, row.id]))
      : selectedRowIds.filter((rowId) => rowId !== row.id);
    onSelectedRowIdsChange?.(next);
  }

  return (
    <div className={`ds-table-wrap ds-table-wrap--${size}`} dir={dir}>
      <table className="ds-table">
        <thead>
          <tr>
            {columns.map((column) => (
              <th className={columnClass(column)} key={column.id} style={columnStyle(column)} scope="col">
                {column.kind === "selection" ? (
                  <SelectionCheckbox
                    checked={allSelected}
                    indeterminate={someSelected}
                    label="Select all rows"
                    onChange={toggleAll}
                  />
                ) : column.header ? (
                  column.sortable ? (
                    <button className="ds-table__sort" type="button">
                      <span>{column.header}</span>
                      <SortIcon />
                    </button>
                  ) : (
                    column.header
                  )
                ) : null}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => {
            const selected = selectedRowIds.includes(row.id);
            const state = row.state === "disabled" ? "disabled" : selected ? "selected" : row.state ?? "default";

            return (
              <tr aria-selected={selected || undefined} className={`ds-table__row ds-table__row--${state}`} key={row.id}>
                {columns.map((column) => (
                  <td className={columnClass(column)} key={column.id} style={columnStyle(column)}>
                    {column.kind === "selection" ? (
                      <SelectionCheckbox
                        checked={selected}
                        disabled={row.state === "disabled"}
                        label={`Select row ${row.id}`}
                        onChange={(checked) => toggleRow(row, checked)}
                      />
                    ) : column.renderCell ? (
                      column.renderCell(row)
                    ) : column.item ? (
                      renderTableItem(column.item(row))
                    ) : null}
                  </td>
                ))}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

function columnClass<Row extends TableRowBase>(column: TableColumn<Row>) {
  return cx(
    "ds-table__cell",
    column.width === "fill" && "ds-table__cell--fill",
    column.align && `ds-table__cell--${column.align}`,
    column.kind === "selection" && "ds-table__cell--selection",
    column.kind === "actions" && "ds-table__cell--actions",
  );
}

function columnStyle<Row extends TableRowBase>(column: TableColumn<Row>): CSSProperties {
  return {
    minWidth: column.minWidth,
    width: typeof column.width === "number" ? column.width : undefined,
  };
}

function renderTableItem(item: TableItem) {
  switch (item.type) {
    case "checkbox":
      return <SelectionCheckbox checked={item.checked} indeterminate={item.indeterminate} label="Select row" onChange={() => undefined} />;
    case "text":
      return <span className={`ds-table-item-text ds-table-item-text--${item.tone ?? "default"} ds-table-item-text--${item.weight ?? "regular"}`}>{item.value}</span>;
    case "avatarText":
      return (
        <span className="ds-table-avatar-text">
          <Avatar name={item.name} src={item.src} />
          <span>
            <strong>{item.name}</strong>
            {item.caption && <em>{item.caption}</em>}
          </span>
        </span>
      );
    case "rating":
      return <Rating value={item.value} max={item.max ?? 5} />;
    case "progress":
      return <Progress value={item.value} label={item.label} tone={item.tone ?? "success"} />;
    case "toggle":
      return <button aria-pressed={item.checked} className="ds-table-toggle" disabled={item.disabled} type="button"><span /></button>;
    case "badges":
      return <BadgeList items={item.items} maxVisible={item.maxVisible} />;
    case "onlyAvatar":
      return <Avatar name={item.alt} src={item.src} />;
    case "avatarStack":
      return <AvatarStack avatars={item.avatars} count={item.count} canAdd={item.canAdd} />;
    case "tags":
      return <TagList items={item.items} maxVisible={item.maxVisible} />;
    case "file":
      return item.label ? <IconLabel icon={<FileIcon />} label={item.label} /> : null;
    case "brandLogoText":
      return <IconLabel icon={item.logoSrc ? <img alt="" src={item.logoSrc} /> : <BrandIcon />} label={item.label} />;
    case "payment":
      return <IconLabel icon={<PaymentIcon />} label={item.label ?? item.brand} />;
    case "image":
      return <IconLabel icon={<img alt="" src={item.src} />} label={item.label} />;
    case "action":
      return <IconButton icon={item.icon} label={item.label} onClick={item.onAction} />;
    case "actionGroup":
      return (
        <span className="ds-table-action-group">
          {item.actions.map((action) => (
            <IconButton key={action.label} icon={action.icon} label={action.label} onClick={action.onAction} />
          ))}
        </span>
      );
    default:
      return null;
  }
}

function SelectionCheckbox({
  checked,
  disabled = false,
  indeterminate = false,
  label,
  onChange,
}: {
  checked: boolean;
  disabled?: boolean;
  indeterminate?: boolean;
  label: string;
  onChange: (checked: boolean) => void;
}) {
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.indeterminate = indeterminate;
    }
  }, [indeterminate]);

  return (
    <label className="ds-table-checkbox">
      <input
        aria-label={label}
        checked={checked}
        disabled={disabled}
        onChange={(event) => onChange(event.currentTarget.checked)}
        ref={inputRef}
        type="checkbox"
      />
      <span aria-hidden="true">
        <CheckIcon />
      </span>
    </label>
  );
}

function Avatar({ name, src }: { name: string; src?: string }) {
  const initials = name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return src ? <img alt="" className="ds-table-avatar" src={src} /> : <span className="ds-table-avatar">{initials}</span>;
}

function AvatarStack({ avatars, canAdd, count }: { avatars: AvatarItem[]; canAdd?: boolean; count?: number }) {
  return (
    <span className="ds-table-avatar-stack">
      {avatars.slice(0, 3).map((avatar) => (
        <Avatar key={avatar.alt} name={avatar.alt} src={avatar.src} />
      ))}
      {count ? <span className="ds-table-avatar ds-table-avatar--count">+{count}</span> : null}
      {canAdd ? <button aria-label="Add person" type="button">+</button> : null}
    </span>
  );
}

function BadgeList({ items, maxVisible = items.length }: { items: BadgeItem[]; maxVisible?: number }) {
  const visible = items.slice(0, maxVisible);
  const overflow = items.length - visible.length;

  return (
    <span className="ds-table-badges">
      {visible.map((item, index) => (
        <span className={`ds-table-badge ds-table-badge--${item.tone ?? "neutral"}`} key={`${item.label}-${index}`}>
          {item.dot && <i />}
          {item.label}
        </span>
      ))}
      {overflow > 0 && <span className="ds-table-badge">+{overflow}</span>}
    </span>
  );
}

function TagList({ items, maxVisible = items.length }: { items: string[]; maxVisible?: number }) {
  const visible = items.slice(0, maxVisible);
  const overflow = items.length - visible.length;

  return (
    <span className="ds-table-tags">
      {visible.map((item, index) => (
        <span key={`${item}-${index}`}>{item}</span>
      ))}
      {overflow > 0 && <span>+{overflow}</span>}
    </span>
  );
}

function Progress({ label, tone, value }: { label?: string; tone: "success" | "brand"; value: number }) {
  const safeValue = Math.max(0, Math.min(100, value));

  return (
    <span className={`ds-table-progress ds-table-progress--${tone}`}>
      <span aria-hidden="true">
        <i style={{ width: `${safeValue}%` }} />
      </span>
      <em>{label ?? `${safeValue}%`}</em>
    </span>
  );
}

function Rating({ max, value }: { max: number; value: number }) {
  return (
    <span className="ds-table-rating" aria-label={`${value} out of ${max}`}>
      {Array.from({ length: max }, (_, index) => (
        <span className={index < value ? "is-filled" : undefined} key={index}>*</span>
      ))}
    </span>
  );
}

function IconLabel({ icon, label }: { icon: ReactNode; label: string }) {
  return (
    <span className="ds-table-icon-label">
      <span aria-hidden="true">{icon}</span>
      <span>{label}</span>
    </span>
  );
}

function IconButton({ icon, label, onClick }: { icon: TableAction["icon"]; label: string; onClick?: () => void }) {
  return (
    <button aria-label={label} className="ds-table-icon-button" onClick={onClick} type="button">
      {renderActionIcon(icon)}
    </button>
  );
}

function renderActionIcon(icon: TableAction["icon"]) {
  switch (icon) {
    case "view":
      return <ViewIcon />;
    case "edit":
      return <EditIcon />;
    case "delete":
      return <DeleteIcon />;
    case "more":
    default:
      return <MoreIcon />;
  }
}

function CheckIcon() {
  return (
    <svg viewBox="0 0 16 16">
      <path d="m3.5 8 3 3 6-6.4" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" />
    </svg>
  );
}

function SortIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16">
      <path d="m5 6 3-3 3 3M11 10l-3 3-3-3" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
    </svg>
  );
}

function MoreIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20">
      <path d="M5 10h.1M10 10h.1M15 10h.1" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="2.4" />
    </svg>
  );
}

function ViewIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20">
      <path d="M2.5 10s2.7-5 7.5-5 7.5 5 7.5 5-2.7 5-7.5 5-7.5-5-7.5-5Z" fill="none" stroke="currentColor" strokeLinejoin="round" strokeWidth="1.5" />
      <circle cx="10" cy="10" r="2.2" fill="none" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

function EditIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20">
      <path d="m4 14.6-.5 2 2-.5L15 6.6 13.5 5 4 14.6Z" fill="none" stroke="currentColor" strokeLinejoin="round" strokeWidth="1.5" />
      <path d="m12.4 6.1 1.5 1.5" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="1.5" />
    </svg>
  );
}

function DeleteIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20">
      <path d="M4 6h12M8 6V4h4v2m-6 0 .7 10h6.6L14 6" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
    </svg>
  );
}

function FileIcon() {
  return (
    <svg viewBox="0 0 20 20">
      <path d="M6 3h5.3L15 6.7V17H6V3Z" fill="none" stroke="currentColor" strokeLinejoin="round" strokeWidth="1.5" />
    </svg>
  );
}

function BrandIcon() {
  return <span className="ds-table-brand-icon" />;
}

function PaymentIcon() {
  return <span className="ds-table-payment-icon" />;
}
