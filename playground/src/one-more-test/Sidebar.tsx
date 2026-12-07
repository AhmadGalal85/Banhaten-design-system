import {
  BarChart as BarChartIcon,
  ChatBubble as ChatBubbleIcon,
  DarkMode as DarkModeIcon,
  DeployedCode as DeployedCodeIcon,
  Description as DescriptionIcon,
  Draft as DraftIcon,
  GridView as GridViewIcon,
  KeyboardArrowDown as KeyboardArrowDownIcon,
  Layers as LayersIcon,
  LeftPanelClose as LeftPanelCloseIcon,
  LightMode as LightModeIcon,
  MenuBook as MenuBookIcon,
  MoreHoriz as MoreHorizIcon,
  Search as SearchIcon,
  Settings as SettingsIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"
import * as React from "react"

import { threads } from "./data"
import type { Icon } from "./parts"
import { Unread } from "./parts"
import { type NavKey, type Route, hrefFor } from "./route"

export type Mode = "light" | "dark"

export const navItems: { key: NavKey | "copilot"; label: string; icon: Icon }[] = [
  { key: "copilot", label: "Copilot", icon: ChatBubbleIcon },
  { key: "tables", label: "Tables", icon: GridViewIcon },
  { key: "notes", label: "Notes", icon: DescriptionIcon },
  { key: "insights", label: "Insights", icon: BarChartIcon },
  { key: "playbooks", label: "Playbooks", icon: MenuBookIcon },
  { key: "apps", label: "Apps", icon: DeployedCodeIcon },
  { key: "more", label: "More", icon: MoreHorizIcon },
]

export function BrandMark({ size = "md" }: { size?: "md" | "lg" }) {
  return (
    <span className="omt-brand-mark" data-size={size} aria-hidden="true">
      <LayersIcon />
    </span>
  )
}

export function Sidebar({
  route,
  mode,
  onToggleMode,
  onOpenWorkspace,
  onOpenSearch,
  workspaceOpen,
}: {
  route: Route
  mode: Mode
  onToggleMode: () => void
  onOpenWorkspace: () => void
  onOpenSearch: () => void
  workspaceOpen: boolean
}) {
  const [tab, setTab] = React.useState<"overview" | "signals">("overview")
  const ModeIcon = mode === "dark" ? LightModeIcon : DarkModeIcon
  // With Copilot open, its entry (or the open thread) is the lit one.
  const active = route.copilot ? (route.copilot === "new" ? "copilot" : route.copilot) : route.nav
  const current = (key: string) => (active === key ? ("page" as const) : undefined)
  const viewHref = (nav: NavKey) =>
    hrefFor(route, { view: nav === "insights" || nav === "apps" ? nav : "accounts", nav, copilot: null })

  return (
    <aside className="omt-sidebar" aria-label="Workspace">
      <div className="omt-sidebar-top">
        <button
          type="button"
          className="omt-brand"
          aria-haspopup="menu"
          aria-expanded={workspaceOpen}
          onClick={onOpenWorkspace}
        >
          <BrandMark />
          <span className="omt-brand-name">Fieldnote</span>
          <KeyboardArrowDownIcon className="omt-icon omt-icon--sm" aria-hidden="true" />
        </button>
        <span className="omt-sidebar-tools">
          <button type="button" className="omt-icon-button" aria-label="Search (⌘K)" onClick={onOpenSearch}>
            <SearchIcon className="omt-icon" aria-hidden="true" />
          </button>
          <button
            type="button"
            className="omt-icon-button"
            aria-label={mode === "dark" ? "Use light mode" : "Use dark mode"}
            onClick={onToggleMode}
          >
            <ModeIcon className="omt-icon" aria-hidden="true" />
          </button>
          <button type="button" className="omt-icon-button" aria-label="Collapse sidebar">
            <LeftPanelCloseIcon className="omt-icon" aria-hidden="true" />
          </button>
        </span>
      </div>

      <div className="omt-switch" role="tablist" aria-label="Sidebar view">
        {(["overview", "signals"] as const).map((key) => (
          <button
            key={key}
            type="button"
            role="tab"
            className="omt-switch-option"
            aria-selected={tab === key}
            onClick={() => setTab(key)}
          >
            {key === "overview" ? "Overview" : "Signals"}
          </button>
        ))}
      </div>

      <nav className="omt-nav" aria-label="Main">
        {navItems.map((item) => (
          <a
            key={item.key}
            href={item.key === "copilot" ? hrefFor(route, { copilot: route.copilot === "new" ? null : "new" }) : viewHref(item.key)}
            className="omt-nav-item"
            aria-current={current(item.key)}
          >
            <item.icon className="omt-icon" aria-hidden="true" />
            <span>{item.label}</span>
          </a>
        ))}
      </nav>

      <div className="omt-nav-group" role="group" aria-labelledby="omt-pipelines">
        <div className="omt-nav-label" id="omt-pipelines">
          Pipelines
        </div>
        <a href={viewHref("q1-plan")} className="omt-nav-item" aria-current={current("q1-plan")}>
          <DraftIcon className="omt-icon" aria-hidden="true" />
          <span className="omt-nav-text">Q1 Expansion Plan</span>
          <Unread />
        </a>
        <a href={viewHref("accounts")} className="omt-nav-item" aria-current={current("accounts")}>
          <GridViewIcon className="omt-icon" aria-hidden="true" />
          <span>Accounts</span>
        </a>
      </div>

      <div className="omt-nav-group" role="group" aria-labelledby="omt-threads">
        <div className="omt-nav-label" id="omt-threads">
          Threads
        </div>
        {threads.map((thread) => (
          <a
            key={thread.slug}
            href={hrefFor(route, { copilot: thread.slug })}
            className="omt-nav-item omt-thread"
            data-tone={thread.tone}
            aria-current={current(thread.slug)}
          >
            <span className="omt-nav-text">{thread.title}</span>
            {thread.unread ? <Unread /> : null}
          </a>
        ))}
      </div>

      <a
        href={hrefFor(route, { view: "settings", settingsTab: "general", copilot: null })}
        className="omt-nav-item omt-settings"
      >
        <SettingsIcon className="omt-icon" aria-hidden="true" />
        <span>Settings</span>
      </a>
    </aside>
  )
}
