import type * as React from "react"
import {
  AccountBalance as AccountBalanceIcon,
  CheckCircle as CheckCircleIcon,
  CreditCard as CreditCardIcon,
  FilterList as FilterListIcon,
  FolderOpen as FolderOpenIcon,
  Monitoring as MonitoringIcon,
  NotificationsActive as NotificationsActiveIcon,
  Paid as PaidIcon,
  Search as SearchIcon,
  SpaceDashboard as SpaceDashboardIcon,
  StarsTwo as StarsTwoIcon,
  SwapHoriz as SwapHorizIcon,
  Table as TableIcon,
  Target as TargetIcon,
  Toolbar as ToolbarIcon,
  Tune as TuneIcon,
  UploadFile as UploadFileIcon,
  VitalSigns as VitalSignsIcon,
  Wallet as WalletIcon,
  WebTraffic as WebTrafficIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"

import type { BrandTheme, Direction, RadiusMode } from "../types"

export type LabView = "navigator" | "inspector" | "compare" | "old"
export type LabMode = "light" | "dark"
export type LabDensity = "compact" | "default" | "comfortable"
export type LabViewport = "desktop" | "tablet" | "mobile"
export type VisualState =
  | "default"
  | "hover"
  | "focus"
  | "error"
  | "disabled"

export type LabContext = {
  density: LabDensity
  direction: Direction
  mode: LabMode
  radius: RadiusMode
  theme: BrandTheme
  viewport: LabViewport
}

export type ScenarioCategory =
  | "Financial"
  | "Forms"
  | "Feedback"
  | "Navigation"
  | "Data display"

export type ScenarioKind =
  | "payout"
  | "contribution"
  | "transactions"
  | "portfolio"
  | "preferences"
  | "investment"
  | "transfer"
  | "bank"
  | "sync"
  | "upload"
  | "empty"
  | "confirmation"
  | "sidebar"
  | "command"
  | "filters"
  | "tabs"
  | "billing"
  | "holdings"
  | "usage"
  | "activity"

export type ScenarioSpec = {
  category: ScenarioCategory
  componentCount: number
  description: string
  icon: React.ElementType
  id: string
  kind: ScenarioKind
  name: string
  tags: string[]
}

export const categoryOrder: ScenarioCategory[] = [
  "Financial",
  "Forms",
  "Feedback",
  "Navigation",
  "Data display",
]

export const categoryIcons: Record<ScenarioCategory, React.ElementType> = {
  "Data display": TableIcon,
  Feedback: StarsTwoIcon,
  Financial: PaidIcon,
  Forms: WebTrafficIcon,
  Navigation: SpaceDashboardIcon,
}

export const scenarios: ScenarioSpec[] = [
  {
    category: "Financial",
    componentCount: 5,
    description: "Configure the minimum balance before a payout is released.",
    icon: PaidIcon,
    id: "payout-threshold",
    kind: "payout",
    name: "Payout threshold",
    tags: ["Select", "Slider", "Textarea", "Button"],
  },
  {
    category: "Financial",
    componentCount: 4,
    description: "Review monthly contributions against an annual goal.",
    icon: MonitoringIcon,
    id: "contribution-history",
    kind: "contribution",
    name: "Contribution history",
    tags: ["Chart", "Badge", "Button"],
  },
  {
    category: "Financial",
    componentCount: 5,
    description: "Scan account activity, status, value, and date together.",
    icon: SwapHorizIcon,
    id: "recent-transactions",
    kind: "transactions",
    name: "Recent transactions",
    tags: ["Table", "Badge", "Button"],
  },
  {
    category: "Financial",
    componentCount: 4,
    description: "Understand allocation across a compact account summary.",
    icon: WalletIcon,
    id: "portfolio-allocation",
    kind: "portfolio",
    name: "Portfolio allocation",
    tags: ["Progress", "Badge", "Card"],
  },
  {
    category: "Forms",
    componentCount: 6,
    description: "Update notification, privacy, and communication defaults.",
    icon: TuneIcon,
    id: "account-preferences",
    kind: "preferences",
    name: "Account preferences",
    tags: ["Select", "Toggle", "Button"],
  },
  {
    category: "Forms",
    componentCount: 5,
    description: "Place a recurring investment with clear cost context.",
    icon: TargetIcon,
    id: "investment-order",
    kind: "investment",
    name: "Investment order",
    tags: ["Input", "Select", "Button"],
  },
  {
    category: "Forms",
    componentCount: 5,
    description: "Move money between accounts with an inline review step.",
    icon: CreditCardIcon,
    id: "transfer-funds",
    kind: "transfer",
    name: "Transfer funds",
    tags: ["Input", "Select", "Badge"],
  },
  {
    category: "Forms",
    componentCount: 4,
    description: "Connect a financial institution with trust cues.",
    icon: AccountBalanceIcon,
    id: "connect-bank",
    kind: "bank",
    name: "Connect a bank",
    tags: ["Input", "Button", "Badge"],
  },
  {
    category: "Feedback",
    componentCount: 4,
    description: "Communicate background work without blocking the page.",
    icon: VitalSignsIcon,
    id: "sync-progress",
    kind: "sync",
    name: "Sync progress",
    tags: ["Progress", "Badge", "Button"],
  },
  {
    category: "Feedback",
    componentCount: 4,
    description: "Upload statements with clear format and size guidance.",
    icon: UploadFileIcon,
    id: "file-upload",
    kind: "upload",
    name: "File upload",
    tags: ["File Upload", "Button", "Progress"],
  },
  {
    category: "Feedback",
    componentCount: 3,
    description: "Guide an empty workspace toward a useful first action.",
    icon: FolderOpenIcon,
    id: "empty-workspace",
    kind: "empty",
    name: "Empty workspace",
    tags: ["Empty State", "Button"],
  },
  {
    category: "Feedback",
    componentCount: 3,
    description: "Confirm completion and make the next step obvious.",
    icon: CheckCircleIcon,
    id: "success-confirmation",
    kind: "confirmation",
    name: "Success confirmation",
    tags: ["Alert", "Badge", "Button"],
  },
  {
    category: "Navigation",
    componentCount: 6,
    description: "Navigate a compact account workspace with nested sections.",
    icon: SpaceDashboardIcon,
    id: "workspace-sidebar",
    kind: "sidebar",
    name: "Workspace sidebar",
    tags: ["Sidebar", "Avatar", "Badge"],
  },
  {
    category: "Navigation",
    componentCount: 5,
    description: "Jump to pages and actions from a keyboard-first surface.",
    icon: SearchIcon,
    id: "command-palette",
    kind: "command",
    name: "Command palette",
    tags: ["Command", "Input", "Kbd"],
  },
  {
    category: "Navigation",
    componentCount: 4,
    description: "Refine a result set without losing current context.",
    icon: FilterListIcon,
    id: "filter-toolbar",
    kind: "filters",
    name: "Filter toolbar",
    tags: ["Toolbar", "Select", "Input"],
  },
  {
    category: "Navigation",
    componentCount: 4,
    description: "Move between account sections at desktop and mobile sizes.",
    icon: ToolbarIcon,
    id: "account-tabs",
    kind: "tabs",
    name: "Account tabs",
    tags: ["Tabs", "Badge", "Button"],
  },
  {
    category: "Data display",
    componentCount: 5,
    description: "Summarize the next invoice and payment method.",
    icon: CreditCardIcon,
    id: "billing-summary",
    kind: "billing",
    name: "Billing summary",
    tags: ["Attribute", "Badge", "Button"],
  },
  {
    category: "Data display",
    componentCount: 5,
    description: "Compare holdings, allocation, and daily movement.",
    icon: TableIcon,
    id: "holdings-table",
    kind: "holdings",
    name: "Holdings table",
    tags: ["Table", "Badge", "Pagination"],
  },
  {
    category: "Data display",
    componentCount: 4,
    description: "Track product usage against the current plan limit.",
    icon: VitalSignsIcon,
    id: "usage-overview",
    kind: "usage",
    name: "Usage overview",
    tags: ["Progress", "Tooltip", "Button"],
  },
  {
    category: "Data display",
    componentCount: 4,
    description: "Review recent account events in chronological order.",
    icon: NotificationsActiveIcon,
    id: "activity-feed",
    kind: "activity",
    name: "Activity feed",
    tags: ["Avatar", "Badge", "Item"],
  },
]

export const defaultLabContext: LabContext = {
  density: "default",
  direction: "ltr",
  mode: "light",
  radius: "default",
  theme: "blue",
  viewport: "desktop",
}

export const visualStates: { id: VisualState; label: string }[] = [
  { id: "default", label: "Default" },
  { id: "hover", label: "Hover" },
  { id: "focus", label: "Focus" },
  { id: "error", label: "Error" },
  { id: "disabled", label: "Disabled" },
]

export function getScenario(id: string) {
  return scenarios.find((scenario) => scenario.id === id) ?? scenarios[0]
}

export function countByCategory(category: ScenarioCategory) {
  return scenarios.filter((scenario) => scenario.category === category).length
}
