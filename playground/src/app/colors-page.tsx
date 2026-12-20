import * as React from "react"
import { Search as SearchIcon } from "@nine-thirty-five/material-symbols-react/rounded/500"

import tokenCatalogJson from "../../../tokens/banhaten.tokens.json"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Popover,
  PopoverBody,
  PopoverContent,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover"
import {
  SegmentedControl,
  SegmentedControlItem,
} from "@/components/ui/segmented-control"
import { cn } from "@/lib/utils"
import { ComponentPageHeader, SectionHeader } from "../playground/shared"
import { AppearanceContext } from "./appearance"
import { pairContrast } from "./color-contrast-audit"
import { copyTextToClipboard } from "./token-pages"
import type { Theme } from "./types"

type Mode = "light" | "dark"
type View = "both" | Mode
type ColorToken = { value: string; alias?: string | null }
type SwatchKind = "fill" | "text" | "border"
type SectionId =
  | "surfaces"
  | "text"
  | "borders"
  | "status"
  | "interactive"
  | "accents"
  | "charts"
  | "other"

const colorModes = (
  tokenCatalogJson as unknown as {
    tokens: { colorMode: Record<Mode, Record<string, ColorToken>> }
  }
).tokens.colorMode
const modes: Mode[] = ["light", "dark"]
const modeLabels: Record<Mode, string> = { light: "Light", dark: "Dark" }
const allPaths = Array.from(
  new Set([...Object.keys(colorModes.light), ...Object.keys(colorModes.dark)])
)

const sections: { id: SectionId; title: string; filter: string; description: string }[] = [
  {
    id: "surfaces",
    title: "Surfaces",
    filter: "Surfaces",
    description: "Page and container backgrounds. Keep them quiet; hierarchy comes from steps, not hue.",
  },
  {
    id: "text",
    title: "Text and icons",
    filter: "Text",
    description: "Content colors, shown on the surface they are meant for.",
  },
  {
    id: "borders",
    title: "Borders",
    filter: "Borders",
    description: "Dividers, outlines, input edges, and the focus line.",
  },
  {
    id: "status",
    title: "Status",
    filter: "Status",
    description: "Brand and feedback families. Each one has fills, borders, and text that work together.",
  },
  {
    id: "interactive",
    title: "Interactive",
    filter: "Interactive",
    description: "Control colors per state. Read each row from rest to hover, pressed, and disabled.",
  },
  {
    id: "accents",
    title: "Accents",
    filter: "Accents",
    description: "Decorative hues for tags, avatars, and categories. Never use them for status.",
  },
  {
    id: "charts",
    title: "Charts",
    filter: "Charts",
    description: "Series colors in the order charts assign them.",
  },
  {
    id: "other",
    title: "Other",
    filter: "Other",
    description: "Tokens that do not belong to a role above.",
  },
]

const statusFamilies = [
  { id: "brand", label: "Brand", note: "Primary actions, selection, and links." },
  { id: "success", label: "Success", note: "Completed work and positive results." },
  { id: "warning", label: "Warning", note: "Needs attention but nothing is broken." },
  { id: "danger", label: "Danger", note: "Errors and destructive actions." },
  { id: "info", label: "Info", note: "Neutral news and hints." },
  { id: "neutral", label: "Neutral", note: "Counts, tags, and quiet labels." },
] as const
const statusFamilyIds = new Set<string>(statusFamilies.map((family) => family.id))
const contentFamilyAlias: Record<string, string> = { information: "info" }
const stepOrder = ["subtle", "soft", "medium", "default", "bold", "strong"]

const stateOrder = [
  "default",
  "hover",
  "pressed",
  "active",
  "disabled",
  "content",
  "header",
]

