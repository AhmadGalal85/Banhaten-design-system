import * as React from "react"
import {
  ArrowBack as ArrowBackIcon,
  OpenInFull as OpenInFullIcon,
  OpenInNew as OpenInNewIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"

import { Button } from "@/components/ui/button"
import { CardSurface } from "@/components/ui/card"
import { TabsList, TabsRoot, TabsTrigger } from "@/components/ui/tabs"

import { CodeBlock } from "../../pages/shared/docs"
import { ComponentPageHeader } from "../../playground/shared"
import {
  examples,
  getExample,
  getPair,
  loadExampleScreen,
  loadExampleSource,
} from "./catalog"
import { exampleCategories, figmaUrl, previewSize } from "./categories"
import { ExampleCanvas, nativeWidth, ScaledFrame, WhenVisible } from "./example-frame"
import type { ExampleCategoryId, ExampleMeta } from "./types"

type Filter = "all" | ExampleCategoryId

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
  return filter === "all" ? "#examples" : `#examples-${filter}`
}

export function exampleHref(meta: ExampleMeta) {
  return `#examples-${meta.category}-${meta.id}`
}

/** #examples, #examples-<filter>, or #examples-<category>-<id> for one screen. */
function parseRoute(hash: string): { filter: Filter; detail?: ExampleMeta } {
  const key = hash.replace(/^#/, "")
  if (!key.startsWith("examples-")) return { filter: "all" }
  const rest = key.slice("examples-".length)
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

/** The Examples page: every screen side by side, filtered from the top. */
export function ExamplesPage() {
  const route = parseRoute(useHash())
  if (route.detail) return <ExampleDetail meta={route.detail} />
  return <ExamplesGallery filter={route.filter} />
}

const gap = 20
const tilePadding = 24

/** Narrowest column per view: phones sit four across, cards and the mixed
 * view three across, desktop screens two across on a laptop-width page. */
function minColumnWidth(filter: Filter) {
  if (filter === "mobile") return 240
  if (filter === "all" || filter === "elements") return 340
  return 480
}

function columnCount(width: number, filter: Filter) {
  return Math.max(1, Math.floor((width + gap) / (minColumnWidth(filter) + gap)))
}

/** Tile height before the screen loads, from the Figma or card size. */
function tileLayout(meta: ExampleMeta, columnWidth: number) {
  const size = previewSize(meta)
  if (meta.frame === "desktop") {
    return { height: (columnWidth * size.height) / size.width, innerWidth: columnWidth }
  }
  const room = columnWidth - tilePadding * 2
  if (meta.frame === "mobile") {
    const width = Math.min(room, 300)
    return { height: (width * size.height) / size.width + tilePadding * 2, innerWidth: width }
  }
  const width = Math.min(room, size.width)
  return { height: (width * size.height) / size.width + tilePadding * 2, innerWidth: width }
}

/** "All" deals the categories out in turn, so every screenful mixes
 * dashboards, phones, cards and the rest instead of one kind at a time. */
const mixedExamples: ExampleMeta[] = (() => {
  const queues = exampleCategories.map((category) =>
    examples.filter((item) => item.category === category.id)
  )
  const mixed: ExampleMeta[] = []
  while (queues.some((queue) => queue.length)) {
    for (const queue of queues) {
      const next = queue.shift()
      if (next) mixed.push(next)
    }
  }
  return mixed
})()

function ExamplesGallery({ filter }: { filter: Filter }) {
  const gridRef = React.useRef<HTMLDivElement>(null)
  const [gridWidth, setGridWidth] = React.useState(0)

  React.useLayoutEffect(() => {
    const node = gridRef.current
    if (!node) return
    const measure = () => setGridWidth(node.clientWidth)
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  const items = filter === "all" ? mixedExamples : examples.filter((item) => item.category === filter)
  const columns = columnCount(gridWidth, filter)
  const columnWidth = gridWidth ? (gridWidth - gap * (columns - 1)) / columns : 0

  // Masonry: each tile goes to the shortest column, so reading order stays
  // roughly left to right, top to bottom.
  const stacks = React.useMemo(() => {
    const result = Array.from({ length: columns }, () => ({ height: 0, items: [] as ExampleMeta[] }))
    if (!columnWidth) return result
    for (const item of items) {
      const target = result.reduce((low, stack) => (stack.height < low.height ? stack : low))
      target.items.push(item)
      target.height += tileLayout(item, columnWidth).height + gap
    }
    return result
  }, [columnWidth, columns, items])

  return (
    <div data-examples-page="gallery">
      <h1 className="sr-only">Examples</h1>
      <div className="sticky top-14 z-10 -mx-1 mb-[var(--bh-space-4xl-20)] bg-background px-1 py-[var(--bh-space-xl-12)]">
        <TabsRoot
          className="min-w-0 max-w-full"
          value={filter}
          onValueChange={(next) => {
            const href = filterHref(next as Filter)
            if (window.location.hash !== href) window.location.hash = href
          }}
        >
          {/* Wraps onto a second line on narrow screens instead of scrolling. */}
          <TabsList
            aria-label="Show examples"
            className="h-auto max-w-full flex-wrap"
            size="sm"
            variant="pill"
          >
            <TabsTrigger value="all">All</TabsTrigger>
            {exampleCategories.map((category) => (
              <TabsTrigger key={category.id} value={category.id}>
                {category.label}
              </TabsTrigger>
            ))}
          </TabsList>
        </TabsRoot>
      </div>

      <div
        ref={gridRef}
        className="flex items-start"
        data-examples-grid={filter}
        style={{ gap }}
      >
        {stacks.map((stack, index) => (
          <div key={index} className="flex min-w-0 flex-1 flex-col" style={{ gap }}>
            {stack.items.map((meta) => (
              <ExampleTile key={meta.id} columnWidth={columnWidth} meta={meta} />
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

function ExampleTile({ meta, columnWidth }: { meta: ExampleMeta; columnWidth: number }) {
  const layout = tileLayout(meta, columnWidth)
  const size = previewSize(meta)

  return (
    // The link is laid over the preview instead of wrapping it: screens contain
    // their own links, and a link inside a link is invalid HTML.
    <div
      className="relative overflow-hidden rounded-[var(--bh-radius-2xl-12)] border border-border bg-[var(--bh-bg-subtle)] transition-shadow has-[a:hover]:shadow-[var(--elevation-03)] has-[a:focus-visible]:outline-solid has-[a:focus-visible]:outline-[length:var(--bh-border-width-default)] has-[a:focus-visible]:outline-offset-2 has-[a:focus-visible]:outline-[color:var(--bh-border-focus)]"
      data-example-thumb={meta.id}
    >
      <div aria-hidden="true" className="pointer-events-none" inert>
        <WhenVisible minHeight={layout.height}>
          {meta.frame === "desktop" ? (
            <ScaledFrame width={size.width}>
              <ExampleCanvas meta={meta} />
            </ScaledFrame>
          ) : (
            <div className="flex justify-center" style={{ padding: tilePadding }}>
              <div
                className={
                  meta.frame === "mobile"
                    ? "overflow-hidden rounded-[28px] border border-border shadow-[var(--elevation-02)]"
                    : undefined
                }
                style={{ width: layout.innerWidth }}
              >
                <ScaledFrame width={size.width}>
                  {meta.frame === "mobile" ? <ExampleCanvas meta={meta} /> : <ExampleCanvas bare meta={meta} />}
                </ScaledFrame>
              </div>
            </div>
          )}
        </WhenVisible>
      </div>
      <a
        aria-label={meta.title}
        className="absolute inset-0 z-[1] outline-none"
        href={exampleHref(meta)}
        title={meta.title}
      />
    </div>
  )
}

/** Notes the screen file adds about itself (summary, components). */
function useScreenNotes(meta: ExampleMeta) {
  const [notes, setNotes] = React.useState<Pick<ExampleMeta, "summary" | "components">>({
    components: meta.components,
    summary: meta.summary,
  })

  React.useEffect(() => {
    let live = true
    loadExampleScreen(meta)?.then((module) => {
      if (!live || !module.meta) return
      setNotes({
        components: module.meta.components ?? meta.components,
        summary: module.meta.summary ?? meta.summary,
      })
    })
    return () => {
      live = false
    }
  }, [meta])

  return notes
}

function ExampleDetail({ meta }: { meta: ExampleMeta }) {
  const notes = useScreenNotes(meta)
  const [view, setView] = React.useState<"fit" | "actual" | "code">("fit")
  const [source, setSource] = React.useState("")
  const pair = getPair(meta)

  React.useEffect(() => {
    window.scrollTo({ left: 0, top: 0 })
    setView("fit")
  }, [meta])

  React.useEffect(() => {
    if (view !== "code" || source) return
    loadExampleSource(meta)?.then(setSource)
  }, [meta, source, view])

  React.useEffect(() => setSource(""), [meta])

  const canvas =
    meta.frame === "mobile" ? (
      <div className="flex justify-center bg-[var(--bh-bg-subtle)] p-[var(--bh-space-6xl-32,32px)]">
        <div className="overflow-hidden rounded-[44px] border border-border shadow-[var(--elevation-04)]">
          <ExampleCanvas meta={meta} />
        </div>
      </div>
    ) : (
      <ScaledFrame fit={view === "fit"} width={nativeWidth(meta)}>
        <ExampleCanvas meta={meta} />
      </ScaledFrame>
    )

  return (
    <div data-example-detail={meta.id}>
      <div className="mb-[var(--bh-space-3xl-16,16px)]">
        <Button asChild size="sm" variant="ghost">
          <a href={filterHref(meta.category)}>
            <ArrowBackIcon aria-hidden="true" className="rtl:-scale-x-100" />
            Examples
          </a>
        </Button>
      </div>
      <ComponentPageHeader
        title={meta.title}
        description={notes.summary || undefined}
        actions={
          <div className="flex flex-wrap items-center gap-[var(--bh-space-md-8)]">
            <Button asChild size="sm" variant="outline">
              <a href={`#example-view/${meta.category}/${meta.id}`} rel="noreferrer" target="_blank">
                Full screen
                <OpenInFullIcon aria-hidden="true" />
              </a>
            </Button>
            <Button asChild size="sm" variant="outline">
              <a href={figmaUrl(meta.figma.node)} rel="noreferrer" target="_blank">
                Open in Figma
                <OpenInNewIcon aria-hidden="true" />
              </a>
            </Button>
          </div>
        }
      />

      <CardSurface className="w-full overflow-hidden p-0">
        <div className="flex flex-wrap items-center justify-between gap-[var(--bh-space-xl-12,12px)] border-b border-border px-[var(--bh-space-3xl-16,16px)] py-[var(--bh-space-xl-12,12px)]">
          <p className="m-0 min-w-0 text-sm text-muted-foreground">
            {notes.components.length
              ? `Built from ${notes.components.join(", ")}.`
              : `${meta.figma.width} × ${meta.figma.height}`}
          </p>
          <TabsRoot
            value={view}
            onValueChange={(next) => {
              if (next === "fit" || next === "actual" || next === "code") setView(next)
            }}
          >
            <TabsList aria-label={`${meta.title} view`} size="sm" variant="segment">
              <TabsTrigger value="fit">Fit</TabsTrigger>
              {meta.frame !== "mobile" && <TabsTrigger value="actual">100%</TabsTrigger>}
              <TabsTrigger value="code">Code</TabsTrigger>
            </TabsList>
          </TabsRoot>
        </div>
        {view === "code" ? (
          source ? (
            <CodeBlock embedded code={source} />
          ) : (
            <div className="h-64 animate-pulse bg-[var(--bh-bg-subtle)]" role="status" />
          )
        ) : (
          canvas
        )}
      </CardSurface>

      {pair && (
        <p className="mt-[var(--bh-space-3xl-16,16px)] text-sm text-muted-foreground">
          {meta.kind === "original" ? "Newer variation: " : "Kept original: "}
          <a className="font-medium text-foreground underline" href={exampleHref(pair)}>
            {pair.title}
          </a>
        </p>
      )}
    </div>
  )
}
