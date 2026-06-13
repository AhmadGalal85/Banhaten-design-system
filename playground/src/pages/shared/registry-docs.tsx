/// <reference types="vite/client" />

import * as React from "react"

import registryIndex from "../../../../registry/index.json"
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
import { SectionHeader, SummaryChip } from "./inspector"

type RegistryFile = {
  source: string
  target: string
}

type RegistryComponent = {
  dependencies?: Record<string, string>
  description?: string
  examples?: string[]
  files?: RegistryFile[]
  parts?: string[]
  registryDependencies?: string[]
  rtl?: Record<string, string | boolean>
  status?: string
  [key: string]: unknown
}

type RegistryIndex = {
  components: Record<string, RegistryComponent>
}

type RegistryDocsSectionKey =
  | "preview"
  | "installation"
  | "usage"
  | "examples"
  | "composition"
  | "api"
  | "visualReference"

const registry = registryIndex as RegistryIndex

const registryExampleSources = import.meta.glob(
  "../../../../registry/examples/**/*.tsx",
  {
    eager: true,
    import: "default",
    query: "?raw",
  }
) as Record<string, string>

const componentTitleOverrides: Record<string, string> = {
  "activity-feed": "Activity Feed",
  "button-group": "Button Group",
  "command-bar": "Command Bar",
  "date-picker": "Date Picker",
  "file-upload": "File Upload",
  "onboarding-step": "Onboarding Step List Item",
  "page-header": "Page Header",
  "progress-slider": "Progress Slider",
  "radio-card": "Radio Card",
  "radio-group": "Radio Group",
  "social-button": "Social Button",
}

const previewSlugOverrides: Record<string, string> = {
  attribute: "descriptions",
  card: "card-surface",
  menu: "menu-dropdown",
  modal: "dialog-modal",
  "onboarding-step": "steps",
  progress: "progress-meter",
  "progress-slider": "slider-range",
  slider: "slider-range",
  tag: "tag-chip",
}

const capabilityLabels: Record<string, string> = {
  breakpoints: "Breakpoints",
  cardPositions: "Card Positions",
  colors: "Colors",
  densities: "Densities",
  features: "Features",
  indicators: "Indicators",
  intents: "Intents",
  itemKinds: "Item Kinds",
  itemTypes: "Item Types",
  labelPositions: "Label Positions",
  layouts: "Layouts",
  modes: "Modes",
  orientations: "Orientations",
  pointerPositions: "Pointer Positions",
  selectionTypes: "Selection Types",
  sizes: "Sizes",
  states: "States",
  styles: "Styles",
  tones: "Tones",
  types: "Types",
  valueModes: "Value Modes",
  variants: "Variants",
  widths: "Widths",
}

const capabilityKeys = Object.keys(capabilityLabels)

