import * as React from "react"
import {
  Add as AddIcon,
  ArrowDownward as ArrowDownwardIcon,
  ArrowUpward as ArrowUpwardIcon,
  Bolt as BoltIcon,
  Close as CloseIcon,
  FilterAlt as FilterAltIcon,
  FormatListBulleted as FormatListBulletedIcon,
  GridView as GridViewIcon,
  KeyboardArrowDown as KeyboardArrowDownIcon,
  StarShine as StarShineIcon,
  Tune as TuneIcon,
  TrendingUp as TrendingUpIcon,
  ViewColumn as ViewColumnIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"

import { type Account, type OwnerId, type Stage, formatArr, owners } from "../data"
import { FitMeter, Logo, OwnerName, StageTag, Unread } from "../parts"
import { useHighlight } from "../highlight"
import { useRoute } from "../route"
import { Board } from "./Board"
import { columnMeta } from "./columns"
import { extraFor } from "./extra"
import { Forecast } from "./Forecast"
import { HOVER_CARD_H, HoverCard } from "./HoverCard"
import {
  CellOwnerMenu,
  CellStageMenu,
  ColumnsMenu,
  OwnerMenu,
  RadioMenu,
  SortMenu,
  StageMenu,
  anchorStyle,
} from "./popovers"
import {
  type AccountsState,
  type ColumnKey,
  activeFilterCount,
  arrOptions,
  clearedFilters,
  defaultColumns,
  fitOptions,
  setAccountsState,
  sortOptions,
  touchOptions,
  useAccountsState,
  visibleRows,
} from "./store"
import "./accounts.css"
import "./states.css"
import "./panels.css"

export { columnMeta }

/** The six columns shown by default (kept for tests and docs). */
export const columns = defaultColumns.map((key) => columnMeta[key])

type Menu = "sort" | "owner" | "stage" | "arr" | "fit" | "touch" | "columns"
type CellMenu = { slug: string; field: "stage" | "owner"; x: number; y: number }
type Hover = { slug: string; x: number; y: number }

const NEW_BASE = 6

function chipValue(state: AccountsState, field: Exclude<Menu, "sort" | "columns">) {
  switch (field) {
    case "owner":
      if (!state.owners.length) return "All owners"
      return state.owners.length === 1 ? owners[state.owners[0]].short : `${state.owners.length} owners`
    case "stage":
      if (!state.stages.length) return "Any"
      return state.stages.length === 1 ? state.stages[0] : `${state.stages.length} stages`
    case "arr":
      return arrOptions.find((option) => option.value === state.arr)!.label
    case "fit":
      return fitOptions.find((option) => option.value === state.fit)!.label
    case "touch":
      return touchOptions.find((option) => option.value === state.touch)!.label
  }
}

function isActive(state: AccountsState, field: Exclude<Menu, "sort" | "columns">) {
  if (field === "owner") return state.owners.length > 0
  if (field === "stage") return state.stages.length > 0
  return state[field] !== "any"
}

/** A new account typed into the New account row. The reference always enriches Stripe the same way. */
function accountFrom(text: string): Account {
  const raw = text.trim().toLowerCase().replace(/^https?:\/\//, "").replace(/^www\./, "")
  const base = raw.split(".")[0].replace(/[^a-z0-9-]/g, "") || "company"
  const name = base.charAt(0).toUpperCase() + base.slice(1)
  const domain = raw.includes(".") ? raw : `${base}.com`
  if (base === "stripe")
    return { slug: "stripe", name: "Stripe", domain: "stripe.com", tone: "violet", score: 94, stage: "Discovery", owner: "mo", touched: "Just now", touchedDays: 0, arr: 140, unread: true }
  return { slug: `${base}-${Date.now()}`, name, domain, tone: "graphite", score: 70, stage: "Qualified", owner: "mo", touched: "Just now", touchedDays: 0, arr: 25 }
}

export function AccountsView({ onOpenAccount }: { onOpenAccount: (slug: string) => void }) {
  const state = useAccountsState()
  const { route, navigate } = useRoute()
  const highlight = useHighlight()
  const [menu, setMenu] = React.useState<Menu | null>(null)
  const [cell, setCell] = React.useState<CellMenu | null>(null)
  const [hover, setHover] = React.useState<Hover | null>(null)
  const [toast, setToast] = React.useState<Account | null>(null)
  const anchors = React.useRef<Partial<Record<Menu, HTMLElement | null>>>({})
  const anchorRef = (key: Menu) => ({
    get current() {
      return anchors.current[key] ?? null
    },
  })
  const hoverTimer = React.useRef<number | undefined>(undefined)

  const rows = visibleRows(state)
  const total = state.rows.length
  const active = activeFilterCount(state)
  const sortLabel = sortOptions.find((option) => option.value === state.sort)!.label.toLowerCase()
  const added = state.rows.length - 12
  const wide = state.columns.length > defaultColumns.length || state.columns.some((key) => !defaultColumns.includes(key))

  React.useEffect(() => {
    if (!toast) return
    const timer = window.setTimeout(() => setToast(null), 6000)
    return () => window.clearTimeout(timer)
  }, [toast])

  React.useEffect(() => () => window.clearTimeout(hoverTimer.current), [])

  const closeMenu = React.useCallback(() => setMenu(null), [])
  const closeCell = React.useCallback(() => setCell(null), [])
  const toggleMenu = (key: Menu) => setMenu((open) => (open === key ? null : key))

  const editRow = (slug: string, patch: Partial<Pick<Account, "stage" | "owner">>) =>
    setAccountsState((current) => ({
      rows: current.rows.map((account) => (account.slug === slug ? { ...account, ...patch } : account)),
    }))

  const openCell = (event: React.MouseEvent<HTMLElement>, slug: string, field: CellMenu["field"]) => {
    event.stopPropagation()
    const box = event.currentTarget.getBoundingClientRect()
    setHover(null)
    setCell((open) => (open?.slug === slug && open.field === field ? null : { slug, field, x: box.left, y: box.bottom + 4 }))
  }

  const showHover = (event: React.PointerEvent<HTMLElement>, slug: string) => {
    if (cell) return
    const box = event.currentTarget.getBoundingClientRect()
    const below = box.bottom - 5
    const y = below + HOVER_CARD_H + 8 <= window.innerHeight ? below : Math.max(8, box.top + 6 - HOVER_CARD_H)
    window.clearTimeout(hoverTimer.current)
    hoverTimer.current = window.setTimeout(() => setHover({ slug, x: box.left + 16, y }), 350)
  }
  const keepHover = () => window.clearTimeout(hoverTimer.current)
  const hideHover = () => {
    window.clearTimeout(hoverTimer.current)
    hoverTimer.current = window.setTimeout(() => setHover(null), 150)
  }

  const addAccount = (text: string) => {
    if (!text.trim()) return
    const account = accountFrom(text)
    if (state.rows.some((row) => row.slug === account.slug)) {
      setAccountsState({ adding: false, fresh: account.slug })
      return
    }
    setAccountsState((current) => ({ rows: [account, ...current.rows], adding: false, fresh: account.slug }))
    setToast(account)
  }

  const undoAdd = (account: Account) => {
    setAccountsState((current) => ({
      rows: current.rows.filter((row) => row.slug !== account.slug),
      fresh: current.fresh === account.slug ? null : current.fresh,
    }))
    setToast(null)
  }

  const filterChips: { field: Exclude<Menu, "sort" | "columns">; label: string }[] = [
    { field: "owner", label: "Owner" },
    { field: "stage", label: "Stage" },
    { field: "arr", label: "ARR" },
    { field: "fit", label: "Fit" },
    { field: "touch", label: "Last touch" },
  ]

  const hovered = hover ? state.rows.find((account) => account.slug === hover.slug) : undefined
  const edited = cell ? state.rows.find((account) => account.slug === cell.slug) : undefined

  const renderCell = (account: Account, key: ColumnKey) => {
    switch (key) {
      case "account":
        return null
      case "fit":
        return (
          <td key={key}>
            <FitMeter score={account.score} />
          </td>
        )
      case "stage":
        return (
          <td key={key} className="omt-edit-cell" data-open={cell?.slug === account.slug && cell.field === "stage" ? "" : undefined}>
            <button
              type="button"
              className="omt-edit"
              aria-haspopup="menu"
              aria-label={`Stage: ${account.stage}. Change stage`}
              onClick={(event) => openCell(event, account.slug, "stage")}
            >
              <StageTag stage={account.stage} />
              <KeyboardArrowDownIcon className="omt-icon omt-icon--sm omt-edit-chevron" aria-hidden="true" />
            </button>
          </td>
        )
      case "owner":
        return (
          <td key={key} className="omt-edit-cell" data-open={cell?.slug === account.slug && cell.field === "owner" ? "" : undefined}>
            <button
              type="button"
              className="omt-edit"
              aria-haspopup="menu"
              aria-label={`Owner: ${owners[account.owner].name}. Change owner`}
              onClick={(event) => openCell(event, account.slug, "owner")}
            >
              <OwnerName owner={account.owner} />
              <KeyboardArrowDownIcon className="omt-icon omt-icon--sm omt-edit-chevron" aria-hidden="true" />
            </button>
          </td>
        )
      case "touch":
        return (
          <td key={key} className="omt-muted">
            {account.touched}
          </td>
        )
      case "arr":
        return <td key={key}>{formatArr(account.arr)}</td>
      default: {
        const extra = extraFor(account.slug)
        return (
          <td key={key} className="omt-subtle">
            {extra[key]}
          </td>
        )
      }
    }
  }

  return (
    <>
      <header className="omt-header">
        <div className="omt-header-title">
          <GridViewIcon className="omt-icon" aria-hidden="true" />
          <h1 className="omt-title">Accounts</h1>
          <span className="omt-new">{NEW_BASE + added} new</span>
          <span className="omt-divider" aria-hidden="true" />
          <span className="omt-summary">
            {rows.length === total ? total : `${rows.length} of ${total}`} accounts · sorted by {sortLabel}
          </span>
        </div>
        <div className="omt-header-actions">
          <div className="omt-views" role="group" aria-label="View">
            <button
              type="button"
              className="omt-view"
              aria-pressed={state.layout === "table"}
              onClick={() => setAccountsState({ layout: "table" })}
            >
              <FormatListBulletedIcon className="omt-icon omt-icon--sm" aria-hidden="true" />
              Table
            </button>
            <button
              type="button"
              className="omt-view"
              aria-pressed={state.layout === "board"}
              onClick={() => setAccountsState({ layout: "board" })}
            >
              <ViewColumnIcon className="omt-icon omt-icon--sm" aria-hidden="true" />
              Board
            </button>
          </div>
          <span className="omt-divider omt-divider--tight" aria-hidden="true" />
          <div className="omt-anchor">
            <button
              ref={(node) => {
                anchors.current.columns = node
              }}
              type="button"
              className="omt-ghost"
              aria-haspopup="menu"
              aria-expanded={menu === "columns"}
              onClick={() => toggleMenu("columns")}
            >
              <TuneIcon className="omt-icon" aria-hidden="true" />
              Columns
              <span className="omt-count">{state.columns.length}</span>
            </button>
            {menu === "columns" ? <ColumnsMenu state={state} onClose={closeMenu} anchorRef={anchorRef("columns")} /> : null}
          </div>
          <button
            type="button"
            className="omt-ghost"
            aria-pressed={state.forecast}
            onClick={() => setAccountsState({ forecast: !state.forecast })}
          >
            <TrendingUpIcon className="omt-icon" aria-hidden="true" />
            Forecast
          </button>
          <button
            type="button"
            className="omt-ghost"
            aria-pressed={state.enrich}
            onClick={() => setAccountsState({ enrich: !state.enrich })}
          >
            <BoltIcon className="omt-icon" aria-hidden="true" />
            Enrich
          </button>
          <button
            type="button"
            className="omt-primary"
            onClick={() => setAccountsState({ adding: true, layout: "table", fresh: null })}
          >
            <AddIcon className="omt-icon" aria-hidden="true" />
            New account
          </button>
        </div>
      </header>

      <div className="omt-filters" role="toolbar" aria-label="Filters">
        <div className="omt-anchor">
          <button
            ref={(node) => {
              anchors.current.sort = node
            }}
            type="button"
            className="omt-chip"
            aria-haspopup="menu"
            aria-expanded={menu === "sort"}
            onClick={() => toggleMenu("sort")}
          >
            <span className="omt-chip-label">Sort by</span>
            <span className="omt-chip-value">
              {sortOptions.find((option) => option.value === state.sort)!.label}
              {state.dir === "desc" ? (
                <ArrowDownwardIcon className="omt-icon omt-icon--sm" aria-label="descending" />
              ) : (
                <ArrowUpwardIcon className="omt-icon omt-icon--sm" aria-label="ascending" />
              )}
              <KeyboardArrowDownIcon className="omt-icon omt-icon--sm omt-chevron" aria-hidden="true" />
            </span>
          </button>
          {menu === "sort" ? <SortMenu state={state} onClose={closeMenu} anchorRef={anchorRef("sort")} /> : null}
        </div>
        <span className="omt-divider omt-divider--filters" aria-hidden="true" />
        {filterChips.map(({ field, label }) => {
          const on = isActive(state, field)
          return (
            <div key={field} className="omt-anchor">
              <button
                ref={(node) => {
                  anchors.current[field] = node
                }}
                type="button"
                className="omt-chip"
                data-active={on ? "" : undefined}
                aria-haspopup="menu"
                aria-expanded={menu === field}
                onClick={() => toggleMenu(field)}
              >
                <span className="omt-chip-label">{label}</span>
                <span className="omt-chip-value">
                  {chipValue(state, field)}
                  <KeyboardArrowDownIcon className="omt-icon omt-icon--sm omt-chevron" aria-hidden="true" />
                </span>
              </button>
              {menu === field ? (
                field === "owner" ? (
                  <OwnerMenu state={state} onClose={closeMenu} anchorRef={anchorRef(field)} />
                ) : field === "stage" ? (
                  <StageMenu state={state} onClose={closeMenu} anchorRef={anchorRef(field)} />
                ) : (
                  <RadioMenu
                    field={field}
                    title={label}
                    state={state}
                    onClose={closeMenu}
                    anchorRef={anchorRef(field)}
                  />
                )
              ) : null}
            </div>
          )
        })}
        {state.aiQuery ? (
          <span className="omt-ai-chip" title={state.aiQuery}>
            <StarShineIcon className="omt-icon omt-icon--xs" aria-hidden="true" />
            “{state.aiQuery.length > 36 ? state.aiQuery.slice(0, 36) : state.aiQuery}”
          </span>
        ) : null}
        {active ? (
          <button type="button" className="omt-reset" onClick={() => setAccountsState({ ...clearedFilters, fresh: null })}>
            <CloseIcon className="omt-icon omt-icon--sm" aria-hidden="true" />
            Reset
            <span className="omt-reset-count">{active}</span>
          </button>
        ) : null}
      </div>

      {state.forecast ? <Forecast rows={state.rows} weights={state.weights} /> : null}

      {state.layout === "board" ? (
        <Board rows={rows} weights={state.weights} selected={route.account} onOpenAccount={onOpenAccount} />
      ) : (
        <div className="omt-table-wrap">
          <table className="omt-table" aria-label="Accounts" data-wide={wide ? "" : undefined}>
            <colgroup>
              {state.columns.map((key) => (
                <col key={key} className={`omt-col-${key}`} />
              ))}
            </colgroup>
            <thead>
              <tr>
                {state.columns.map((key) => {
                  const meta = columnMeta[key]
                  return (
                    <th key={key} scope="col">
                      <span className="omt-th">
                        <meta.icon className="omt-icon" aria-hidden="true" />
                        <span className="omt-th-label">{meta.label}</span>
                      </span>
                    </th>
                  )
                })}
              </tr>
            </thead>
            <tbody>
              {state.adding ? <NewAccountRow span={state.columns.length} onAdd={addAccount} /> : null}
              {rows.map((account) => (
                <tr
                  key={account.slug}
                  onClick={() => onOpenAccount(account.slug)}
                  data-selected={account.slug === route.account ? "" : undefined}
                  data-fresh={account.slug === state.fresh ? "" : undefined}
                  data-flagged={highlight.flagged.includes(account.slug) ? "" : undefined}
                  data-pointed={highlight.pointed === account.slug ? "" : undefined}
                >
                  <th scope="row" onPointerEnter={(event) => showHover(event, account.slug)} onPointerLeave={hideHover}>
                    <span className="omt-account">
                      <Logo account={account} />
                      <span className="omt-account-name">{account.name}</span>
                      {account.unread ? <Unread label="Unread activity" /> : null}
                    </span>
                  </th>
                  {state.columns.map((key) => renderCell(account, key))}
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr>
                <td colSpan={state.columns.length}>
                  <button type="button" className="omt-add" onClick={() => setAccountsState({ adding: true, fresh: null })}>
                    <AddIcon className="omt-icon omt-icon--sm" aria-hidden="true" />
                    Add account
                  </button>
                </td>
              </tr>
            </tfoot>
          </table>
          {rows.length === 0 ? (
            <div className="omt-empty">
              <span className="omt-empty-icon" aria-hidden="true">
                <FilterAltIcon className="omt-icon" />
              </span>
              <b>No accounts match these filters</b>
              <span>Try removing a filter or widening the date range.</span>
              <button type="button" className="omt-empty-reset" onClick={() => setAccountsState({ ...clearedFilters })}>
                Reset filters
              </button>
            </div>
          ) : null}
        </div>
      )}

      {cell && edited ? (
        cell.field === "stage" ? (
          <CellStageMenu
            current={edited.stage}
            style={anchorStyle(cell.x, cell.y)}
            onClose={closeCell}
            onPick={(stage: Stage) => {
              editRow(edited.slug, { stage })
              setCell(null)
            }}
          />
        ) : (
          <CellOwnerMenu
            current={edited.owner}
            style={anchorStyle(cell.x, cell.y)}
            onClose={closeCell}
            onPick={(owner: OwnerId) => {
              editRow(edited.slug, { owner })
              setCell(null)
            }}
          />
        )
      ) : null}

      {hover && hovered && !cell ? (
        <HoverCard
          account={hovered}
          style={anchorStyle(hover.x, hover.y)}
          onPointerEnter={keepHover}
          onPointerLeave={hideHover}
          onOpen={() => {
            setHover(null)
            onOpenAccount(hovered.slug)
          }}
          onAskCopilot={() => {
            setHover(null)
            navigate({ account: null, copilot: "new", ask: `Give me a quick summary of ${hovered.name}` })
          }}
        />
      ) : null}

      {toast ? (
        <div className="omt-toast" role="status">
          <Logo account={toast} size="sm" />
          <span className="omt-toast-text">
            <b>{toast.name}</b> added to Accounts
          </span>
          <button
            type="button"
            className="omt-toast-action"
            onClick={() => {
              setToast(null)
              onOpenAccount(toast.slug)
            }}
          >
            Open
          </button>
          <button type="button" className="omt-toast-action omt-toast-action--muted" onClick={() => undoAdd(toast)}>
            Undo
          </button>
        </div>
      ) : null}
    </>
  )
}

function NewAccountRow({ span, onAdd }: { span: number; onAdd: (text: string) => void }) {
  const [text, setText] = React.useState("")
  const cancel = () => setAccountsState({ adding: false })
  return (
    <tr className="omt-new-row">
      <td colSpan={span}>
        <span className="omt-new-row-inner">
          <span className="omt-new-tile" aria-hidden="true">
            <AddIcon className="omt-icon" />
          </span>
          <input
            className="omt-new-input"
            autoFocus
            value={text}
            placeholder="Company name or domain, e.g. stripe.com"
            aria-label="Company name or domain"
            onChange={(event) => setText(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter") onAdd(text)
              if (event.key === "Escape") cancel()
            }}
            onBlur={() => {
              if (!text.trim()) cancel()
            }}
          />
          <span className="omt-hint">
            <kbd>↵</kbd> Add
          </span>
          <span className="omt-hint">
            <kbd>Esc</kbd> Cancel
          </span>
        </span>
      </td>
    </tr>
  )
}
