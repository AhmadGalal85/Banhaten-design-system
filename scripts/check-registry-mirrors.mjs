import fs from "node:fs/promises"
import path from "node:path"
import process from "node:process"
import { fileURLToPath } from "node:url"

const repoRoot = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  ".."
)
const shouldWrite = process.argv.includes("--write")
const registryIndexPath = resolvePath("registry/index.json")

const assetMirrors = [
  {
    name: "registry assets",
    source: "registry/assets",
    target: "playground/src/assets",
  },
]
const legacyComponentMirrorTargets = [
  {
    name: "core component source mirror",
    target: "playground/src/components/ui",
  },
  {
    name: "expanded component source mirror",
    target: "playground/src/banban-components",
  },
]

const results = []

for (const mirror of assetMirrors) {
  const result = shouldWrite
    ? await syncMirror(mirror)
    : await checkMirror(mirror)

  results.push(result)
}

const totalFiles = results.reduce((sum, result) => sum + result.sourceCount, 0)
const assetMirrorChangedCount = results.reduce(
  (sum, result) => sum + result.changed + result.missing + result.extra,
  0
)
const legacyComponentMirrorResult = shouldWrite
  ? await removeLegacyComponentMirrorTargets()
  : await checkLegacyComponentMirrorTargets()
const aliasDiffs = await checkPlaygroundRegistryAliases()
const ownershipDiffs = await checkExpandedRegistryOwnership()
const contractDiffs = await checkRegistryContract()

if (
  assetMirrorChangedCount === 0 &&
  legacyComponentMirrorResult.diffs.length === 0 &&
  aliasDiffs.length === 0 &&
  ownershipDiffs.length === 0 &&
  contractDiffs.length === 0
) {
  console.log(
    `Registry assets, dependency closure, file ownership, playground runtime aliases, and expanded ownership match (${totalFiles} mirrored files checked).`
  )
  process.exit(0)
}

if (shouldWrite) {
  for (const result of results) {
    if (result.changed || result.missing || result.extra) {
      console.log(
        `Synced ${result.name}: ${result.changed} updated, ${result.missing} added, ${result.extra} removed.`
      )
    }
  }
  if (legacyComponentMirrorResult.removed.length > 0) {
    console.log(
      `Removed legacy component mirrors: ${legacyComponentMirrorResult.removed
        .map((entry) => entry.target)
        .join(", ")}.`
    )
  }
  if (
    legacyComponentMirrorResult.diffs.length === 0 &&
    aliasDiffs.length === 0 &&
    ownershipDiffs.length === 0 &&
    contractDiffs.length === 0
  ) {
    process.exit(0)
  }
}

if (assetMirrorChangedCount > 0) {
  console.error("Registry asset mirror drift detected.")
}
for (const result of results) {
  if (result.diffs.length === 0) continue

  console.error(`\n${result.name}:`)
  for (const diff of result.diffs) {
    console.error(`- ${diff.status} ${diff.file}`)
  }
}

if (legacyComponentMirrorResult.diffs.length > 0) {
  console.error("\nLegacy playground component mirrors detected.")
  for (const diff of legacyComponentMirrorResult.diffs) {
    console.error(`- ${diff}`)
  }
}

if (aliasDiffs.length > 0) {
  console.error("\nPlayground registry alias drift detected.")
  for (const diff of aliasDiffs) {
    console.error(`- ${diff}`)
  }
}

if (ownershipDiffs.length > 0) {
  console.error("\nExpanded registry ownership drift detected.")
  for (const diff of ownershipDiffs) {
    console.error(`- ${diff}`)
  }
}

if (contractDiffs.length > 0) {
  console.error("\nRegistry contract violations detected.")
  for (const diff of contractDiffs) {
    console.error(`- ${diff}`)
  }
}

