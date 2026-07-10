import * as React from "react"
import { CheckIcon, CopyIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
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
  const generatedId = React.useId()
  const previewTabId = `${generatedId}-preview-tab`
  const codeTabId = `${generatedId}-code-tab`
  const panelId = `${generatedId}-panel`

  function handleTabKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return
    event.preventDefault()
    const nextView =
      event.key === "Home"
        ? "preview"
        : event.key === "End"
          ? "code"
          : view === "preview"
            ? "code"
            : "preview"
    setView(nextView)
    window.requestAnimationFrame(() => {
      document.getElementById(nextView === "preview" ? previewTabId : codeTabId)?.focus()
    })
  }

  return (
    <article
      id={id}
      className="min-w-0 overflow-hidden rounded-lg border border-border bg-background"
    >
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-border px-4 py-4">
        <div className="min-w-0">
          <h3 className="text-sm font-semibold">{title}</h3>
          <p className="mt-1 text-sm leading-6 text-muted-foreground">
            {description}
          </p>
        </div>
        <div
          aria-label={`${title} view`}
          className="flex shrink-0 items-center gap-1 rounded-md border border-border bg-muted p-1"
          role="tablist"
          onKeyDown={handleTabKeyDown}
        >
          <Button
            aria-controls={panelId}
            aria-selected={view === "preview"}
            id={previewTabId}
            role="tab"
            size="xs"
            tabIndex={view === "preview" ? 0 : -1}
            type="button"
            variant={view === "preview" ? "default" : "ghost"}
            onClick={() => setView("preview")}
          >
            Preview
          </Button>
          <Button
            aria-controls={panelId}
            aria-selected={view === "code"}
            id={codeTabId}
            role="tab"
            size="xs"
            tabIndex={view === "code" ? 0 : -1}
            type="button"
            variant={view === "code" ? "default" : "ghost"}
            onClick={() => setView("code")}
          >
            Code
          </Button>
        </div>
      </div>

      {view === "preview" ? (
        <div
          aria-labelledby={previewTabId}
          className="flex min-h-40 items-center justify-center overflow-auto p-4 md:p-6"
          id={panelId}
          role="tabpanel"
          tabIndex={0}
        >
          {children}
        </div>
      ) : (
        <div
          aria-labelledby={codeTabId}
          className="p-4"
          id={panelId}
          role="tabpanel"
          tabIndex={0}
        >
          <CodeBlock code={code} />
        </div>
      )}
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

export function ApiTable({ rows }: { rows: ApiTableRow[] }) {
  return (
    <DocsDataTable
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
  columns,
  getRowKey,
  minWidth = "640px",
  rows,
}: {
  columns: DocsDataTableColumn<Row>[]
  getRowKey: (row: Row) => React.Key
  minWidth?: string
  rows: Row[]
}) {
  return (
    <div
      aria-label="Scrollable data table"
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
