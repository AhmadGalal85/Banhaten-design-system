import * as React from "react"
import componentContract from "../../../../registry/component-contract.json"

type RegistryFile = {
  source: string
  target: string
}

export type RegistryLivePreviewComponent = {
  dependencies?: Record<string, string>
  examples?: string[]
  files?: RegistryFile[]
  parts?: string[]
  registryDependencies?: string[]
  rtl?: Record<string, string | boolean>
  status?: string
  supportedExports?: Array<{ source: string; values: string[] }>
  [key: string]: unknown
}

type LivePreviewMode = "example" | "reference"

type PreviewModule = Record<string, unknown>

const livePreviewLoaders = import.meta.glob(
  "../../../../registry/examples/**/*.tsx"
) as Record<string, () => Promise<PreviewModule>>
const livePreviewComponents = new Map<
  string,
  React.LazyExoticComponent<React.ComponentType>
>()

const capabilityLabels = componentContract.capabilities as Record<string, string>
const capabilityKeys = Object.keys(capabilityLabels)
const previewFocusRingInsetComponentIds = new Set([
  "autocomplete",
  "input",
  "input-otp",
  "select",
])

export function RegistryLivePreview({
  component,
  componentId,
  mode = "example",
  title,
}: {
  component: RegistryLivePreviewComponent
  componentId: string
  mode?: LivePreviewMode
  title: string
}) {
  const PreviewComponent = getLivePreviewComponent(component)

  if (!PreviewComponent) {
    return (
      <RegistryContractPreview
        component={component}
        componentId={componentId}
        title={title}
      />
    )
  }

  return (
    <div
      className={
        mode === "reference"
          ? "w-full min-w-0 overflow-auto rounded-lg border border-border bg-background p-4 md:p-6"
          : previewFocusRingInsetComponentIds.has(componentId)
            ? "w-full min-w-0 max-w-full overflow-auto p-[var(--bh-focus-ring-width)]"
            : "w-full min-w-0 max-w-full overflow-auto"
      }
      data-registry-live-preview={componentId}
    >
      <React.Suspense fallback={<PreviewLoadingState />}>
        <PreviewComponent />
      </React.Suspense>
    </div>
  )
}

function getLivePreviewComponent(component: RegistryLivePreviewComponent) {
  for (const examplePath of component.examples || []) {
    const normalizedPath = examplePath.replace(/\\/g, "/")
    const sourceKey = Object.keys(livePreviewLoaders).find((key) =>
      key.replace(/\\/g, "/").endsWith(normalizedPath)
    )

    if (!sourceKey) {
      continue
    }

    const cached = livePreviewComponents.get(sourceKey)

    if (cached) {
      return cached
    }

    const PreviewComponent = React.lazy(async () => {
      const previewModule = await livePreviewLoaders[sourceKey]()
      const demoExport = Object.entries(previewModule).find(
        ([name, value]) => name.endsWith("Demo") && typeof value === "function"
      )?.[1]

      if (!demoExport) {
        throw new Error(`Registry example ${examplePath} does not export a *Demo component.`)
      }

      return { default: demoExport as React.ComponentType }
    })

    livePreviewComponents.set(sourceKey, PreviewComponent)
    return PreviewComponent
  }

  return undefined
}

function PreviewLoadingState() {
  return (
    <div
      aria-label="Loading component preview"
      className="h-24 w-full animate-pulse rounded-md bg-muted"
      role="status"
    />
  )
}

function RegistryContractPreview({
  component,
  componentId,
  title,
}: {
  component: RegistryLivePreviewComponent
  componentId: string
  title: string
}) {
  const parts = component.parts || []
  const supportedExports = [
    ...new Set(
      (component.supportedExports || []).flatMap((module) => module.values)
    ),
  ]
  const capabilities = getCapabilityEntries(component)
  const dependencyNames = Object.keys(component.dependencies || {})
  const files = component.files || []
  const rtlEntries = Object.entries(component.rtl || {})

  return (
    <div
      className="w-full min-w-0 rounded-lg border border-border bg-muted/20 p-4 text-start"
      data-registry-contract-preview={componentId}
    >
      <div className="max-w-3xl">
        <h3 className="text-sm font-semibold">{title} Contract</h3>
        <p className="mt-1 text-sm leading-6 text-muted-foreground">
          No dedicated live demo is registered yet, so this panel renders the
          validated public runtime contract from registry metadata.
        </p>
      </div>

      <div className="mt-5 grid gap-4">
        <ContractSection title="Supported runtime exports">
          <ChipList items={supportedExports} />
        </ContractSection>

        <ContractSection title="Composition parts">
          <ChipList items={parts} />
        </ContractSection>

        {capabilities.length > 0 && (
          <div className="grid gap-3 md:grid-cols-2">
            {capabilities.map((entry) => (
              <ContractSection key={entry.key} title={entry.label}>
                <ChipList items={entry.values} />
              </ContractSection>
            ))}
          </div>
        )}

        <div className="grid gap-3 md:grid-cols-2">
          <ContractSection title="Dependencies">
            <ChipList
              emptyLabel="No package dependencies"
              items={dependencyNames}
            />
          </ContractSection>
          <ContractSection title="Registry dependencies">
            <ChipList
              emptyLabel="No registry dependencies"
              items={component.registryDependencies || []}
            />
          </ContractSection>
        </div>

        {rtlEntries.length > 0 && (
          <ContractSection title="RTL behavior">
            <dl className="grid gap-2 text-xs">
              {rtlEntries.map(([name, value]) => (
                <div
                  className="grid gap-1 rounded-md border border-border bg-background p-2"
                  key={name}
                >
                  <dt className="font-medium text-foreground">{name}</dt>
                  <dd className="leading-5 text-muted-foreground">
                    {String(value)}
                  </dd>
                </div>
              ))}
            </dl>
          </ContractSection>
        )}

        {files.length > 0 && (
          <ContractSection title="Files">
            <div className="grid gap-2 text-xs">
              {files.map((file) => (
                <div
                  className="grid gap-1 rounded-md border border-border bg-background p-2"
                  key={`${file.source}-${file.target}`}
                >
                  <span className="font-medium text-foreground">
                    {file.source}
                  </span>
                  <span className="text-muted-foreground">{file.target}</span>
                </div>
              ))}
            </div>
          </ContractSection>
        )}
      </div>
    </div>
  )
}

function ContractSection({
  children,
  title,
}: {
  children: React.ReactNode
  title: string
}) {
  return (
    <section className="min-w-0">
      <h4 className="text-xs font-semibold uppercase tracking-normal text-muted-foreground">
        {title}
      </h4>
      <div className="mt-2">{children}</div>
    </section>
  )
}

function ChipList({
  emptyLabel = "None",
  items,
}: {
  emptyLabel?: string
  items: string[]
}) {
  const values = items.length > 0 ? items : [emptyLabel]

  return (
    <div className="flex flex-wrap gap-2">
      {values.map((item) => (
        <span
          className="rounded-md border border-border bg-background px-2 py-1 text-xs font-medium"
          key={item}
        >
          {item}
        </span>
      ))}
    </div>
  )
}

function getCapabilityEntries(component: RegistryLivePreviewComponent) {
  return capabilityKeys
    .map((key) => {
      const value = component[key]

      if (!Array.isArray(value) || value.length === 0) {
        return null
      }

      return {
        key,
        label: capabilityLabels[key],
        values: value.map(String),
      }
    })
    .filter((entry): entry is { key: string; label: string; values: string[] } =>
      Boolean(entry)
    )
}
