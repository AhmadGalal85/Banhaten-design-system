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

const mirrors = [
  {
    name: "core components",
    source: "registry/components",
    target: "playground/src/components/ui",
    skipSourceDirs: new Set(["expanded"]),
  },
  {
    name: "expanded components",
    source: "registry/components/expanded",
    target: "playground/src/banban-components",
  },
  {
    name: "registry assets",
    source: "registry/assets",
    target: "playground/src/assets",
  },
]

const results = []

for (const mirror of mirrors) {
  const result = shouldWrite
    ? await syncMirror(mirror)
    : await checkMirror(mirror)

  results.push(result)
}

const totalFiles = results.reduce((sum, result) => sum + result.sourceCount, 0)
const mirrorChangedCount = results.reduce(
  (sum, result) => sum + result.changed + result.missing + result.extra,
  0
)
const ownershipDiffs = await checkExpandedRegistryOwnership()

if (mirrorChangedCount === 0 && ownershipDiffs.length === 0) {
  console.log(`Registry mirrors and expanded ownership match (${totalFiles} files checked).`)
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
  if (ownershipDiffs.length === 0) {
    process.exit(0)
  }
}

if (mirrorChangedCount > 0) {
  console.error("Registry mirror drift detected.")
}
for (const result of results) {
  if (result.diffs.length === 0) continue

  console.error(`\n${result.name}:`)
  for (const diff of result.diffs) {
    console.error(`- ${diff.status} ${diff.file}`)
  }
}

if (ownershipDiffs.length > 0) {
  console.error("\nExpanded registry ownership drift detected.")
  for (const diff of ownershipDiffs) {
    console.error(`- ${diff}`)
  }
}

if (mirrorChangedCount > 0) {
  console.error("\nRun `npm run registry:sync` to refresh playground mirrors.")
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

async function readNewComponentPageIds() {
  const source = await fs.readFile(
    resolvePath("playground/src/new-components-page.tsx"),
    "utf8"
  )
  const match = source.match(
    /export type NewComponentPageId =([\s\S]*?)type PageDefinition/
  )
  if (!match) return []

  return [...match[1].matchAll(/\|\s*"([^"]+)"/g)].map((entry) => entry[1])
}

async function pathExists(targetPath) {
  try {
    await fs.access(targetPath)
    return true
  } catch {
    return false
  }
}
