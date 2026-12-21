import * as React from "react"
import { normalizeSearch, searchTerms } from "../../../src/cli/search-terms.js"

import {
  getStaticPageDefinition,
  newComponentPageDefinitions,
  staticPageDefinitions,
  staticPageGroupDefinitions,
  tokenPageDefinitions,
  type StaticPlaygroundPage,
  type StaticPageLayout,
} from "./page-definitions"
import type { BrandTheme, RadiusMode } from "./types"

export type { StaticPlaygroundPage } from "./page-definitions"
export type PlaygroundPage = StaticPlaygroundPage

export const brandThemes: { id: BrandTheme; label: string; swatch: string }[] = [
  { id: "blue", label: "Blue", swatch: "#2B6BED" },
  { id: "gray", label: "Gray", swatch: "#1A1A1A" },
  { id: "brown", label: "Brown", swatch: "#AC4C03" },
  { id: "orange", label: "Orange", swatch: "#F97316" },
  { id: "green", label: "Green", swatch: "#07712C" },
  { id: "purple", label: "Purple", swatch: "#6D28D9" },
  { id: "teal", label: "Teal", swatch: "#0E7490" },
  { id: "yellow", label: "Yellow", swatch: "#F7C407" },
  { id: "pink", label: "Pink", swatch: "#D10A60" },
  { id: "olive", label: "Olive", swatch: "#4E6503" },
]

export const arabicBrandNames: Record<BrandTheme, string> = {
  blue: "أزرق", gray: "رمادي", brown: "بني", orange: "برتقالي", green: "أخضر",
  purple: "بنفسجي", teal: "فيروزي", yellow: "أصفر", pink: "وردي", olive: "زيتوني",
}

export const radiusModes: { id: RadiusMode; label: string }[] = [
  { id: "default", label: "Default" },
  { id: "rounded", label: "Rounded" },
  { id: "sharp", label: "Sharp" },
]

// A page's own id always wins over another page's alias: Slideout lists
// "sheet" so searches find it, but #sheet still opens the deprecated Sheet page.
const staticPageAliases = Object.fromEntries([
  ...staticPageDefinitions.flatMap((definition) =>
    ("aliases" in definition ? definition.aliases : []).map((alias) => [alias, definition.id])
  ),
  ...staticPageDefinitions.map((definition) => [definition.id, definition.id]),
]) as Record<string, StaticPlaygroundPage>

export const pageAliases: Record<string, PlaygroundPage> = {
  ...staticPageAliases,
} satisfies Record<string, PlaygroundPage>

export type PlaygroundNavItem = { id: PlaygroundPage; label: string; href: string }

const staticNavItems = staticPageDefinitions.map((definition) => ({
  href: definition.href,
  id: definition.id,
  label: definition.label,
})) satisfies PlaygroundNavItem[]

export const navItems = [...staticNavItems] satisfies PlaygroundNavItem[]

const navSearch = new Map(staticPageDefinitions.map((page) => [
  page.id,
  normalizeSearch([page.id, page.label, searchTerms(page.id), ...("aliases" in page ? page.aliases : [])].join(" ")),
]))

const navItemsById = new Map(navItems.map((item) => [item.id, item]))

export const newComponentPageIds = new Set<PlaygroundPage>(
  newComponentPageDefinitions.map((definition) => definition.id)
)

export const tokenPageIds = new Set<PlaygroundPage>(
  tokenPageDefinitions.map((definition) => definition.id)
)

export type PlaygroundNavGroup = {
  title: string
  pages: PlaygroundPage[]
  icon: React.ElementType
  /** Maintainer tools, hidden unless internal pages are turned on. */
  internal?: boolean
}
export type FilteredNavGroup = Omit<PlaygroundNavGroup, "pages"> & {
  pages: PlaygroundNavItem[]
}

const staticNavGroups = staticPageGroupDefinitions.map((group) => {
  const definitions = staticPageDefinitions.filter(
    (definition) => "group" in definition && definition.group === group.id
  )
  const ordered =
    "sortByLabel" in group && group.sortByLabel
      ? [...definitions].sort((left, right) =>
          left.label.localeCompare(right.label, "en")
        )
      : definitions

  return {
    title: group.title,
    icon: group.icon,
    internal: "internal" in group && group.internal,
    pages: ordered.map((definition) => definition.id),
  }
}) satisfies PlaygroundNavGroup[]

export const navGroups = [...staticNavGroups] satisfies PlaygroundNavGroup[]

const internalPageIds = new Set<PlaygroundPage>(
  navGroups.filter((group) => group.internal).flatMap((group) => group.pages)
)