const accentColumns = [
  { group: "Fill", label: "Subtle", path: (hue: string) => `bg/accent/${hue}/subtle` },
  { group: "Fill", label: "Soft", path: (hue: string) => `bg/accent/${hue}/soft` },
  { group: "Fill", label: "Default", path: (hue: string) => `bg/accent/${hue}/default` },
  { group: "Fill", label: "Bold", path: (hue: string) => `bg/accent/${hue}/bold` },
  { group: "Border", label: "Subtle", path: (hue: string) => `border/accent/${hue}/subtle` },
  { group: "Border", label: "Strong", path: (hue: string) => `border/accent/${hue}/strong` },
  { group: "Text", label: "Default", path: (hue: string) => `content/accent/${hue}/default` },
  { group: "Text", label: "Strong", path: (hue: string) => `content/accent/${hue}/strong` },
] as const
const accentGroups = ["Fill", "Border", "Text"] as const

/** Content and border tokens that are meant for a surface other than bg/default. */
const pairedSurface: Record<string, string> = {
  "content/inverse": "bg/inverse",
  "content/on-color": "bg/danger/default",
  "content/on-light": "bg/warning/default",
  "content/on-brand": "bg/brand/default",
  "content/on-neutral": "bg/neutral/default",
  "border/inverse": "bg/inverse",
  "border/inverse-subtle": "bg/inverse",
}

function sectionOf(path: string): SectionId {
  const parts = path.split("/")
  const [root, family] = parts

  if (parts.includes("accent")) return "accents"
  if (root === "chart") return "charts"
  if (root === "interactive") return "interactive"
  if (root === "alpha") return "surfaces"
  if (parts.length > 2 && family && statusFamilyIds.has(contentFamilyAlias[family] ?? family)) {
    return "status"
  }
  if (parts.length === 2) {
    if (root === "bg") return "surfaces"
    if (root === "content") return "text"
    if (root === "border") return "borders"
  }
  return "other"
}

function kindOf(path: string): SwatchKind {
  if (path.startsWith("content/")) return "text"
  if (path.startsWith("border/")) return "border"
  return "fill"
}

function toCssVar(path: string) {
  return `--bh-${path.replace(/\//g, "-").replace(/\s+/g, "-")}`
}

/**
 * The color for one mode, read live through the mode-specific alias variable
 * (so brand themes apply) with the catalog value as the fallback.
 */
function modeColor(path: string, mode: Mode) {
  const token = colorModes[mode][path]
  if (!token) return undefined
  return token.alias ? `var(${toCssVar(token.alias)}, ${token.value})` : token.value
}

function surfaceFor(path: string, mode: Mode) {
  return modeColor(pairedSurface[path] ?? "bg/default", mode) ?? "transparent"
}

function tokenMatches(path: string, query: string) {
  if (!query) return true
  const haystack = [
    path,
    toCssVar(path),
    ...modes.flatMap((mode) => [colorModes[mode][path]?.value, colorModes[mode][path]?.alias]),
  ]
    .filter(Boolean)
    .join(" ")
    .toLowerCase()
  return haystack.includes(query)
}

function sortBy<T>(items: T[], order: string[], key: (item: T) => string) {
  const rank = (value: string) => {
    const index = order.indexOf(value)
    return index === -1 ? order.length : index
  }
  return [...items].sort((a, b) => rank(key(a)) - rank(key(b)))
}

function lastSegment(path: string) {
  return path.split("/").at(-1) ?? path
}

/** Reads a CSS color expression back as #RRGGBB, plus an opacity when it has one. */
function resolveColor(expression: string | undefined) {
  if (!expression || typeof document === "undefined") return "-"
  const probe = document.createElement("span")
  probe.style.color = expression
  probe.style.display = "none"
  document.body.append(probe)
  const computed = getComputedStyle(probe).color
  probe.remove()

  const channels = computed.match(/[\d.]+/g)?.map(Number)
  if (!channels || channels.length < 3) return computed
  const [red, green, blue, alpha = 1] = channels
  const hex = `#${[red, green, blue]
    .map((channel) => Math.round(channel).toString(16).padStart(2, "0"))
    .join("")
    .toUpperCase()}`
  return alpha < 1 ? `${hex} at ${Math.round(alpha * 100)}%` : hex
}

/* -------------------------------------------------------------------------- */
/* Mode canvases                                                               */
/* -------------------------------------------------------------------------- */

const ViewContext = React.createContext<View>("both")
const CanvasModeContext = React.createContext<Mode>("light")

