import * as React from "react"
import { Layers as LayersIcon } from "@nine-thirty-five/material-symbols-react/rounded/500"

import { findAccount } from "../data"
import { Logo } from "../parts"
import type { AppInfo, Status } from "./apps-data"

/** Small pieces the Apps screen shares between the list, the detail page and the dialogs. */

export type TileSize = "14" | "18" | "20" | "22" | "24" | "32" | "36" | "48" | "52"

/** White app tile with the app's stand-in glyph, tinted per app (see `[data-app]` in apps.css). */
export function AppTile({ app, size }: { app: Pick<AppInfo, "id" | "glyph">; size: TileSize }) {
  const Glyph = app.glyph
  return (
    <span className="omt-ap-tile" data-app={app.id} data-size={size} aria-hidden="true">
      <Glyph />
    </span>
  )
}

/** Fieldnote's orange mark. */
export function FieldnoteMark({ size }: { size: "16" | "32" | "48" }) {
  return (
    <span className="omt-ap-mark" data-size={size} aria-hidden="true">
      <LayersIcon />
    </span>
  )
}

/** Opens an account panel from any chip on the screen. */
export const OpenAccountContext = React.createContext<(slug: string) => void>(() => {})

/** Account chip: logo + name, opens the account. `tone` picks the white or grey chip. */
export function AccountChip({ slug, tone = "white" }: { slug: string; tone?: "white" | "grey" | "inline" }) {
  const openAccount = React.useContext(OpenAccountContext)
  const account = findAccount(slug)
  if (!account) return null
  return (
    <button type="button" className="omt-ap-acct" data-tone={tone} onClick={() => openAccount(account.slug)}>
      <Logo account={account} size="sm" />
      {account.name}
    </button>
  )
}

export function StatusBadge({ status }: { status: Status }) {
  const label = status === "connected" ? "Connected" : status === "attention" ? "Needs attention" : "Not connected"
  return (
    <span className="omt-ap-badge" data-status={status}>
      {label}
    </span>
  )
}
