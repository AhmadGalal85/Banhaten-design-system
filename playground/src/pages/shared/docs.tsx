import * as React from "react"
import {
  Check as CheckIcon,
  ContentCopy as ContentCopyIcon,
  KeyboardArrowDown as KeyboardArrowDownIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"

import { Button } from "@/components/ui/button"
import {
  TabsContent,
  TabsList,
  TabsRoot,
  TabsTrigger,
} from "@/components/ui/tabs"

import { splitTokenLines, tokenizeCode, type CodeTokenKind } from "./highlight-code"

export type ApiTableRow = {
  defaultValue: string
  description: string
  name: string
  type: string
}

export type DocsAnchorNavItem = {
  href: string
  label: string
}

export type DocsDataTableColumn<Row> = {
  cellClassName?: string
  header: string
  id: string
  render: (row: Row) => React.ReactNode
}

/** The section order every component page follows; see component-docs-pattern.md. */
export const componentDocsChecklist = [
  "Preview",
  "Installation",
  "Examples",
  "API Reference",
  "Accessibility",
] as const

/**
 * The section bar under a page title (Preview, Installation, Examples...).
 * It is the design system's underline Tabs, never hand-styled links, so it
 * looks and behaves like the Tabs component the page documents. Each tab jumps
 * to its section, and the tab for the section in view stays selected while
 * the page scrolls. Guarded by src/test/docs-anchor-nav.test.tsx.
 */
export function DocsAnchorNav({
  ariaLabel = "Page sections",
  dir,
  items,
}: {
  ariaLabel?: string
  dir?: "ltr" | "rtl"
  items: DocsAnchorNavItem[]
}) {
  const ids = React.useMemo(
    () => items.map((item) => item.href.replace(/^#/, "")),
    [items]
  )
  const [activeId, selectSection] = useActiveSectionId(ids)

  if (items.length === 0) return null

  return (
    <TabsRoot
      activationMode="manual"
      className="mb-10 min-w-0"
      data-docs-anchor-nav
      dir={dir}
      value={activeId ?? ids[0]}
    >
      <TabsList aria-label={ariaLabel} dir={dir} size="md" variant="underline">
        {items.map((item, index) => {
          const id = ids[index]
          return (
            <TabsTrigger
              // The tab controls its section, not a Radix panel.
              aria-controls={id}
              key={item.href}
              value={id}
              onClick={() => {
                selectSection(id)
                if (window.location.hash === item.href) {
                  document.getElementById(id)?.scrollIntoView({ block: "start" })
                } else {
                  window.location.hash = item.href
                }
              }}
            >
              {item.label}
            </TabsTrigger>
          )
        })}
      </TabsList>
    </TabsRoot>
  )
}

/**
 * The last section whose top has scrolled past the top third of the viewport.
 * `select` pins a clicked section until the page has scrolled to it, so the
 * underline does not pass through the sections in between.
 */
function useActiveSectionId(ids: string[]) {
  const [activeId, setActiveId] = React.useState<string | undefined>()
  const pinnedRef = React.useRef<string | undefined>(undefined)
  const releaseRef = React.useRef<number | undefined>(undefined)

  const select = React.useCallback((id: string) => {
    pinnedRef.current = id
    setActiveId(id)
    window.clearTimeout(releaseRef.current)
    // Fallback: the hash route can wait a second before the smooth scroll
    // starts, and the user may scroll elsewhere meanwhile.
    releaseRef.current = window.setTimeout(() => {
      pinnedRef.current = undefined
    }, 3000)
  }, [])

  React.useEffect(() => {
    if (ids.length === 0) return
    let timer: number | undefined

    function update() {
      timer = undefined
      const line = window.innerHeight / 3
      let current = ids[0]
      for (const id of ids) {
        const target = document.getElementById(id)
        if (!target) continue
        if (target.getBoundingClientRect().top <= line) current = id
        else break
      }
      if (pinnedRef.current) {
        const page = document.scrollingElement
        const atBottom =
          !!page && page.scrollTop + page.clientHeight >= page.scrollHeight - 2
        // Keep the clicked tab until its section arrives (or the page can
        // scroll no further).
        if (current !== pinnedRef.current && !atBottom) return
        pinnedRef.current = undefined
        window.clearTimeout(releaseRef.current)
        if (atBottom) return
      }
      setActiveId(current)
    }

    function schedule() {
      if (timer !== undefined) return
      // A hidden pane never fires animation frames; a timeout still runs.
      timer = window.setTimeout(update, 50)
    }

    update()
    // Capture scrolls from the docs scroll container as well as the window.
    window.addEventListener("scroll", schedule, { capture: true, passive: true })
    window.addEventListener("resize", schedule)
    return () => {
      window.removeEventListener("scroll", schedule, { capture: true })
      window.removeEventListener("resize", schedule)
      if (timer !== undefined) window.clearTimeout(timer)
      window.clearTimeout(releaseRef.current)
    }
  }, [ids])

  return [activeId, select] as const
}

/** A docs section: a title and its content. No description, by design. */
export function DocsSection({
  children,
  id,
  title,
}: {
  children: React.ReactNode
  id: string
  title: string
}) {
  return (
    <section id={id} className="border-b border-border py-8 first:pt-0">
      <h2 className="text-lg font-semibold tracking-normal">{title}</h2>
      <div className="mt-4 min-w-0">{children}</div>
    </section>
  )
}

/**
 * Reference material most readers skip: closed by default, one line tall,
 * open with a click. Opening a link to its id expands it.
 */
export function DocsDisclosure({
  children,
  flush = false,
  id,
  summary,
}: {
  children: React.ReactNode
  /** No padding around the content, for an embedded code block. */
  flush?: boolean
  id?: string
  summary: string
}) {
  const detailsRef = React.useRef<HTMLDetailsElement | null>(null)

  React.useEffect(() => {
    if (!id) return
    const openIfTargeted = () => {
      if (window.location.hash === `#${id}` && detailsRef.current) {
        detailsRef.current.open = true
        detailsRef.current.scrollIntoView({ block: "start" })
      }
    }
    openIfTargeted()
    window.addEventListener("hashchange", openIfTargeted)
    return () => window.removeEventListener("hashchange", openIfTargeted)
  }, [id])

  return (
    <details
      className="group min-w-0 rounded-lg border border-border bg-background"
      id={id}
      ref={detailsRef}
    >
      <summary className="flex cursor-pointer list-none items-center justify-between gap-3 rounded-lg px-4 py-3 text-sm font-medium outline-none focus-visible:outline-solid focus-visible:outline-[length:var(--bh-border-width-default)] focus-visible:outline-offset-[calc(var(--bh-border-width-default)*-1)] focus-visible:outline-[color:var(--bh-border-focus)] focus-visible:shadow-[var(--elevation-component-focus-ring)] [&::-webkit-details-marker]:hidden">
        {summary}
        <KeyboardArrowDownIcon
          aria-hidden="true"
          className="size-4 shrink-0 text-muted-foreground transition-transform group-open:rotate-180"
        />
      </summary>
      <div
        className={`min-w-0 border-t border-border ${
          flush ? "overflow-hidden rounded-b-[inherit]" : "p-4"
        }`}
      >
        {children}
      </div>
    </details>
  )
}

/** Code longer than this many lines starts collapsed behind "View code". */
const collapsedCodeLines = 5

/**
 * One example: a heading, the live preview on its own stage, and the code
 * under it. Long code starts collapsed to a few faded lines with a
 * "View code" button. The heading carries an id so the page's
 * "On this page" list links to every example.
 */
export function DocsExampleCard({
  children,
  code,
  id,
  showTitle = true,
  title,
}: {
  children: React.ReactNode
  code: string
  id: string
  /** Hide the visible heading, for a page's lead preview. */
  showTitle?: boolean
  title: string
}) {
  const [expanded, setExpanded] = React.useState(false)
  const articleRef = React.useRef<HTMLElement | null>(null)
  const landmarkScopeId = React.useId().replace(/:/g, "")
  const titleId = `${id}-title`
  const codeId = `${id}-code`
  const collapsible = code.split("\n").length > collapsedCodeLines
  const collapsed = collapsible && !expanded

  React.useLayoutEffect(() => {
    const article = articleRef.current
    if (!article) return

    const landmarks = article.querySelectorAll<HTMLElement>(
      [
        "nav",
        '[role="region"]',
        'section[aria-label], section[aria-labelledby]',
        'aside[aria-label], aside[aria-labelledby]',
        'main[aria-label], main[aria-labelledby]',
        'form[aria-label], form[aria-labelledby]',
        'header[aria-label], header[aria-labelledby]',
        'footer[aria-label], footer[aria-labelledby]',
      ].join(",")
    )
    const repeatedNames = new Map<string, number>()

    landmarks.forEach((landmark, index) => {
      if (landmark.dataset.docsLandmarkScoped === "true") return

      const labelledBy = landmark.getAttribute("aria-labelledby")
      const ariaLabel = landmark.getAttribute("aria-label")?.trim()
      const labelledText = labelledBy
        ?.split(/\s+/)
        .map((id) => document.getElementById(id)?.textContent?.trim() ?? "")
        .filter(Boolean)
        .join(" ")
      const originalName = ariaLabel || labelledText
      if (!originalName) return

      const role = landmark.getAttribute("role") || landmark.tagName.toLowerCase()
      const nameKey = `${role}:${originalName}`
      const occurrence = (repeatedNames.get(nameKey) ?? 0) + 1
      repeatedNames.set(nameKey, occurrence)
      const context = `${title}${occurrence > 1 ? ` example ${occurrence}` : ""}`

      if (labelledBy) {
        const contextLabel = document.createElement("span")
        contextLabel.className = "sr-only"
        contextLabel.id = `${landmarkScopeId}-landmark-${index}`
        contextLabel.textContent = `in ${context}`
        landmark.prepend(contextLabel)
        landmark.setAttribute(
          "aria-labelledby",
          `${labelledBy} ${contextLabel.id}`
        )
      } else {
        landmark.setAttribute("aria-label", `${originalName} — ${context}`)
      }

      landmark.dataset.docsLandmarkScoped = "true"
    })
  }, [landmarkScopeId, title])

  return (
    <div className="grid min-w-0 gap-3" data-docs-example>
      {showTitle ? (
        <h3
          className="scroll-mt-24 text-base font-semibold tracking-normal text-[var(--bh-content-default)]"
          id={titleId}
        >
          {title}
        </h3>
      ) : (
        // Kept for heading order: previews may hold their own h4s. No id, so
        // "On this page" skips it.
        <h3 className="sr-only">{title}</h3>
      )}
      <article
        aria-label={showTitle ? undefined : title}
        aria-labelledby={showTitle ? titleId : undefined}
        className="min-w-0 overflow-hidden rounded-[var(--bh-radius-3xl-16)] bg-[var(--bh-bg-muted)] p-1"
        id={id}
        ref={articleRef}
      >
        {/* bh-fill-children: the demo repeats the stage background. The stage
            scrolls, and text in a scroller needs an opaque background inside the
            scroll area to keep ClearType when Chrome gives it its own layer. */}
        <div
          className="bh-fill-children relative flex min-h-44 min-w-0 items-center justify-center overflow-auto rounded-[var(--bh-radius-2xl-12)] bg-[var(--bh-bg-default)] [--bh-surface-bg:var(--bh-bg-default)] p-4 text-[var(--bh-content-default)] shadow-[var(--elevation-01)] sm:p-6 md:p-10"
          data-docs-example-preview
        >
          {children}
        </div>
        {/* mt-px: the stage's outline is a 1px ring drawn outside its box. The
            code block has an opaque background, so flush against the stage it
            painted over the ring's bottom edge. */}
        <div className="relative mt-px min-w-0" id={codeId}>
          <CodeBlock collapsed={collapsed} embedded code={code} />
          {collapsible && (
            <div
              className={
                collapsed
                  ? "pointer-events-none absolute inset-x-0 bottom-0 flex h-24 items-end justify-center bg-linear-to-t from-[var(--bh-bg-muted)] from-30% to-transparent pb-3"
                  : "flex justify-center pb-3"
              }
            >
              <Button
                aria-controls={codeId}
                aria-expanded={expanded}
                className="pointer-events-auto"
                size="sm"
                type="button"
                variant="secondary"
                onClick={() => setExpanded((value) => !value)}
              >
                {expanded ? "Hide code" : "View code"}
                <span className="sr-only"> for {title}</span>
                <KeyboardArrowDownIcon
                  aria-hidden="true"
                  className={`transition-transform ${expanded ? "rotate-180" : ""}`}
                />
              </Button>
            </div>
          )}
        </div>
      </article>
    </div>
  )
}

export type DocsDemoDirection = "ltr" | "rtl"

/**
 * One realistic composition of a component, shown in light and dark side by
 * side. `children` may be a render function so the card can offer an LTR/RTL
 * switch with direction-specific copy.
 */
export function DocsDemoCard({
  children,
  code,
  description,
  id,
  stacked = false,
  title,
}: {
  children: React.ReactNode | ((direction: DocsDemoDirection) => React.ReactNode)
  code: string
  description: string
  id: string
  /** Stack the light and dark frames instead of placing them side by side. */
  stacked?: boolean
  title: string
}) {
  const [view, setView] = React.useState<"preview" | "code">("preview")
  const [direction, setDirection] = React.useState<DocsDemoDirection>("ltr")
  const directional = typeof children === "function"

  const content = directional ? children(direction) : children

  return (
    <article
      id={id}
      className="min-w-0 overflow-hidden rounded-lg border border-border bg-background"
    >
      <TabsRoot
        value={view}
        onValueChange={(next) => {
          if (next === "preview" || next === "code") setView(next)
        }}
      >
        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-border px-4 py-4">
          <div className="min-w-0">
            <h3 className="text-sm font-semibold">{title}</h3>
            <p className="mt-1 text-sm leading-6 text-muted-foreground">
              {description}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {directional && view === "preview" && (
              <TabsRoot
                value={direction}
                onValueChange={(next) => {
                  if (next === "ltr" || next === "rtl") setDirection(next)
                }}
              >
                <TabsList
                  aria-label={`${title} direction`}
                  size="sm"
                  variant="segment"
                >
                  <TabsTrigger value="ltr">LTR</TabsTrigger>
                  <TabsTrigger value="rtl">RTL</TabsTrigger>
                </TabsList>
              </TabsRoot>
            )}
            <TabsList aria-label={`${title} view`} size="sm" variant="segment">
              <TabsTrigger value="preview">
                Preview<span className="sr-only"> {title}</span>
              </TabsTrigger>
              <TabsTrigger value="code">
                Code<span className="sr-only"> {title}</span>
              </TabsTrigger>
            </TabsList>
          </div>
        </div>

        <TabsContent className="!mt-0" value="preview">
          <div
            className={
              stacked
                ? "grid divide-y divide-border"
                : "grid divide-border md:grid-cols-2 md:divide-x"
            }
          >
            {(["light", "dark"] as const).map((mode) => (
              <div
                key={mode}
                aria-label={`${mode === "light" ? "Light" : "Dark"} mode`}
                className={mode === "dark" ? "dark" : undefined}
                role="group"
              >
                <div
                  className="flex min-h-80 items-center justify-center overflow-auto bg-background [--bh-surface-bg:var(--background)] p-4 text-foreground md:p-8"
                  dir={direction}
                  data-demo-mode={mode}
                >
                  {content}
                </div>
              </div>
            ))}
          </div>
        </TabsContent>
        <TabsContent className="!mt-0" value="code">
          <CodeBlock embedded code={code} />
        </TabsContent>
      </TabsRoot>
    </article>
  )
}

export function DocsCodePanel({
  code,
  language = "tsx",
  title,
}: {
  code: string
  language?: string
  title: string
}) {
  return (
    <div className="min-w-0 overflow-hidden rounded-lg border border-border bg-background">
      <div className="flex items-center justify-between gap-3 border-b border-border px-4 py-3">
        <h3 className="text-sm font-semibold">{title}</h3>
        <span className="rounded-md border border-border bg-muted px-2 py-1 text-xs font-medium text-muted-foreground">
          {language}
        </span>
      </div>
      <CodeBlock embedded code={code} language={language} />
    </div>
  )
}

/**
 * Syntax colors. The `--docs-code-*` variables in index.css map them to the
 * accent content tokens, with lighter shades in dark mode.
 */
const codeTokenColors: Record<CodeTokenKind, string | undefined> = {
  attr: "text-[var(--docs-code-attr)]",
  comment: "text-[var(--docs-code-comment)]",
  constant: "text-[var(--docs-code-constant)]",
  function: "text-[var(--docs-code-function)]",
  keyword: "text-[var(--docs-code-keyword)]",
  plain: undefined,
  string: "text-[var(--docs-code-string)]",
  tag: "text-[var(--docs-code-tag)]",
  type: "text-[var(--docs-code-function)]",
}

/**
 * A highlighted code snippet in Geist Mono at 14px, with line numbers when it
 * spans several lines.
 * - Standalone blocks, such as Installation, are their own rounded surface.
 * - `embedded` blocks fill the card or panel they sit in, with no second box.
 * - `compact` is for short snippets such as install commands: 12px around the
 *   code and the copy button, with the button centered on a one-line snippet.
 */
export function CodeBlock({
  code,
  displayCode = code,
  collapsed = false,
  compact = false,
  embedded = false,
  language = "tsx",
}: {
  code: string
  /** Omit long embedded media from the preview. The clipboard keeps the full source. */
  displayCode?: string
  /** Show only the first lines, clipped; the caller offers the way to expand. */
  collapsed?: boolean
  compact?: boolean
  embedded?: boolean
  language?: string
}) {
  const [copied, setCopied] = React.useState(false)
  const [copyFailed, setCopyFailed] = React.useState(false)
  const codeRef = React.useRef<HTMLElement>(null)
  const lines = React.useMemo(
    () => splitTokenLines(tokenizeCode(displayCode, language)),
    [displayCode, language]
  )
  const singleLine = lines.length === 1
  const numbered = !compact && lines.length > 1
  const gutterWidth = `${String(lines.length).length}ch`

  const copyCode = async () => {
    setCopyFailed(false)
    try {
      await window.navigator.clipboard.writeText(code)
    } catch {
      if (displayCode !== code) setCopyFailed(true)
      else if (codeRef.current) window.getSelection()?.selectAllChildren(codeRef.current)
      return
    }

    setCopied(true)
    window.setTimeout(() => setCopied(false), 1600)
  }

  return (
    <div className="relative min-w-0" dir="ltr">
      {copyFailed && <p role="status" className="px-4 py-3 pe-14 text-sm">Clipboard blocked. Use Download TSX for the complete file.</p>}
      <Button
        aria-label={copied ? "Code copied" : "Copy code"}
        className={`absolute z-[var(--bh-z-raised)] size-7 bg-[var(--bh-bg-muted)] text-muted-foreground hover:text-foreground [&_svg]:size-4 ${
          compact && singleLine ? "end-3 top-1/2 -translate-y-1/2" : "end-3 top-3"
        }`}
        size="icon-sm"
        type="button"
        variant="ghost"
        onClick={copyCode}
      >
        {copied ? <CheckIcon className="!size-4" /> : <ContentCopyIcon className="!size-4" />}
      </Button>
      <pre
        aria-hidden={collapsed || undefined}
        aria-label="Scrollable code example"
        className={`docs-code-scroll docs-code-font ${collapsed ? "max-h-36 overflow-hidden" : "max-h-[28rem] overflow-auto"} w-full max-w-full bg-muted text-[14px] text-foreground outline-none focus-visible:outline-1 focus-visible:-outline-offset-3 focus-visible:outline-solid focus-visible:outline-[var(--bh-border-focus)] focus-visible:shadow-[var(--elevation-component-focus-ring-inset)] ${
          embedded
            ? "px-5 py-4 pe-12 leading-[26px]"
            : compact
              ? `rounded-[var(--bh-radius-3xl-16)] p-3 pe-12 ${singleLine ? "leading-7" : "leading-[26px]"}`
              : "rounded-[var(--bh-radius-3xl-16)] px-5 py-4 pe-12 leading-[26px]"
        }`}
        dir="ltr"
        tabIndex={collapsed ? -1 : 0}
      >
        {/* The code carries the background too: a rounded scroller paints its own
            background behind the scrolling layer, and Chrome then drops ClearType. */}
        <code ref={codeRef} className="block min-w-max bg-muted">
          {lines.map((line, lineIndex) => (
            <span className="flex" key={lineIndex}>
              {numbered && (
                <span
                  aria-hidden="true"
                  className="me-6 shrink-0 select-none text-end text-[var(--bh-content-muted)]"
                  style={{ width: gutterWidth }}
                >
                  {lineIndex + 1}
                </span>
              )}
              <span>
                {line.length === 0
                  ? " "
                  : line.map((token, tokenIndex) => (
                      <span className={codeTokenColors[token.kind]} key={tokenIndex}>
                        {token.text}
                      </span>
                    ))}
              </span>
            </span>
          ))}
        </code>
      </pre>
    </div>
  )
}

export function ApiTable({
  ariaLabel,
  rows,
}: {
  ariaLabel: string
  rows: ApiTableRow[]
}) {
  return (
    <DocsDataTable
      ariaLabel={ariaLabel}
      columns={[
        {
          id: "name",
          header: "Name",
          render: (row) => <InlineCode>{row.name}</InlineCode>,
        },
        {
          id: "type",
          header: "Type",
          render: (row) => <InlineCode>{row.type}</InlineCode>,
        },
        {
          id: "defaultValue",
          header: "Default",
          cellClassName: "text-muted-foreground",
          render: (row) =>
            row.defaultValue === "-" ? (
              "-"
            ) : (
              <InlineCode>{row.defaultValue}</InlineCode>
            ),
        },
        {
          id: "description",
          header: "Description",
          cellClassName: "leading-6 text-muted-foreground",
          render: (row) => row.description,
        },
      ]}
      getRowKey={(row) => row.name}
      minWidth="560px"
      rows={rows}
    />
  )
}

export function DocsDataTable<Row>({
  ariaLabel,
  columns,
  getRowKey,
  // 560px keeps tables inside the docs column on desktop, with or without the
  // On This Page rail. A table that scrolls gets its own GPU layer at 150%
  // scaling and pulls nearby content onto layers that lose ClearType.
  minWidth = "560px",
  rows,
}: {
  ariaLabel: string
  columns: DocsDataTableColumn<Row>[]
  getRowKey: (row: Row) => React.Key
  minWidth?: string
  rows: Row[]
}) {
  return (
    <div
      aria-label={ariaLabel}
      className="docs-code-scroll mt-3 w-full min-w-0 overflow-x-auto rounded-lg border border-border"
      role="region"
      tabIndex={0}
    >
      {/* The table carries the page background: text in a scroller with no
          background of its own loses ClearType at 150% scaling. */}
      <table
        className="w-full border-collapse bg-background text-sm"
        style={{ minWidth }}
      >
        <thead className="bg-muted/40 text-xs uppercase tracking-normal text-muted-foreground">
          <tr>
            {columns.map((column) => (
              <th
                className="border-b border-border px-3 py-2 text-start font-semibold"
                key={column.id}
              >
                {column.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr
              key={getRowKey(row)}
              className="border-b border-border last:border-b-0"
            >
              {columns.map((column) => (
                <td
                  className={[
                    "px-3 py-2 align-top",
                    column.cellClassName || "",
                  ]
                    .filter(Boolean)
                    .join(" ")}
                  key={column.id}
                >
                  {column.render(row)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export function InlineCode({ children }: { children: React.ReactNode }) {
  return (
    <code className="rounded bg-muted px-1.5 py-0.5 text-[12px] font-medium text-foreground">
      {children}
    </code>
  )
}

/** Renders the inline markdown changelog entries use: `code`, **bold** and [links](url). */
export function InlineMarkdown({ text }: { text: string }) {
  const tokens = text.split(/(`[^`]+`|\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g)
  return (
    <>
      {tokens.map((token, index) => {
        if (token.startsWith("`") && token.endsWith("`") && token.length > 1) {
          return (
            <code className="rounded-sm bg-muted px-1 py-px text-xs" key={index}>
              {token.slice(1, -1)}
            </code>
          )
        }
        if (token.startsWith("**") && token.endsWith("**") && token.length > 3) {
          return (
            <strong className="font-medium text-foreground" key={index}>
              {token.slice(2, -2)}
            </strong>
          )
        }
        const link = token.match(/^\[([^\]]+)\]\(([^)]+)\)$/)
        if (link) {
          return /^https?:/.test(link[2]) ? (
            <a className="-mx-0.5 rounded-sm px-0.5 underline outline-none focus-visible:outline-solid focus-visible:outline-[length:var(--bh-border-width-default)] focus-visible:outline-offset-0 focus-visible:outline-[color:var(--bh-border-focus)] focus-visible:shadow-[var(--elevation-component-focus-outline-halo)]" href={link[2]} key={index} rel="noreferrer" target="_blank">
              {link[1]}
            </a>
          ) : (
            <React.Fragment key={index}>{link[1]}</React.Fragment>
          )
        }
        return <React.Fragment key={index}>{token}</React.Fragment>
      })}
    </>
  )
}
