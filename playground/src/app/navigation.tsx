import * as React from "react"
import {
  ActivityIcon,
  BadgeCheckIcon,
  BlocksIcon,
  ChevronRightIcon,
  CircleDotIcon,
  Code2Icon,
  CommandIcon,
  ComponentIcon,
  DatabaseIcon,
  FileCheckIcon,
  GaugeIcon,
  Grid2X2Icon,
  FlaskConicalIcon,
  ImageIcon,
  LayersIcon,
  MinusIcon,
  PlusIcon,
  ShieldCheckIcon,
  SlidersHorizontalIcon,
  SunIcon,
} from "lucide-react"

import type { BrandTheme, RadiusMode } from "./types"

export type PlaygroundPage =
  | "overview"
  | "colors"
  | "spacing"
  | "opacity"
  | "radius"
  | "themes"
  | "typography"
  | "button"
  | "button-group"
  | "checkbox"
  | "radio-card"
  | "divider"
  | "menu"
  | "pagination"
  | "social-button"
  | "input"
  | "select"
  | "textarea"
  | "badge"
  | "tag"
  | "accordion"
  | "avatar"
  | "catalog-components"
  | "icons"
  | "tabs"
  | "slideout"
  | "steps"
  | "onboarding-step"
  | "timeline"
  | "activity-feed"
  | "page-header"
  | "banner"
  | "command-bar"
  | "audit"
  | "backgrounds"
  | "missing"
  | "background-ai-growth-marketing"
  | "background-crm-intelligence"
  | "background-mcp-settings"
  | "background-model-overview"
  | "background-email-compose"
  | "background-investor-profile"
  | "background-profile-menu"
  | "background-refund-simulation"
  | "background-dashboard-filter"
  | "background-school-assignments"
  | "background-audit-log"
  | "background-order-shipment-timeline"
  | "background-data-source-browser"

export const brandThemes: { id: BrandTheme; label: string }[] = [
  { id: "blue", label: "Blue" },
]

export const radiusModes: { id: RadiusMode; label: string }[] = [
  { id: "default", label: "Default" },
  { id: "rounded", label: "Rounded" },
  { id: "sharp", label: "Sharp" },
]

