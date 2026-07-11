export type RegistryExportFile = {
  source: string
  target: string
}

export type RegistrySupportedExportModule = {
  source: string
  values: string[]
}

export type RegistryExportComponent = {
  files?: RegistryExportFile[]
  parts?: string[]
  supportedExports?: RegistrySupportedExportModule[]
}

export type ResolvedRegistryExportModule = RegistrySupportedExportModule & {
  importPath: string
}

export function buildRegistryImportSnippet(component: RegistryExportComponent) {
  const cssImports = (component.files || [])
    .filter((file) => file.target.endsWith(".css"))
    .map((file) => `import "${toImportPath(file.target)}"`)
  const compositionImports = resolveCompositionExportModules(component).map(
    ({ importPath, values }) => formatNamedImport(importPath, values)
  )

  return [...cssImports, ...compositionImports].join("\n")
}

export function getSupportedRuntimeExportNames(
  component: RegistryExportComponent
) {
  return [
    ...new Set(
      (component.supportedExports || []).flatMap((module) => module.values)
    ),
  ]
}

export function resolveSupportedExportModules(
  component: RegistryExportComponent
): ResolvedRegistryExportModule[] {
  return (component.supportedExports || []).map((module) => ({
    ...module,
    importPath: getImportPath(component, module.source),
  }))
}

export function resolveCompositionExportModules(
  component: RegistryExportComponent
): ResolvedRegistryExportModule[] {
  const modules = component.supportedExports || []
  const parts = component.parts || []
  const primarySource = modules.find((module) =>
    module.values.includes(parts[0] || "")
  )?.source
  const valuesBySource = new Map<string, string[]>()

  for (const part of parts) {
    const owner =
      modules.find(
        (module) =>
          module.source === primarySource && module.values.includes(part)
      ) || modules.find((module) => module.values.includes(part))

    if (!owner) {
      throw new Error(`Registry anatomy part "${part}" has no supported export module.`)
    }

    const values = valuesBySource.get(owner.source) || []
    values.push(part)
    valuesBySource.set(owner.source, values)
  }

  return modules
    .filter((module) => valuesBySource.has(module.source))
    .map((module) => ({
      source: module.source,
      values: valuesBySource.get(module.source) || [],
      importPath: getImportPath(component, module.source),
    }))
}

function getImportPath(component: RegistryExportComponent, source: string) {
  const file = (component.files || []).find((entry) => entry.source === source)
  if (!file) {
    throw new Error(`Supported export module "${source}" has no registry file target.`)
  }

  return toImportPath(file.target)
}

function formatNamedImport(importPath: string, values: string[]) {
  return values.length > 3
    ? `import {\n  ${values.join(",\n  ")},\n} from "${importPath}"`
    : `import { ${values.join(", ")} } from "${importPath}"`
}

function toImportPath(target: string) {
  return target
    .replace("{{ui}}", "@/components/ui")
    .replace(/\.(ts|tsx)$/, "")
}