export function RegistryComponentDocs({
  componentId,
  omitSections = [],
}: {
  componentId: string
  omitSections?: RegistryDocsSectionKey[]
}) {
  const component = getRegistryComponent(componentId)

  if (!component) {
    return null
  }

  const title = getComponentTitle(componentId)
  const parts = getComponentParts(componentId, component)
  const status = component.status === "expanded" ? "Expanded" : "Core"
  const navItems = getDocsNavItems(componentId)
  const importCode = getImportSnippet(componentId, component)
  const installCode = `npx banhaten add ${componentId}`
  const usageCode = getUsageSnippet(componentId, component)
  const exampleCode = getExampleSnippet(componentId, component)
  const compositionCode = `${installCode}\n\n${importCode}`
  const omittedSections = new Set(omitSections)

  return (
    <div data-registry-component-docs={componentId}>
      <div className="-mt-4 mb-8 flex flex-wrap gap-2">
        <SummaryChip label="Registry" value={status} tone="success" />
        <SummaryChip label="Parts" value={String(parts.length)} />
        <SummaryChip
          label="Dependencies"
          value={String(Object.keys(component.dependencies || {}).length)}
        />
        <SummaryChip
          label="RTL"
          value={component.rtl ? "Documented" : "N/A"}
          tone={component.rtl ? "success" : "neutral"}
        />
      </div>

      <DocsAnchorNav items={navItems} />

      {!omittedSections.has("preview") && (
        <DocsSection
          id={`${componentId}-preview`}
          title="Preview"
          description={`The ${title} documentation starts with a visual preview and the registry source snippet beside it.`}
        >
          <DocsExampleCard
            id={`${componentId}-preview-card`}
            title={`${title} Preview`}
            description={component.description || `${title} rendered from the Banhaten registry.`}
            code={exampleCode}
            defaultView="preview"
          >
            <RegistryPreviewImage componentId={componentId} title={title} />
          </DocsExampleCard>
        </DocsSection>
      )}

      {!omittedSections.has("installation") && (
        <DocsSection
          id={`${componentId}-installation`}
          title="Installation"
          description="Install the registry item, then import its public parts from your configured UI folder."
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
          description="The component examples pair visual coverage with the exact source files published by the registry."
        >
          <div className="grid gap-5">
            <DocsExampleCard
              id={`${componentId}-example-registry`}
              title="Registry Example"
              description="Preview the component family and switch to code to inspect the installed demo source."
              code={exampleCode}
            >
              <RegistryPreviewImage componentId={componentId} title={title} />
            </DocsExampleCard>

            <DocsExampleCard
              id={`${componentId}-example-parts`}
              title="Parts And Assets"
              description="The exported parts and registry files that make up this component."
              code={compositionCode}
            >
              <RegistryPillList
                emptyLabel="Single component export"
                items={parts}
                label="Parts"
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

      {!omittedSections.has("api") && (
        <DocsSection
          id={`${componentId}-api`}
          title="API Reference"
          description="Reference the public parts, supported values, dependencies, files, and RTL behavior exposed by the registry entry."
        >
          <div className="grid gap-8">
            <div className="min-w-0">
              <h3 className="text-lg font-semibold tracking-normal">
                Public Contract
              </h3>
              <ApiTable rows={getApiRows(componentId, component)} />
            </div>

            <RegistryComponentRtlApi componentId={componentId} />

            <RegistryFilesTable component={component} />
          </div>
        </DocsSection>
      )}

      {!omittedSections.has("visualReference") && (
        <DocsSection
          id={`${componentId}-matrix`}
          title="Visual Reference"
          description="The preview asset documents the broader component variations that sit beside the interactive playground examples."
        >
          <RegistryPreviewImage
            componentId={componentId}
            title={`${title} variations`}
            wide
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
      <ApiTable rows={getRtlRows(component)} />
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
        columns={[
          {
            id: "source",
            header: "Source",
            render: (row) => <InlineCode>{row.source}</InlineCode>,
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

function RegistryPreviewImage({
  componentId,
  title,
  wide = false,
}: {
  componentId: string
  title: string
  wide?: boolean
}) {
  const [failed, setFailed] = React.useState(false)
  const previewSlug = previewSlugOverrides[componentId] || componentId
  const src = `/component-previews/${previewSlug}-variations.png`

  if (failed) {
    return (
      <div className="grid min-h-48 w-full place-items-center rounded-md border border-dashed border-border bg-muted/30 p-6 text-center">
        <div>
          <p className="text-sm font-semibold">{title}</p>
          <p className="mt-1 max-w-md text-sm leading-6 text-muted-foreground">
            The visual matrix for this component is documented in the
            interactive playground below.
          </p>
        </div>
      </div>
    )
  }

  return (
    <div
      className={
        wide
          ? "w-full overflow-hidden rounded-md border border-border bg-background"
          : "w-full max-w-[44rem] overflow-hidden rounded-md border border-border bg-background"
      }
    >
      <img
        alt={`${title} preview`}
        className="block h-auto w-full"
        loading="lazy"
        src={src}
        onError={() => setFailed(true)}
      />
    </div>
  )
}

function RegistryPillList({
  emptyLabel,
  items,
  label,
}: {
  emptyLabel: string
  items: string[]
  label: string
}) {
  return (
    <div className="w-full rounded-md border border-border bg-muted/20 p-4">
      <SectionHeader
        title={label}
        description={
          items.length > 0
            ? "Public exports from the registry metadata."
            : emptyLabel
        }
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

function getDocsNavItems(componentId: string): DocsAnchorNavItem[] {
  return [
    { label: "Preview", href: `#${componentId}-preview` },
    { label: "Installation", href: `#${componentId}-installation` },
    { label: "Usage", href: `#${componentId}-usage` },
    { label: "Examples", href: `#${componentId}-examples` },
    { label: "Composition", href: `#${componentId}-composition` },
    { label: "API Reference", href: `#${componentId}-api` },
    { label: "RTL", href: `#${componentId}-rtl-api` },
    { label: "Visual Reference", href: `#${componentId}-matrix` },
  ]
}

function getRegistryComponent(componentId: string) {
  return registry.components[componentId]
}

function getComponentTitle(componentId: string) {
  return componentTitleOverrides[componentId] || toTitleCase(componentId)
}

function getComponentParts(componentId: string, component: RegistryComponent) {
  return component.parts && component.parts.length > 0
    ? component.parts
    : [toPascalCase(componentId)]
}

function getImportSnippet(componentId: string, component: RegistryComponent) {
  const parts = getComponentParts(componentId, component)
  const importPath = getPrimaryImportPath(componentId, component)
  const cssImports = (component.files || [])
    .filter((file) => file.target.endsWith(".css"))
    .map((file) => `import "${toImportPath(file.target)}"`)
  const namedImport =
    parts.length > 3
      ? `import {\n  ${parts.join(",\n  ")},\n} from "${importPath}"`
      : `import { ${parts.join(", ")} } from "${importPath}"`

  return [...cssImports, namedImport].join("\n")
}

function getUsageSnippet(componentId: string, component: RegistryComponent) {
  const exampleCode = getExampleSnippet(componentId, component)

  if (exampleCode !== fallbackExampleSnippet(componentId, component)) {
    return exampleCode
  }

  return `${getImportSnippet(componentId, component)}

export function Example() {
  return (
    <div className="flex flex-col gap-3">
      <${getComponentParts(componentId, component)[0]} />
    </div>
  )
}`
}

function getExampleSnippet(componentId: string, component: RegistryComponent) {
  for (const examplePath of component.examples || []) {
    const normalizedPath = examplePath.replace(/\\/g, "/")
    const sourceKey = Object.keys(registryExampleSources).find((key) =>
      key.replace(/\\/g, "/").endsWith(normalizedPath)
    )

    if (sourceKey) {
      return registryExampleSources[sourceKey].trim()
    }
  }

  return fallbackExampleSnippet(componentId, component)
}

function fallbackExampleSnippet(
  componentId: string,
  component: RegistryComponent
) {
  return `${getImportSnippet(componentId, component)}

export function ${toPascalCase(componentId)}Example() {
  return <${getComponentParts(componentId, component)[0]} />
}`
}

function getCompositionNotes(
  componentId: string,
  component: RegistryComponent
) {
  const title = getComponentTitle(componentId)
  const notes = [
    `Install ${title} with the registry CLI so source, dependencies, and companion files stay together.`,
    "Use exported parts from the component package instead of rebuilding tokenized markup locally.",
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

function getApiRows(componentId: string, component: RegistryComponent) {
  const rows: ApiTableRow[] = [
    {
      name: "parts",
      type: "exports",
      defaultValue: "-",
      description: getComponentParts(componentId, component).join(", "),
    },
  ]

  for (const key of capabilityKeys) {
    const value = component[key]

    if (!Array.isArray(value) || value.length === 0) {
      continue
    }

    rows.push({
      name: key,
      type: capabilityLabels[key],
      defaultValue: String(value[0]),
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

function getPrimaryImportPath(componentId: string, component: RegistryComponent) {
  const codeFiles = (component.files || []).filter((file) =>
    /\.(ts|tsx)$/.test(file.target)
  )
  const exactFile =
    codeFiles.find((file) => {
      const sourceName = file.source.split(/[\\/]/).pop() || ""
      return toKebabCase(sourceName.replace(/\.(ts|tsx)$/, "")) === componentId
    }) || codeFiles[0]

  return exactFile
    ? toImportPath(exactFile.target)
    : `@/components/ui/${componentId}`
}

function toImportPath(target: string) {
  return target
    .replace("{{ui}}", "@/components/ui")
    .replace(/\.(ts|tsx)$/, "")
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

function toKebabCase(value: string) {
  return value
    .replace(/([a-z0-9])([A-Z])/g, "$1-$2")
    .replace(/[_\s]+/g, "-")
    .toLowerCase()
}
