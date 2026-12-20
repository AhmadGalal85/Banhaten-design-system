/// <reference types="vite/client" />

import * as React from "react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { KbdShortcut } from "@/components/ui/kbd"

import accessibilityStatusIndex from "../../../../registry/accessibility-status.json"
import registryIndex from "../../../../registry/index.json"
import componentContract from "../../../../registry/component-contract.json"
import {
  ApiTable,
  CodeBlock,
  DocsAnchorNav,
  DocsDataTable,
  DocsDisclosure,
  DocsExampleCard,
  DocsSection,
  InlineCode,
  type ApiTableRow,
  type DocsAnchorNavItem,
} from "./docs"
import {
  buildRegistryImportSnippet,
  resolveSupportedExportModules,
  type RegistryExportComponent,
  type RegistryExportFile,
  type RegistrySupportedExportModule,
} from "./registry-export-contract"
import { usePackageManager } from "../../app/package-manager"
import { RegistryLivePreview } from "./registry-live-previews"

type RegistryComponent = RegistryExportComponent & {
  defaults?: Record<string, boolean | null | number | string>
  dependencies?: Record<string, string>
  description?: string
  examples?: string[]
  files: RegistryExportFile[]
  parts: string[]
  props?: Record<string, RegistryComponentProp>
  registryDependencies?: string[]
  rtl?: Record<string, string | boolean>
  recommendedFor?: string[]
  avoidWhen?: string[]
  doDont?: { do: string; dont: string; id: string }[]
  figma?: RegistryFigmaLinks
  keyboard?: RegistryKeyboardInteraction[]
  lifecycle?: RegistryLifecycle
  since?: string
  status?: string
  supportedExports: RegistrySupportedExportModule[]
  [key: string]: unknown
}

type RegistryComponentProp = {
  default: boolean | null | number | string
  deprecated?: boolean
  description: string
  since?: string
  type: string
}

type RegistryLifecycle = "stable" | "beta" | "deprecated"

type RegistryFigmaLinks = {
  components?: { name: string; url: string }[]
  page: string
}

type RegistryKeyboardInteraction = {
  action: string
  context?: string
  keys: string[]
}

/** Glyph and spoken name for key names that read better as symbols. */
const keyLabels: Record<string, [glyph: string, spoken: string]> = {
  "A-Z": ["A–Z", "Letter keys"],
  ArrowDown: ["↓", "Down Arrow"],
  ArrowLeft: ["←", "Left Arrow"],
  ArrowRight: ["→", "Right Arrow"],
  ArrowUp: ["↑", "Up Arrow"],
  Escape: ["Esc", "Escape"],
  PageDown: ["Page Down", "Page Down"],
  PageUp: ["Page Up", "Page Up"],
}

const lifecycleBadges: Record<
  RegistryLifecycle,
  { color: "green" | "amber" | "danger"; label: string }
> = {
  stable: { color: "green", label: "Stable" },
  beta: { color: "amber", label: "Beta" },
  deprecated: { color: "danger", label: "Deprecated" },
}

type RegistryIndex = {
  components: Record<string, RegistryComponent>
}

type RegistryDocsSectionKey =
  | "preview"
  | "installation"
  | "api"
  | "accessibility"

const registry = registryIndex as RegistryIndex

const registryExampleSourceLoaders = import.meta.glob(
  "../../../../registry/examples/**/*.tsx",
  {
    import: "default",
    query: "?raw",
  }
) as Record<string, () => Promise<string>>

const registryComponentSourceLoaders = import.meta.glob(
  "../../../../registry/components/**/*.tsx",
  {
    import: "default",
    query: "?raw",
  }
) as Record<string, () => Promise<string>>

const componentTitleOverrides: Record<string, string> = {
  "activity-feed": "Activity Feed",
  "button-group": "Button Group",
  "date-picker": "Date Picker",
  "empty-state": "Empty State",
  "file-upload": "File Upload",
  "input-otp": "Input OTP",
  "onboarding-step": "Onboarding Step List Item",
  "page-header": "Page Header",
  "progress-slider": "Progress Slider",
  "radio-card": "Radio Card",
  "radio-group": "Radio Group",
  "social-button": "Social Button",
}

