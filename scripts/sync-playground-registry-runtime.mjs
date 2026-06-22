import fs from "node:fs/promises"
import path from "node:path"
import { fileURLToPath } from "node:url"

const repoRoot = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  ".."
)
const runtimeUiRoot = resolvePath("playground/.generated/registry/components/ui")

const expectedTargets = new Set()
const stats = {
  copied: 0,
  removed: 0,
  unchanged: 0,
}

await fs.mkdir(runtimeUiRoot, { recursive: true })
await copyTree(resolvePath("registry/components"), runtimeUiRoot)
await copyTree(resolvePath("registry/assets"), path.join(runtimeUiRoot, "assets"))
await removeStaleTargets(runtimeUiRoot)

console.log(
  `Prepared playground registry runtime from registry/components. ${stats.copied} copied, ${stats.unchanged} unchanged, ${stats.removed} removed.`
)

async function copyTree(sourceRoot, targetRoot) {
  const dirents = await fs.readdir(sourceRoot, { withFileTypes: true })

  for (const dirent of dirents) {
    if (dirent.name.startsWith(".")) continue

    const sourcePath = path.join(sourceRoot, dirent.name)
    const targetPath = path.join(targetRoot, dirent.name)

    if (dirent.isDirectory()) {
      await fs.mkdir(targetPath, { recursive: true })
      await copyTree(sourcePath, targetPath)
      continue
    }

    if (!dirent.isFile()) continue

    expectedTargets.add(normalizePath(targetPath))
    await copyFileIfChanged(sourcePath, targetPath)
  }
}

async function copyFileIfChanged(sourcePath, targetPath) {
  const sourceContent = await fs.readFile(sourcePath)

  try {
    const targetContent = await fs.readFile(targetPath)

    if (sourceContent.equals(targetContent)) {
      stats.unchanged += 1
      return
    }
  } catch (error) {
    if (error.code !== "ENOENT") {
      throw error
    }
  }

  await fs.mkdir(path.dirname(targetPath), { recursive: true })
  await fs.copyFile(sourcePath, targetPath)
  stats.copied += 1
}

async function removeStaleTargets(targetRoot) {
  if (!(await pathExists(targetRoot))) return

  assertInsideRepo(targetRoot)
  const targetPaths = await listFiles(targetRoot)

  for (const targetPath of targetPaths) {
    if (expectedTargets.has(normalizePath(targetPath))) continue

    await fs.rm(targetPath, { force: true })
    stats.removed += 1
  }

  await removeEmptyDirectories(targetRoot)
}

async function listFiles(targetRoot) {
  const files = []
  const dirents = await fs.readdir(targetRoot, { withFileTypes: true })

  for (const dirent of dirents) {
    if (dirent.name.startsWith(".")) continue

    const childPath = path.join(targetRoot, dirent.name)

    if (dirent.isDirectory()) {
      files.push(...(await listFiles(childPath)))
      continue
    }

    if (dirent.isFile()) {
      files.push(childPath)
    }
  }

  return files
}

async function removeEmptyDirectories(targetRoot) {
  const dirents = await fs.readdir(targetRoot, { withFileTypes: true })

  for (const dirent of dirents) {
    if (!dirent.isDirectory()) continue

    const childPath = path.join(targetRoot, dirent.name)
    await removeEmptyDirectories(childPath)

    const remaining = await fs.readdir(childPath)
    if (remaining.length === 0) {
      await fs.rmdir(childPath)
    }
  }
}

async function pathExists(targetPath) {
  try {
    await fs.access(targetPath)
    return true
  } catch {
    return false
  }
}

function normalizePath(targetPath) {
  return path.resolve(targetPath).toLowerCase()
}

function resolvePath(relativePath) {
  return path.join(repoRoot, relativePath)
}

function assertInsideRepo(targetPath) {
  const resolvedTarget = path.resolve(targetPath)
  const relative = path.relative(repoRoot, resolvedTarget)

  if (relative.startsWith("..") || path.isAbsolute(relative)) {
    throw new Error(`Refusing to remove path outside repository: ${targetPath}`)
  }
}
