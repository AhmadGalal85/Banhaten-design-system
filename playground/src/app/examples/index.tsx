import * as React from "react"

import { TabsContent, TabsList, TabsRoot, TabsTrigger } from "@/components/ui/tabs"

import { ComponentPageHeader } from "../../playground/shared"
import { AppearanceContext } from "../appearance"
import { BlockPreview, webMinWidth, type Device } from "./block-preview"
import { examples, getExample, starterIds } from "./catalog"
import { exampleCategories } from "./categories"
import type { ExampleCategoryId, ExampleMeta } from "./types"

type Filter = "all" | "starters" | ExampleCategoryId

/** Old per-category links and friendly words still land on the right filter. */
const filterAliases: Record<string, Filter> = {
  agents: "ai",
  cards: "elements",
  onboarding: "forms",
  overview: "all",
  records: "details",
  reports: "dashboards",
  "sign-in": "forms",
  tables: "dashboards",
  widgets: "elements",
}

function filterHref(filter: Filter) {
  return filter === "all" ? "#blocks" : `#blocks-${filter}`
}

/** #blocks, #blocks-<filter>, or #blocks-<category>-<id> for one screen. */
function parseRoute(hash: string): { filter: Filter; detail?: ExampleMeta } {
  const rest = hash.replace(/^#(?:blocks|examples)-/, "")
  if (rest === "starters") return { filter: rest }
  if (rest in filterAliases) return { filter: filterAliases[rest] }

  for (const category of exampleCategories) {
    if (rest === category.id) return { filter: category.id }
    if (rest.startsWith(`${category.id}-`)) {
      const detail = getExample(category.id, rest.slice(category.id.length + 1))
      return detail ? { detail, filter: category.id } : { filter: category.id }
    }
  }
  return { filter: "all" }
}

function useHash() {
  return React.useSyncExternalStore(
    (onChange) => {
      window.addEventListener("hashchange", onChange)
      return () => window.removeEventListener("hashchange", onChange)
    },
    () => window.location.hash
  )
}

// Use the space the gallery actually has, including when the window is resized.
function useDefaultDevice(ref: React.RefObject<HTMLDivElement | null>) {
  const [device, setDevice] = React.useState<Device>("web")
  React.useLayoutEffect(() => {
    const node = ref.current
    if (!node) return
    const measure = () => {
      const width = node.clientWidth
      setDevice(width < 640 ? "mobile" : width < webMinWidth ? "tablet" : "web")
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(node)
    return () => observer.disconnect()
  }, [ref])
  return device
}

/** "All" deals the categories out in turn, so every screenful mixes
 * dashboards, phones, cards and the rest instead of one kind at a time.
 * Feature the pharmacy tracker here and keep the older sheet under Mobile. */
const mixedExamples: ExampleMeta[] = (() => {
  const queues = exampleCategories.map((category) =>
    examples.filter((item) => item.category === category.id && item.id !== "order-tracking-mobile")
  )
  const mixed: ExampleMeta[] = []
  while (queues.some((queue) => queue.length)) {
    for (const queue of queues) {
      // Show the empty and filled states together before switching categories.
      const paired = queue[0]?.id === "credits-settings-empty" && queue[1]?.id === "credits-settings"
      mixed.push(...queue.splice(0, paired ? 2 : 1))
    }
  }
  return mixed
})()

export function ExamplesPage() {
  const { filter, detail } = parseRoute(useHash())
  const gallery = React.useRef<HTMLDivElement>(null)
  const device = useDefaultDevice(gallery)
  const { direction } = React.useContext(AppearanceContext)
  const items = filter === "all" ? mixedExamples : examples.filter((item) =>
    filter === "starters" ? starterIds.includes(item.id) : item.category === filter
  )
  const tabs = React.useRef<HTMLDivElement>(null)

  React.useLayoutEffect(() => {
    const list = tabs.current
    if (!list) return
    // Resizing can push the active category out of the horizontal tab strip.
    const observer = new ResizeObserver(() => {
      list.querySelector('[aria-selected="true"]')?.scrollIntoView({
        inline: "nearest", block: "nearest", behavior: "instant",
      })
    })
    observer.observe(list)
    return () => observer.disconnect()
  }, [filter, direction])

  React.useLayoutEffect(() => {
    // Older links and docs links focus the block in its usual place in the feed.
    const target = detail && document.getElementById(`block-preview-${detail.id}`)
    if (!target || !gallery.current) {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" })
      return
    }

    // Screens above the target can change height when their modules load.
    // Keep the link aligned until the user moves or focuses another control.
    const align = () => target.scrollIntoView({ block: "start", behavior: "instant" })
    target.focus({ preventScroll: true })
    align()
    let position = window.scrollY
    const observer = new ResizeObserver(() => {
      if (document.activeElement !== target || window.scrollY !== position) {
        observer.disconnect()
        return
      }
      align()
      position = window.scrollY
    })
    observer.observe(gallery.current)
    return () => observer.disconnect()
  }, [filter, detail])

  return (
    <div ref={gallery} className="mx-auto max-w-[1442px]" data-examples-page="gallery">
      <ComponentPageHeader title="Blocks" />
      <TabsRoot
        dir={direction}
        value={filter}
        onValueChange={(next) => { window.location.hash = filterHref(next as Filter) }}
      >
        <div className="sticky top-14 z-10 bg-background">
          <TabsList ref={tabs} aria-label="Block categories" dir={direction}>
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="starters">Starters</TabsTrigger>
            {exampleCategories.map((category) => (
              <TabsTrigger key={category.id} value={category.id}>
                {category.label}
              </TabsTrigger>
            ))}
          </TabsList>
        </div>
        <TabsContent value={filter} className="grid min-w-0 gap-8 pt-6 md:gap-12" data-examples-grid={filter}>
          {items.map((meta) => (
            <BlockPreview key={meta.id} meta={meta} defaultDevice={device} />
          ))}
        </TabsContent>
      </TabsRoot>
    </div>
  )
}