export const pageAliases: Record<string, PlaygroundPage> = {
  overview: "overview",
  colors: "colors",
  color: "colors",
  "color-mode": "colors",
  spacing: "spacing",
  space: "spacing",
  numbers: "spacing",
  opacity: "opacity",
  radius: "radius",
  radii: "radius",
  themes: "themes",
  theme: "themes",
  typography: "typography",
  type: "typography",
  matrix: "button",
  sizes: "button",
  states: "button",
  rtl: "button",
  button: "button",
  group: "button-group",
  "button-group": "button-group",
  buttongroup: "button-group",
  checkbox: "checkbox",
  "checkbox-card": "checkbox",
  checkboxcard: "checkbox",
  radio: "radio-card",
  "radio-card": "radio-card",
  radiocard: "radio-card",
  divider: "divider",
  menu: "menu",
  dropdown: "menu",
  pagination: "pagination",
  pager: "pagination",
  social: "social-button",
  "social-button": "social-button",
  socialbutton: "social-button",
  input: "input",
  inputs: "input",
  field: "input",
  select: "select",
  "select-menu": "select",
  selectmenu: "select",
  textarea: "textarea",
  "text-area": "textarea",
  form: "textarea",
  badge: "badge",
  tag: "tag",
  tags: "tag",
  accordion: "accordion",
  avatar: "avatar",
  catalog: "catalog-components",
  "catalog-components": "catalog-components",
  catalogcomponents: "catalog-components",
  breadcrumbs: "catalog-components",
  breadcrumb: "catalog-components",
  "file-upload": "catalog-components",
  fileupload: "catalog-components",
  upload: "catalog-components",
  table: "catalog-components",
  icon: "icons",
  icons: "icons",
  "icon-system": "icons",
  tabs: "tabs",
  tab: "tabs",
  slideout: "slideout",
  "slide-out": "slideout",
  drawer: "slideout",
  steps: "steps",
  step: "steps",
  onboarding: "onboarding-step",
  "onboarding-step": "onboarding-step",
  onboardingstep: "onboarding-step",
  timeline: "timeline",
  "activity-feed": "activity-feed",
  activity: "activity-feed",
  feed: "activity-feed",
  "page-header": "page-header",
  pageheader: "page-header",
  header: "page-header",
  banner: "banner",
  command: "command-bar",
  "command-bar": "command-bar",
  commandbar: "command-bar",
  audit: "audit",
  missing: "missing",
  "missing-items": "missing",
  missingitems: "missing",
  "design-system-missing": "missing",
  background: "backgrounds",
  backgrounds: "backgrounds",
  "background-tests": "backgrounds",
  backgroundtests: "backgrounds",
  "ai-growth-marketing-background": "background-ai-growth-marketing",
  "growth-marketing-background": "background-ai-growth-marketing",
  "background-ai-growth-marketing": "background-ai-growth-marketing",
  aigrowthmarketingbackground: "background-ai-growth-marketing",
  "crm-background": "background-crm-intelligence",
  "background-crm-intelligence": "background-crm-intelligence",
  crmintelligencebackground: "background-crm-intelligence",
  "mcp-background": "background-mcp-settings",
  "mcp-settings-background": "background-mcp-settings",
  "background-mcp-settings": "background-mcp-settings",
  mcpsettingsbackground: "background-mcp-settings",
  "model-overview-background": "background-model-overview",
  "background-model-overview": "background-model-overview",
  modeloverviewbackground: "background-model-overview",
  "compose-email-background": "background-email-compose",
  "email-compose-background": "background-email-compose",
  "background-email-compose": "background-email-compose",
  emailcomposebackground: "background-email-compose",
  "investor-profile-background": "background-investor-profile",
  "background-investor-profile": "background-investor-profile",
  investorprofilebackground: "background-investor-profile",
  "sam-altman-profile": "background-investor-profile",
  "profile-menu-background": "background-profile-menu",
  "background-profile-menu": "background-profile-menu",
  profilemenubackground: "background-profile-menu",
  "sophie-profile-menu": "background-profile-menu",
  "refund-simulation-background": "background-refund-simulation",
  "simulation-refund-background": "background-refund-simulation",
  "background-refund-simulation": "background-refund-simulation",
  refundsimulationbackground: "background-refund-simulation",
  "dashboard-filter-background": "background-dashboard-filter",
  "filter-dashboard-background": "background-dashboard-filter",
  "background-dashboard-filter": "background-dashboard-filter",
  dashboardfilterbackground: "background-dashboard-filter",
  "school-assignments-background": "background-school-assignments",
  "assignments-background": "background-school-assignments",
  "background-school-assignments": "background-school-assignments",
  schoolassignmentsbackground: "background-school-assignments",
  "audit-log-background": "background-audit-log",
  "background-audit-log": "background-audit-log",
  auditlogbackground: "background-audit-log",
  "order-shipment-timeline-background": "background-order-shipment-timeline",
  "shipment-timeline-background": "background-order-shipment-timeline",
  "background-order-shipment-timeline": "background-order-shipment-timeline",
  ordershipmenttimelinebackground: "background-order-shipment-timeline",
  "data-source-browser-background": "background-data-source-browser",
  "data-source-background": "background-data-source-browser",
  "programa-background": "background-data-source-browser",
  "background-data-source-browser": "background-data-source-browser",
  datasourcebrowserbackground: "background-data-source-browser",
}