if (assetMirrorChangedCount > 0) {
  console.error("\nRun `npm run registry:sync` to refresh playground asset mirrors.")
}
if (legacyComponentMirrorResult.diffs.length > 0) {
  console.error(
    "\nRun `npm run registry:sync` to remove legacy playground component mirrors."
  )
}
process.exit(1)

async function checkMirror(mirror) {
  const sourceRoot = resolvePath(mirror.source)
  const targetRoot = resolvePath(mirror.target)
  const sourceFiles = await listFiles(sourceRoot, mirror.skipSourceDirs)
  const targetFiles = await listFiles(targetRoot)
  const diffs = []

  for (const [relativePath, sourcePath] of sourceFiles) {
    const targetPath = targetFiles.get(relativePath)

    if (!targetPath) {
      diffs.push({ status: "missing", file: relativePath })
      continue
    }

    if (!(await filesEqual(sourcePath, targetPath))) {
      diffs.push({ status: "changed", file: relativePath })
    }
  }

  for (const relativePath of targetFiles.keys()) {
    if (!sourceFiles.has(relativePath)) {
      diffs.push({ status: "extra", file: relativePath })
    }
  }

  return summarize(mirror.name, sourceFiles.size, diffs)
}

async function syncMirror(mirror) {
  const sourceRoot = resolvePath(mirror.source)
  const targetRoot = resolvePath(mirror.target)
  const before = await checkMirror(mirror)
  const sourceFiles = await listFiles(sourceRoot, mirror.skipSourceDirs)
  const targetFiles = await listFiles(targetRoot)

  for (const [relativePath, sourcePath] of sourceFiles) {
    const targetPath = path.join(targetRoot, relativePath)
    await fs.mkdir(path.dirname(targetPath), { recursive: true })
    await fs.copyFile(sourcePath, targetPath)
  }

  for (const [relativePath, targetPath] of targetFiles) {
    if (!sourceFiles.has(relativePath)) {
      await fs.rm(targetPath, { force: true })
    }
  }

  await pruneEmptyDirectories(targetRoot)
  return before
}

async function listFiles(root, skipDirs = new Set()) {
  const entries = new Map()

  await walk(root)
  return new Map(
    [...entries.entries()].sort(([left], [right]) => left.localeCompare(right))
  )

  async function walk(currentPath) {
    const dirents = await fs.readdir(currentPath, { withFileTypes: true })

    for (const dirent of dirents) {
      if (dirent.name.startsWith(".")) continue
      if (dirent.isDirectory() && skipDirs.has(dirent.name)) continue

      const entryPath = path.join(currentPath, dirent.name)
      if (dirent.isDirectory()) {
        await walk(entryPath)
        continue
      }

      if (!dirent.isFile()) continue

      const relativePath = path
        .relative(root, entryPath)
        .split(path.sep)
        .join("/")

      entries.set(relativePath, entryPath)
    }
  }
}

async function filesEqual(leftPath, rightPath) {
  const [left, right] = await Promise.all([
    fs.readFile(leftPath),
    fs.readFile(rightPath),
  ])

  return left.equals(right)
}

async function pruneEmptyDirectories(root) {
  const dirents = await fs.readdir(root, { withFileTypes: true })

  for (const dirent of dirents) {
    if (!dirent.isDirectory()) continue

    const childPath = path.join(root, dirent.name)
    await pruneEmptyDirectories(childPath)

    const remaining = await fs.readdir(childPath)
    if (remaining.length === 0) {
      await fs.rmdir(childPath)
    }
  }
}

function summarize(name, sourceCount, diffs) {
  return {
    name,
    sourceCount,
    diffs,
    changed: diffs.filter((diff) => diff.status === "changed").length,
    missing: diffs.filter((diff) => diff.status === "missing").length,
    extra: diffs.filter((diff) => diff.status === "extra").length,
  }
}

function resolvePath(relativePath) {
  return path.join(repoRoot, relativePath)
}

