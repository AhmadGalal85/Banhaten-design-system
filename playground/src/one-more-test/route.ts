import * as React from "react"

/**
 * The CRM keeps its state in the URL hash so every screen and panel can be
 * linked to (and captured) directly:
 *
 *   #one-more-test                      Accounts
 *   #one-more-test/tables               Accounts, with Tables lit in the sidebar
 *   #one-more-test/insights             Insights · Pipeline report
 *   #one-more-test/apps                 Apps
 *   #one-more-test/settings/members     Settings (general, profile, appearance, members, billing)
 *   …?copilot=new                       Copilot panel, empty state
 *   …?copilot=draft-outbound            Copilot panel with a saved thread
 *   …?account=perplexity                Account panel over the current view
 *   …?copilot=new&ask=…                 Copilot opens and asks the question at once
 *   #one-more-test/apps?app=slack       Apps, with one app's page open
 */

export const BASE = "#one-more-test"

export type View = "accounts" | "insights" | "apps" | "settings"

/** Sidebar entries that only light up and keep the Accounts table. */
export const accountsAliases = ["tables", "notes", "playbooks", "more", "q1-plan"] as const

export type NavKey = "accounts" | "insights" | "apps" | (typeof accountsAliases)[number]

export const settingsTabs = ["general", "profile", "appearance", "members", "billing"] as const
export type SettingsTab = (typeof settingsTabs)[number]

export type Route = {
  view: View
  nav: NavKey
  settingsTab: SettingsTab
  copilot: string | null
  account: string | null
  /** A question for Copilot to ask as soon as it opens; cleared once asked. */
  ask: string | null
  /** The app page open on the Apps screen. */
  app: string | null
}

export function parseRoute(hash: string): Route {
  const [path = "", query = ""] = hash.slice(BASE.length).replace(/^\//, "").split("?")
  const [first = "", second = ""] = path.split("/")
  const params = new URLSearchParams(query)
  const route: Route = {
    view: "accounts",
    nav: "accounts",
    settingsTab: "general",
    copilot: params.get("copilot"),
    account: params.get("account"),
    ask: params.get("ask"),
    app: params.get("app"),
  }
  if (first === "insights" || first === "apps") {
    route.view = first
    route.nav = first
  } else if (first === "settings") {
    route.view = "settings"
    route.settingsTab = (settingsTabs as readonly string[]).includes(second) ? (second as SettingsTab) : "general"
  } else if ((accountsAliases as readonly string[]).includes(first)) {
    route.nav = first as NavKey
  }
  return route
}

export function routeHash(route: Route): string {
  let path = ""
  if (route.view === "settings") path = `/settings/${route.settingsTab}`
  else if (route.nav !== "accounts") path = `/${route.nav}`
  const params = new URLSearchParams()
  if (route.copilot) params.set("copilot", route.copilot)
  if (route.account) params.set("account", route.account)
  if (route.ask) params.set("ask", route.ask)
  if (route.app && route.view === "apps") params.set("app", route.app)
  const query = params.toString()
  return `${BASE}${path}${query ? `?${query}` : ""}`
}

function subscribe(onChange: () => void) {
  window.addEventListener("hashchange", onChange)
  return () => window.removeEventListener("hashchange", onChange)
}

/** Current route plus a navigate() that merges a partial route into it. */
export function useRoute() {
  const hash = React.useSyncExternalStore(subscribe, () => window.location.hash, () => BASE)
  const route = React.useMemo(() => parseRoute(hash), [hash])
  const navigate = React.useCallback(
    (next: Partial<Route>) => {
      const target = routeHash({ ...parseRoute(window.location.hash), ...next })
      if (target !== window.location.hash) window.location.hash = target
    },
    [],
  )
  return { route, navigate }
}

/** Link target for a sidebar entry, keeping the Copilot panel if it is open. */
export function hrefFor(route: Route, next: Partial<Route>) {
  return routeHash({ ...route, account: null, ask: null, app: null, ...next })
}
