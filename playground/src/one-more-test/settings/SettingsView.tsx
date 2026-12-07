import {
  ArrowBack as ArrowBackIcon,
  ArrowOutward as ArrowOutwardIcon,
  ChatBubble as ChatBubbleIcon,
  CreditCard as CreditCardIcon,
  DeployedCode as DeployedCodeIcon,
  Group as GroupIcon,
  LightMode as LightModeIcon,
  Notifications as NotificationsIcon,
  Person as PersonIcon,
  Settings as SettingsIcon,
  Tune as TuneIcon,
  ViewColumn as ViewColumnIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"
import * as React from "react"

import type { Icon } from "../parts"
import { type SettingsTab, parseRoute, routeHash } from "../route"
import type { Mode } from "../Sidebar"
import { AppearancePage } from "./AppearancePage"
import { BillingPage } from "./BillingPage"
import { GeneralPage } from "./GeneralPage"
import { ToastProvider } from "./kit"
import { MembersPage } from "./MembersPage"
import { ProfilePage } from "./ProfilePage"
import { type Invite, type Invoice, type Person, invites, invoices, people } from "./settings-data"
import "./settings.css"

type NavEntry = { tab?: SettingsTab; label: string; icon: Icon; soon?: boolean }

const groups: { label: string; items: NavEntry[] }[] = [
  {
    label: "Account",
    items: [
      { tab: "profile", label: "Profile", icon: PersonIcon },
      { label: "Notifications", icon: NotificationsIcon, soon: true },
      { tab: "appearance", label: "Appearance", icon: LightModeIcon },
    ],
  },
  {
    label: "Workspace",
    items: [
      { tab: "general", label: "General", icon: TuneIcon },
      { tab: "members", label: "Members", icon: GroupIcon },
      { tab: "billing", label: "Billing & usage", icon: CreditCardIcon },
      { label: "Copilot", icon: ChatBubbleIcon, soon: true },
      { label: "Pipeline & fields", icon: ViewColumnIcon, soon: true },
    ],
  },
]

const titles: Record<SettingsTab, string> = {
  general: "General",
  profile: "Profile",
  appearance: "Appearance",
  members: "Members",
  billing: "Billing & usage",
}

/** Workspace data that more than one page reads (seats, people, invoices). */
export type Workspace = {
  seats: number
  setSeats: (seats: number) => void
  members: Person[]
  setMembers: React.Dispatch<React.SetStateAction<Person[]>>
  pending: Invite[]
  setPending: React.Dispatch<React.SetStateAction<Invite[]>>
  bills: Invoice[]
  setBills: React.Dispatch<React.SetStateAction<Invoice[]>>
  enrichLimit: number
  setEnrichLimit: (limit: number) => void
  name: string
  setName: (name: string) => void
}

/**
 * Settings replaces the whole screen, app sidebar included: its own sidebar
 * (Back to app, the Account / Workspace / Integrations groups) and a white
 * card with a breadcrumb bar over a centred 720 column. Rendered as the only
 * child of `.omt[data-view="settings"]`, whose grid it fills.
 */
export function SettingsView({
  tab,
  backHref,
  tabHref,
  mode,
  onSetMode,
}: {
  tab: SettingsTab
  backHref: string
  tabHref: (tab: SettingsTab) => string
  mode: "light" | "dark"
  onSetMode: (mode: Mode) => void
}) {
  const [seats, setSeats] = React.useState(10)
  const [members, setMembers] = React.useState(people)
  const [pending, setPending] = React.useState(invites)
  const [bills, setBills] = React.useState(invoices)
  const [enrichLimit, setEnrichLimit] = React.useState(2000)
  const [name, setName] = React.useState("Fieldnote")
  const workspace: Workspace = {
    seats, setSeats, members, setMembers, pending, setPending, bills, setBills, enrichLimit, setEnrichLimit, name, setName,
  }
  const appsHref = routeHash({ ...parseRoute(backHref), view: "apps", nav: "apps", account: null })

  React.useEffect(() => {
    window.scrollTo(0, 0)
  }, [tab])

  return (
    <ToastProvider>
      <aside className="omt-se-side" aria-label="Settings">
        <a className="omt-se-nav" href={backHref}>
          <ArrowBackIcon className="omt-icon" aria-hidden="true" />
          Back to app
        </a>
        <div className="omt-se-side-title">Settings</div>
        {groups.map((group) => (
          <React.Fragment key={group.label}>
            <div className="omt-se-side-label">{group.label}</div>
            {group.items.map((item) =>
              item.tab ? (
                <a
                  key={item.label}
                  className="omt-se-nav"
                  href={tabHref(item.tab)}
                  aria-current={item.tab === tab ? "page" : undefined}
                >
                  <item.icon className="omt-icon" aria-hidden="true" />
                  {item.label}
                </a>
              ) : (
                <button key={item.label} type="button" className="omt-se-nav" disabled>
                  <item.icon className="omt-icon" aria-hidden="true" />
                  <span>{item.label}</span>
                  <span className="omt-se-soon">Soon</span>
                </button>
              ),
            )}
          </React.Fragment>
        ))}
        <div className="omt-se-side-label">Integrations</div>
        <a className="omt-se-nav" href={appsHref}>
          <DeployedCodeIcon className="omt-icon" aria-hidden="true" />
          Apps
          <ArrowOutwardIcon className="omt-icon omt-icon--sm omt-se-ext" aria-hidden="true" />
        </a>
      </aside>

      <main className="omt-main omt-se-main">
        <div className="omt-se-bar">
          <span className="omt-se-crumb">
            <SettingsIcon className="omt-icon" aria-hidden="true" />
            <span>Settings</span>
            <span className="omt-se-crumb-sep" aria-hidden="true">
              /
            </span>
            <b className="omt-se-crumb-here">{titles[tab]}</b>
          </span>
        </div>
        <div className="omt-se-wrap" key={tab}>
          {tab === "general" ? (
            <GeneralPage workspace={workspace} />
          ) : tab === "profile" ? (
            <ProfilePage workspace={workspace} />
          ) : tab === "appearance" ? (
            <AppearancePage mode={mode} onSetMode={onSetMode} />
          ) : tab === "members" ? (
            <MembersPage workspace={workspace} billingHref={tabHref("billing")} />
          ) : (
            <BillingPage workspace={workspace} />
          )}
        </div>
      </main>
    </ToastProvider>
  )
}