/**
 * A panel painted with one mode's page color, text, and borders, so every
 * swatch inside it is seen on the surface it will really sit on.
 */
function ModeCanvas({
  children,
  className,
  mode,
}: {
  children: React.ReactNode
  className?: string
  mode: Mode
}) {
  return (
    <CanvasModeContext.Provider value={mode}>
      <div
        data-color-canvas={mode}
        className={cn("@container min-w-0 rounded-xl p-4 sm:p-5", className)}
        style={
          {
            background: modeColor("bg/default", mode),
            color: modeColor("content/default", mode),
            boxShadow: `inset 0 0 0 1px ${modeColor("border/default", mode)}`,
            "--canvas-muted": modeColor("content/subtle", mode),
            "--canvas-line": modeColor("border/subtle", mode),
            "--canvas-strong-line": modeColor("border/strong", mode),
          } as React.CSSProperties
        }
      >
        <p className="mb-4 flex items-center gap-2 text-xs font-medium text-[var(--canvas-muted)]">
          <span
            aria-hidden="true"
            className="size-2.5 rounded-full shadow-[inset_0_0_0_1px_var(--canvas-strong-line)]"
            style={{ background: modeColor("bg/default", mode) }}
          />
          {modeLabels[mode]}
        </p>
        {children}
      </div>
    </CanvasModeContext.Provider>
  )
}

