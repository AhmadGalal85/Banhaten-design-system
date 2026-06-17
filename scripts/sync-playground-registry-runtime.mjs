import fs from "node:fs/promises"
import path from "node:path"
import { fileURLToPath } from "node:url"

const repoRoot = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  ".."
)
const runtimeUiRoot = resolvePath("playground/.generated/registry/components/ui")

await resetRuntimeRoot()
await copyTree(resolvePath("registry/components"), runtimeUiRoot)
await copyTree(resolvePath("registry/assets"), path.join(runtimeUiRoot, "assets"))

console.log("Prepared playground registry runtime from registry/components.")

async function resetRuntimeRoot() {
  assertInsideRepo(runtimeUiRoot)
  await fs.rm(runtimeUiRoot, { force: true, recursive: true })
  await fs.mkdir(runtimeUiRoot, { recursive: true })
}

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

    await fs.mkdir(path.dirname(targetPath), { recursive: true })
    await fs.copyFile(sourcePath, targetPath)
  }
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
