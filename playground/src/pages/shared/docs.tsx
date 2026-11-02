import * as React from "react"
import { CheckIcon, CopyIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  TabsContent,
  TabsList,
  TabsRoot,
  TabsTrigger,
} from "@/components/ui/tabs"
import { SectionHeader } from "./inspector"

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

export const componentDocsChecklist = [
  "Preview",
  "Installation",
  "Usage",
  "Examples",
  "Composition",
  "API Reference",
  "RTL",
  "Visual Reference",
] as const

export function DocsAnchorNav({ items }: { items: DocsAnchorNavItem[] }) {
  return (
    <div className="mb-10 flex flex-wrap gap-2 border-b border-border">
      {items.map((item) => (
        <a
          key={item.href}
          className="inline-flex items-center border-b-2 border-transparent px-1 py-2 text-sm font-medium text-muted-foreground transition-colors hover:border-foreground hover:text-foreground"
          href={item.href}
        >
          {item.label}
        </a>
      ))}
    </div>
  )
}

export function DocsSection({
  children,
  description,
  id,
  title,
}: {
  children: React.ReactNode
  description: string
  id: string
  title: string
}) {
  return (
    <section id={id} className="border-b border-border py-8 first:pt-0">
      <SectionHeader title={title} description={description} />
      <div className="mt-5 min-w-0">{children}</div>
    </section>
  )
}

export function DocsExampleCard({
  children,
  code,
  defaultView = "preview",
  description,
  id,
  title,
}: {
  children: React.ReactNode
  code: string
  defaultView?: "preview" | "code"
  description: string
  id: string
  title: string
}) {
  const [view, setView] = React.useState<"preview" | "code">(defaultView)
  const articleRef = React.useRef<HTMLElement | null>(null)
  const landmarkScopeId = React.useId().replace(/:/g, "")

  React.useLayoutEffect(() => {
    const article = articleRef.current
    if (!article || view !== "preview") return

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
  }, [landmarkScopeId, title, view])

  function handleViewChange(nextView: string) {
    if (nextView === "preview" || nextView === "code") {
      setView(nextView)
    }
  }

  return (
    <article
      id={id}
      ref={articleRef}
      className="min-w-0 overflow-hidden rounded-lg border border-border bg-background"
    >
      <TabsRoot value={view} onValueChange={handleViewChange}>
        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-border px-4 py-4">
          <div className="min-w-0">
            <h3 className="text-sm font-semibold">{title}</h3>
            <p className="mt-1 text-sm leading-6 text-muted-foreground">
              {description}
            </p>
          </div>
          <TabsList
            aria-label={`${title} view`}
            size="xs"
            variant="segment"
          >
            <TabsTrigger value="preview">
              Preview<span className="sr-only"> {title}</span>
            </TabsTrigger>
            <TabsTrigger value="code">
              Code<span className="sr-only"> {title}</span>
            </TabsTrigger>
          </TabsList>
        </div>

        <TabsContent
          className="!mt-0 flex min-h-40 items-center justify-center overflow-auto p-4 md:p-6"
          value="preview"
        >
          {children}
        </TabsContent>
        <TabsContent
          className="!mt-0 p-4"
          value="code"
        >
          <CodeBlock code={code} />
        </TabsContent>
      </TabsRoot>
    </article>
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
                  size="xs"
                  variant="segment"
                >
                  <TabsTrigger value="ltr">LTR</TabsTrigger>
                  <TabsTrigger value="rtl">RTL</TabsTrigger>
                </TabsList>
              </TabsRoot>
            )}
            <TabsList aria-label={`${title} view`} size="xs" variant="segment">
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
                  className="flex min-h-80 items-center justify-center overflow-auto bg-background p-4 text-foreground md:p-8"
                  dir={direction}
                  data-demo-mode={mode}
                >
                  {content}
                </div>
              </div>
            ))}
          </div>
        </TabsContent>
        <TabsContent className="!mt-0 p-4" value="code">
          <CodeBlock code={code} />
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
      <div className="p-4">
        <CodeBlock code={code} />
      </div>
    </div>
  )
}

export function CodeBlock({ code }: { code: string }) {
  const [copied, setCopied] = React.useState(false)

  const copyCode = async () => {
    try {
      await window.navigator.clipboard?.writeText(code)
    } catch {
      return
    }

    setCopied(true)
    window.setTimeout(() => setCopied(false), 1600)
  }

  return (
    <div className="relative">
      <Button
        aria-label={copied ? "Code copied" : "Copy code"}
        className="absolute end-2 top-2 h-7 w-7 border-border/70 bg-background/70 text-muted-foreground/70 shadow-none hover:bg-background hover:text-muted-foreground focus-visible:text-muted-foreground [&_svg]:size-3.5"
        size="icon-xs"
        type="button"
        variant="outline"
        onClick={copyCode}
      >
        {copied ? (
          <CheckIcon className="!size-3.5" />
        ) : (
          <CopyIcon className="!size-3.5" />
        )}
      </Button>
      <pre
        aria-label="Scrollable code example"
        className="max-h-[28rem] w-full max-w-full overflow-auto rounded-md bg-muted p-4 pe-12 text-xs leading-6 text-foreground"
        tabIndex={0}
      >
        <code className="block min-w-max">{code}</code>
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
      minWidth="720px"
      rows={rows}
    />
  )
}

export function DocsDataTable<Row>({
  ariaLabel,
  columns,
  getRowKey,
  minWidth = "640px",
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
      className="mt-3 w-full min-w-0 overflow-x-auto rounded-lg border border-border"
      role="region"
      tabIndex={0}
    >
      <table
        className="w-full border-collapse text-sm"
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