/** Renders the same content once per visible mode, side by side when there is room. */
function ModePair({
  children,
  stack = false,
}: {
  children: (mode: Mode) => React.ReactNode
  /** Always one canvas per row, for content that needs the full width. */
  stack?: boolean
}) {
  const view = React.useContext(ViewContext)
  const shown = view === "both" ? modes : [view]

  return (
    <div
      className={cn(
        "grid grid-cols-[minmax(0,1fr)] gap-3",
        shown.length === 2 && !stack && "@[44rem]/page:grid-cols-2"
      )}
    >
      {shown.map((mode) => (
        <ModeCanvas key={mode} mode={mode}>
          {children(mode)}
        </ModeCanvas>
      ))}
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/* Swatches                                                                    */
/* -------------------------------------------------------------------------- */

function Swatch({
  className,
  mode,
  path,
  sample = "Aa",
}: {
  className?: string
  mode: Mode
  path: string
  sample?: string
}) {
  const kind = kindOf(path)
  const color = modeColor(path, mode)
  const surface = surfaceFor(path, mode)
  const frame = cn(
    "relative flex w-full overflow-hidden rounded-lg",
    "shadow-[inset_0_0_0_1px_var(--canvas-line)] transition-shadow",
    "group-hover/swatch:shadow-[inset_0_0_0_1px_var(--canvas-strong-line)]",
    className
  )

  if (!color) {
    return (
      <span aria-hidden="true" className={cn(frame, "items-center justify-center text-xs text-[var(--canvas-muted)]")}>
        -
      </span>
    )
  }

  if (kind === "text") {
    return (
      <span
        aria-hidden="true"
        className={cn(frame, "items-center justify-center text-xl font-semibold leading-none")}
        style={{ background: surface, color }}
      >
        {sample}
      </span>
    )
  }

  if (kind === "border") {
    return (
      <span aria-hidden="true" className={frame} style={{ background: surface }}>
        <span
          className="absolute inset-x-[18%] inset-y-[24%] rounded-md"
          style={{ boxShadow: `inset 0 0 0 1px ${color}` }}
        />
      </span>
    )
  }

  // Fills sit on the mode's page color so alpha tokens show as they render.
  return (
    <span
      aria-hidden="true"
      className={frame}
      style={{ background: `linear-gradient(${color}, ${color}), ${surface}` }}
    />
  )
}

/* -------------------------------------------------------------------------- */
/* Details popover                                                             */
/* -------------------------------------------------------------------------- */

function controlPair(path: string) {
  if (/^interactive\/brand\/(default|hover|pressed)$/.test(path)) return { text: "content/on-brand", label: "Save", page: "button" }
  if (/^interactive\/danger\/(default|hover|pressed)$/.test(path)) return { text: "content/on-color", label: "Delete", page: "button" }
  if (/^interactive\/danger\/soft-(default|hover|pressed)$/.test(path)) return { text: "content/danger/default", label: "Delete", page: "button" }
  if (/^interactive\/ghost\/(default|hover|pressed)$/.test(path)) return { text: "content/brand/default", label: "Details", page: "button" }
  if (/^interactive\/input\/(default|soft)$/.test(path)) return { text: "content/muted", label: "Your name", page: "input" }
}

function TokenDetails({ path }: { path: string }) {
  const { brandTheme } = React.useContext(AppearanceContext)
  const pair = controlPair(path)
  const cssVar = toCssVar(path)
  const kind = kindOf(path)
  const utility = `${kind === "fill" ? "bg" : kind}-[var(${cssVar})]`
  const [resolved, setResolved] = React.useState<Record<Mode, string>>({ light: "", dark: "" })
  const [copied, setCopied] = React.useState<"pair" | "token" | null>(null)

  React.useEffect(() => {
    setResolved({
      light: resolveColor(modeColor(path, "light")),
      dark: resolveColor(modeColor(path, "dark")),
    })
  }, [path, brandTheme])

  async function handleCopy(kind: "pair" | "token") {
    const value = `var(${cssVar})`
    await copyTextToClipboard(kind === "pair" && pair
      ? `background-color: ${value};\ncolor: var(${toCssVar(pair.text)});`
      : value)
    setCopied(kind)
    window.setTimeout(() => setCopied(null), 1500)
  }

  return (
    <>
      <PopoverHeader>
        <PopoverTitle className="break-all">{path}</PopoverTitle>
      </PopoverHeader>
      <PopoverBody className="grid min-w-0 gap-3 overflow-y-auto" dir="ltr">
        <div className="grid grid-cols-2 gap-2">
          {modes.map((mode) => (
            <div
              key={mode}
              className="grid gap-2 rounded-lg p-2"
              style={{
                background: modeColor("bg/default", mode),
                boxShadow: `inset 0 0 0 1px ${modeColor("border/default", mode)}`,
                color: modeColor("content/default", mode),
                ["--canvas-line" as string]: modeColor("border/subtle", mode),
                ["--canvas-strong-line" as string]: modeColor("border/strong", mode),
                ["--canvas-muted" as string]: modeColor("content/subtle", mode),
              }}
            >
              {pair ? (
                <div className="grid gap-2">
                  <span className="grid h-10 place-items-center rounded-md text-sm font-medium"
                    style={{ background: modeColor(path, mode), color: modeColor(pair.text, mode) }}>
                    {pair.label}
                  </span>
                  <span className="text-xs font-semibold tabular-nums">{pairContrast(pair.text, path, brandTheme, mode).toFixed(2)}∶1</span>
                </div>
              ) : <Swatch className="h-12" mode={mode} path={path} />}
              <div className="min-w-0 text-xs">
                <p className="text-[var(--canvas-muted)]">{modeLabels[mode]}</p>
                <p className="font-medium tabular-nums">{resolved[mode] || "-"}</p>
                {colorModes[mode][path]?.alias && (
                  <p className="whitespace-normal break-all text-[var(--canvas-muted)]" title={colorModes[mode][path]?.alias ?? undefined}>
                    {colorModes[mode][path]?.alias}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
        <div className="grid gap-2 border-t border-border pt-3">
          <div className="flex min-w-0 items-center gap-2">
            <code className="min-w-0 flex-1 whitespace-normal break-all text-xs" title={`var(${cssVar})`}>
              var({cssVar})
            </code>
            <Button
              aria-label={`Copy var(${cssVar})`}
              size="sm"
              variant="secondary"
              onClick={() => handleCopy("token")}
            >
              {copied === "token" ? "Copied" : "Copy"}
            </Button>
          </div>
          <code className="whitespace-normal break-all text-xs text-muted-foreground" title={utility}>
            {utility}
          </code>
        </div>
        {pair && (
          <div className="grid gap-2 border-t border-border pt-3 text-xs">
            <p>Pair with <code className="break-all">{pair.text}</code> on <code>bg/default</code>. Aim for 4.5∶1 or more for normal text.</p>
            <div className="flex flex-wrap items-center gap-3">
              <Button size="sm" onClick={() => handleCopy("pair")}>{copied === "pair" ? "Copied" : "Copy pair"}</Button>
              <a className="underline" href={`#${pair.page}`}>React</a>
              <a className="underline" target="_blank" rel="noreferrer"
                href={`https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt?node-id=${pair.page === "button" ? "138-2753" : "465-7061"}`}>Figma ↗</a>
            </div>
          </div>
        )}
      </PopoverBody>
    </>
  )
}

function TokenTile({
  className,
  dimmed = false,
  label,
  path,
  sample,
  style,
  swatchClassName = "h-16",
}: {
  className?: string
  dimmed?: boolean
  label?: string
  path: string
  sample?: string
  style?: React.CSSProperties
  swatchClassName?: string
}) {
  const mode = React.useContext(CanvasModeContext)
  const name = label ?? lastSegment(path)

  return (
    <Popover className={cn("flex w-full min-w-0", className)} style={style}>
      <PopoverTrigger
        aria-label={`${path} ${mode} details`}
        className={cn(
          "group/swatch grid w-full min-w-0 justify-stretch gap-1.5 p-0 text-start",
          dimmed && "opacity-25"
        )}
        title={path}
      >
        <Swatch className={swatchClassName} mode={mode} path={path} sample={sample} />
        {name && <span className="truncate text-xs font-medium">{name}</span>}
      </PopoverTrigger>
      <PopoverContent align="start" size="md">
        <TokenDetails path={path} />
      </PopoverContent>
    </Popover>
  )
}

/* -------------------------------------------------------------------------- */
/* Sections                                                                    */
/* -------------------------------------------------------------------------- */

function ColorSection({
  children,
  section,
}: {
  children: React.ReactNode
  section: (typeof sections)[number]
}) {
  return (
    <section id={`colors-${section.id}`} className="scroll-mt-20 border-b border-border py-10 last:border-b-0">
      <SectionHeader title={section.title} description={section.description} />
      <div className="mt-6">{children}</div>
    </section>
  )
}

function TileGrid({ paths, query }: { paths: string[]; query: string }) {
  const visible = paths.filter((path) => tokenMatches(path, query))

  return (
    <ModePair>
      {() => (
        <div className="grid grid-cols-[repeat(auto-fill,minmax(6.5rem,1fr))] gap-x-3 gap-y-4">
          {visible.map((path) => (
            <TokenTile
              key={path}
              label={path.split("/").slice(1).join("/").replace(/^alpha-/, "")}
              path={path}
            />
          ))}
        </div>
      )}
    </ModePair>
  )
}

function StatusSample({ family, mode }: { family: (typeof statusFamilies)[number]; mode: Mode }) {
  const contentRoot = family.id === "info" ? "information" : family.id
  const border = modeColor(`border/${family.id}/subtle`, mode)
  const strong = modeColor(`content/${contentRoot}/strong`, mode)
  const text = modeColor(`content/${contentRoot}/default`, mode) ?? modeColor("content/default", mode)
  const solid = modeColor(`bg/${family.id}/default`, mode)
  const onSolidToken =
    family.id === "brand"
      ? "content/on-brand"
      : family.id === "neutral"
        ? "content/on-neutral"
        : family.id === "warning"
          ? "content/on-light"
          : "content/on-color"
  const onSolid = modeColor(onSolidToken, mode)

  // The family's colors used together: a soft note and a solid label.
  return (
    <div aria-hidden="true" className="flex flex-wrap items-center gap-2">
      <span
        className="flex min-w-0 flex-1 items-center gap-2 rounded-lg px-3 py-2 text-sm"
        style={{
          background: modeColor(`bg/${family.id}/subtle`, mode),
          boxShadow: border ? `inset 0 0 0 1px ${border}` : undefined,
        }}
      >
        <span className="size-2 shrink-0 rounded-full" style={{ background: solid }} />
        <span className="truncate font-semibold" style={{ color: strong ?? text }}>
          {family.label}
        </span>
        <span className="hidden truncate @sm:inline" style={{ color: text }}>
          {family.note}
        </span>
      </span>
      <span
        className="rounded-md px-2 py-1 text-xs font-semibold"
        style={{ background: solid, color: onSolid }}
      >
        {family.label}
      </span>
    </div>
  )
}

function StatusFamily({
  family,
  paths,
  query,
}: {
  family: (typeof statusFamilies)[number]
  paths: string[]
  query: string
}) {
  const byRoot = (root: string) =>
    sortBy(
      paths.filter((path) => path.startsWith(`${root}/`)),
      stepOrder,
      lastSegment
    )
  const rows = [
    { label: "Fill", paths: byRoot("bg") },
    { label: "Border", paths: byRoot("border") },
    { label: "Text", paths: byRoot("content") },
  ].filter((row) => row.paths.length > 0)
  // Only the steps this family has, one column each, so rows line up.
  const steps = stepOrder.filter((step) => paths.some((path) => lastSegment(path) === step))

  return (
    <article className="grid gap-3">
      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <h3 className="text-base font-semibold">{family.label}</h3>
        <p dir="auto" className="text-sm text-muted-foreground">{family.note}</p>
      </div>
      <ModePair>
        {(mode) => (
          <div className="grid gap-4">
            <StatusSample family={family} mode={mode} />
            {rows.map((row) => (
              <div key={row.label} className="grid gap-2">
                <p className="text-xs font-medium text-[var(--canvas-muted)]">{row.label}</p>
                <div
                  className="grid gap-2"
                  style={{ gridTemplateColumns: `repeat(${Math.max(steps.length, 1)}, minmax(0, 1fr))` }}
                >
                  {row.paths.map((path) => {
                    const step = steps.indexOf(lastSegment(path))
                    return (
                      <TokenTile
                        key={path}
                        dimmed={!tokenMatches(path, query)}
                        path={path}
                        style={step === -1 ? undefined : { gridColumnStart: step + 1 }}
                        swatchClassName="h-11"
                      />
                    )
                  })}
                </div>
              </div>
            ))}
          </div>
        )}
      </ModePair>
    </article>
  )
}

function interactiveRows(paths: string[]) {
  const rows = new Map<string, { label: string; paths: { path: string; state: string }[] }>()

  for (const path of paths) {
    const [, family = "", leaf = ""] = path.split("/")
    let row = family
    let state = leaf
    const prefix =
      (family === "danger" || family === "input") && leaf.startsWith("soft")
        ? "soft"
        : family === "switch" && (leaf.startsWith("handle") || leaf.startsWith("active"))
          ? leaf.split("-")[0]
          : undefined

    if (prefix) {
      row = `${family} ${prefix === "active" ? "on" : prefix}`
      state = leaf === prefix ? "default" : leaf.slice(prefix.length + 1)
    }

    const entry = rows.get(row) ?? { label: row, paths: [] }
    entry.paths.push({ path, state })
    rows.set(row, entry)
  }

  return Array.from(rows.values()).map((row) => ({
    ...row,
    paths: sortBy(row.paths, stateOrder, (item) => item.state),
  }))
}

function InteractiveRows({ paths, query }: { paths: string[]; query: string }) {
  const rows = interactiveRows(paths).filter((row) =>
    row.paths.some((item) => tokenMatches(item.path, query))
  )
  const columns = Math.max(...rows.map((row) => row.paths.length), 1)

  return (
    <ModePair>
      {() => (
        <div className="grid divide-y divide-[var(--canvas-line)]">
          {rows.map((row) => (
            <div
              key={row.label}
              className="grid gap-2 py-3 first:pt-0 last:pb-0 @md:grid-cols-[6.5rem_minmax(0,1fr)] @md:items-center"
            >
              <p className="text-sm font-semibold capitalize">{row.label}</p>
              <div
                className="grid gap-2"
                style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}
              >
                {row.paths.map((item) => (
                  <TokenTile
                    key={item.path}
                    dimmed={!tokenMatches(item.path, query)}
                    label={item.state}
                    path={item.path}
                    swatchClassName="h-10"
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </ModePair>
  )
}

function AccentMatrix({ paths, query }: { paths: string[]; query: string }) {
  const present = new Set(paths)
  const hues = Array.from(
    new Set(paths.map((path) => path.split("/")[2]).filter((hue): hue is string => Boolean(hue)))
  ).filter((hue) =>
    accentColumns.some((column) => present.has(column.path(hue)) && tokenMatches(column.path(hue), query))
  )
  const template = "grid-cols-[4.5rem_repeat(8,minmax(0,1fr))]"
  const startsGroup = (index: number) =>
    index === 0 || accentColumns[index - 1]?.group !== accentColumns[index]?.group

  return (
    <ModePair stack>
      {() => (
        <div className="overflow-x-auto">
          <div className="grid min-w-[30rem] gap-y-2" role="table" aria-label="Accent colors">
            <div className={cn("grid gap-x-1.5 text-xs text-[var(--canvas-muted)]", template)} role="row">
              <span role="columnheader">Hue</span>
              {accentGroups.map((group) => (
                <span
                  key={group}
                  className={cn("font-medium", group === "Fill" ? "col-span-4" : "col-span-2", "ps-1")}
                  role="columnheader"
                >
                  {group}
                </span>
              ))}
            </div>
            <div className={cn("grid gap-x-1.5 text-xs text-[var(--canvas-muted)]", template)} aria-hidden="true">
              <span />
              {accentColumns.map((column, index) => (
                <span key={`${column.group}-${column.label}`} className={cn("truncate ps-1", startsGroup(index) && "ms-1")}>
                  {column.label}
                </span>
              ))}
            </div>
            {hues.map((hue) => (
              <div key={hue} className={cn("grid items-center gap-x-1.5", template)} role="row">
                <span className="truncate text-sm font-medium capitalize" role="rowheader">
                  {hue}
                </span>
                {accentColumns.map((column, index) => {
                  const path = column.path(hue)
                  return (
                    <span key={path} className={cn("min-w-0", startsGroup(index) && "ms-1")} role="cell">
                      {present.has(path) ? (
                        <TokenTile
                          dimmed={!tokenMatches(path, query)}
                          label=""
                          path={path}
                          swatchClassName="h-9"
                        />
                      ) : (
                        <span className="block text-center text-xs text-[var(--canvas-muted)]">-</span>
                      )}
                    </span>
                  )
                })}
              </div>
            ))}
          </div>
        </div>
      )}
    </ModePair>
  )
}

function ChartStrip({ paths, query }: { paths: string[]; query: string }) {
  const categorical = sortBy(
    paths.filter((path) => path.startsWith("chart/categorical/")),
    Array.from({ length: 20 }, (_, index) => String(index + 1)),
    lastSegment
  )
  const rest = paths.filter((path) => !categorical.includes(path))

  return (
    <ModePair>
      {() => (
        <div className="grid gap-5">
          <div className="grid grid-cols-4 gap-2 @lg:grid-cols-8">
            {categorical.map((path) => (
              <TokenTile
                key={path}
                dimmed={!tokenMatches(path, query)}
                label={lastSegment(path)}
                path={path}
                swatchClassName="h-20"
              />
            ))}
          </div>
          <div className="grid grid-cols-2 gap-2 @lg:grid-cols-4">
            {rest.map((path) => (
              <TokenTile
                key={path}
                dimmed={!tokenMatches(path, query)}
                label={path.split("/").slice(1).join("/")}
                path={path}
                swatchClassName="h-10"
              />
            ))}
          </div>
        </div>
      )}
    </ModePair>
  )
}

/* -------------------------------------------------------------------------- */
/* Page                                                                        */
/* -------------------------------------------------------------------------- */

export function ColorsPage({ activeMode }: { activeMode: Theme; tokens?: Record<string, string> }) {
  const [rawQuery, setRawQuery] = React.useState("")
  const [role, setRole] = React.useState<SectionId | "all">("all")
  const [view, setView] = React.useState<View>("both")
  const query = rawQuery.trim().toLowerCase()

  const pathsBySection = React.useMemo(() => {
    const grouped = new Map<SectionId, string[]>()
    for (const path of allPaths) {
      const id = sectionOf(path)
      grouped.set(id, [...(grouped.get(id) ?? []), path])
    }
    return grouped
  }, [])

  const visibleSections = sections.filter((section) => {
    const paths = pathsBySection.get(section.id) ?? []
    if (paths.length === 0) return false
    if (role !== "all" && role !== section.id) return false
    return paths.some((path) => tokenMatches(path, query))
  })
  const matchCount = visibleSections.reduce(
    (count, section) =>
      count + (pathsBySection.get(section.id) ?? []).filter((path) => tokenMatches(path, query)).length,
    0
  )
  const filterSections = sections.filter((section) => (pathsBySection.get(section.id) ?? []).length > 0)

  function renderSection(id: SectionId) {
    const paths = pathsBySection.get(id) ?? []

    switch (id) {
      case "status":
        return (
          <div className="grid gap-8">
            {statusFamilies.map((family) => {
              const familyPaths = paths.filter((path) => {
                const segment = path.split("/")[1] ?? ""
                return (contentFamilyAlias[segment] ?? segment) === family.id
              })
              if (!familyPaths.some((path) => tokenMatches(path, query))) return null
              return <StatusFamily key={family.id} family={family} paths={familyPaths} query={query} />
            })}
          </div>
        )
      case "interactive":
        return <InteractiveRows paths={paths} query={query} />
      case "accents":
        return <AccentMatrix paths={paths} query={query} />
      case "charts":
        return <ChartStrip paths={paths} query={query} />
      default:
        return <TileGrid paths={paths} query={query} />
    }
  }

  return (
    <section id="colors" className="@container/page pb-8">
      <ComponentPageHeader
        title="Colors"
        description="Semantic colors grouped by the job they do, each shown on a real light and dark page."
      />

      <div className="grid grid-cols-[minmax(0,1fr)] gap-3 rounded-lg border border-border bg-card p-4">
        <div className="flex flex-wrap items-center gap-3">
          <Input
            aria-label="Search tokens"
            className="min-w-[min(100%,18rem)] flex-1 w-full"
            controlClassName="text-sm"
            hasHelperText={false}
            hasInformationIcon={false}
            hasLabel={false}
            leadingIcon={<SearchIcon className="size-4" aria-hidden="true" />}
            placeholder="Search by name, value, alias, or CSS variable"
            size="sm"
            state={rawQuery ? "filled" : "default"}
            type="search"
            value={rawQuery}
            onChange={(event) => setRawQuery(event.currentTarget.value)}
          />
          <p aria-live="polite" className="text-xs text-muted-foreground">
            {matchCount} of {allPaths.length} tokens
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="min-w-0 max-w-full overflow-x-auto">
            <SegmentedControl
              aria-label="Color role"
              density="compact"
              value={role}
              onValueChange={(value) => value && setRole(value as SectionId | "all")}
            >
              <SegmentedControlItem value="all">All</SegmentedControlItem>
              {filterSections.map((section) => (
                <SegmentedControlItem key={section.id} value={section.id}>
                  {section.filter}
                </SegmentedControlItem>
              ))}
            </SegmentedControl>
          </div>
          <SegmentedControl
            aria-label="Modes shown"
            density="compact"
            value={view}
            onValueChange={(value) => value && setView(value as View)}
          >
            <SegmentedControlItem value="both">Light and dark</SegmentedControlItem>
            <SegmentedControlItem value="light">Light</SegmentedControlItem>
            <SegmentedControlItem value="dark">Dark</SegmentedControlItem>
          </SegmentedControl>
        </div>
        <p dir="auto" className="text-xs text-muted-foreground">
          You are in {activeMode === "dark" ? "dark" : "light"} mode. Click any swatch for its light and dark values.
        </p>
      </div>

      <ViewContext.Provider value={view}>
        {visibleSections.length === 0 ? (
          <p className="py-12 text-center text-sm text-muted-foreground">
            No colors match “{rawQuery.trim()}”.
          </p>
        ) : (
          visibleSections.map((section) => (
            <ColorSection key={section.id} section={section}>
              {renderSection(section.id)}
            </ColorSection>
          ))
        )}
      </ViewContext.Provider>
    </section>
  )
}
