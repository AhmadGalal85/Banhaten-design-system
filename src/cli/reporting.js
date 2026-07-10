import fs from "node:fs/promises"
import path from "node:path"

export function printResult(title, writes, dryRun, runtimeOptions) {
  if (runtimeOptions.json) {
    console.log(JSON.stringify({ dryRun, title, writes }, null, 2))
    return
  }

  if (runtimeOptions.silent) return

  console.log(`${dryRun ? "Dry run: " : ""}${title}`)
  for (const write of writes) {
    console.log(write.startsWith("--- ") ? write : `- ${write}`)
  }
}

export async function printInstallHint(cwd, writes, dryRun, runtimeOptions) {
  if (dryRun || runtimeOptions.json || runtimeOptions.silent) return

  const packageJsonChanged = writes.some((write) =>
    /^(wrote|updated) package\.json$/.test(write)
  )

  if (packageJsonChanged) {
    console.log(`\nNext: run ${await getInstallCommand(cwd)} to install the added dependencies.`)
  }
}

async function getInstallCommand(cwd) {
  const packageJson = await readJsonIfExists(path.join(cwd, "package.json"))
  const declaredPackageManager = parsePackageManager(packageJson?.packageManager)

  if (declaredPackageManager) return `${declaredPackageManager} install`

  const lockfileManagers = [
    ["pnpm-lock.yaml", "pnpm"],
    ["yarn.lock", "yarn"],
    ["bun.lockb", "bun"],
    ["bun.lock", "bun"],
    ["package-lock.json", "npm"],
    ["npm-shrinkwrap.json", "npm"],
  ]

  for (const [lockfile, manager] of lockfileManagers) {
    if (await exists(path.join(cwd, lockfile))) return `${manager} install`
  }

  return "npm install"
}

async function readJsonIfExists(filePath) {
  try {
    return JSON.parse(await fs.readFile(filePath, "utf8"))
  } catch (error) {
    if (error.code === "ENOENT") return null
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
  if (["npm", "pnpm", "yarn", "bun"].includes(name)) return name

  return null
}