const capabilityLabels = componentContract.capabilities as Record<string, string>
const capabilityKeys = Object.keys(capabilityLabels)

export function RegistryComponentDocs({
  componentId,
  omitSections = [],
  showNav = true,
}: {
  componentId: string
  omitSections?: RegistryDocsSectionKey[]
  /** Hidden when a page shell already renders a combined anchor nav. */
  showNav?: boolean
}) {
  const component = getRegistryComponent(componentId)

  if (!component) {
    return null
  }

  const omittedSections = new Set(omitSections)

  return (
    <div data-registry-component-docs={componentId}>
      {showNav && <DocsAnchorNav items={getDocsNavItems(componentId)} />}

      {!omittedSections.has("preview") && (
        <RegistryPreviewSection componentId={componentId} />
      )}

      {!omittedSections.has("installation") && (
        <RegistryInstallationSection componentId={componentId} />
      )}

      {!omittedSections.has("api") && (
        <RegistryApiSection componentId={componentId} />
      )}

      {!omittedSections.has("accessibility") && (
        <RegistryAccessibilitySection componentId={componentId} />
      )}

    </div>
  )
}

/** A live render of the registry example, for pages without authored examples. */
function RegistryPreviewSection({ componentId }: { componentId: string }) {
  const component = getRegistryComponent(componentId)
  return component ? (
    <RegistryPreviewContent component={component} componentId={componentId} />
  ) : null
}

function RegistryPreviewContent({
  component,
  componentId,
}: {
  component: RegistryComponent
  componentId: string
}) {
  const exampleCode = useExampleSnippet(componentId, component)
  const title = getComponentTitle(componentId)

  return (
    <DocsSection id={`${componentId}-preview`} title="Preview">
      <DocsExampleCard
        id={`${componentId}-preview-card`}
        title={title}
        code={exampleCode}
      >
        <RegistryLivePreview
          component={component}
          componentId={componentId}
          title={title}
        />
      </DocsExampleCard>
    </DocsSection>
  )
}

/** The CLI command and the import lines: everything needed to start using it. */
export function RegistryInstallationSection({ componentId }: { componentId: string }) {
  const { cli, manager } = usePackageManager()
  const component = getRegistryComponent(componentId)

  if (!component) {
    return null
  }

  return (
    <DocsSection id={`${componentId}-installation`} title="Installation">
      <div className="grid min-w-0 gap-3 [&>*]:min-w-0">
        {component.since === "unreleased" ? (
          <p className="text-sm text-muted-foreground">
            Preview only. This component will be available to install after its first npm release.
          </p>
        ) : (
          <>
            <CodeBlock compact code={`${cli} add ${componentId}\n${manager.install}`} language="bash" />
            <CodeBlock compact code={buildRegistryImportSnippet(component)} />
          </>
        )}
        {componentId === "button" && (
          <p className="text-sm leading-6 text-muted-foreground">
            Both libraries start at md (36 px), with icons off. Use sm (32 px) for compact rows,
            lg (40 px) for standalone forms or xl (48 px) for prominent actions. The 2xl (52 px)
            size is available in React only.
          </p>
        )}
      </div>
    </DocsSection>
  )
}

/**
 * Props and supported values up front. The full contract (types, tokens,
 * exports, files and RTL rules) stays one click away so it doesn't bury them.
 */
export function RegistryApiSection({ componentId }: { componentId: string }) {
  const component = getRegistryComponent(componentId)
  return component ? (
    <RegistryApiContent component={component} componentId={componentId} />
  ) : null
}