async function checkLegacyComponentMirrorTargets() {
  const diffs = []

  for (const mirror of legacyComponentMirrorTargets) {
    const targetRoot = resolvePath(mirror.target)
    if (!(await pathExists(targetRoot))) continue

    const files = await listFiles(targetRoot)
    if (files.size === 0) continue

    diffs.push(
      `${mirror.name} still has ${files.size} file(s) at ${mirror.target}; playground components must resolve through the generated runtime under playground/.generated`
    )
  }

  return { diffs, removed: [] }
}

async function removeLegacyComponentMirrorTargets() {
  const removed = []

  for (const mirror of legacyComponentMirrorTargets) {
    const targetRoot = resolvePath(mirror.target)
    if (!(await pathExists(targetRoot))) continue

    assertInsideRepo(targetRoot)
    await fs.rm(targetRoot, { force: true, recursive: true })
    removed.push(mirror)
  }

  return { diffs: [], removed }
}

async function checkPlaygroundRegistryAliases() {
  const diffs = []
  const viteConfig = await fs.readFile(
    resolvePath("playground/vite.config.ts"),
    "utf8"
  )
  const tsconfig = JSON.parse(
    await fs.readFile(resolvePath("playground/tsconfig.json"), "utf8")
  )
  const playgroundPackage = JSON.parse(
    await fs.readFile(resolvePath("playground/package.json"), "utf8")
  )
  const paths = tsconfig.compilerOptions?.paths || {}
  const scripts = playgroundPackage.scripts || {}

  if (!viteConfig.includes("const registryRuntimeUiRoot =")) {
    diffs.push("playground/vite.config.ts must define registryRuntimeUiRoot")
  }
  if (!viteConfig.includes("find: /^@\\/components\\/ui\\/(.+)$/")) {
    diffs.push(
      "Vite must alias @/components/ui/* to playground/.generated/registry/components/ui"
    )
  }
  if (!viteConfig.includes("find: /^@\\/banban-components\\/(.+)$/")) {
    diffs.push(
      "Vite must alias @/banban-components/* to playground/.generated/registry/components/ui/expanded"
    )
  }

  expectPathAlias(
    paths,
    "@/components/ui/*",
    "./.generated/registry/components/ui/*",
    diffs
  )
  expectPathAlias(
    paths,
    "@/banban-components/*",
    "./.generated/registry/components/ui/expanded/*",
    diffs
  )
  expectPathAlias(paths, "@/lib/utils", "../registry/utils/cn", diffs)
  expectScript(
    scripts,
    "prepare:registry-runtime",
    "node ../scripts/sync-playground-registry-runtime.mjs",
    diffs
  )
  expectScriptIncludes(scripts, "predev", "prepare:registry-runtime", diffs)
  expectScriptIncludes(scripts, "pretest", "prepare:registry-runtime", diffs)
  expectScriptIncludes(scripts, "pretest:backgrounds", "prepare:registry-runtime", diffs)
  expectScriptIncludes(scripts, "pretest:components", "prepare:registry-runtime", diffs)
  expectScriptIncludes(scripts, "pretest:docs", "prepare:registry-runtime", diffs)
  expectScriptIncludes(scripts, "prebuild", "prepare:registry-runtime", diffs)

  return diffs
}

function expectPathAlias(paths, alias, expectedTarget, diffs) {
  const actual = paths[alias]

  if (!Array.isArray(actual) || actual.length !== 1 || actual[0] !== expectedTarget) {
    diffs.push(
      `TypeScript path ${alias} must point at ${expectedTarget}`
    )
  }
}

function expectScript(scripts, scriptName, expectedCommand, diffs) {
  if (scripts[scriptName] !== expectedCommand) {
    diffs.push(`playground package script ${scriptName} must be "${expectedCommand}"`)
  }
}

function expectScriptIncludes(scripts, scriptName, expectedText, diffs) {
  if (typeof scripts[scriptName] !== "string" || !scripts[scriptName].includes(expectedText)) {
    diffs.push(`playground package script ${scriptName} must run ${expectedText}`)
  }
}

