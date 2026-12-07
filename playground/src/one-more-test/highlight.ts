import * as React from "react"

/**
 * Rows Copilot is talking about. While an answer streams, its accounts are
 * flagged in the Accounts table; hovering an account chip in the answer
 * points at that one row. Copilot writes, the table reads.
 */

type Highlight = { flagged: readonly string[]; pointed: string | null }

let state: Highlight = { flagged: [], pointed: null }
const listeners = new Set<() => void>()

function set(next: Partial<Highlight>) {
  state = { ...state, ...next }
  for (const listener of listeners) listener()
}

export const setFlagged = (flagged: readonly string[]) => {
  if (flagged.join() !== state.flagged.join()) set({ flagged })
}
export const setPointed = (pointed: string | null) => {
  if (pointed !== state.pointed) set({ pointed })
}

export function useHighlight() {
  return React.useSyncExternalStore(
    (listener) => {
      listeners.add(listener)
      return () => listeners.delete(listener)
    },
    () => state,
  )
}