function RegistryApiContent({
  component,
  componentId,
}: {
  component: RegistryComponent
  componentId: string
}) {
  const typesCode = useComponentApiSnippet(component)
  const title = getComponentTitle(componentId)
  const propRows = getPropRows(component)
  const tokens = Array.isArray(component.tokens) ? component.tokens.map(String) : []

  return (
    <DocsSection id={`${componentId}-api`} title="API Reference">
      <div className="grid min-w-0 gap-3 [&>*]:min-w-0">
        {propRows.length > 0 ? (
          <ApiTable ariaLabel={`${title} props`} rows={propRows} />
        ) : (
          <p className="text-sm leading-6 text-muted-foreground">
            {title} takes the native props of the element it renders. Its types are below.
          </p>
        )}

        <div className="mt-3 grid min-w-0 gap-3 [&>*]:min-w-0">
          <DocsDisclosure flush summary="TypeScript types">
            <CodeBlock embedded code={typesCode} />
          </DocsDisclosure>
          {tokens.length > 0 && (
            <DocsDisclosure summary={`Tokens (${tokens.length})`}>
              <ul className="flex flex-wrap gap-2">
                {tokens.map((token) => (
                  <li key={token}>
                    <InlineCode>{token}</InlineCode>
                  </li>
                ))}
              </ul>
            </DocsDisclosure>
          )}
          <DocsDisclosure summary="Contract details: exports, notes, dependencies and files">
            <div className="grid min-w-0 gap-5 [&>*]:min-w-0">
              <ApiTable ariaLabel={`${title} exports and dependencies`} rows={getContractRows(component)} />
              <RegistryFilesTable component={component} />
            </div>
          </DocsDisclosure>
          <DocsDisclosure id={`${componentId}-rtl-api`} summary="Right-to-left behavior">
            <ApiTable ariaLabel={`${title} RTL API`} rows={getRtlRows(component)} />
          </DocsDisclosure>
        </div>
      </div>
    </DocsSection>
  )
}

function RegistryFilesTable({ component }: { component: RegistryComponent }) {
  const files = component.files || []

  if (files.length === 0) {
    return null
  }

  return (
    <div className="min-w-0">
      <h3 className="text-sm font-semibold">Registry files</h3>
      <DocsDataTable
        ariaLabel="Registry files"
        columns={[
          {
            id: "source",
            header: "Source",
            render: (row) => (
              <a
                className="text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground"
                href={getRegistrySourceUrl(row.source)}
                rel="noreferrer"
                target="_blank"
              >
                <InlineCode>{row.source}</InlineCode>
              </a>
            ),
          },
          {
            id: "target",
            header: "Target",
            render: (row) => <InlineCode>{row.target}</InlineCode>,
          },
        ]}
        getRowKey={(row) => `${row.source}-${row.target}`}
        minWidth="560px"
        rows={files}
      />
    </div>
  )
}

/** Matches componentDocPath in playground/scripts/agent-docs.mjs. */
function agentDocUrl(componentId: string) {
  const docId = componentId === "onboarding-step" ? "onboarding-step-list-item" : componentId
  return `/docs/design-system/components/${docId}.md`
}

/**
 * What sits beside the page title: the Copy page button, plus a badge only when
 * the component is beta or deprecated. Stable is the default, so it says
 * nothing.
 */
export function RegistryPageActions({ componentId }: { componentId: string }) {
  const component = getRegistryComponent(componentId)

  if (!component) {
    return null
  }

  const lifecycle =
    component.lifecycle && component.lifecycle !== "stable"
      ? lifecycleBadges[component.lifecycle]
      : undefined

  return (
    <div className="flex flex-wrap items-center gap-2">
      {lifecycle && (
        <span data-component-lifecycle={component.lifecycle}>
          <Badge color={lifecycle.color} type="dot">
            {lifecycle.label}
          </Badge>
        </span>
      )}
      {component.since === "unreleased" && <Badge color="amber">Unreleased</Badge>}
      {component.figma?.page && (
        <Button asChild size="sm" variant="outline">
          <a href={component.figma.components?.[0]?.url ?? component.figma.page} rel="noreferrer" target="_blank">
            Open in Figma
          </a>
        </Button>
      )}
      <CopyPageButton markdownUrl={agentDocUrl(componentId)} />
    </div>
  )
}

type CopyState = "idle" | "copied" | "failed"

/**
 * Copies the page's markdown, for pasting into an AI chat. Agents that browse
 * on their own find /llms.txt and /llms-full.txt at the site root, so the page
 * doesn't advertise them.
 */