export const navItems: { id: PlaygroundPage; label: string; href: string }[] = [
  { id: "overview", label: "Overview", href: "#overview" },
  { id: "colors", label: "Colors", href: "#colors" },
  { id: "spacing", label: "Spacing", href: "#spacing" },
  { id: "opacity", label: "Opacity", href: "#opacity" },
  { id: "radius", label: "Radius", href: "#radius" },
  { id: "themes", label: "Themes", href: "#themes" },
  { id: "typography", label: "Typography", href: "#typography" },
  { id: "button", label: "Button", href: "#button" },
  { id: "button-group", label: "Button Group", href: "#button-group" },
  { id: "checkbox", label: "Checkbox", href: "#checkbox" },
  { id: "radio-card", label: "Radio Card", href: "#radio-card" },
  { id: "divider", label: "Divider", href: "#divider" },
  { id: "menu", label: "Menu", href: "#menu" },
  { id: "pagination", label: "Pagination", href: "#pagination" },
  { id: "social-button", label: "Social Button", href: "#social-button" },
  { id: "input", label: "Input", href: "#input" },
  { id: "select", label: "Select", href: "#select" },
  { id: "textarea", label: "Textarea", href: "#textarea" },
  { id: "badge", label: "Badge", href: "#badge" },
  { id: "tag", label: "Tag", href: "#tag" },
  { id: "accordion", label: "Accordion", href: "#accordion" },
  { id: "avatar", label: "Avatar", href: "#avatar" },
  { id: "catalog-components", label: "Catalog Components", href: "#catalog-components" },
  { id: "icons", label: "Icons", href: "#icons" },
  { id: "tabs", label: "Tabs", href: "#tabs" },
  { id: "slideout", label: "Slideout", href: "#slideout" },
  { id: "steps", label: "Steps", href: "#steps" },
  { id: "onboarding-step", label: "Onboarding Step", href: "#onboarding-step" },
  { id: "timeline", label: "Timeline", href: "#timeline" },
  { id: "activity-feed", label: "Activity Feed", href: "#activity-feed" },
  { id: "page-header", label: "Page Header", href: "#page-header" },
  { id: "banner", label: "Banner", href: "#banner" },
  { id: "command-bar", label: "Command Bar", href: "#command-bar" },
  { id: "audit", label: "Audit", href: "#audit" },
  { id: "backgrounds", label: "Background Tests", href: "#backgrounds" },
  { id: "missing", label: "Missing", href: "#missing" },
  {
    id: "background-ai-growth-marketing",
    label: "AI Growth Marketing Background",
    href: "#background-ai-growth-marketing",
  },
  {
    id: "background-crm-intelligence",
    label: "CRM Intelligence Background",
    href: "#background-crm-intelligence",
  },
  {
    id: "background-mcp-settings",
    label: "MCP Settings Background",
    href: "#background-mcp-settings",
  },
  {
    id: "background-model-overview",
    label: "Model Overview Background",
    href: "#background-model-overview",
  },
  {
    id: "background-email-compose",
    label: "Compose Email Background",
    href: "#background-email-compose",
  },
  {
    id: "background-investor-profile",
    label: "Investor Profile Background",
    href: "#background-investor-profile",
  },
  {
    id: "background-profile-menu",
    label: "Profile Menu Background",
    href: "#background-profile-menu",
  },
  {
    id: "background-refund-simulation",
    label: "Refund Simulation Background",
    href: "#background-refund-simulation",
  },
  {
    id: "background-dashboard-filter",
    label: "Dashboard Filter Background",
    href: "#background-dashboard-filter",
  },
  {
    id: "background-school-assignments",
    label: "School Assignments Background",
    href: "#background-school-assignments",
  },
  {
    id: "background-audit-log",
    label: "Audit Log Background",
    href: "#background-audit-log",
  },
  {
    id: "background-order-shipment-timeline",
    label: "Order Shipment Timeline Background",
    href: "#background-order-shipment-timeline",
  },
  {
    id: "background-data-source-browser",
    label: "Data Source Browser Background",
    href: "#background-data-source-browser",
  },
]

export const newComponentPageIds = new Set<PlaygroundPage>([
  "catalog-components",
  "icons",
  "tabs",
  "slideout",
  "steps",
  "onboarding-step",
  "timeline",
  "activity-feed",
  "page-header",
  "banner",
  "command-bar",
])

export const tokenPageIds = new Set<PlaygroundPage>([
  "colors",
  "spacing",
  "opacity",
  "radius",
  "themes",
])

export type PlaygroundNavGroup = {
  title: string
  pages: PlaygroundPage[]
  icon: React.ElementType
}
export type PlaygroundNavItem = { id: PlaygroundPage; label: string; href: string }
export type FilteredNavGroup = Omit<PlaygroundNavGroup, "pages"> & {
  pages: PlaygroundNavItem[]
}

export const navGroups: PlaygroundNavGroup[] = [
  {
    title: "Foundation",
    icon: LayersIcon,
    pages: [
      "overview",
      "colors",
      "spacing",
      "opacity",
      "radius",
      "themes",
      "typography",
      "icons",
    ],
  },
  {
    title: "Components",
    icon: ComponentIcon,
    pages: [
      "button",
      "button-group",
      "checkbox",
      "radio-card",
      "divider",
      "menu",
      "pagination",
      "social-button",
      "input",
      "select",
      "textarea",
      "badge",
      "tag",
      "accordion",
      "avatar",
      "catalog-components",
      "tabs",
      "slideout",
      "steps",
      "onboarding-step",
      "timeline",
      "activity-feed",
      "page-header",
      "banner",
      "command-bar",
    ],
  },
  {
    title: "Quality",
    icon: ShieldCheckIcon,
    pages: ["audit"],
  },
  {
    title: "Testing the design system",
    icon: FlaskConicalIcon,
    pages: [
      "missing",
      "background-ai-growth-marketing",
      "background-crm-intelligence",
      "background-mcp-settings",
      "background-model-overview",
      "background-email-compose",
      "background-investor-profile",
      "background-profile-menu",
      "background-refund-simulation",
      "background-dashboard-filter",
      "background-school-assignments",
      "background-audit-log",
      "background-order-shipment-timeline",
      "background-data-source-browser",
    ],
  },
]

