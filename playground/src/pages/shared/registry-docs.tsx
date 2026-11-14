/// <reference types="vite/client" />

import * as React from "react"
import { CheckIcon, XIcon } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { KbdShortcut } from "@/components/ui/kbd"

import accessibilityStatusIndex from "../../../../registry/accessibility-status.json"
import componentChangesIndex from "../../../../registry/component-changes.json"
import registryIndex from "../../../../registry/index.json"
import componentContract from "../../../../registry/component-contract.json"
import {
  ApiTable,
  DocsAnchorNav,
  DocsCodePanel,
  DocsDataTable,
  DocsExampleCard,
  DocsSection,
  InlineCode,
  type ApiTableRow,
  type DocsAnchorNavItem,
} from "./docs"
import { doDontPreviews } from "./do-dont-previews"
import { SectionHeader } from "./inspector"
import {
  buildRegistryImportSnippet,
  resolveSupportedExportModules,
  type RegistryExportComponent,
  type RegistryExportFile,
  type RegistrySupportedExportModule,
} from "./registry-export-contract"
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
  | "guidance"
  | "keyboard"
  | "accessibility"
  | "changes"
  | "preview"
  | "installation"
  | "usage"
  | "examples"
  | "composition"
  | "api"
  | "visualReference"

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

  const title = getComponentTitle(componentId)
  const parts = getComponentParts(component)
  const navItems = getDocsNavItems(componentId)
  const importCode = buildRegistryImportSnippet(component)
  const installCode = `npx banhaten add ${componentId}`
  const exampleCode = useExampleSnippet(componentId, component)
  const usageCode = getUsageSnippet(componentId, component, exampleCode)
  const apiCode = useComponentApiSnippet(component)
  const compositionCode = `${installCode}\n\n${importCode}`
  const omittedSections = new Set(omitSections)

  return (
    <div data-registry-component-docs={componentId}>
      {showNav && <DocsAnchorNav items={navItems} />}

      {!omittedSections.has("guidance") && (
        <RegistryUsageGuidance componentId={componentId} />
      )}

      {!omittedSections.has("preview") && (
        <DocsSection
          id={`${componentId}-preview`}
          title="Preview"
          description={`The ${title} documentation starts with a live component preview and the registry source snippet beside it.`}
        >
          <DocsExampleCard
            id={`${componentId}-preview-card`}
            title={`${title} Preview`}
            description={component.description || `${title} rendered from the Banhaten registry.`}
            code={exampleCode}
            defaultView="preview"
          >
            <RegistryLivePreview
              component={component}
              componentId={componentId}
              title={title}
            />
          </DocsExampleCard>
        </DocsSection>
      )}

      {!omittedSections.has("installation") && (
        <DocsSection
          id={`${componentId}-installation`}
          title="Installation"
          description="Install the registry item, then import its documented composition parts from their configured UI modules."
        >
          <div className="grid gap-4">
            <DocsCodePanel title="CLI" code={installCode} language="bash" />
            <DocsCodePanel title="Imports" code={importCode} />
          </div>
        </DocsSection>
      )}

      {!omittedSections.has("usage") && (
        <DocsSection
          id={`${componentId}-usage`}
          title="Usage"
          description="Use the registry example as the source of truth for the component anatomy, props, and companion assets."
        >
          <DocsCodePanel title={`${title} Example`} code={usageCode} />
        </DocsSection>
      )}

      {!omittedSections.has("examples") && (
        <DocsSection
          id={`${componentId}-examples`}
          title="Examples"
          description="The component examples pair live coverage with the exact source files published by the registry."
        >
          <div className="grid gap-5">
            <DocsExampleCard
              id={`${componentId}-example-registry`}
              title="Registry Example"
              description="Preview the component family and switch to code to inspect the installed demo source."
              code={exampleCode}
            >
              <RegistryLivePreview
                component={component}
                componentId={componentId}
                title={title}
              />
            </DocsExampleCard>

            <DocsExampleCard
              id={`${componentId}-example-parts`}
              title="Anatomy And Assets"
              description="The curated composition anatomy and registry files that make up this component."
              code={compositionCode}
            >
              <RegistryPillList
                description="Curated, non-exhaustive composition anatomy from registry metadata."
                emptyLabel="Single component export"
                items={parts}
                label="Composition Parts"
              />
            </DocsExampleCard>
          </div>
        </DocsSection>
      )}

      {!omittedSections.has("composition") && (
        <DocsSection
          id={`${componentId}-composition`}
          title="Composition"
          description="Composition guidance keeps product behavior in application code while the component owns tokens, layout, direction, and accessibility primitives."
        >
          <div className="grid min-w-0 gap-5 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
            <div className="min-w-0 rounded-lg border border-border bg-background p-4">
              <h3 className="text-sm font-semibold">Pattern Notes</h3>
              <ul className="mt-3 grid gap-2 text-sm leading-6 text-muted-foreground">
                {getCompositionNotes(componentId, component).map((note) => (
                  <li key={note}>{note}</li>
                ))}
              </ul>
            </div>
            <DocsCodePanel title="Install And Import" code={compositionCode} />
          </div>
        </DocsSection>
      )}

      {!omittedSections.has("keyboard") && (
        <RegistryKeyboardSection componentId={componentId} />
      )}

      {!omittedSections.has("accessibility") && (
        <RegistryAccessibilityStatusSection componentId={componentId} />
      )}

      {!omittedSections.has("changes") && (
        <RegistryRecentChangesSection componentId={componentId} />
      )}

      {!omittedSections.has("api") && (
        <DocsSection
          id={`${componentId}-api`}
          title="API Reference"
          description="Reference machine-readable props and defaults, exhaustive runtime exports by module, composition anatomy, supported values, dependencies, files, and RTL behavior exposed by the registry entry."
        >
          <div className="grid gap-8">
            <div className="min-w-0">
              <h3 className="text-lg font-semibold tracking-normal">
                Public Contract
              </h3>
              <ApiTable
                ariaLabel={`${title} public API`}
                rows={getApiRows(componentId, component)}
              />
            </div>

            <DocsCodePanel title="TypeScript Props" code={apiCode} />

            <div className="grid gap-5 lg:grid-cols-2">
              <RegistryPillList
                description="Semantic token variables declared by this registry entry."
                emptyLabel="No component-specific variables"
                items={Array.isArray(component.tokens) ? component.tokens.map(String) : []}
                label="Token Contract"
              />
              <div className="rounded-md border border-border bg-background p-4">
                <SectionHeader
                  title="Accessibility Contract"
                  description="Keep native or Radix semantics, visible tokenized focus, keyboard reachability, inherited direction, and explicit product labels when composing this source."
                />
                <ul className="mt-4 grid gap-2 text-sm leading-6 text-muted-foreground">
                  <li>Do not remove accessible names, roles, states, descriptions, or live-region behavior.</li>
                  <li>Keep product copy and callbacks explicit; examples are not production defaults.</li>
                  <li>Verify focus order and directional keyboard behavior in both LTR and RTL.</li>
                </ul>
              </div>
            </div>

            <RegistryComponentRtlApi componentId={componentId} />

            <RegistryFilesTable component={component} />
          </div>
        </DocsSection>
      )}

      {!omittedSections.has("visualReference") && (
        <DocsSection
          id={`${componentId}-matrix`}
          title="Live Variants"
          description="The reference surface renders real component variations from the registry example instead of a static preview asset."
        >
          <RegistryLivePreview
            component={component}
            componentId={componentId}
            mode="reference"
            title={`${title} variants`}
          />
        </DocsSection>
      )}
    </div>
  )
}