function CopyPageButton({ markdownUrl }: { markdownUrl: string }) {
  const [state, setState] = React.useState<CopyState>("idle")
  const resetRef = React.useRef<number | undefined>(undefined)

  React.useEffect(() => () => window.clearTimeout(resetRef.current), [])

  const copyPage = async () => {
    let next: CopyState = "copied"
    try {
      const markdown = fetch(markdownUrl).then((response) => {
        if (!response.ok) throw new Error(`${markdownUrl} returned ${response.status}`)
        return response.text()
      })
      // Safari needs the write to start inside the click, before the fetch settles.
      if (typeof ClipboardItem !== "undefined" && navigator.clipboard?.write) {
        await navigator.clipboard.write([new ClipboardItem({
          "text/plain": markdown.then((value) => new Blob([value], { type: "text/plain" })),
        })])
      } else {
        await navigator.clipboard.writeText(await markdown)
      }
    } catch {
      next = "failed"
    }
    setState(next)
    window.clearTimeout(resetRef.current)
    resetRef.current = window.setTimeout(() => setState("idle"), 1800)
  }

  const label =
    state === "copied" ? "Copied" : state === "failed" ? "Copy failed" : "Copy page"

  return (
    <Button
      data-copy-page
      onClick={() => void copyPage()}
      size="md"
      type="button"
      variant="outline"
    >
      <span aria-live="polite">{label}</span>
    </Button>
  )
}

/** True when the contract documents keyboard interactions. */
export function hasRegistryKeyboard(componentId: string) {
  return (getRegistryComponent(componentId)?.keyboard?.length ?? 0) > 0
}

type AccessibilityTestCase = { file: string; test: string }

type AccessibilityStatus = Record<
  "keyboard" | "rtl" | "semantics",
  AccessibilityTestCase[]
>

type AccessibilityStatusRow = {
  check: string
  evidence: React.ReactNode
  key: string
  passes: boolean
  status: string
}

const accessibilityStatus = accessibilityStatusIndex as {
  components: Record<string, AccessibilityStatus>
  sweep: string
}

export function hasRegistryAccessibilityStatus(componentId: string) {
  return Boolean(accessibilityStatus.components[componentId])
}

/**
 * Mirrors accessibilityStatusRows in scripts/component-doc-contract.mjs, which
 * writes the same table into the markdown page.
 */
function getAccessibilityStatusRows(status: AccessibilityStatus): AccessibilityStatusRow[] {
  const sweep = accessibilityStatus.sweep
  const files = (entries: AccessibilityTestCase[]) => {
    const counts = new Map<string, AccessibilityTestCase[]>()
    for (const entry of entries) {
      counts.set(entry.file, [...(counts.get(entry.file) ?? []), entry])
    }
    return (
      <div className="grid gap-1">
        {[...counts].map(([file, cases]) => (
          <details key={file}>
            <summary className="cursor-pointer">
              <code className="text-xs">{file.split("/").pop()}</code> ({cases.length})
            </summary>
            <ul className="mt-1 mb-2 grid list-disc gap-1 ps-5 text-xs leading-5">
              {cases.map((entry) => (
                <li key={entry.test}>{entry.test}</li>
              ))}
            </ul>
          </details>
        ))}
      </div>
    )
  }
  const tested = (entries: AccessibilityTestCase[], untested: string) =>
    entries.length > 0
      ? {
          evidence: files(entries),
          passes: true,
          status: `Tested, ${entries.length} ${entries.length === 1 ? "test" : "tests"}`,
        }
      : { evidence: untested, passes: false, status: "Not tested" }

  return [
    {
      check: "Automated scan",
      evidence: (
        <>
          axe-core scans the component's playground page on every run in{" "}
          <code className="text-xs">{sweep}</code>.
        </>
      ),
      key: "automated",
      passes: false,
      status: "Covered by CI",
    },
    {
      check: "Keyboard",
      key: "keyboard",
      ...tested(status.keyboard, "No component test presses keys yet."),
    },
    {
      check: "Roles, names and states",
      key: "semantics",
      ...tested(
        status.semantics,
        "No component test checks roles, accessible names or ARIA states yet."
      ),
    },
    {
      check: "Right to left",
      evidence: (
        <div className="grid gap-2">
          <span>
            <code className="text-xs">{sweep}</code> renders the page right to left
            at 324px and checks the direction and overflow.
          </span>
          {status.rtl.length > 0 && files(status.rtl)}
        </div>
      ),
      key: "rtl",
      passes: false,
      status: "Covered by CI",
    },
    {
      check: "Screen reader",
      evidence: "No manual pass with NVDA, JAWS or VoiceOver is recorded yet.",
      key: "screen-reader",
      passes: false,
      status: "Not tested",
    },
  ]
}