export const pageIcons: Record<PlaygroundPage, React.ElementType> = {
  overview: GaugeIcon,
  colors: CircleDotIcon,
  spacing: Grid2X2Icon,
  opacity: SunIcon,
  radius: CircleDotIcon,
  themes: BlocksIcon,
  typography: LayersIcon,
  button: CircleDotIcon,
  "button-group": SlidersHorizontalIcon,
  checkbox: FileCheckIcon,
  "radio-card": CircleDotIcon,
  divider: MinusIcon,
  menu: DatabaseIcon,
  pagination: ActivityIcon,
  "social-button": BlocksIcon,
  input: FileCheckIcon,
  select: SlidersHorizontalIcon,
  textarea: FileCheckIcon,
  badge: BadgeCheckIcon,
  tag: PlusIcon,
  accordion: LayersIcon,
  avatar: CircleDotIcon,
  "catalog-components": ComponentIcon,
  icons: Code2Icon,
  tabs: SlidersHorizontalIcon,
  slideout: LayersIcon,
  steps: ActivityIcon,
  "onboarding-step": FileCheckIcon,
  timeline: ActivityIcon,
  "activity-feed": ActivityIcon,
  "page-header": LayersIcon,
  banner: BadgeCheckIcon,
  "command-bar": CommandIcon,
  audit: ShieldCheckIcon,
  backgrounds: ImageIcon,
  missing: FileCheckIcon,
  "background-ai-growth-marketing": ImageIcon,
  "background-crm-intelligence": ImageIcon,
  "background-mcp-settings": ImageIcon,
  "background-model-overview": ImageIcon,
  "background-email-compose": ImageIcon,
  "background-investor-profile": ImageIcon,
  "background-profile-menu": ImageIcon,
  "background-refund-simulation": ImageIcon,
  "background-dashboard-filter": ImageIcon,
  "background-school-assignments": ImageIcon,
  "background-audit-log": ImageIcon,
  "background-order-shipment-timeline": ImageIcon,
  "background-data-source-browser": ImageIcon,
}

export function getPageFromHash(hash: string): PlaygroundPage {
  const key = hash.replace(/^#/, "")
  return pageAliases[key] || "overview"
}

export function getFilteredNavGroups(query: string): FilteredNavGroup[] {
  const normalizedQuery = query.trim().toLowerCase()

  if (!normalizedQuery) {
    return navGroups.map((group) => ({
      ...group,
      pages: group.pages.map(getNavItem),
    }))
  }

  return navGroups
    .map((group) => ({
      ...group,
      pages: group.pages
        .map(getNavItem)
        .filter((item) =>
          `${item.id} ${item.label}`.toLowerCase().includes(normalizedQuery)
        ),
    }))
    .filter((group) => group.pages.length > 0)
}

export function getNavItem(pageId: PlaygroundPage) {
  return navItems.find((item) => item.id === pageId) || navItems[0]
}

export function NavGroupSection({
  activePage,
  group,
}: {
  activePage: PlaygroundPage
  group: FilteredNavGroup
}) {
  const GroupIcon = group.icon

  return (
    <section className="min-w-0">
      <div className="mb-2 flex items-center justify-between gap-3 px-2">
        <div className="flex min-w-0 items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.08em] text-muted-foreground">
          <GroupIcon className="size-3.5" aria-hidden="true" />
          <span className="truncate">{group.title}</span>
        </div>
        <ChevronRightIcon className="size-3.5 text-muted-foreground" aria-hidden="true" />
      </div>
      <div className="grid gap-1">
        {group.pages.map((item) => {
          const ItemIcon = pageIcons[item.id]
          const isActive = activePage === item.id

          return (
            <a
              key={item.id}
              aria-current={isActive ? "page" : undefined}
              className={
                isActive
                  ? "flex min-w-0 items-center gap-2 rounded-md bg-primary/10 px-2.5 py-2 font-medium text-primary"
                  : "flex min-w-0 items-center gap-2 rounded-md px-2.5 py-2 text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
              }
              href={item.href}
            >
              <ItemIcon className="size-4 shrink-0" aria-hidden="true" />
              <span className="truncate">{item.label}</span>
              {isActive && (
                <ChevronRightIcon
                  className="ms-auto size-4 shrink-0"
                  aria-hidden="true"
                />
              )}
            </a>
          )
        })}
      </div>
    </section>
  )
}
