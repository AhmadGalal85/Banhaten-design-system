import fs from "node:fs/promises"
import path from "node:path"

const LOCKFILES = [
  { manager: "pnpm", name: "pnpm-lock.yaml" },
  { manager: "yarn", name: "yarn.lock" },
  { manager: "bun", name: "bun.lockb" },
  { manager: "bun", name: "bun.lock" },
  { manager: "npm", name: "npm-shrinkwrap.json" },
  { manager: "npm", name: "package-lock.json" },
]

export async function resolvePackageManagerContext(cwd) {
  const projectRoot = path.resolve(cwd)
  const localContext = await inspectPackageManagerRoot(projectRoot)
  if (localContext) return localContext

  const workspaceRoot = await findWorkspaceRoot(projectRoot)
  if (workspaceRoot) {
    const workspaceContext = await inspectPackageManagerRoot(workspaceRoot)
    if (workspaceContext) return workspaceContext
  }

  return {
    lockfilePath: null,
    manager: "npm",
    root: projectRoot,
  }
}

async function inspectPackageManagerRoot(root) {
  const packageJson = await readJsonIfValid(path.join(root, "package.json"))
  const declaredManager = parsePackageManager(packageJson?.packageManager)

  if (declaredManager) {
    const lockfile = await findManagerLockfile(root, declaredManager)
    return {
      lockfilePath: lockfile ? path.join(root, lockfile.name) : null,
      manager: declaredManager,
      root,
    }
  }

  for (const lockfile of LOCKFILES) {
    if (await exists(path.join(root, lockfile.name))) {
      return {
        lockfilePath: path.join(root, lockfile.name),
        manager: lockfile.manager,
        root,
      }
    }
  }

  return null
}

async function findWorkspaceRoot(projectRoot) {
  let directory = projectRoot

  while (true) {
    if (directory !== projectRoot) {
      if (await isWorkspaceRoot(directory, projectRoot)) return directory
    }

    if (await exists(path.join(directory, ".git"))) return null

    const parent = path.dirname(directory)
    if (parent === directory) return null
    directory = parent
  }
}

async function isWorkspaceRoot(candidate, projectRoot) {
  if (await exists(path.join(candidate, "pnpm-workspace.yaml"))) return true

  const packageJson = await readJsonIfValid(path.join(candidate, "package.json"))
  const patterns = Array.isArray(packageJson?.workspaces)
    ? packageJson.workspaces
    : packageJson?.workspaces?.packages

  if (!Array.isArray(patterns)) return false

  const relativeProject = path.relative(candidate, projectRoot).replaceAll("\\", "/")
  let matches = false

  for (const value of patterns) {
    if (typeof value !== "string") continue
    const negated = value.startsWith("!")
    const pattern = negated ? value.slice(1) : value
    if (workspacePatternMatches(pattern, relativeProject)) {
      matches = !negated
    }
  }

  return matches
}

function workspacePatternMatches(pattern, value) {
  const normalized = pattern.replace(/^\.\//, "").replace(/\/$/, "")
  if (!normalized || /[{}[\]()]/.test(normalized)) return false

  let expression = "^"
  for (let index = 0; index < normalized.length; index += 1) {
    const character = normalized[index]
    if (character === "*" && normalized[index + 1] === "*") {
      expression += ".*"
      index += 1
    } else if (character === "*") {
      expression += "[^/]*"
    } else if (character === "?") {
      expression += "[^/]"
    } else {
      expression += character.replace(/[\\^$.*+?()[\]{}|]/g, "\\$&")
    }
  }

  return new RegExp(`${expression}$`).test(value)
}

async function findManagerLockfile(root, manager) {
  for (const lockfile of LOCKFILES) {
    if (
      lockfile.manager === manager &&
      await exists(path.join(root, lockfile.name))
    ) {
      return lockfile
    }
  }

  return null
}

async function readJsonIfValid(filePath) {
  try {
    return JSON.parse(await fs.readFile(filePath, "utf8"))
  } catch (error) {
    if (error.code === "ENOENT" || error instanceof SyntaxError) return null
    throw error
  }
}

async function exists(filePath) {
  try {
    await fs.access(filePath)
    return true
  } catch {
    return false
  }
}

function parsePackageManager(packageManager) {
  if (typeof packageManager !== "string") return null

  const name = packageManager.split("@")[0]
  return ["npm", "pnpm", "yarn", "bun"].includes(name) ? name : null
}
