import * as React from "react"

import { type Account, type OwnerId, type Stage, accounts as seedAccounts, stageWeight, stages } from "../data"

/**
 * Accounts state shared by the view and the command palette (which can apply
 * filters, start a new account or enrich). A tiny external store, so the state
 * also survives switching screens, like the reference.
 */

export type SortKey = "fit" | "arr" | "touch" | "name"
export type ArrFilter = "any" | "over50" | "over100" | "under25" | "under50"
export type FitFilter = "any" | "high" | "medium" | "low" | "above80"
export type TouchFilter = "any" | "today" | "week" | "month" | "older" | "overweek"
export type ColumnKey = "account" | "fit" | "stage" | "owner" | "touch" | "arr" | "industry" | "size" | "close" | "next"

export const defaultColumns: ColumnKey[] = ["account", "fit", "stage", "owner", "touch", "arr"]

export type AccountsState = {
  layout: "table" | "board"
  sort: SortKey
  dir: "desc" | "asc"
  owners: OwnerId[]
  stages: Stage[]
  arr: ArrFilter
  fit: FitFilter
  touch: TouchFilter
  columns: ColumnKey[]
  forecast: boolean
  enrich: boolean
  adding: boolean
  rows: Account[]
  /** The request a Copilot filter came from, shown as a chip until the filters reset. */
  aiQuery: string | null
  /** Slug of the row just added, outlined until the next change. */
  fresh: string | null
  weights: Record<Stage, number>
}

export const initialState: AccountsState = {
  layout: "table",
  sort: "fit",
  dir: "desc",
  owners: [],
  stages: [],
  arr: "any",
  fit: "any",
  touch: "any",
  columns: defaultColumns,
  forecast: false,
  enrich: false,
  adding: false,
  rows: seedAccounts,
  aiQuery: null,
  fresh: null,
  weights: { ...stageWeight },
}

let state = initialState
const listeners = new Set<() => void>()

export function setAccountsState(next: Partial<AccountsState> | ((current: AccountsState) => Partial<AccountsState>)) {
  const patch = typeof next === "function" ? next(state) : next
  state = { ...state, ...patch }
  for (const listener of listeners) listener()
}

export function resetAccountsState() {
  setAccountsState(initialState)
}

export function useAccountsState() {
  return React.useSyncExternalStore(
    (listener) => {
      listeners.add(listener)
      return () => listeners.delete(listener)
    },
    () => state,
  )
}

/* ---------- Filtering and sorting ---------- */

/** Options marked `ai` are only set by the command palette's AI filter, never listed in a menu. */
export const arrOptions: { value: ArrFilter; label: string; ai?: boolean; test: (arr: number) => boolean }[] = [
  { value: "any", label: "Any", test: () => true },
  { value: "over50", label: "Over $50k", test: (arr) => arr > 50 },
  { value: "over100", label: "Over $100k", test: (arr) => arr > 100 },
  { value: "under25", label: "Under $25k", test: (arr) => arr < 25 },
  { value: "under50", label: "Under $50k", ai: true, test: (arr) => arr < 50 },
]

export const fitOptions: { value: FitFilter; label: string; hint?: string; ai?: boolean; test: (score: number) => boolean }[] = [
  { value: "any", label: "Any", test: () => true },
  { value: "high", label: "High", hint: "90+", test: (score) => score >= 90 },
  { value: "medium", label: "Medium", hint: "60–89", test: (score) => score >= 60 && score < 90 },
  { value: "low", label: "Low", hint: "Below 60", test: (score) => score < 60 },
  { value: "above80", label: "Above 80", ai: true, test: (score) => score > 80 },
]

export const touchOptions: { value: TouchFilter; label: string; hint?: string; ai?: boolean; test: (days: number) => boolean }[] = [
  { value: "any", label: "Any time", test: () => true },
  { value: "today", label: "Today", test: (days) => days === 0 },
  { value: "week", label: "Past 7 days", test: (days) => days <= 7 },
  { value: "month", label: "Past 30 days", test: (days) => days <= 30 },
  { value: "older", label: "Older than a week", hint: "Needs follow-up", test: (days) => days > 7 },
  { value: "overweek", label: "Over 1 week ago", ai: true, test: (days) => days >= 7 },
]

export const sortOptions: { value: SortKey; label: string }[] = [
  { value: "fit", label: "Fit score" },
  { value: "arr", label: "ARR" },
  { value: "touch", label: "Last touch" },
  { value: "name", label: "Name" },
]

type Filters = Pick<AccountsState, "owners" | "stages" | "arr" | "fit" | "touch">

export function matches(account: Account, filters: Filters, skip?: keyof Filters) {
  if (skip !== "owners" && filters.owners.length && !filters.owners.includes(account.owner)) return false
  if (skip !== "stages" && filters.stages.length && !filters.stages.includes(account.stage)) return false
  if (skip !== "arr" && !arrOptions.find((option) => option.value === filters.arr)!.test(account.arr)) return false
  if (skip !== "fit" && !fitOptions.find((option) => option.value === filters.fit)!.test(account.score)) return false
  if (skip !== "touch" && !touchOptions.find((option) => option.value === filters.touch)!.test(account.touchedDays))
    return false
  return true
}

export function activeFilterCount(filters: Filters) {
  return (
    (filters.owners.length ? 1 : 0) +
    (filters.stages.length ? 1 : 0) +
    (filters.arr !== "any" ? 1 : 0) +
    (filters.fit !== "any" ? 1 : 0) +
    (filters.touch !== "any" ? 1 : 0)
  )
}

export const clearedFilters: Filters & { aiQuery: null } = {
  owners: [],
  stages: [],
  arr: "any",
  fit: "any",
  touch: "any",
  aiQuery: null,
}

const compare: Record<SortKey, (a: Account, b: Account) => number> = {
  // Descending is the natural order of each key: best fit, largest ARR, most recent touch, A to Z.
  fit: (a, b) => b.score - a.score,
  arr: (a, b) => b.arr - a.arr,
  touch: (a, b) => a.touchedDays - b.touchedDays,
  name: (a, b) => a.name.localeCompare(b.name),
}

export function visibleRows(current: AccountsState) {
  const rows = current.rows.filter((account) => account.slug === current.fresh || matches(account, current))
  // A stable sort keeps the reference's order between equal keys.
  const sorted = [...rows].sort(compare[current.sort])
  if (current.dir === "asc") sorted.reverse()
  // A row just added stays on top until something else changes.
  const fresh = sorted.findIndex((account) => account.slug === current.fresh)
  if (fresh > 0) sorted.unshift(...sorted.splice(fresh, 1))
  return sorted
}

/** Weighted forecast in thousands: closed won plus every open stage's ARR times its win probability. */
export function forecastTotals(rows: Account[], weights: Record<Stage, number>) {
  const byStage = Object.fromEntries(
    stages.map((stage) => {
      const inStage = rows.filter((account) => account.stage === stage)
      return [stage, { count: inStage.length, arr: inStage.reduce((sum, account) => sum + account.arr, 0) }]
    }),
  ) as Record<Stage, { count: number; arr: number }>
  const won = byStage["Closed won"].arr
  const weighted =
    won +
    stages
      .filter((stage) => stage !== "Closed won")
      .reduce((sum, stage) => sum + (byStage[stage].arr * weights[stage]) / 100, 0)
  return { byStage, won, weighted: Math.round(weighted) }
}
