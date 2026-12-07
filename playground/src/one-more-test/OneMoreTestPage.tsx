import * as React from "react"

import { useDocumentMode } from "../app/app-mode"
import { AccountPanel } from "./account-panel/AccountPanel"
import { AccountsView } from "./accounts/AccountsView"
import { useAccountsState } from "./accounts/store"
import { AppsView } from "./apps/AppsView"
import { CopilotPanel } from "./copilot/CopilotPanel"
import { accounts } from "./data"
import { InsightsView } from "./insights/InsightsView"
import { CommandPalette } from "./overlays/CommandPalette"
import { WorkspaceMenu } from "./overlays/WorkspaceMenu"
import { SettingsView } from "./settings/SettingsView"
import { type Mode, Sidebar } from "./Sidebar"
import { hrefFor, useRoute } from "./route"
import "./one-more-test.css"

/**
 * One more test: a whole CRM (Fieldnote) rebuilt by eye from a reference with
 * Banhaten tokens only (no library components). Every colour, space, radius,
 * shadow and text size is a `--bh-*` or `--elevation-*` token, so the screens
 * show how far the tokens alone carry a dense app, in light and dark.
 *
 * State lives in the hash (see route.ts) so every screen can be linked to.
 */

export { accounts }
export { navItems } from "./Sidebar"
export { threads, fitMeter } from "./data"

function readMode(): Mode {
  try {
    return localStorage.getItem("omt-theme") === "dark" ? "dark" : "light"
  } catch {
    return "light"
  }
}

export default function OneMoreTestPage() {
  const { route, navigate } = useRoute()
  // Accounts as the Accounts screen holds them (a new one included).
  const { rows } = useAccountsState()
  const [mode, setMode] = React.useState<Mode>(readMode)
  const [overlay, setOverlay] = React.useState<"workspace" | "search" | null>(null)
  // The brand button toggles the workspace menu itself, so a press on it is not an outside click.
  const brandRef = React.useMemo(
    () => ({
      get current() {
        return document.querySelector<HTMLElement>(".omt-brand")
      },
    }),
    [],
  )
  useDocumentMode(mode, "ltr", "gray", "default", "inter", "noto-sans-arabic")

  React.useEffect(() => {
    document.title = "Banhaten — One more test"
  }, [])

  React.useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (!(event.metaKey || event.ctrlKey)) return
      const key = event.key.toLowerCase()
      if (key === "k") {
        event.preventDefault()
        setOverlay((open) => (open === "search" ? null : "search"))
      } else if (key === "j") {
        event.preventDefault()
        navigate({ copilot: route.copilot ? null : "new" })
      }
    }
    document.addEventListener("keydown", onKey)
    return () => document.removeEventListener("keydown", onKey)
  }, [navigate, route.copilot])

  const setModeAndRemember = (next: Mode) => {
    setMode(next)
    try {
      localStorage.setItem("omt-theme", next)
    } catch {
      /* private mode: the switch still works for this visit */
    }
  }
  const toggleMode = () => setModeAndRemember(mode === "dark" ? "light" : "dark")

  if (route.view === "settings") {
    return (
      <div className="omt" data-slot="one-more-test" data-view="settings">
        <SettingsView
          tab={route.settingsTab}
          backHref={hrefFor(route, { view: "accounts", nav: "accounts" })}
          tabHref={(settingsTab) => hrefFor(route, { view: "settings", settingsTab })}
          mode={mode}
          onSetMode={setModeAndRemember}
        />
      </div>
    )
  }

  const closeOverlay = () => setOverlay(null)
  const clearAsk = React.useCallback(() => navigate({ ask: null }), [navigate])
  const accountIndex = rows.findIndex((account) => account.slug === route.account)
  const openAccount = (slug: string) => navigate({ account: slug })

  return (
    <div
      className="omt"
      data-slot="one-more-test"
      data-view={route.view}
      data-copilot={route.copilot ? "" : undefined}
    >
      <Sidebar
        route={route}
        mode={mode}
        onToggleMode={toggleMode}
        onOpenWorkspace={() => setOverlay((open) => (open === "workspace" ? null : "workspace"))}
        onOpenSearch={() => setOverlay("search")}
        workspaceOpen={overlay === "workspace"}
      />
      {route.copilot ? (
        <CopilotPanel
          thread={route.copilot}
          onClose={() => navigate({ copilot: null })}
          onNewChat={() => navigate({ copilot: "new" })}
          onOpenAccount={openAccount}
          ask={route.ask}
          onAsked={clearAsk}
        />
      ) : null}
      <main className="omt-main">
        {route.view === "insights" ? (
          <InsightsView onOpenAccount={openAccount} />
        ) : route.view === "apps" ? (
          <AppsView />
        ) : (
          <AccountsView onOpenAccount={openAccount} />
        )}
      </main>
      {overlay === "workspace" ? (
        <WorkspaceMenu onClose={closeOverlay} onNavigate={navigate} anchorRef={brandRef} />
      ) : null}
      {overlay === "search" ? (
        <CommandPalette
          onClose={closeOverlay}
          onNavigate={navigate}
          onOpenAccount={openAccount}
          onToggleMode={toggleMode}
          onOpenWorkspace={() => setOverlay("workspace")}
        />
      ) : null}
      {accountIndex >= 0 ? (
        <AccountPanel
          account={rows[accountIndex]}
          index={accountIndex}
          total={rows.length}
          onClose={() => navigate({ account: null })}
          onStep={(direction) => {
            const next = rows[accountIndex + direction]
            if (next) navigate({ account: next.slug })
          }}
          onAskCopilot={() =>
            navigate({ account: null, copilot: "new", ask: `Give me a quick summary of ${rows[accountIndex].name}` })
          }
        />
      ) : null}
    </div>
  )
}
