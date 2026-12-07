import * as React from "react"
import {
  ArrowDownward as ArrowDownwardIcon,
  ArrowUpward as ArrowUpwardIcon,
  Check as CheckIcon,
  DragIndicator as DragIndicatorIcon,
  RestartAlt as RestartAltIcon,
  Search as SearchIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"

import { type OwnerId, type Stage, accounts, owners, stages } from "../data"
import { Initials, StageDot, useDismiss } from "../parts"
import { type ColumnMeta, columnMeta } from "./columns"
import {
  type AccountsState,
  type ColumnKey,
  arrOptions,
  defaultColumns,
  fitOptions,
  matches,
  setAccountsState,
  sortOptions,
  touchOptions,
} from "./store"

/** The white card every popover and menu uses. */
export function Popover({
  label,
  className,
  onClose,
  children,
  style,
  anchorRef,
}: {
  label: string
  className?: string
  onClose: () => void
  children: React.ReactNode
  style?: React.CSSProperties
  /** Clicks on the anchor toggle it themselves, so they do not count as outside. */
  anchorRef?: React.RefObject<HTMLElement | null>
}) {
  const ref = React.useRef<HTMLDivElement>(null)
  useDismiss(ref, true, onClose, anchorRef)
  React.useEffect(() => {
    const first = ref.current?.querySelector<HTMLElement>("input, [role^='menuitem'], button")
    first?.focus({ preventScroll: true })
  }, [])
  const onKeyDown = (event: React.KeyboardEvent) => {
    if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return
    const items = [...(ref.current?.querySelectorAll<HTMLElement>("[role^='menuitem']") ?? [])]
    if (!items.length) return
    event.preventDefault()
    const index = items.indexOf(document.activeElement as HTMLElement)
    const next = event.key === "ArrowDown" ? index + 1 : index - 1
    items[(next + items.length) % items.length].focus()
  }
  return (
    <div
      ref={ref}
      className={["omt-pop", className].filter(Boolean).join(" ")}
      role="menu"
      aria-label={label}
      style={style}
      onKeyDown={onKeyDown}
    >
      {children}
    </div>
  )
}

export function PopoverTitle({ children }: { children: React.ReactNode }) {
  return <div className="omt-pop-title">{children}</div>
}

function Row({
  checked,
  kind,
  onSelect,
  children,
  count,
  indicator,
}: {
  checked: boolean
  kind: "radio" | "check"
  onSelect: () => void
  children: React.ReactNode
  count?: React.ReactNode
  indicator?: React.ReactNode
}) {
  return (
    <button
      type="button"
      className="omt-pop-row"
      role={kind === "radio" ? "menuitemradio" : "menuitemcheckbox"}
      aria-checked={checked}
      onClick={onSelect}
    >
      {indicator ?? (
        <span className="omt-pop-mark" data-kind={kind} data-on={checked ? "" : undefined} aria-hidden="true">
          {kind === "check" && checked ? <CheckIcon /> : null}
        </span>
      )}
      <span className="omt-pop-label">{children}</span>
      {count !== undefined ? <span className="omt-pop-count">{count}</span> : null}
      {indicator && checked ? <span className="omt-pop-current" aria-hidden="true" /> : null}
    </button>
  )
}

function Footer({ summary, onClear, disabled }: { summary: string; onClear: () => void; disabled: boolean }) {
  return (
    <div className="omt-pop-footer">
      <span>{summary}</span>
      <button type="button" className="omt-pop-clear" disabled={disabled} onClick={onClear}>
        Clear
      </button>
    </div>
  )
}

type MenuProps = { state: AccountsState; onClose: () => void; anchorRef: React.RefObject<HTMLElement | null> }

/** Counts ignore the filter being edited, like the reference (each list shows what you could get). */
function countWhere(state: AccountsState, skip: "owners" | "stages" | "arr" | "fit" | "touch", test: (a: (typeof accounts)[number]) => boolean) {
  return state.rows.filter((account) => matches(account, state, skip) && test(account)).length
}

export function SortMenu({ state, onClose, anchorRef }: MenuProps) {
  return (
    <Popover label="Sort by" className="omt-pop--sort" onClose={onClose} anchorRef={anchorRef}>
      <PopoverTitle>Sort by</PopoverTitle>
      {sortOptions.map((option) => (
        <Row
          key={option.value}
          kind="radio"
          checked={state.sort === option.value}
          onSelect={() => setAccountsState({ sort: option.value, fresh: null })}
        >
          {option.label}
        </Row>
      ))}
      <div className="omt-pop-footer omt-pop-footer--dir" role="group" aria-label="Direction">
        <button
          type="button"
          className="omt-pop-dir"
          aria-pressed={state.dir === "desc"}
          onClick={() => setAccountsState({ dir: "desc", fresh: null })}
        >
          <ArrowDownwardIcon className="omt-icon omt-icon--sm" aria-hidden="true" />
          Descending
        </button>
        <button
          type="button"
          className="omt-pop-dir"
          aria-pressed={state.dir === "asc"}
          onClick={() => setAccountsState({ dir: "asc", fresh: null })}
        >
          <ArrowUpwardIcon className="omt-icon omt-icon--sm" aria-hidden="true" />
          Ascending
        </button>
      </div>
    </Popover>
  )
}

const ownerOrder: OwnerId[] = ["mo", "tb", "on", "kl"]

export function OwnerMenu({ state, onClose, anchorRef }: MenuProps) {
  const [query, setQuery] = React.useState("")
  const shown = ownerOrder.filter((id) => owners[id].name.toLowerCase().includes(query.trim().toLowerCase()))
  const toggle = (id: OwnerId) =>
    setAccountsState((current) => ({
      owners: current.owners.includes(id) ? current.owners.filter((owner) => owner !== id) : [...current.owners, id],
      fresh: null,
    }))
  return (
    <Popover label="Owner" className="omt-pop--owner" onClose={onClose} anchorRef={anchorRef}>
      <PopoverTitle>Owner</PopoverTitle>
      <label className="omt-pop-search">
        <SearchIcon className="omt-icon omt-icon--sm" aria-hidden="true" />
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Find owner…"
          aria-label="Find owner"
        />
      </label>
      {shown.map((id) => (
        <Row
          key={id}
          kind="check"
          checked={state.owners.includes(id)}
          onSelect={() => toggle(id)}
          count={countWhere(state, "owners", (account) => account.owner === id)}
        >
          <span className="omt-pop-owner">
            <Initials owner={id} size="sm" />
            {owners[id].name}
          </span>
        </Row>
      ))}
      {shown.length === 0 ? <p className="omt-pop-empty">No owners match</p> : null}
      <Footer
        summary={state.owners.length ? `${state.owners.length} selected` : "Any owner"}
        disabled={!state.owners.length}
        onClear={() => setAccountsState({ owners: [], fresh: null })}
      />
    </Popover>
  )
}

export function StageMenu({ state, onClose, anchorRef }: MenuProps) {
  const toggle = (stage: Stage) =>
    setAccountsState((current) => ({
      stages: current.stages.includes(stage) ? current.stages.filter((item) => item !== stage) : [...current.stages, stage],
      fresh: null,
    }))
  return (
    <Popover label="Stage" onClose={onClose} anchorRef={anchorRef}>
      <PopoverTitle>Stage</PopoverTitle>
      {stages.map((stage) => (
        <Row
          key={stage}
          kind="check"
          checked={state.stages.includes(stage)}
          onSelect={() => toggle(stage)}
          count={countWhere(state, "stages", (account) => account.stage === stage)}
        >
          <span className="omt-pop-owner">
            <StageDot stage={stage} />
            {stage}
          </span>
        </Row>
      ))}
      <Footer
        summary={state.stages.length ? `${state.stages.length} selected` : "Any stage"}
        disabled={!state.stages.length}
        onClear={() => setAccountsState({ stages: [], fresh: null })}
      />
    </Popover>
  )
}

export function RadioMenu<K extends "arr" | "fit" | "touch">({
  field,
  title,
  state,
  onClose,
  anchorRef,
}: MenuProps & { field: K; title: string }) {
  const options = ({ arr: arrOptions, fit: fitOptions, touch: touchOptions }[field] as {
    value: AccountsState[K]
    label: string
    hint?: string
    ai?: boolean
    test: (value: number) => boolean
  }[]).filter((option) => !option.ai || option.value === state[field])
  const read = (account: (typeof accounts)[number]) =>
    field === "arr" ? account.arr : field === "fit" ? account.score : account.touchedDays
  return (
    <Popover label={title} onClose={onClose} anchorRef={anchorRef}>
      <PopoverTitle>{title}</PopoverTitle>
      {options.map((option) => (
        <Row
          key={String(option.value)}
          kind="radio"
          checked={state[field] === option.value}
          onSelect={() => {
            setAccountsState({ [field]: option.value, fresh: null } as Partial<AccountsState>)
            onClose()
          }}
          count={countWhere(state, field, (account) => option.test(read(account)))}
        >
          {option.label}
          {option.hint ? <span className="omt-pop-hint">{option.hint}</span> : null}
        </Row>
      ))}
    </Popover>
  )
}

export function ColumnsMenu({ state, onClose, anchorRef }: MenuProps) {
  const all = Object.keys(columnMeta) as ColumnKey[]
  const toggle = (key: ColumnKey) =>
    setAccountsState((current) => ({
      columns: current.columns.includes(key)
        ? current.columns.filter((column) => column !== key)
        : all.filter((column) => column === key || current.columns.includes(column)),
    }))
  return (
    <Popover label="Columns" className="omt-pop--columns" onClose={onClose} anchorRef={anchorRef}>
      <div className="omt-cols-head">
        <span className="omt-cols-title">Columns</span>
        <span className="omt-cols-count">
          {state.columns.length} of {all.length} shown
        </span>
      </div>
      <div className="omt-cols-list">
        {all.map((key) => {
          const meta: ColumnMeta = columnMeta[key]
          const on = state.columns.includes(key)
          const locked = key === "account"
          return (
            <div key={key} className="omt-cols-row" data-off={on ? undefined : ""}>
              <DragIndicatorIcon className="omt-icon omt-icon--xs omt-cols-grip" aria-hidden="true" />
              <meta.icon className="omt-icon omt-icon--sm" aria-hidden="true" />
              <span className="omt-cols-label">
                {meta.label}
                {locked ? <em>Always shown</em> : null}
              </span>
              <button
                type="button"
                className="omt-toggle"
                role="menuitemcheckbox"
                aria-checked={on}
                aria-label={`Show ${meta.label}`}
                disabled={locked}
                onClick={() => toggle(key)}
              />
            </div>
          )
        })}
      </div>
      <div className="omt-pop-footer">
        <button type="button" className="omt-cols-reset" onClick={() => setAccountsState({ columns: defaultColumns })}>
          <RestartAltIcon className="omt-icon omt-icon--sm" aria-hidden="true" />
          Reset to default
        </button>
        <span>Drag an edge to resize</span>
      </div>
    </Popover>
  )
}

/** Fixed-position menus (cell editors, hover card) take their place from the anchor's box. */
export function anchorStyle(x: number, y: number): React.CSSProperties {
  return { "--omt-x": Math.round(x), "--omt-y": Math.round(y) } as React.CSSProperties
}

export function CellStageMenu({
  current,
  onPick,
  onClose,
  style,
}: {
  current: Stage
  onPick: (stage: Stage) => void
  onClose: () => void
  style: React.CSSProperties
}) {
  return (
    <Popover label="Move to stage" className="omt-pop--cell" onClose={onClose} style={style}>
      <PopoverTitle>Move to stage</PopoverTitle>
      {stages.map((stage, index) => (
        <Row
          key={stage}
          kind="radio"
          checked={stage === current}
          onSelect={() => onPick(stage)}
          count={index + 1}
          indicator={<StageDot stage={stage} />}
        >
          {stage}
        </Row>
      ))}
      <CellFooter />
    </Popover>
  )
}

export function CellOwnerMenu({
  current,
  onPick,
  onClose,
  style,
}: {
  current: OwnerId
  onPick: (owner: OwnerId) => void
  onClose: () => void
  style: React.CSSProperties
}) {
  return (
    <Popover label="Assign owner" className="omt-pop--cell" onClose={onClose} style={style}>
      <PopoverTitle>Assign owner</PopoverTitle>
      {ownerOrder.map((id, index) => (
        <Row
          key={id}
          kind="radio"
          checked={id === current}
          onSelect={() => onPick(id)}
          count={index + 1}
          indicator={<Initials owner={id} size="sm" />}
        >
          {owners[id].name}
        </Row>
      ))}
      <CellFooter />
    </Popover>
  )
}

function CellFooter() {
  return (
    <div className="omt-pop-footer omt-pop-footer--keys">
      <span>
        <kbd>↵</kbd> save
      </span>
      <span>
        <kbd>Tab</kbd> next field
      </span>
    </div>
  )
}
