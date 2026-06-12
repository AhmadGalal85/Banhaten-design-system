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
  PaletteIcon,
  PlusIcon,
  ShieldCheckIcon,
  SlidersHorizontalIcon,
  SunIcon,
  TablePropertiesIcon,
  TriangleAlertIcon,
  UploadIcon,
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
  | "theme-test"
  | "theme-lab"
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
  | "slider"
  | "progress-slider"
  | "textarea"
  | "badge"
  | "tag"
  | "accordion"
  | "avatar"
  | "breadcrumbs"
  | "file-upload"
  | "table"
  | "icons"
  | "tabs"
  | "slideout"
  | "steps"
  | "onboarding-step"
  | "timeline"
  | "activity-feed"
  | "alert"
  | "page-header"
  | "banner"
  | "command-bar"
  | "audit"
  | "backgrounds"

export type PlaygroundPage = StaticPlaygroundPage | BackgroundTestingPageId

export const brandThemes: { id: BrandTheme; label: string; swatch: string }[] = [
  { id: "blue", label: "Blue", swatch: "#3276FF" },
  { id: "gray", label: "Gray", swatch: "#1A1A1A" },
  { id: "brown", label: "Brown", swatch: "#CD6103" },
  { id: "orange", label: "Orange", swatch: "#F97316" },
  { id: "green", label: "Green", swatch: "#047857" },
  { id: "purple", label: "Purple", swatch: "#6D28D9" },
  { id: "teal", label: "Teal", swatch: "#0F766E" },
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
  "theme-test": "theme-test",
  themetest: "theme-test",
  examples: "theme-test",
  "theme-lab": "theme-lab",
  themelab: "theme-lab",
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
  slider: "slider",
  range: "slider",
  "range-slider": "slider",
  rangeslider: "slider",
  "progress-slider": "progress-slider",
  progressslider: "progress-slider",
  progress: "progress-slider",
  textarea: "textarea",
  "text-area": "textarea",
  form: "textarea",
  badge: "badge",
  tag: "tag",
  tags: "tag",
  accordion: "accordion",
  avatar: "avatar",
  catalog: "breadcrumbs",
  "catalog-components": "breadcrumbs",
  catalogcomponents: "breadcrumbs",
  breadcrumbs: "breadcrumbs",
  breadcrumb: "breadcrumbs",
  "file-upload": "file-upload",
  fileupload: "file-upload",
  upload: "file-upload",
  table: "table",
  tables: "table",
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
  alert: "alert",
  alerts: "alert",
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
  { id: "theme-test", label: "Theme Test", href: "#theme-test" },
  { id: "theme-lab", label: "Theme Lab", href: "#theme-lab" },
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
  { id: "slider", label: "Slider", href: "#slider" },
  { id: "progress-slider", label: "Progress Slider", href: "#progress-slider" },
  { id: "textarea", label: "Textarea", href: "#textarea" },
  { id: "badge", label: "Badge", href: "#badge" },
  { id: "tag", label: "Tag", href: "#tag" },
  { id: "accordion", label: "Accordion", href: "#accordion" },
  { id: "avatar", label: "Avatar", href: "#avatar" },
  { id: "breadcrumbs", label: "Breadcrumbs", href: "#breadcrumbs" },
  { id: "file-upload", label: "File Upload", href: "#file-upload" },
  { id: "table", label: "Table", href: "#table" },
  { id: "icons", label: "Icons", href: "#icons" },
  { id: "tabs", label: "Tabs", href: "#tabs" },
  { id: "slideout", label: "Slideout", href: "#slideout" },
  { id: "steps", label: "Steps", href: "#steps" },
  { id: "onboarding-step", label: "Onboarding Step", href: "#onboarding-step" },
  { id: "timeline", label: "Timeline", href: "#timeline" },
  { id: "activity-feed", label: "Activity Feed", href: "#activity-feed" },
  { id: "alert", label: "Alert", href: "#alert" },
  { id: "page-header", label: "Page Header", href: "#page-header" },
  { id: "banner", label: "Banner", href: "#banner" },
  { id: "command-bar", label: "Command Bar", href: "#command-bar" },
  { id: "audit", label: "Audit", href: "#audit" },
  { id: "backgrounds", label: "Background Tests", href: "#backgrounds" },
  ...backgroundTestingNavItems,
]

export const newComponentPageIds = new Set<PlaygroundPage>([
  "breadcrumbs",
  "file-upload",
  "icons",
  "tabs",
  "table",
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
      "theme-test",
      "theme-lab",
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
      "slider",
      "progress-slider",
      "textarea",
      "badge",
      "tag",
      "accordion",
      "avatar",
      "breadcrumbs",
      "file-upload",
      "table",
      "tabs",
      "slideout",
      "steps",
      "onboarding-step",
      "timeline",
      "activity-feed",
      "alert",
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
  "theme-test": PaletteIcon,
  "theme-lab": FlaskConicalIcon,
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
  slider: SlidersHorizontalIcon,
  "progress-slider": SlidersHorizontalIcon,
  textarea: FileCheckIcon,
  badge: BadgeCheckIcon,
  tag: PlusIcon,
  accordion: LayersIcon,
  avatar: CircleDotIcon,
  breadcrumbs: LayersIcon,
  "file-upload": UploadIcon,
  table: TablePropertiesIcon,
  icons: Code2Icon,
  tabs: SlidersHorizontalIcon,
  slideout: LayersIcon,
  steps: ActivityIcon,
  "onboarding-step": FileCheckIcon,
  timeline: ActivityIcon,
  "activity-feed": ActivityIcon,
  alert: TriangleAlertIcon,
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
  return (
    <section className="min-w-0">
      <div className="mb-2 px-2">
        <p className="truncate text-sm font-medium text-foreground">
          {group.title}
        </p>
      </div>
      <div className="grid gap-0.5">
        {group.pages.map((item) => {
          const isActive = activePage === item.id

          return (
            <a
              key={item.id}
              aria-current={isActive ? "page" : undefined}
              className={
                isActive
                  ? "block min-w-0 rounded-md bg-accent px-2 py-1.5 font-medium text-foreground"
                  : "block min-w-0 rounded-md px-2 py-1.5 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
              }
              href={item.href}
            >
              <span className="block truncate">{item.label}</span>
            </a>
          )
        })}
      </div>
    </section>
  )
}