/**
 * Keyboard support, then what the test suite proves. Both come from the
 * registry: the contract's keyboard table and registry/accessibility-status.json.
 */
export function RegistryAccessibilitySection({ componentId }: { componentId: string }) {
  const hasKeyboard = hasRegistryKeyboard(componentId)
  const hasStatus = hasRegistryAccessibilityStatus(componentId)

  if (!hasKeyboard && !hasStatus) {
    return null
  }

  return (
    <DocsSection id={`${componentId}-accessibility`} title="Accessibility">
      <div className="grid min-w-0 gap-8 [&>*]:min-w-0">
        {hasKeyboard && <RegistryKeyboardTable componentId={componentId} />}
        {hasStatus && <RegistryAccessibilityStatusTable componentId={componentId} />}
      </div>
    </DocsSection>
  )
}

function RegistryAccessibilityStatusTable({ componentId }: { componentId: string }) {
  const status = accessibilityStatus.components[componentId]

  if (!status) {
    return null
  }

  const title = getComponentTitle(componentId)

  return (
    <div className="grid min-w-0 gap-3 [&>*]:min-w-0" id={`${componentId}-accessibility-status`}>
      <h3 className="text-sm font-semibold">Test status</h3>
      <div data-accessibility-status={componentId}>
        <DocsDataTable
          ariaLabel={`${title} accessibility status`}
          columns={[
            {
              id: "check",
              header: "Check",
              cellClassName: "whitespace-nowrap font-medium",
              render: (row: AccessibilityStatusRow) => row.check,
            },
            {
              id: "status",
              header: "Status",
              cellClassName: "whitespace-nowrap",
              render: (row: AccessibilityStatusRow) => (
                <span data-accessibility-check={row.key} data-accessibility-passes={row.passes}>
                  <Badge color={row.passes ? "green" : "neutral"} type={row.passes ? "dot" : undefined}>
                    {row.status}
                  </Badge>
                </span>
              ),
            },
            {
              id: "evidence",
              header: "Evidence",
              cellClassName: "leading-6 text-muted-foreground",
              render: (row: AccessibilityStatusRow) => row.evidence,
            },
          ]}
          getRowKey={(row) => row.key}
          minWidth="560px"
          rows={getAccessibilityStatusRows(status)}
        />
      </div>
    </div>
  )
}

function RegistryKeyboardTable({ componentId }: { componentId: string }) {
  const rows = getRegistryComponent(componentId)?.keyboard ?? []

  if (rows.length === 0) {
    return null
  }

  const title = getComponentTitle(componentId)
  const hasContext = rows.some((row) => row.context)

  return (
    <div className="grid min-w-0 gap-3 [&>*]:min-w-0" id={`${componentId}-keyboard`}>
      <h3 className="text-sm font-semibold">Keyboard</h3>
      <div data-keyboard-table={componentId}>
        <DocsDataTable
          ariaLabel={`${title} keyboard interactions`}
          columns={[
            ...(hasContext
              ? [
                  {
                    id: "context",
                    header: "Where",
                    cellClassName: "whitespace-nowrap text-muted-foreground",
                    render: (row: RegistryKeyboardInteraction) => row.context ?? "",
                  },
                ]
              : []),
            {
              id: "keys",
              header: "Keys",
              render: (row: RegistryKeyboardInteraction) => (
                <span className="flex flex-wrap items-center gap-1.5">
                  {row.keys.map((key, index) => (
                    <React.Fragment key={key}>
                      {index > 0 && (
                        <span className="text-xs text-muted-foreground">or</span>
                      )}
                      <KeyboardKey value={key} />
                    </React.Fragment>
                  ))}
                </span>
              ),
            },
            {
              id: "action",
              header: "Action",
              cellClassName: "leading-6 text-muted-foreground",
              render: (row: RegistryKeyboardInteraction) => row.action,
            },
          ]}
          getRowKey={(row) => `${row.context ?? ""}|${row.keys.join(",")}`}
          minWidth="560px"
          rows={rows}
        />
      </div>
    </div>
  )
}

