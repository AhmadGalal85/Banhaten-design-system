import * as React from "react"
import {
  Add as AddIcon,
  DeployedCode as DeployedCodeIcon,
  Search as SearchIcon,
  Settings as SettingsIcon,
  Sync as SyncIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"

import { useRoute } from "../route"
import { AppDetail } from "./AppDetail"
import { ConnectDialog, DisconnectDialog } from "./AppDialogs"
import { type AppInfo, type Category, type Status, apps as catalogue, pillCategories } from "./apps-data"
import { AppTile, OpenAccountContext, StatusBadge } from "./apps-parts"
import "./apps.css"

/**
 * Apps: the integrations catalogue. Category pills and the search filter the
 * cards; a card opens the app's page; Connect / Reconnect run the connect
 * dialog; Manage opens the page, where the app can be synced or disconnected.
 * The open app is mirrored in the hash (`#one-more-test/apps?app=slack`).
 */

type Filter = "all" | "connected" | Category
type Live = Record<string, { status: Status; meta?: string }>
type Dialog = { kind: "connect" | "disconnect"; id: string } | null
type Toast = { id: string; text: React.ReactNode; key: number } | null

function readAppParam() {
  const query = window.location.hash.split("?")[1] ?? ""
  return new URLSearchParams(query).get("app")
}

function writeAppParam(id: string | null) {
  const [path, query = ""] = window.location.hash.split("?")
  const params = new URLSearchParams(query)
  if (id) params.set("app", id)
  else params.delete("app")
  const next = params.toString()
  history.replaceState(null, "", `${path}${next ? `?${next}` : ""}`)
}

export function AppsView() {
  const { navigate } = useRoute()
  const [live, setLive] = React.useState<Live>(() =>
    Object.fromEntries(catalogue.map((app) => [app.id, { status: app.status, meta: app.meta }])),
  )
  const [filter, setFilter] = React.useState<Filter>("all")
  const [query, setQuery] = React.useState("")
  const [openId, setOpenId] = React.useState<string | null>(() => {
    const id = readAppParam()
    return catalogue.some((app) => app.id === id) ? id : null
  })
  const [dialog, setDialog] = React.useState<Dialog>(null)
  const [toast, setToast] = React.useState<Toast>(null)

  const appList: AppInfo[] = catalogue.map((app) => ({ ...app, ...live[app.id] }))
  const byId = (id: string | null) => appList.find((app) => app.id === id) ?? null

  const openApp = React.useCallback((id: string | null) => {
    setOpenId(id)
    writeAppParam(id)
    window.scrollTo({ top: 0 })
  }, [])

  // A link to ?app=… opens that app; the sidebar's bare Apps link goes back to the list.
  React.useEffect(() => {
    const onHash = () => {
      const id = readAppParam()
      if (id && catalogue.some((app) => app.id === id)) {
        setOpenId(id)
        window.scrollTo({ top: 0 })
      } else if (window.location.hash === "#one-more-test/apps") setOpenId(null)
    }
    window.addEventListener("hashchange", onHash)
    return () => window.removeEventListener("hashchange", onHash)
  }, [])

  // Run on a task card opens Copilot asking that task's prompt.
  const askCopilot = React.useCallback(
    (question?: string) => navigate({ copilot: "new", ask: question ?? null }),
    [navigate],
  )

  const showToast = React.useCallback((id: string, text: React.ReactNode) => {
    setToast({ id, text, key: Date.now() })
  }, [])

  React.useEffect(() => {
    if (!toast) return
    const timer = window.setTimeout(() => setToast(null), 3200)
    return () => window.clearTimeout(timer)
  }, [toast])

  const markConnected = (id: string) => {
    const app = byId(id)
    if (!app) return
    setLive((current) => ({
      ...current,
      [id]: { status: "connected", meta: app.status === "attention" ? "Synced just now" : "Connected just now" },
    }))
    showToast(id, (
      <>
        <b>{app.name}</b> connected
      </>
    ))
  }

  const disconnect = (id: string) => {
    const app = byId(id)
    if (!app) return
    setLive((current) => ({ ...current, [id]: { status: "available" } }))
    setDialog(null)
    setOpenId(null)
    writeAppParam(null)
    showToast(id, (
      <>
        <b>{app.name}</b> disconnected
      </>
    ))
  }

  const openApp_ = byId(openId)
  const dialogApp = byId(dialog?.id ?? null)
  const toastApp = byId(toast?.id ?? null)

  return (
    <OpenAccountContext.Provider value={(slug) => navigate({ account: slug })}>
      <div className="omt-ap" data-slot="apps">
        <header className="omt-ap-bar">
          {openApp_ ? (
            <nav className="omt-ap-crumbs" aria-label="Breadcrumb">
              <button type="button" className="omt-ap-crumb" onClick={() => openApp(null)}>
                <DeployedCodeIcon className="omt-icon" aria-hidden="true" />
                Apps
              </button>
              <span className="omt-ap-crumb-sep" aria-hidden="true">
                /
              </span>
              <AppTile app={openApp_} size="20" />
              <b className="omt-ap-bar-title" aria-current="page">
                {openApp_.name}
              </b>
            </nav>
          ) : (
            <>
              <DeployedCodeIcon className="omt-icon" aria-hidden="true" />
              <b className="omt-ap-bar-title">Apps</b>
            </>
          )}
        </header>

        {openApp_ ? (
          <AppDetail
            key={openApp_.id}
            app={openApp_}
            onConnect={() => setDialog({ kind: "connect", id: openApp_.id })}
            onDisconnect={() => setDialog({ kind: "disconnect", id: openApp_.id })}
            onToast={showToast}
            onAskCopilot={askCopilot}
          />
        ) : (
          <AppsList
            apps={appList}
            filter={filter}
            onFilter={setFilter}
            query={query}
            onQuery={setQuery}
            onOpen={openApp}
            onConnect={(id) => setDialog({ kind: "connect", id })}
          />
        )}

        {dialog?.kind === "connect" && dialogApp ? (
          <ConnectDialog
            key={dialogApp.id}
            app={dialogApp}
            onClose={() => setDialog(null)}
            onConnected={() => markConnected(dialogApp.id)}
            onOpenSettings={() => {
              setDialog(null)
              openApp(dialogApp.id)
            }}
          />
        ) : null}
        {dialog?.kind === "disconnect" && dialogApp ? (
          <DisconnectDialog app={dialogApp} onClose={() => setDialog(null)} onConfirm={() => disconnect(dialogApp.id)} />
        ) : null}

        {toast && toastApp ? (
          <div className="omt-ap-toast" role="status" key={toast.key}>
            <AppTile app={toastApp} size="18" />
            <span>{toast.text}</span>
          </div>
        ) : null}
      </div>
    </OpenAccountContext.Provider>
  )
}

/* ---------- The catalogue ---------- */

function AppsList({
  apps,
  filter,
  onFilter,
  query,
  onQuery,
  onOpen,
  onConnect,
}: {
  apps: AppInfo[]
  filter: Filter
  onFilter: (filter: Filter) => void
  query: string
  onQuery: (query: string) => void
  onOpen: (id: string) => void
  onConnect: (id: string) => void
}) {
  const isOn = (app: AppInfo) => app.status !== "available"
  const connectedCount = apps.filter(isOn).length
  const needle = query.trim().toLowerCase()
  const matches = apps.filter((app) => !needle || app.name.toLowerCase().includes(needle))

  let sections: { label: string; apps: AppInfo[] }[]
  if (filter === "all") {
    sections = [
      { label: "Connected", apps: matches.filter(isOn) },
      { label: "More apps", apps: matches.filter((app) => !isOn(app)) },
    ]
  } else if (filter === "connected") {
    sections = [{ label: "Connected", apps: matches.filter(isOn) }]
  } else {
    sections = [{ label: `All ${filter.toLowerCase()}`, apps: matches.filter((app) => app.category === filter) }]
  }
  sections = sections.filter((section) => section.apps.length > 0)

  const pills: { key: Filter; label: string; count?: number }[] = [
    { key: "all", label: "All", count: apps.length },
    { key: "connected", label: "Connected", count: connectedCount },
    ...pillCategories.map((category) => ({ key: category as Filter, label: category })),
  ]

  return (
    <div className="omt-ap-page">
      <div className="omt-ap-col">
        <h1 className="omt-ap-title">Apps</h1>
        <p className="omt-ap-intro">
          Connect the tools your team already uses. Fieldnote logs their activity to the right account, and Copilot can act
          in them for you.
        </p>

        <div className="omt-ap-tools">
          <div className="omt-ap-pills" role="toolbar" aria-label="Categories">
            {pills.map((pill) => (
              <button
                key={pill.key}
                type="button"
                className="omt-ap-pill"
                aria-pressed={filter === pill.key}
                onClick={() => onFilter(pill.key)}
              >
                {pill.label}
                {pill.count !== undefined ? <em className="omt-ap-count">{pill.count}</em> : null}
              </button>
            ))}
          </div>
          <label className="omt-ap-search">
            <SearchIcon className="omt-icon omt-icon--sm" aria-hidden="true" />
            <input
              type="search"
              value={query}
              placeholder="Search apps…"
              aria-label="Search apps"
              onChange={(event) => onQuery(event.target.value)}
            />
          </label>
        </div>

        {sections.length === 0 ? (
          <div className="omt-ap-empty" role="status">
            <b>{`No apps match “${query.trim()}”`}</b>
            <span>Try another name, or browse a category.</span>
          </div>
        ) : (
          sections.map((section) => (
            <section key={section.label} className="omt-ap-section" aria-label={section.label}>
              <h2 className="omt-ap-section-label">
                {section.label}
                <em className="omt-ap-count">{section.apps.length}</em>
              </h2>
              <div className="omt-ap-grid">
                {section.apps.map((app) => (
                  <AppCard key={app.id} app={app} onOpen={() => onOpen(app.id)} onConnect={() => onConnect(app.id)} />
                ))}
              </div>
            </section>
          ))
        )}
      </div>
    </div>
  )
}

function AppCard({ app, onOpen, onConnect }: { app: AppInfo; onOpen: () => void; onConnect: () => void }) {
  const action =
    app.status === "connected"
      ? { label: "Manage", icon: SettingsIcon, run: onOpen }
      : app.status === "attention"
        ? { label: "Reconnect", icon: SyncIcon, run: onConnect }
        : { label: "Connect", icon: AddIcon, run: onConnect }
  const ActionIcon = action.icon
  return (
    <article className="omt-ap-card" data-status={app.status}>
      <button type="button" className="omt-ap-card-open" onClick={onOpen} aria-label={`Open ${app.name}`} />
      <div className="omt-ap-card-head">
        <AppTile app={app} size="36" />
        <b className="omt-ap-name">{app.name}</b>
        {app.status !== "available" ? <StatusBadge status={app.status} /> : null}
      </div>
      <p className="omt-ap-desc">{app.description}</p>
      <div className="omt-ap-card-foot">
        <span className="omt-ap-meta">{app.status === "available" ? app.category : app.meta}</span>
        <button type="button" className="omt-ap-btn" onClick={action.run} aria-label={`${action.label} ${app.name}`}>
          <ActionIcon className="omt-icon omt-icon--sm" aria-hidden="true" />
          {action.label}
        </button>
      </div>
    </article>
  )
}