export function isInternalPage(page: PlaygroundPage) {
  return internalPageIds.has(page)
}

/** The groups a reader sees: public groups, plus internal ones when enabled. */
export function getVisibleNavGroups(showInternal: boolean) {
  return navGroups.filter((group) => showInternal || !group.internal)
}

const staticPageIcons = Object.fromEntries(
  staticPageDefinitions.map((definition) => [definition.id, definition.icon])
) as unknown as Record<StaticPlaygroundPage, React.ElementType>

export const pageIcons = {
  ...staticPageIcons,
} satisfies Record<PlaygroundPage, React.ElementType>

export function getPageFromHash(hash: string): PlaygroundPage {
  const key = hash.replace(/^#/, "")
  const directPage = pageAliases[key]
  if (directPage) return directPage

  const sectionOwner = Object.keys(pageAliases)
    .sort((left, right) => right.length - left.length)
    .find((alias) => key.startsWith(`${alias}-`))

  return sectionOwner ? pageAliases[sectionOwner] : "overview"
}

export const primaryNavigation = [
  { id: "overview", label: "Docs", href: "#overview" },
  getNavItem("components"),
  getNavItem("blocks"),
]

export function primarySection(page: PlaygroundPage) {
  const group = getStaticPageDefinition(page).group
  if (group === "Top navigation") return page
  return group === "Foundation" || group === "Internal" ? "overview" : "components"
}

export function isFullCanvasPage(page: PlaygroundPage) {
  const layout = getStaticPageLayout(page)

  return Boolean(layout?.fullCanvas)
}

export function isWideContentPage(page: PlaygroundPage) {
  const layout = getStaticPageLayout(page)

  return isFullCanvasPage(page) || Boolean(layout?.wideContent)
}

export function shouldShowDocsToc(page: PlaygroundPage) {
  return (
    !isFullCanvasPage(page) &&
    getStaticPageLayout(page)?.docsToc !== false
  )
}

export function getMainContentClassName(page: PlaygroundPage) {
  const mainPadding = getStaticPageLayout(page)?.mainPadding || "default"

  if (mainPadding === "none") return "min-w-0 p-0"
  if (mainPadding === "inline-none") return "min-w-0 px-0 py-8 lg:py-10"

  return "min-w-0 px-4 py-8 md:px-8 lg:px-10 lg:py-10"
}

export function getFilteredNavGroups(
  query: string,
  { showInternal = false }: { showInternal?: boolean } = {}
): FilteredNavGroup[] {
  const normalizedQuery = normalizeSearch(query)
  const groups = getVisibleNavGroups(showInternal)

  if (!normalizedQuery) {
    return groups.map((group) => ({
      ...group,
      pages: group.pages.map(getNavItem),
    }))
  }

  return groups
    .map((group) => ({
      ...group,
      pages: group.pages
        .map(getNavItem)
        .filter((item) =>
          navSearch.get(item.id)?.includes(normalizedQuery)
        ),
    }))
    .filter((group) => group.pages.length > 0)
}

export function getNavItem(pageId: PlaygroundPage) {
  return navItemsById.get(pageId) || navItems[0]
}

function getStaticDefinition(page: PlaygroundPage) {
  return staticPageDefinitions.find((definition) => definition.id === page)
}

function getStaticPageLayout(page: PlaygroundPage): StaticPageLayout | undefined {
  const definition = getStaticDefinition(page)

  return definition && "layout" in definition ? definition.layout : undefined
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
      <div className="grid">
        {group.pages.map((item) => {
          const isActive = activePage === item.id

          return (
            <a
              key={item.id}
              aria-current={isActive ? "page" : undefined}
              className={
                isActive
                  ? "block min-w-0 rounded-md bg-accent px-2 py-1.5 font-medium text-foreground outline-none focus-visible:outline-solid focus-visible:outline-[length:var(--bh-border-width-default)] focus-visible:outline-offset-[calc(var(--bh-border-width-default)*-1)] focus-visible:outline-[color:var(--bh-border-focus)] focus-visible:shadow-[var(--elevation-component-focus-ring)]"
                  : "block min-w-0 rounded-md px-2 py-1.5 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground outline-none focus-visible:outline-solid focus-visible:outline-[length:var(--bh-border-width-default)] focus-visible:outline-offset-[calc(var(--bh-border-width-default)*-1)] focus-visible:outline-[color:var(--bh-border-focus)] focus-visible:shadow-[var(--elevation-component-focus-ring)]"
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
