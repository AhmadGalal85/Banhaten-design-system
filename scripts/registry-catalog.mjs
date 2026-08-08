import fs from "node:fs/promises"
import path from "node:path"
import { fileURLToPath } from "node:url"

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")

export const registryCatalogRoot = path.join(repoRoot, "registry", "catalog")
export const registryIndexPath = path.join(repoRoot, "registry", "index.json")

const manifestPath = path.join(registryCatalogRoot, "manifest.json")
const basePath = path.join(registryCatalogRoot, "base.json")
const componentsRoot = path.join(registryCatalogRoot, "components")
const componentNamePattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/

export async function readRegistryCatalog() {
  const manifest = await readJson(manifestPath)
  assertManifest(manifest)

  const expectedFiles = new Set(
    manifest.components.map((name) => `${name}.json`)
  )
  const actualFiles = new Set()

  for (const entry of await fs.readdir(componentsRoot, { withFileTypes: true })) {
    if (entry.name.startsWith(".")) continue
    if (!entry.isFile() || !entry.name.endsWith(".json")) {
      throw new Error(
        `Registry catalog component directory contains unsupported entry: ${entry.name}`
      )
    }
    actualFiles.add(entry.name)
  }

  const missing = [...expectedFiles].filter((file) => !actualFiles.has(file))
  const extra = [...actualFiles].filter((file) => !expectedFiles.has(file))
  if (missing.length > 0 || extra.length > 0) {
    throw new Error(
      [
        "Registry catalog manifest does not match its component files.",
        missing.length > 0 ? `Missing: ${missing.join(", ")}` : "",
        extra.length > 0 ? `Unlisted: ${extra.join(", ")}` : "",
      ]
        .filter(Boolean)
        .join(" ")
    )
  }

  const [base, ...componentEntries] = await Promise.all([
    readJson(basePath),
    ...manifest.components.map(async (name) => [
      name,
      await readJson(componentPath(name)),
    ]),
  ])

  assertPlainObject(base, "registry catalog base")
  for (const [name, component] of componentEntries) {
    assertPlainObject(component, `registry catalog component ${name}`)
    assertCapabilityDefaults(name, component)
  }

  return {
    manifest,
    base,
    components: Object.fromEntries(componentEntries),
  }
}

export function compileRegistryCatalog(catalog) {
  return {
    $schema: catalog.manifest.outputSchema,
    name: catalog.manifest.name,
    base: catalog.base,
    components: catalog.components,
  }
}

export async function compileRegistryIndex() {
  return compileRegistryCatalog(await readRegistryCatalog())
}

export function serializeRegistryJson(value) {
  return `${JSON.stringify(value, null, 2)}\n`
}

export async function writeRegistryIndex(registry = null) {
  const next = registry ?? (await compileRegistryIndex())
  await fs.writeFile(registryIndexPath, serializeRegistryJson(next), "utf8")
}

export async function writeRegistryComponent(name, component) {
  assertComponentName(name)
  assertPlainObject(component, `registry catalog component ${name}`)
  await fs.writeFile(
    componentPath(name),
    serializeRegistryJson(component),
    "utf8"
  )
}

function assertManifest(manifest) {
  assertPlainObject(manifest, "registry catalog manifest")

  const keys = Object.keys(manifest)
  const expectedKeys = ["outputSchema", "name", "components"]
  const missingKeys = expectedKeys.filter((key) => !keys.includes(key))
  const extraKeys = keys.filter((key) => !expectedKeys.includes(key))
  if (missingKeys.length > 0 || extraKeys.length > 0) {
    throw new Error(
      [
        "Registry catalog manifest has invalid fields.",
        missingKeys.length > 0 ? `Missing: ${missingKeys.join(", ")}` : "",
        extraKeys.length > 0 ? `Unsupported: ${extraKeys.join(", ")}` : "",
      ]
        .filter(Boolean)
        .join(" ")
    )
  }
  if (typeof manifest.outputSchema !== "string" || !manifest.outputSchema) {
    throw new Error("Registry catalog manifest outputSchema must be a string")
  }
  if (typeof manifest.name !== "string" || !manifest.name) {
    throw new Error("Registry catalog manifest name must be a string")
  }
  if (!Array.isArray(manifest.components) || manifest.components.length === 0) {
    throw new Error("Registry catalog manifest must list at least one component")
  }

  const names = new Set()
  for (const name of manifest.components) {
    assertComponentName(name)
    if (names.has(name)) {
      throw new Error(`Registry catalog manifest repeats component: ${name}`)
    }
    names.add(name)
  }
}

function assertComponentName(name) {
  if (typeof name !== "string" || !componentNamePattern.test(name)) {
    throw new Error(`Invalid registry catalog component name: ${String(name)}`)
  }
}

function assertPlainObject(value, label) {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    throw new Error(`${label} must be a JSON object`)
  }
}

function assertCapabilityDefaults(name, component) {
  if (component.defaults === undefined) return
  assertPlainObject(component.defaults, `registry catalog component ${name} defaults`)

  for (const [capability, defaultValue] of Object.entries(component.defaults)) {
    const values = component[capability]
    if (!Array.isArray(values)) {
      throw new Error(
        `Registry catalog component ${name} default "${capability}" does not name an array capability.`
      )
    }
    if (!values.includes(defaultValue)) {
      throw new Error(
        `Registry catalog component ${name} default "${capability}" must be one of: ${values.join(", ")}`
      )
    }
  }
}

function componentPath(name) {
  assertComponentName(name)
  return path.join(componentsRoot, `${name}.json`)
}

async function readJson(filePath) {
  try {
    return JSON.parse(await fs.readFile(filePath, "utf8"))
  } catch (error) {
    error.message = `${path.relative(repoRoot, filePath)}: ${error.message}`
    throw error
  }
}
