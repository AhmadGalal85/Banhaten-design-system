import * as React from "react"
import { inertProps } from "@/lib/inert-props"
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
  starterIds,
  type ExampleSource,
} from "./catalog"
import { usePackageManager } from "../package-manager"
import { AppearanceContext, appearanceLink } from "../appearance"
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
  if (route.detail) return <ExampleDetail key={route.detail.id} meta={route.detail} />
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
      <div className="mb-2 flex flex-wrap items-center gap-3">
        <h2 className="text-sm font-semibold">Interactive starters</h2>
        {starterIds.map((id) => {
          const starter = examples.find((example) => example.id === id)!
          return <Button key={id} size="sm" variant="secondary" asChild>
            <a href={exampleHref(starter)}>{starter.title}</a>
          </Button>
        })}
      </div>
      <p className="text-sm text-muted-foreground">Try these in English or Arabic. Other screens are visual references with sample data. Check Code for files and release requirements.</p>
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
      <div aria-hidden="true" className="pointer-events-none" {...inertProps}>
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
      >
        <span className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 border-t border-border bg-background/95 px-3 py-2 text-xs">
          <span className="truncate font-medium">{meta.title}</span>
          <span className="shrink-0 text-muted-foreground">{starterIds.includes(meta.id) ? "Starter" : "Visual reference"}</span>
        </span>
      </a>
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
  const settings = React.useContext(AppearanceContext)
  const starter = starterIds.includes(meta.id)
  const [view, setView] = React.useState<"fit" | "actual" | "phone" | "code">("fit")
  const pair = getPair(meta)

  React.useEffect(() => {
    window.scrollTo({ left: 0, top: 0 })
    setView("fit")
  }, [meta])

  const canvas =
    view === "phone" ? (
      <div className="flex justify-center bg-muted/50">
        <div className="w-full min-w-0 max-w-[360px] border-x border-border">
          <ExampleCanvas meta={meta} responsive />
        </div>
      </div>
    ) : meta.frame === "mobile" ? (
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
        description={`${starter ? "Interactive starter" : "Visual reference"} · ${notes.summary}`}
        actions={
          <div className="flex flex-wrap items-center gap-[var(--bh-space-md-8)]">
            <Button asChild size="sm" variant="outline">
              <a href={appearanceLink(settings, `#example-view/${meta.category}/${meta.id}`)} rel="noreferrer" target="_blank">
                {starter || meta.frame !== "desktop" ? "Full screen" : `Full screen · ${meta.figma.width}px`}
                <OpenInFullIcon aria-hidden="true" />
              </a>
            </Button>
            <Button asChild size="sm" variant="outline">
              <a href={figmaUrl(meta.figma.node)} rel="noreferrer" target="_blank">
                {starter ? "Figma reference" : "Open in Figma"}
                <OpenInNewIcon aria-hidden="true" />
              </a>
            </Button>
          </div>
        }
      />

      {starter && (
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2 text-sm">
          <span dir="auto" className="text-muted-foreground">Demo data only. Change language and direction independently in Customize.</span>
          <Button size="sm" onClick={() => setView("code")}>Use this starter</Button>
        </div>
      )}
      <CardSurface className="w-full overflow-hidden p-0">
        <div className="flex flex-wrap items-center justify-between gap-[var(--bh-space-xl-12,12px)] border-b border-border px-[var(--bh-space-3xl-16,16px)] py-[var(--bh-space-xl-12,12px)]">
          <p dir="auto" className="m-0 min-w-0 text-sm text-muted-foreground">
            {view === "actual" && meta.frame === "desktop"
              ? `Native width ${meta.figma.width}px. Scroll sideways on smaller screens.`
              : notes.components.length
              ? `Built from ${notes.components.join(", ")}.`
              : `${meta.figma.width} × ${meta.figma.height}`}
          </p>
          <TabsRoot
            value={view}
            onValueChange={(next) => {
              if (next === "fit" || next === "actual" || next === "phone" || next === "code") setView(next)
            }}
          >
            <TabsList aria-label={`${meta.title} view`} size="sm" variant="segment">
              <TabsTrigger value="fit">Fit</TabsTrigger>
              {starter && <TabsTrigger value="phone">Phone</TabsTrigger>}
              {meta.frame !== "mobile" && <TabsTrigger value="actual">100%</TabsTrigger>}
              <TabsTrigger value="code">Code</TabsTrigger>
            </TabsList>
          </TabsRoot>
        </div>
        {view === "code" ? (
          <ScreenCode meta={meta} starter={starter} />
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

function ScreenCode({ meta, starter }: { meta: ExampleMeta; starter: boolean }) {
  const { cli, manager } = usePackageManager()
  const [file, setFile] = React.useState<ExampleSource>()
  const [retry, setRetry] = React.useState(0)
  const [failed, setFailed] = React.useState(false)

  React.useEffect(() => {
    let active = true
    setFailed(false)
    loadExampleSource(meta).then(
      (source) => { if (active) setFile(source) },
      () => { if (active) setFailed(true) }
    )
    return () => { active = false }
  }, [meta, retry])

  if (failed) {
    return <div role="alert" className="flex items-center gap-3 p-4">
      Couldn’t load the source.
      <Button onClick={() => setRetry(retry + 1)} size="sm" variant="secondary">Retry</Button>
    </div>
  }
  if (!file) return <div className="h-48 animate-pulse p-4" role="status">Loading source…</div>

  const add = manager.name === "npm" ? "npm install" : manager.name.toLowerCase() + " add"
  const install = [cli + " add " + file.components.join(" "), manager.install]
  if (file.packages.length) install.push(add + " " + file.packages.join(" "))
  const displayed = file.source.replace(/data:image\/\w+;base64,[A-Za-z0-9+/=]+/g, "…embedded image…")
  const download = () => {
    const url = URL.createObjectURL(new Blob([file.source], { type: "text/plain;charset=utf-8" }))
    const link = document.createElement("a")
    link.href = url
    link.download = meta.id + ".tsx"
    link.click()
    window.setTimeout(() => URL.revokeObjectURL(url), 1000)
  }

  return (
    <div className="grid min-w-0">
      <div dir="ltr" className="grid min-w-0 gap-3 border-b border-border p-4 text-sm">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-semibold">{starter ? "Interactive starter" : "Visual reference"} · {file.assetCount} embedded {file.assetCount === 1 ? "image" : "images"}</h3>
          <Button variant="secondary" size="sm" onClick={download}>Download TSX</Button>
        </div>
        {file.unreleased.length ? (
          <p role="note" className="rounded-lg bg-muted p-3">
            <strong>Preview only.</strong> Needs the next release for {file.unreleased.join(", ")}.
            {" "}Components include {file.components.join(", ")}.
            {file.packages.length ? " Also requires " + file.packages.join(", ") + "." : ""}
          </p>
        ) : (
          <>
            <p><a className="underline" href="#installation">Set up Banhaten and load its CSS</a>, then add these components with {manager.name}.</p>
            <CodeBlock compact code={install.join("\n")} language="bash" />
          </>
        )}
        <p className="text-muted-foreground">
          Save as <code className="break-all">{meta.id}.tsx</code> inside <code>src</code> and render the named <code>Screen</code> export.
          {starter && <> For Arabic, use <code>{'<Screen language="ar" />'}</code> and set the layout direction separately.</>}
          {file.assetCount > 0 && " Copy and download include the full image data."}
        </p>
      </div>
      <CodeBlock embedded code={file.source} displayCode={displayed} />
    </div>
  )
}
