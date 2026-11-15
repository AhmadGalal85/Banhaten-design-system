// The app shell imports this module, so it reads the generated nav catalog
// (id, title, href, aliases). Full scenario metadata stays with the lazy
// background pages through catalog.ts and registry.ts.
import { backgroundNavTuple } from "./nav-catalog.generated"

export const backgroundTestManifest = backgroundNavTuple

export type BackgroundTestId = (typeof backgroundNavTuple)[number]["id"]
type Assert<Condition extends true> = Condition
type _BackgroundTestIdsRemainLiteral = Assert<
  string extends BackgroundTestId ? false : true
>
export type BackgroundPageId = `background-${BackgroundTestId}`
export type BackgroundTestingPageId = "missing" | BackgroundPageId

export type BackgroundPageNavItem = {
  id: BackgroundPageId
  label: string
  href: string
  backgroundId: BackgroundTestId
}

export type BackgroundTestingNavItem =
  | { id: "missing"; label: string; href: string }
  | BackgroundPageNavItem

export function getBackgroundPageId<T extends BackgroundTestId>(
  backgroundId: T
): `background-${T}` {
  return `background-${backgroundId}`
}

function getNumberedBackgroundLabel(test: (typeof backgroundTestManifest)[number], index: number) {
  return `${index + 1}. ${test.title}`
}

export const backgroundPageItems = backgroundTestManifest.map((test, index) => ({
  id: getBackgroundPageId(test.id),
  label: getNumberedBackgroundLabel(test, index),
  href: test.href,
  backgroundId: test.id,
})) satisfies BackgroundPageNavItem[]

export const backgroundTestingNavItems = [
  { id: "missing", label: "Missing", href: "#missing" },
  ...backgroundPageItems,
] satisfies BackgroundTestingNavItem[]

export const backgroundTestingPageIds = backgroundTestingNavItems.map(
  (item) => item.id
)

const backgroundIdsByPageId = new Map(
  backgroundPageItems.map((item) => [item.id, item.backgroundId])
)

const backgroundPageIdSet = new Set(backgroundPageItems.map((item) => item.id))

export function isBackgroundPageId(pageId: string): pageId is BackgroundPageId {
  return backgroundPageIdSet.has(pageId as BackgroundPageId)
}

export function getBackgroundIdFromPageId(pageId: BackgroundPageId) {
  return backgroundIdsByPageId.get(pageId) || pageId.replace(/^background-/, "")
}

function getBackgroundAliases(test: (typeof backgroundTestManifest)[number]) {
  const authoredAliases =
    "aliases" in test && Array.isArray(test.aliases)
      ? test.aliases.filter((alias): alias is string => typeof alias === "string")
      : []

  return [
    getBackgroundPageId(test.id),
    `${test.id}-background`,
    `${test.id.replace(/-/g, "")}background`,
    ...authoredAliases,
  ]
}

export const backgroundPageAliases = Object.fromEntries(
  backgroundTestManifest.flatMap((test) =>
    getBackgroundAliases(test).map((alias) => [
      alias,
      getBackgroundPageId(test.id),
    ])
  )
) as Record<string, BackgroundPageId>