export function RegistryComponentRtlApi({
  componentId,
}: {
  componentId: string
}) {
  const component = getRegistryComponent(componentId)

  if (!component) {
    return null
  }

  return (
    <div className="min-w-0">
      <h3
        id={`${componentId}-rtl-api`}
        className="text-lg font-semibold tracking-normal"
      >
        RTL Behavior
      </h3>
      <ApiTable
        ariaLabel={`${getComponentTitle(componentId)} RTL API`}
        rows={getRtlRows(component)}
      />
    </div>
  )
}

function RegistryFilesTable({ component }: { component: RegistryComponent }) {
  const files = component.files || []

  if (files.length === 0) {
    return null
  }

  return (
    <div className="min-w-0">
      <h3 className="text-lg font-semibold tracking-normal">Registry Files</h3>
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
        minWidth="680px"
        rows={files}
      />
    </div>
  )
}

function RegistryPillList({
  description,
  emptyLabel,
  items,
  label,
}: {
  description: string
  emptyLabel: string
  items: string[]
  label: string
}) {
  return (
    <div className="w-full rounded-md border border-border bg-muted/20 p-4">
      <SectionHeader
        title={label}
        description={items.length > 0 ? description : emptyLabel}
      />
      <div className="mt-4 flex flex-wrap gap-2">
        {(items.length > 0 ? items : [emptyLabel]).map((item) => (
          <span
            key={item}
            className="rounded-md border border-border bg-background px-2 py-1 text-xs font-medium"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}

/**
 * Everything above the page title: the lifecycle badges, then the Figma
 * library links when the contract has them.
 */
export function RegistryPageMeta({ componentId }: { componentId: string }) {
  return (
    <div className="flex flex-col gap-3">
      <RegistryLifecycleBadges componentId={componentId} />
      <RegistryFigmaLinks componentId={componentId} />
      <RegistryAgentDocLinks componentId={componentId} />
    </div>
  )
}

/** Matches componentDocPath in playground/scripts/agent-docs.mjs. */
function agentDocUrl(componentId: string) {
  const docId = componentId === "onboarding-step" ? "onboarding-step-list-item" : componentId
  return `/docs/design-system/components/${docId}.md`
}

/**
 * The same page as markdown, plus the llms.txt index, for coding agents and
 * anyone who wants the text. The dev server and the build both serve them.
 */
export function RegistryAgentDocLinks({ componentId }: { componentId: string }) {
  if (!getRegistryComponent(componentId)) {
    return null
  }

  const links = [
    { label: "Markdown", url: agentDocUrl(componentId), description: "this page as markdown" },
    { label: "llms.txt", url: "/llms.txt", description: "the index for coding agents" },
  ]

  return (
    <div
      className="flex flex-wrap items-center gap-x-4 gap-y-1"
      data-component-agent-docs={componentId}
    >
      <span className="text-sm text-muted-foreground">For agents</span>
      {links.map((link) => (
        <Button asChild inline key={link.url} size="sm" variant="link">
          <a
            aria-label={`${link.label}: ${link.description} (opens in a new tab)`}
            href={link.url}
            rel="noreferrer"
            target="_blank"
          >
            {link.label}
          </a>
        </Button>
      ))}
    </div>
  )
}

/**
 * The contract's Figma links: each main component, then the library page.
 * The same links sit in the markdown status block and `banhaten docs`.
 */
export function RegistryFigmaLinks({ componentId }: { componentId: string }) {
  const figma = getRegistryComponent(componentId)?.figma

  if (!figma) {
    return null
  }

  const links = [
    ...(figma.components ?? []),
    { name: "Library page", url: figma.page },
  ]

  return (
    <div
      className="flex flex-wrap items-center gap-x-4 gap-y-1"
      data-component-figma={componentId}
    >
      <span className="text-sm text-muted-foreground">Figma</span>
      {links.map((link) => (
        <Button asChild inline key={link.url} size="sm" variant="link">
          <a
            aria-label={`${link.name} in Figma (opens in a new tab)`}
            href={link.url}
            rel="noreferrer"
            target="_blank"
          >
            {link.name}
          </a>
        </Button>
      ))}
    </div>
  )
}

/**
 * Lifecycle, tier, and first release from the contract, shown beside the page
 * title so readers know the support promise before they read the API.
 */
export function RegistryLifecycleBadges({ componentId }: { componentId: string }) {
  const component = getRegistryComponent(componentId)

  if (!component?.lifecycle || !component.since) {
    return null
  }

  const lifecycle = lifecycleBadges[component.lifecycle]
  const unreleased = component.since === "unreleased"

  return (
    <div
      className="flex flex-wrap items-center gap-2"
      data-component-lifecycle={component.lifecycle}
      data-component-since={component.since}
    >
      <Badge color={lifecycle.color} type="dot">
        {lifecycle.label}
      </Badge>
      <Badge color="neutral">
        {component.status === "expanded" ? "Pattern" : "Component"}
      </Badge>
      <Badge color={unreleased ? "purple" : "neutral"}>
        {unreleased ? "Not released yet" : `Since ${component.since}`}
      </Badge>
    </div>
  )
}

/**
 * The contract's recommendedFor and avoidWhen, shown first on every component
 * page. The markdown docs and `banhaten docs` read the same two fields.
 */
export function RegistryUsageGuidance({ componentId }: { componentId: string }) {
  const component = getRegistryComponent(componentId)
  const recommended = component?.recommendedFor ?? []
  const avoid = component?.avoidWhen ?? []

  if (!component || (recommended.length === 0 && avoid.length === 0)) {
    return null
  }

  const title = getComponentTitle(componentId)

  return (
    <DocsSection
      id={`${componentId}-when-to-use`}
      title="When to use"
      description={`Where ${title} fits, and where another component does the job better. Coding agents read the same rules through banhaten docs ${componentId}.`}
    >
      <div className="grid gap-4 md:grid-cols-2" data-usage-guidance={componentId}>
        <UsageGuidanceList items={recommended} kind="use" title="Use it for" />
        <UsageGuidanceList items={avoid} kind="avoid" title="Avoid" />
      </div>
    </DocsSection>
  )
}

/** True when the contract has do/don't pairs. */
export function hasRegistryDoDont(componentId: string) {
  return (getRegistryComponent(componentId)?.doDont?.length ?? 0) > 0
}

/**
 * The contract's do/don't pairs, side by side. Pairs with an entry in
 * doDontPreviews show it live above the text.
 */
export function RegistryDoDont({ componentId }: { componentId: string }) {
  const pairs = getRegistryComponent(componentId)?.doDont ?? []

  if (pairs.length === 0) {
    return null
  }

  const title = getComponentTitle(componentId)

  return (
    <DocsSection
      id={`${componentId}-do-dont`}
      title="Do and don't"
      description={`The common ways ${title} gets misused, each next to what to do instead. The markdown page, banhaten docs and the MCP server carry the same pairs.`}
    >
      <div className="grid gap-6" data-do-dont={componentId}>
        {pairs.map((pair) => {
          const preview = doDontPreviews[`${componentId}/${pair.id}`]
          return (
            <div
              className="grid gap-4 md:grid-cols-2"
              data-do-dont-pair={pair.id}
              key={pair.id}
            >
              <DoDontCard kind="do" preview={preview?.do} text={pair.do} />
              <DoDontCard kind="dont" preview={preview?.dont} text={pair.dont} />
            </div>
          )
        })}
      </div>
    </DocsSection>
  )
}

function DoDontCard({
  kind,
  preview,
  text,
}: {
  kind: "do" | "dont"
  preview?: React.ReactNode
  text: string
}) {
  const isDo = kind === "do"
  const Icon = isDo ? CheckIcon : XIcon

  return (
    <figure
      className={`m-0 overflow-hidden rounded-lg border bg-background ${
        isDo
          ? "border-[var(--bh-border-success-strong)]"
          : "border-[var(--bh-border-danger-strong)]"
      }`}
      data-do-dont-card={kind}
    >
      {preview !== undefined && (
        <div
          className="flex min-h-32 items-center justify-center border-b border-border bg-[var(--bh-bg-subtle)] p-6"
          data-do-dont-preview={kind}
        >
          <div className="min-w-0 max-w-full">{preview}</div>
        </div>
      )}
      <figcaption className="flex gap-2.5 p-4 text-sm leading-6 text-muted-foreground">
        <Icon
          aria-hidden="true"
          className={`mt-1 size-4 shrink-0 ${
            isDo
              ? "text-[var(--bh-content-success-default)]"
              : "text-[var(--bh-content-danger-default)]"
          }`}
        />
        <span>
          <strong
            className={`font-semibold ${
              isDo
                ? "text-[var(--bh-content-success-strong)]"
                : "text-[var(--bh-content-danger-strong)]"
            }`}
          >
            {isDo ? "Do" : "Don't"}
          </strong>{" "}
          {text}
        </span>
      </figcaption>
    </figure>
  )
}

function UsageGuidanceList({
  items,
  kind,
  title,
}: {
  items: string[]
  kind: "use" | "avoid"
  title: string
}) {
  const Icon = kind === "use" ? CheckIcon : XIcon
  const iconClassName =
    kind === "use"
      ? "text-[var(--bh-content-success-default)]"
      : "text-[var(--bh-content-danger-default)]"

  return (
    <div
      className="rounded-lg border border-border bg-background p-5"
      data-usage-guidance-list={kind}
    >
      <h3 className="text-sm font-semibold text-foreground">{title}</h3>
      <ul className="mt-3 grid gap-2.5">
        {items.map((item) => (
          <li key={item} className="flex gap-2.5 text-sm text-muted-foreground">
            <Icon aria-hidden="true" className={`mt-0.5 size-4 shrink-0 ${iconClassName}`} />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

/** True when the contract documents keyboard interactions. */
export function hasRegistryKeyboard(componentId: string) {
  return (getRegistryComponent(componentId)?.keyboard?.length ?? 0) > 0
}

/**
 * The contract's keyboard table: every key the component responds to, with
 * the arrow keys described in reading order for RTL.
 */
type ComponentChange = {
  date: string | null
  details: string[]
  text: string
  type: string
  version: string
}

const componentChanges = componentChangesIndex as {
  components: Record<string, ComponentChange[]>
}

/** Matches recentChangesLimit in scripts/component-doc-contract.mjs. */
const recentChangesLimit = 6

const changeTypeColors: Record<string, "green" | "blue" | "amber" | "danger" | "neutral"> = {
  Added: "green",
  Changed: "blue",
  Fixed: "amber",
  Migration: "danger",
}

/** Renders the inline markdown changelog entries use: `code`, **bold** and [links](url). */
function InlineMarkdown({ text }: { text: string }) {
  const tokens = text.split(/(`[^`]+`|\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g)
  return (
    <>
      {tokens.map((token, index) => {
        if (token.startsWith("`") && token.endsWith("`")) {
          return (
            <code className="text-xs" key={index}>
              {token.slice(1, -1)}
            </code>
          )
        }
        if (token.startsWith("**") && token.endsWith("**")) {
          return (
            <strong className="font-medium text-foreground" key={index}>
              {token.slice(2, -2)}
            </strong>
          )
        }
        const link = token.match(/^\[([^\]]+)\]\(([^)]+)\)$/)
        if (link) {
          return /^https?:/.test(link[2]) ? (
            <a className="underline" href={link[2]} key={index} rel="noreferrer" target="_blank">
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

function changeReleaseLabel(change: ComponentChange) {
  if (change.version === "unreleased") return "Next release"
  return change.date ? `${change.version} · ${change.date}` : change.version
}

/**
 * The component's latest CHANGELOG.md entries, newest first. The markdown
 * page shows the same entries through recentChangesBlock.
 */
function RegistryRecentChangesSection({ componentId }: { componentId: string }) {
  const changes = componentChanges.components[componentId] ?? []
  const shown = changes.slice(0, recentChangesLimit)
  const title = getComponentTitle(componentId)
  const groups: { label: string; changes: ComponentChange[] }[] = []
  for (const change of shown) {
    const label = changeReleaseLabel(change)
    const last = groups[groups.length - 1]
    if (last?.label === label) last.changes.push(change)
    else groups.push({ label, changes: [change] })
  }

  return (
    <DocsSection
      id={`${componentId}-changes`}
      title="Recent changes"
      description={
        changes.length > shown.length
          ? `The latest ${shown.length} of ${changes.length} CHANGELOG.md entries about ${title}, newest first.`
          : `CHANGELOG.md entries about ${title}, newest first. Changes across the whole system live in CHANGELOG.md.`
      }
    >
      <div className="grid gap-6" data-recent-changes={componentId}>
        {groups.length === 0 && (
          <p className="text-sm leading-6 text-muted-foreground">
            No changelog entry is about {title} yet.
          </p>
        )}
        {groups.map((group) => (
          <div className="grid gap-3" key={group.label}>
            <h3 className="text-sm font-semibold">{group.label}</h3>
            <ul className="grid gap-3">
              {group.changes.map((change) => (
                <li
                  className="grid gap-2 rounded-md border border-border bg-background p-4 text-sm leading-6 text-muted-foreground"
                  data-recent-change={change.type}
                  key={`${change.version}|${change.text}`}
                >
                  <span>
                    <Badge color={changeTypeColors[change.type] ?? "neutral"}>
                      {change.type}
                    </Badge>
                  </span>
                  <span dir="auto">
                    <InlineMarkdown text={change.text} />
                  </span>
                  {change.details.length > 0 && (
                    <ul className="grid list-disc gap-1 ps-5">
                      {change.details.map((detail) => (
                        <li dir="auto" key={detail}>
                          <InlineMarkdown text={detail} />
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </DocsSection>
  )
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
      passes: true,
      status: "Passes in CI",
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
      passes: true,
      status: "Passes in CI",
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

function RegistryAccessibilityStatusSection({ componentId }: { componentId: string }) {
  const status = accessibilityStatus.components[componentId]

  if (!status) {
    return null
  }

  const title = getComponentTitle(componentId)

  return (
    <DocsSection
      id={`${componentId}-accessibility-status`}
      title="Accessibility status"
      description={`What the test suite proves for ${title}. Generated from the tests, so a check reads Tested only when a test case backs it. Open a file to see its test names.`}
    >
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
          minWidth="720px"
          rows={getAccessibilityStatusRows(status)}
        />
      </div>
    </DocsSection>
  )
}

function RegistryKeyboardSection({ componentId }: { componentId: string }) {
  const rows = getRegistryComponent(componentId)?.keyboard ?? []

  if (rows.length === 0) {
    return null
  }

  const title = getComponentTitle(componentId)
  const hasContext = rows.some((row) => row.context)

  return (
    <DocsSection
      id={`${componentId}-keyboard`}
      title="Keyboard"
      description={`Every key ${title} responds to. Where left and right matter, the action says what changes in RTL.`}
    >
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
          minWidth="640px"
          rows={rows}
        />
      </div>
    </DocsSection>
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
    { label: "When to use", href: `#${componentId}-when-to-use` },
    { label: "Preview", href: `#${componentId}-preview` },
    { label: "Installation", href: `#${componentId}-installation` },
    { label: "Usage", href: `#${componentId}-usage` },
    { label: "Examples", href: `#${componentId}-examples` },
    { label: "Composition", href: `#${componentId}-composition` },
    ...(hasRegistryKeyboard(componentId)
      ? [{ label: "Keyboard", href: `#${componentId}-keyboard` }]
      : []),
    ...(hasRegistryAccessibilityStatus(componentId)
      ? [{ label: "Accessibility", href: `#${componentId}-accessibility-status` }]
      : []),
    { label: "Changes", href: `#${componentId}-changes` },
    { label: "API Reference", href: `#${componentId}-api` },
    { label: "RTL", href: `#${componentId}-rtl-api` },
    { label: "Live Variants", href: `#${componentId}-matrix` },
  ]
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

function getUsageSnippet(
  componentId: string,
  component: RegistryComponent,
  exampleCode: string
) {

  if (exampleCode !== fallbackExampleSnippet(componentId, component)) {
    return exampleCode
  }

  return `${buildRegistryImportSnippet(component)}

export function Example() {
  return (
    <div className="flex flex-col gap-3">
      <${getComponentParts(component)[0]} />
    </div>
  )
}`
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
  const pattern = /(?:export\s+)?(?:type|interface)\s+[A-Za-z0-9_]*Props\b/g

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

function getCompositionNotes(
  componentId: string,
  component: RegistryComponent
) {
  const title = getComponentTitle(componentId)
  const notes = [
    `Install ${title} with the registry CLI so source, dependencies, and companion files stay together.`,
    "Use supported runtime exports from their documented modules instead of rebuilding tokenized markup locally.",
  ]

  if (component.registryDependencies?.length) {
    notes.push(
      `Install related registry items together when composing richer examples: ${component.registryDependencies.join(", ")}.`
    )
  }

  if (component.rtl) {
    notes.push(
      "Keep direction on the nearest product surface; the component metadata documents the expected RTL behavior."
    )
  }

  return notes
}

function getApiRows(_componentId: string, component: RegistryComponent) {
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
    ...Object.entries(component.props ?? {}).map(([name, prop]) => ({
      name,
      type: prop.type,
      defaultValue: formatRegistryPropDefault(prop.default),
      description: [prop.description, formatPropSince(prop.since)]
        .filter(Boolean)
        .join(" "),
    })),
  ]

  for (const key of capabilityKeys) {
    const value = component[key]

    if (!Array.isArray(value) || value.length === 0) {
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