async function checkExpandedRegistryOwnership() {
  const diffs = []
  const registry = JSON.parse(await fs.readFile(registryIndexPath, "utf8"))
  const components = registry.components || {}
  const expandedEntries = Object.entries(components).filter(
    ([, component]) => component.status === "expanded"
  )
  const expandedByName = new Map(expandedEntries)
  const pageIds = await readNewComponentPageIds()
  const declaredExpandedSources = new Set()

  for (const pageId of pageIds) {
    const component = expandedByName.get(pageId)
    if (!component) {
      diffs.push(`missing expanded registry entry for playground page "${pageId}"`)
    }
  }

  for (const [name, component] of expandedEntries) {
    if (!component.dependencies || Array.isArray(component.dependencies)) {
      diffs.push(`expanded component "${name}" must declare dependencies`)
    }

    if (!Array.isArray(component.files) || component.files.length === 0) {
      diffs.push(`expanded component "${name}" must declare files`)
      continue
    }

    if (!Array.isArray(component.examples) || component.examples.length === 0) {
      diffs.push(`expanded component "${name}" must declare examples`)
    }

    for (const file of component.files) {
      if (!file.source || !file.target) {
        diffs.push(`expanded component "${name}" has an invalid file entry`)
        continue
      }

      const normalizedSource = file.source.split("\\").join("/")
      if (normalizedSource.startsWith("components/expanded/")) {
        declaredExpandedSources.add(normalizedSource)
      }

      if (!(await pathExists(path.join(resolvePath("registry"), normalizedSource)))) {
        diffs.push(`expanded component "${name}" references missing file "${normalizedSource}"`)
      }
    }

    for (const example of component.examples || []) {
      const normalizedExample = String(example).split("\\").join("/")
      if (!(await pathExists(path.join(resolvePath("registry"), normalizedExample)))) {
        diffs.push(`expanded component "${name}" references missing example "${normalizedExample}"`)
      }
    }
  }

  const expandedSourceRoot = resolvePath("registry/components/expanded")
  const expandedSourceFiles = await listFiles(expandedSourceRoot)
  for (const relativePath of expandedSourceFiles.keys()) {
    const registryPath = `components/expanded/${relativePath}`
    if (!declaredExpandedSources.has(registryPath)) {
      diffs.push(`unowned expanded source "${registryPath}"`)
    }
  }

  return diffs
}

async function checkRegistryContract() {
  const diffs = []
  const registry = JSON.parse(await fs.readFile(registryIndexPath, "utf8"))
  const components = registry.components || {}
  const targetOwners = new Map()
  const allowedBaseDependencies = new Set([
    ...Object.keys(registry.base?.dependencies || {}),
    "react",
    "react-dom",
  ])

  for (const [name, component] of Object.entries(components)) {
    const declaredDependencies = new Set([
      ...allowedBaseDependencies,
      ...Object.keys(component.dependencies || {}),
    ])

    for (const dependency of component.registryDependencies || []) {
      if (!components[dependency]) {
        diffs.push(`component "${name}" references unknown registry dependency "${dependency}"`)
      }
    }

    for (const file of component.files || []) {
      const normalizedTarget = normalizeSlashes(file.target || "")
      const existingOwner = targetOwners.get(normalizedTarget)
      if (existingOwner) {
        diffs.push(
          `target "${normalizedTarget}" is owned by both "${existingOwner}" and "${name}"`
        )
      } else if (normalizedTarget) {
        targetOwners.set(normalizedTarget, name)
      }

      if (!/\.[cm]?[jt]sx?$/.test(file.source || "")) continue

      const sourcePath = path.join(resolvePath("registry"), file.source)
      if (!(await pathExists(sourcePath))) continue

      const source = await fs.readFile(sourcePath, "utf8")
      for (const specifier of readModuleSpecifiers(source)) {
        const packageName = getPackageName(specifier)
        if (!packageName || declaredDependencies.has(packageName)) continue

        diffs.push(
          `component "${name}" imports "${packageName}" in ${file.source} without declaring it`
        )
      }
    }
  }

  for (const name of Object.keys(components)) {
    visit(name, [])
  }

  return [...new Set(diffs)].sort()

  function visit(name, ancestry) {
    if (ancestry.includes(name)) {
      diffs.push(
        `registry dependency cycle: ${[...ancestry.slice(ancestry.indexOf(name)), name].join(" -> ")}`
      )
      return
    }

    for (const dependency of components[name]?.registryDependencies || []) {
      if (components[dependency]) visit(dependency, [...ancestry, name])
    }
  }
}

