import * as React from "react"
import {
  Add as AddIcon,
  BarChart as BarChartIcon,
  Bolt as BoltIcon,
  ChatBubble as ChatBubbleIcon,
  CreditCard as CreditCardIcon,
  DarkMode as DarkModeIcon,
  DeployedCode as DeployedCodeIcon,
  Description as DescriptionIcon,
  Draft as DraftIcon,
  EditNote as EditNoteIcon,
  GridView as GridViewIcon,
  Group as GroupIcon,
  MenuBook as MenuBookIcon,
  Palette as PaletteIcon,
  Person as PersonIcon,
  PersonAdd as PersonAddIcon,
  Search as SearchIcon,
  Settings as SettingsIcon,
  StarShine as StarShineIcon,
  SwapHoriz as SwapHorizIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"

import { clearedFilters, matches, setAccountsState, useAccountsState } from "../accounts/store"
import { type Account, formatArr } from "../data"
import { type Icon, Logo, StageTag } from "../parts"
import type { Route } from "../route"
import { BrandMark } from "../Sidebar"
import { type AiFilter, describeSuggestions, parseRequest, people } from "./palette-data"
import "./overlays.css"

type Tab = "all" | "accounts" | "people" | "actions" | "goto"
type Kind = "describe" | "action" | "account" | "goto" | "person"

type Item = {
  id: string
  kind: Kind
  title: string
  meta?: string
  icon?: Icon
  account?: Account
  initials?: string
  ai?: AiFilter
  run: () => void
}

const tabs: { key: Tab; label: string; kind?: Kind }[] = [
  { key: "all", label: "All" },
  { key: "accounts", label: "Accounts", kind: "account" },
  { key: "people", label: "People", kind: "person" },
  { key: "actions", label: "Actions", kind: "action" },
  { key: "goto", label: "Go to", kind: "goto" },
]

const sectionTitle: Record<Kind, string> = {
  describe: "Describe what you want",
  action: "Actions",
  account: "Accounts",
  goto: "Go to",
  person: "People",
}

const hint: Record<Kind, string> = { describe: "Try", action: "Run", account: "Open", goto: "Go", person: "Open account" }

/** Bold the part of `text` the query matched. */
function Marked({ text, query }: { text: string; query: string }) {
  const at = query ? text.toLowerCase().indexOf(query.toLowerCase()) : -1
  if (at < 0) return <>{text}</>
  return (
    <>
      {text.slice(0, at)}
      <mark>{text.slice(at, at + query.length)}</mark>
      {text.slice(at + query.length)}
    </>
  )
}

function Kbd({ children }: { children: React.ReactNode }) {
  return <kbd className="omt-kbd">{children}</kbd>
}

export function CommandPalette({
  onClose,
  onNavigate,
  onOpenAccount,
  onToggleMode,
  onOpenWorkspace,
}: {
  onClose: () => void
  onNavigate: (next: Partial<Route>) => void
  onOpenAccount: (slug: string) => void
  onToggleMode: () => void
  onOpenWorkspace: () => void
}) {
  const state = useAccountsState()
  const [query, setQuery] = React.useState("")
  const [tab, setTab] = React.useState<Tab>("all")
  const [active, setActive] = React.useState(0)
  const [ai, setAi] = React.useState<AiFilter | null>(null)
  const inputRef = React.useRef<HTMLInputElement>(null)
  const listRef = React.useRef<HTMLDivElement>(null)

  React.useEffect(() => {
    inputRef.current?.focus()
  }, [])

  const done = (action: () => void) => () => {
    action()
    onClose()
  }
  const toAccounts = () => onNavigate({ view: "accounts", nav: "accounts", copilot: null })

  const actions: Item[] = [
    { id: "draft", kind: "action", title: "Draft outbound for top-fit accounts", meta: "Copilot", icon: ChatBubbleIcon, run: done(() => onNavigate({ copilot: "draft-outbound" })) },
    { id: "new", kind: "action", title: "New account", meta: "Add a company by domain", icon: AddIcon, run: done(() => { setAccountsState({ adding: true, layout: "table", fresh: null }); toAccounts() }) },
    { id: "enrich", kind: "action", title: "Enrich all accounts", meta: "Fill missing firmographics", icon: BoltIcon, run: done(() => { setAccountsState({ enrich: true }); toAccounts() }) },
    { id: "log", kind: "action", title: "Log activity", meta: "Call, meeting or note", icon: EditNoteIcon, run: onClose },
    { id: "switch", kind: "action", title: "Switch workspace…", icon: SwapHorizIcon, run: () => { onClose(); onOpenWorkspace() } },
    { id: "invite", kind: "action", title: "Invite people", meta: "Settings · Members", icon: PersonAddIcon, run: done(() => onNavigate({ view: "settings", settingsTab: "members" })) },
    { id: "mode", kind: "action", title: "Toggle dark mode", meta: "Light / dark theme", icon: DarkModeIcon, run: done(onToggleMode) },
  ]

  const view = (nav: Route["nav"], viewName: Route["view"] = "accounts") => done(() => onNavigate({ view: viewName, nav, copilot: null }))
  const settings = (settingsTab: Route["settingsTab"]) => done(() => onNavigate({ view: "settings", settingsTab }))
  const gotos: Item[] = [
    { id: "g-copilot", kind: "goto", title: "Copilot", icon: ChatBubbleIcon, run: done(() => onNavigate({ copilot: "new" })) },
    { id: "g-tables", kind: "goto", title: "Tables", icon: GridViewIcon, run: view("tables") },
    { id: "g-notes", kind: "goto", title: "Notes", icon: DescriptionIcon, run: view("notes") },
    { id: "g-insights", kind: "goto", title: "Insights", icon: BarChartIcon, run: view("insights", "insights") },
    { id: "g-playbooks", kind: "goto", title: "Playbooks", icon: MenuBookIcon, run: view("playbooks") },
    { id: "g-apps", kind: "goto", title: "Apps", icon: DeployedCodeIcon, run: view("apps", "apps") },
    { id: "g-q1", kind: "goto", title: "Q1 Expansion Plan", icon: DraftIcon, run: view("q1-plan") },
    { id: "g-accounts", kind: "goto", title: "Accounts", icon: GridViewIcon, run: view("accounts") },
    { id: "g-profile", kind: "goto", title: "Profile", meta: "Settings", icon: PersonIcon, run: settings("profile") },
    { id: "g-general", kind: "goto", title: "General", meta: "Settings", icon: SettingsIcon, run: settings("general") },
    { id: "g-members", kind: "goto", title: "Members", meta: "Settings", icon: GroupIcon, run: settings("members") },
    { id: "g-billing", kind: "goto", title: "Billing & usage", meta: "Settings", icon: CreditCardIcon, run: settings("billing") },
    { id: "g-appearance", kind: "goto", title: "Appearance", meta: "Settings", icon: PaletteIcon, run: settings("appearance") },
  ]

  const accountItems: Item[] = state.rows.map((account) => ({
    id: `a-${account.slug}`,
    kind: "account",
    title: account.name,
    meta: account.domain,
    account,
    run: done(() => onOpenAccount(account.slug)),
  }))

  const personItems: Item[] = people.map((person) => ({
    id: `p-${person.name}`,
    kind: "person",
    title: person.name,
    meta: `${person.role} · ${person.company}`,
    initials: person.initials,
    run: done(() => onOpenAccount(person.slug)),
  }))

  const describeItems: Item[] = describeSuggestions.map((suggestion) => ({
    id: `d-${suggestion.text}`,
    kind: "describe",
    title: suggestion.text,
    ai: suggestion,
    run: () => tryFilter(suggestion),
  }))

  const q = query.trim().toLowerCase()
  const hit = (item: Item) => !q || item.title.toLowerCase().includes(q) || (item.kind === "account" && !!item.meta?.toLowerCase().includes(q))
  const byKind: Record<Exclude<Kind, "describe">, Item[]> = {
    action: actions.filter(hit),
    account: accountItems.filter(hit),
    goto: gotos.filter(hit),
    person: personItems.filter(hit),
  }

  // Sections in the order the reference lists them.
  const sections: { kind: Kind; items: Item[] }[] =
    tab === "all"
      ? q
        ? (["account", "person", "action", "goto"] as const).map((kind) => ({ kind, items: byKind[kind].slice(0, 5) }))
        : [
            { kind: "describe", items: describeItems },
            { kind: "action", items: byKind.action.slice(0, 3) },
            { kind: "account", items: byKind.account.slice(0, 3) },
            { kind: "goto", items: byKind.goto.slice(0, 3) },
            { kind: "person", items: byKind.person.slice(0, 3) },
          ]
      : [{ kind: tabs.find((item) => item.key === tab)!.kind!, items: byKind[tabs.find((item) => item.key === tab)!.kind as Exclude<Kind, "describe">] }]
  const visible = sections.filter((section) => section.items.length)
  const flat = visible.flatMap((section) => section.items)
  const current = flat[Math.min(active, flat.length - 1)]

  React.useEffect(() => {
    listRef.current?.querySelector("[data-active]")?.scrollIntoView({ block: "nearest" })
  }, [active, tab, query])

  function tryFilter(filter: AiFilter) {
    setAi(filter)
    setQuery(filter.text)
    setActive(0)
  }

  const applyAi = (filter: AiFilter) => {
    setAccountsState({ ...clearedFilters, ...filter.patch, aiQuery: filter.text, layout: "table", fresh: null })
    toAccounts()
    onClose()
  }

  const onKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === "Escape") {
      event.preventDefault()
      onClose()
    } else if (event.key === "Tab") {
      event.preventDefault()
      const index = tabs.findIndex((item) => item.key === tab)
      setTab(tabs[(index + (event.shiftKey ? tabs.length - 1 : 1)) % tabs.length].key)
      setAi(null)
      setActive(0)
    } else if (ai) {
      if (event.key === "Enter") {
        event.preventDefault()
        applyAi(ai)
      }
    } else if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault()
      if (flat.length) setActive((index) => (index + (event.key === "ArrowDown" ? 1 : flat.length - 1)) % flat.length)
    } else if (event.key === "Enter") {
      event.preventDefault()
      if (current) current.run()
      else {
        const parsed = parseRequest(query)
        if (parsed) tryFilter(parsed)
      }
    }
  }

  const preview = ai ? state.rows.filter((account) => matches(account, { ...clearedFilters, ...ai.patch })) : []
  const footerHint = ai ? "Apply filters" : current ? hint[current.kind] : "Open"

  return (
    <div className="omt-overlay" onPointerDown={(event) => event.target === event.currentTarget && onClose()}>
      <div className="omt-pal" role="dialog" aria-modal="true" aria-label="Search" onKeyDown={onKeyDown}>
        <div className="omt-pal-input">
          <SearchIcon className="omt-icon" aria-hidden="true" />
          <div className="omt-pal-field">
            {ai ? (
              <div className="omt-pal-mirror" aria-hidden="true">
                {renderMarks(ai)}
              </div>
            ) : null}
            <input
              ref={inputRef}
              value={query}
              placeholder="Search, or describe the accounts you want…"
              aria-label="Search, or describe the accounts you want"
              role="combobox"
              aria-expanded="true"
              aria-controls="omt-pal-list"
              aria-activedescendant={current && !ai ? `omt-pal-${current.id}` : undefined}
              onChange={(event) => {
                setQuery(event.target.value)
                setAi(null)
                setActive(0)
              }}
            />
          </div>
          <Kbd>Esc</Kbd>
        </div>

        <div className="omt-pal-tabs" role="tablist" aria-label="Filter results">
          {tabs.map((item) => (
            <button
              key={item.key}
              type="button"
              role="tab"
              className="omt-pal-tab"
              aria-selected={tab === item.key}
              onClick={() => {
                setTab(item.key)
                setAi(null)
                setActive(0)
                inputRef.current?.focus()
              }}
            >
              {item.label}
              {q && item.kind ? (
                <span className="omt-pal-tab-count">{ai ? 0 : byKind[item.kind as Exclude<Kind, "describe">].length}</span>
              ) : null}
            </button>
          ))}
        </div>

        <div className="omt-pal-list" id="omt-pal-list" role="listbox" ref={listRef}>
          {ai ? (
            <div className="omt-pal-ai">
              <div className="omt-pal-section omt-pal-section--ai">
                <StarShineIcon className="omt-icon omt-icon--sm" aria-hidden="true" />
                Filter with AI
              </div>
              <div className="omt-pal-ai-card">
                <div className="omt-pal-ai-chips">
                  {ai.chips.map((chip) => (
                    <span key={chip.label} className="omt-pal-ai-chip" data-tint={chip.tint}>
                      <b>{chip.label}</b>
                      {chip.value}
                    </span>
                  ))}
                  <button type="button" className="omt-pal-apply" onClick={() => applyAi(ai)}>
                    Apply <Kbd>↵</Kbd>
                  </button>
                </div>
                <div className="omt-pal-ai-result">
                  <span className="omt-pal-ai-logos" aria-hidden="true">
                    {preview.slice(0, 3).map((account) => (
                      <Logo key={account.slug} account={account} size="sm" />
                    ))}
                  </span>
                  <b>
                    {preview.length} of {state.rows.length} accounts
                  </b>
                  <span>{preview.map((account) => account.name).join(", ") || "No accounts match"}</span>
                </div>
              </div>
            </div>
          ) : visible.length === 0 ? (
            <p className="omt-pal-empty">
              No results. Press <Kbd>↵</Kbd> to filter accounts with this request.
            </p>
          ) : (
            visible.map((section) => (
              <div key={section.kind} role="group" aria-label={sectionTitle[section.kind]}>
                <div className="omt-pal-section">{sectionTitle[section.kind]}</div>
                {section.items.map((item) => {
                  const on = item === current
                  return (
                    <div
                      key={item.id}
                      id={`omt-pal-${item.id}`}
                      role="option"
                      aria-selected={on}
                      className="omt-pal-row"
                      data-kind={item.kind}
                      data-active={on ? "" : undefined}
                      onPointerMove={() => setActive(flat.indexOf(item))}
                      onClick={() => item.run()}
                    >
                      {item.account ? (
                        <Logo account={item.account} />
                      ) : item.initials ? (
                        <span className="omt-pal-avatar" aria-hidden="true">
                          {item.initials}
                        </span>
                      ) : item.kind === "describe" ? (
                        <BoltIcon className="omt-icon omt-icon--sm omt-pal-spark" aria-hidden="true" />
                      ) : item.icon ? (
                        <item.icon className="omt-icon" aria-hidden="true" />
                      ) : null}
                      <span className="omt-pal-title">
                        <Marked text={item.title} query={q} />
                      </span>
                      {item.meta ? (
                        <span className="omt-pal-meta">
                          <Marked text={item.meta} query={item.kind === "account" ? q : ""} />
                        </span>
                      ) : null}
                      <span className="omt-pal-end">
                        {item.account ? (
                          <>
                            <StageTag stage={item.account.stage} />
                            <span className="omt-pal-arr">{formatArr(item.account.arr)}</span>
                          </>
                        ) : null}
                        {on ? (
                          <span className="omt-pal-hint">
                            {hint[item.kind]} <Kbd>↵</Kbd>
                          </span>
                        ) : null}
                      </span>
                    </div>
                  )
                })}
              </div>
            ))
          )}
        </div>

        <div className="omt-pal-footer">
          <span className="omt-pal-brand">
            <BrandMark />
            Fieldnote
          </span>
          <span className="omt-pal-keys">
            <span>
              <Kbd>↑</Kbd>
              <Kbd>↓</Kbd> Navigate
            </span>
            <span>
              <Kbd>↵</Kbd> {footerHint}
            </span>
            <span>
              <Kbd>Tab</Kbd> Filter
            </span>
          </span>
        </div>
      </div>
    </div>
  )
}

/** The request with the phrases the parser understood tinted, drawn under the transparent-backed input. */
function renderMarks(filter: AiFilter) {
  const parts: React.ReactNode[] = []
  let rest = filter.text
  let key = 0
  for (const [phrase, tint] of filter.marks) {
    const at = rest.indexOf(phrase)
    if (at < 0) continue
    parts.push(rest.slice(0, at))
    parts.push(
      <span key={key++} data-tint={tint}>
        {phrase}
      </span>,
    )
    rest = rest.slice(at + phrase.length)
  }
  parts.push(rest)
  return parts
}