function KeyboardKey({ value }: { value: string }) {
  const parts = value === "A-Z" ? [value] : value.split("+")
  const glyphs = parts.map((part) => keyLabels[part]?.[0] ?? part)
  const spoken = parts.map((part) => keyLabels[part]?.[1] ?? part).join(" plus ")

  return <KbdShortcut aria-label={spoken} keys={glyphs} platform="windows" />
}

function formatPropSince(since?: string) {
  if (!since) return ""
  return since === "unreleased" ? "New in the next release." : `Added in ${since}.`
}

function getDocsNavItems(componentId: string): DocsAnchorNavItem[] {
  return [
    { label: "Preview", href: `#${componentId}-preview` },
    { label: "Installation", href: `#${componentId}-installation` },
    { label: "API Reference", href: `#${componentId}-api` },
    ...(hasRegistryAccessibility(componentId)
      ? [{ label: "Accessibility", href: `#${componentId}-accessibility` }]
      : []),
  ]
}

/** True when the page gets an Accessibility section (keyboard table or test status). */
export function hasRegistryAccessibility(componentId: string) {
  return hasRegistryKeyboard(componentId) || hasRegistryAccessibilityStatus(componentId)
}

function getRegistryComponent(componentId: string) {
  return registry.components[componentId]
}

function getComponentTitle(componentId: string) {
  return componentTitleOverrides[componentId] || toTitleCase(componentId)
}

function getComponentParts(component: RegistryComponent) {
  return component.parts
}

function useExampleSnippet(
  componentId: string,
  component: RegistryComponent
) {
  const fallback = React.useMemo(
    () => fallbackExampleSnippet(componentId, component),
    [componentId, component]
  )
  const [source, setSource] = React.useState(fallback)

  React.useEffect(() => {
    let active = true
    const loader = getExampleSourceLoader(component)

    setSource(fallback)

    if (!loader) {
      return () => {
        active = false
      }
    }

    void loader().then((loadedSource) => {
      if (active) {
        setSource(loadedSource.trim())
      }
    })

    return () => {
      active = false
    }
  }, [component, fallback])

  return source
}

function useComponentApiSnippet(component: RegistryComponent) {
  const fallback = "// This component exposes native element props through its public exports."
  const [source, setSource] = React.useState(fallback)

  React.useEffect(() => {
    let active = true
    const componentFiles = (component.files || []).filter((file) =>
      file.source.endsWith(".tsx")
    )
    const loaders = componentFiles
      .map((file) =>
        Object.entries(registryComponentSourceLoaders).find(([key]) =>
          key.replace(/\\/g, "/").endsWith(file.source.replace(/\\/g, "/"))
        )?.[1]
      )
      .filter((loader): loader is () => Promise<string> => Boolean(loader))

    setSource(fallback)
    void Promise.all(loaders.map((loader) => loader())).then((sources) => {
      if (!active) return
      const declarations = sources.flatMap(extractPropsDeclarations)
      setSource(declarations.length > 0 ? declarations.join("\n\n") : fallback)
    })

    return () => {
      active = false
    }
  }, [component])

  return source
}

function extractPropsDeclarations(source: string) {
  const declarations: string[] = []
  // Declarations start a line; `import { type VariantProps }` must not match.
  const pattern = /^(?:export\s+)?(?:type|interface)\s+[A-Za-z0-9_]*Props\b/gm

  for (const match of source.matchAll(pattern)) {
    const start = match.index ?? 0
    const openingBrace = source.indexOf("{", start)
    const afterName = start + match[0].length
    const nextDeclarationOffset = source
      .slice(afterName)
      .search(/\n(?:export\s+)?(?:type|interface)\s+/)
    const nextDeclaration =
      nextDeclarationOffset < 0
        ? -1
        : afterName + nextDeclarationOffset
    const nextStatement = source.indexOf("\nconst ", start)
    if (
      openingBrace < 0 ||
      (nextDeclaration >= 0 && nextDeclaration < openingBrace) ||
      (nextStatement >= 0 && nextStatement < openingBrace)
    ) {
      continue
    }

    let depth = 0
    let end = openingBrace
    for (; end < source.length; end += 1) {
      if (source[end] === "{") depth += 1
      if (source[end] === "}") {
        depth -= 1
        if (depth === 0) {
          end += 1
          break
        }
      }
    }

    const declaration = source.slice(start, end).trim()
    if (declaration && declaration.length < 8000) declarations.push(declaration)
    if (declarations.length === 6) break
  }

  return declarations
}