function readModuleSpecifiers(source) {
  const specifiers = []
  const staticImportPattern =
    /(?:import|export)\s+(?:type\s+)?(?:[^"']*?\s+from\s+)?["']([^"']+)["']/g
  const dynamicImportPattern = /import\(\s*["']([^"']+)["']\s*\)/g

  for (const match of source.matchAll(staticImportPattern)) {
    specifiers.push(match[1])
  }
  for (const match of source.matchAll(dynamicImportPattern)) {
    specifiers.push(match[1])
  }

  return specifiers
}

function getPackageName(specifier) {
  if (
    specifier.startsWith(".") ||
    specifier.startsWith("@/") ||
    specifier.startsWith("~/") ||
    specifier.startsWith("node:")
  ) {
    return undefined
  }

  if (specifier.startsWith("@")) {
    return specifier.split("/").slice(0, 2).join("/")
  }

  return specifier.split("/")[0]
}

function normalizeSlashes(value) {
  return String(value).split("\\").join("/")
}

async function readNewComponentPageIds() {
  const source = await fs.readFile(
    resolvePath("playground/src/app/page-definitions.ts"),
    "utf8"
  )
  const definitionsMatch = source.match(
    /export const staticPageDefinitions = \[([\s\S]*?)\] as const/
  )
  if (!definitionsMatch) return []

  return readTopLevelObjectLiterals(definitionsMatch[1])
    .map((definition) => {
      const id = definition.match(/\bid:\s*"([^"]+)"/)?.[1]
      const kind = definition.match(/\bkind:\s*"([^"]+)"/)?.[1]
      const installable = !/\binstallable:\s*false\b/.test(definition)

      return kind === "new-component" && installable ? id : undefined
    })
    .filter(Boolean)
}

function readTopLevelObjectLiterals(source) {
  const objects = []
  let depth = 0
  let objectStart = -1
  let inString = false
  let quote = ""
  let escaped = false

  for (let index = 0; index < source.length; index += 1) {
    const char = source[index]

    if (inString) {
      if (escaped) {
        escaped = false
        continue
      }
      if (char === "\\") {
        escaped = true
        continue
      }
      if (char === quote) {
        inString = false
        quote = ""
      }
      continue
    }

    if (char === "\"" || char === "'" || char === "`") {
      inString = true
      quote = char
      continue
    }

    if (char === "{") {
      if (depth === 0) {
        objectStart = index
      }
      depth += 1
      continue
    }

    if (char === "}") {
      depth -= 1
      if (depth === 0 && objectStart >= 0) {
        objects.push(source.slice(objectStart, index + 1))
        objectStart = -1
      }
    }
  }

  return objects
}

async function pathExists(targetPath) {
  try {
    await fs.access(targetPath)
    return true
  } catch {
    return false
  }
}

function assertInsideRepo(targetPath) {
  const resolvedTarget = path.resolve(targetPath)
  const relative = path.relative(repoRoot, resolvedTarget)

  if (relative.startsWith("..") || path.isAbsolute(relative)) {
    throw new Error(`Refusing to remove path outside repository: ${targetPath}`)
  }
}
