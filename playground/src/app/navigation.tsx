import * as React from "react"
import {
  backgroundPageAliases,
  backgroundTestingNavItems,
  backgroundTestingPageIds,
  type BackgroundTestingPageId,
} from "./backgrounds/registry"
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

export type StaticPlaygroundPage =
  | "overview"
  | "component-matrix"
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

export type PlaygroundPage = StaticPlaygroundPage | BackgroundTestingPageId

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
  "component-matrix": "component-matrix",
  componentmatrix: "component-matrix",
  comparison: "component-matrix",
  coverage: "component-matrix",
  roadmap: "component-matrix",
  matrix: "component-matrix",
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
  ...backgroundPageAliases,
}

export type PlaygroundNavItem = { id: PlaygroundPage; label: string; href: string }

export const navItems: PlaygroundNavItem[] = [
  { id: "overview", label: "Overview", href: "#overview" },
  { id: "component-matrix", label: "Component Matrix", href: "#component-matrix" },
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
  ...backgroundTestingNavItems,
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
export type FilteredNavGroup = Omit<PlaygroundNavGroup, "pages"> & {
  pages: PlaygroundNavItem[]
}

export const navGroups: PlaygroundNavGroup[] = [
  {
    title: "Foundation",
    icon: LayersIcon,
    pages: [
      "overview",
      "component-matrix",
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
    pages: [...backgroundTestingPageIds],
  },
]

const backgroundPageIcons = backgroundTestingNavItems.reduce(
  (icons, item) => ({
    ...icons,
    [item.id]: item.id === "missing" ? FileCheckIcon : ImageIcon,
  }),
  {} as Record<BackgroundTestingPageId, React.ElementType>
)

export const pageIcons: Record<PlaygroundPage, React.ElementType> = {
  overview: GaugeIcon,
  "component-matrix": DatabaseIcon,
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
  ...backgroundPageIcons,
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