function getExampleSourceLoader(component: RegistryComponent) {
  for (const examplePath of component.examples || []) {
    const normalizedPath = examplePath.replace(/\\/g, "/")
    const sourceKey = Object.keys(registryExampleSourceLoaders).find((key) =>
      key.replace(/\\/g, "/").endsWith(normalizedPath)
    )

    if (sourceKey) {
      return registryExampleSourceLoaders[sourceKey]
    }
  }

  return undefined
}

function fallbackExampleSnippet(
  componentId: string,
  component: RegistryComponent
) {
  return `${buildRegistryImportSnippet(component)}

export function ${toPascalCase(componentId)}Example() {
  return <${getComponentParts(component)[0]} />
}`
}

/**
 * What a reader sets: documented props, then the supported values the
 * contract lists (variants, sizes, states and so on). Tokens have their own
 * disclosure and the prose `features` notes sit with the contract details.
 */
function getPropRows(component: RegistryComponent) {
  const rows: ApiTableRow[] = Object.entries(component.props ?? {}).map(([name, prop]) => ({
    name,
    type: prop.type,
    defaultValue: formatRegistryPropDefault(prop.default),
    description: [prop.description, formatPropSince(prop.since)]
      .filter(Boolean)
      .join(" "),
  }))

  for (const key of capabilityKeys) {
    const value = component[key]

    if (key === "tokens" || key === "features" || !Array.isArray(value) || value.length === 0) {
      continue
    }

    rows.push({
      name: key,
      type: capabilityLabels[key],
      defaultValue: component.defaults &&
        Object.prototype.hasOwnProperty.call(component.defaults, key)
        ? formatRegistryPropDefault(component.defaults?.[key])
        : "-",
      description: value.map(String).join(", "),
    })
  }

  return rows
}

/** Where it comes from: runtime exports by module, parts, notes and dependencies. */
function getContractRows(component: RegistryComponent) {
  const rows: ApiTableRow[] = [
    ...resolveSupportedExportModules(component).map((module) => ({
      name: module.importPath,
      type: "runtime exports",
      defaultValue: "-",
      description: module.values.join(", "),
    })),
    {
      name: "parts",
      type: "anatomy subset",
      defaultValue: "-",
      description: getComponentParts(component).join(", "),
    },
  ]

  if (Array.isArray(component.features) && component.features.length > 0) {
    rows.push({
      name: "features",
      type: capabilityLabels.features,
      defaultValue: "-",
      description: component.features.map(String).join(" "),
    })
  }

  if (component.registryDependencies?.length) {
    rows.push({
      name: "registryDependencies",
      type: "registry items",
      defaultValue: "-",
      description: component.registryDependencies.join(", "),
    })
  }

  if (component.dependencies && Object.keys(component.dependencies).length > 0) {
    rows.push({
      name: "dependencies",
      type: "npm packages",
      defaultValue: "-",
      description: Object.entries(component.dependencies)
        .map(([name, version]) => `${name}@${version}`)
        .join(", "),
    })
  }

  return rows
}

function formatRegistryPropDefault(value: RegistryComponentProp["default"]) {
  return value === null ? "null" : String(value)
}

function getRtlRows(component: RegistryComponent) {
  if (!component.rtl) {
    return [
      {
        name: "direction",
        type: "inherited",
        defaultValue: "document",
        description:
          "This component has no special RTL metadata in the registry. It follows the document direction and standard logical layout rules.",
      },
    ] satisfies ApiTableRow[]
  }

  return Object.entries(component.rtl).map(([name, value]) => ({
    name,
    type: typeof value === "boolean" ? "boolean" : "guidance",
    defaultValue: typeof value === "boolean" ? String(value) : "-",
    description: String(value),
  })) satisfies ApiTableRow[]
}

function getRegistrySourceUrl(source: string) {
  return `https://github.com/AhmadGalal85/Banhaten-design-system/blob/main/registry/${source}`
}

function toPascalCase(value: string) {
  return value
    .split("-")
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join("")
}

function toTitleCase(value: string) {
  return value
    .split("-")
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ")
}
