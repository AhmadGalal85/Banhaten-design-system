import * as React from "react"
import {
  Add as AddIcon,
  Check as CheckIcon,
  Layers as LayersIcon,
  Logout as LogoutIcon,
  PersonAdd as PersonAddIcon,
  Search as SearchIcon,
  Settings as SettingsIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"

import { useDismiss } from "../parts"
import type { Route } from "../route"
import "./overlays.css"

const workspaces = [
  { id: "fieldnote", name: "Fieldnote", plan: "Growth plan · 8 members", tone: "orange" },
  { id: "northwind", name: "Northwind EMEA", plan: "Enterprise · 24 members", tone: "blue" },
  { id: "acme", name: "Acme Partners", plan: "Growth plan · 5 members", tone: "green" },
  { id: "outbound", name: "Outbound Lab", plan: "Starter · 3 members", tone: "violet" },
  { id: "personal", name: "Personal", plan: "Free · Just you", tone: "gray" },
]

function Mark({ tone, size = "md" }: { tone: string; size?: "md" | "lg" }) {
  return (
    <span className="omt-ws-mark" data-tone={tone} data-size={size} aria-hidden="true">
      <LayersIcon />
    </span>
  )
}

/** The workspace switcher under the brand button. */
export function WorkspaceMenu({
  onClose,
  onNavigate,
  anchorRef,
}: {
  onClose: () => void
  onNavigate: (next: Partial<Route>) => void
  anchorRef?: React.RefObject<HTMLElement | null>
}) {
  const ref = React.useRef<HTMLDivElement>(null)
  const [query, setQuery] = React.useState("")
  const [current, setCurrent] = React.useState("fieldnote")
  useDismiss(ref, true, onClose, anchorRef)
  const head = workspaces.find((workspace) => workspace.id === current)!
  const shown = workspaces.filter((workspace) => workspace.name.toLowerCase().includes(query.trim().toLowerCase()))

  const onKeyDown = (event: React.KeyboardEvent) => {
    if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return
    const items = [...(ref.current?.querySelectorAll<HTMLElement>("[role='menuitemradio'], [role='menuitem']") ?? [])]
    event.preventDefault()
    const index = items.indexOf(document.activeElement as HTMLElement)
    items[(index + (event.key === "ArrowDown" ? 1 : items.length - 1) + items.length) % items.length]?.focus()
  }

  return (
    <div ref={ref} className="omt-ws" role="menu" aria-label="Workspace" onKeyDown={onKeyDown}>
      <div className="omt-ws-head">
        <div className="omt-ws-id">
          <Mark tone={head.tone} size="lg" />
          <div>
            <div className="omt-ws-name">{head.name}</div>
            <div className="omt-ws-plan">{head.plan}</div>
          </div>
        </div>
        <div className="omt-ws-buttons">
          <button
            type="button"
            className="omt-ws-button"
            role="menuitem"
            onClick={() => {
              onNavigate({ view: "settings", settingsTab: "general" })
              onClose()
            }}
          >
            <SettingsIcon className="omt-icon omt-icon--sm" aria-hidden="true" />
            Settings
          </button>
          <button
            type="button"
            className="omt-ws-button"
            role="menuitem"
            onClick={() => {
              onNavigate({ view: "settings", settingsTab: "members" })
              onClose()
            }}
          >
            <PersonAddIcon className="omt-icon omt-icon--sm" aria-hidden="true" />
            Invite
          </button>
        </div>
      </div>
      <label className="omt-ws-search">
        <SearchIcon className="omt-icon omt-icon--sm" aria-hidden="true" />
        <input
          autoFocus
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Find workspace…"
          aria-label="Find workspace"
        />
      </label>
      <div className="omt-ws-label">Workspaces</div>
      {shown.map((workspace) => (
        <button
          key={workspace.id}
          type="button"
          className="omt-ws-row"
          role="menuitemradio"
          aria-checked={workspace.id === current}
          onClick={() => {
            setCurrent(workspace.id)
            onClose()
          }}
        >
          <Mark tone={workspace.tone} />
          <span className="omt-ws-text">
            <span className="omt-ws-row-name">{workspace.name}</span>
            <span className="omt-ws-plan">{workspace.plan}</span>
          </span>
          {workspace.id === current ? <CheckIcon className="omt-icon omt-ws-check" aria-hidden="true" /> : null}
        </button>
      ))}
      <div className="omt-ws-divider" />
      <button type="button" className="omt-ws-action" role="menuitem" onClick={onClose}>
        <AddIcon className="omt-icon omt-icon--sm" aria-hidden="true" />
        Create workspace
      </button>
      <button type="button" className="omt-ws-action omt-ws-action--muted" role="menuitem" onClick={onClose}>
        <LogoutIcon className="omt-icon omt-icon--sm" aria-hidden="true" />
        Log out
      </button>
    </div>
  )
}
