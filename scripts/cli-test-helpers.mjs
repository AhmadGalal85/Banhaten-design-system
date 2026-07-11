import assert from "node:assert/strict"
import { execFile } from "node:child_process"
import fs from "node:fs/promises"
import path from "node:path"
import { fileURLToPath } from "node:url"
import { promisify } from "node:util"

const execFileAsync = promisify(execFile)

export const repoRoot = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  ".."
)
export const cliPath = path.join(repoRoot, "src", "cli", "index.js")

export function runCliFrom(cwd, ...args) {
  return execFileAsync(process.execPath, [cliPath, ...args], {
    cwd,
    maxBuffer: 1024 * 1024 * 8,
    windowsHide: true,
  })
}

export async function runCliFailureFrom(cwd, ...args) {
  try {
    await runCliFrom(cwd, ...args)
  } catch (error) {
    return {
      stdout: error.stdout || "",
      stderr: error.stderr || "",
    }
  }

  assert.fail(`expected CLI command to fail: ${args.join(" ")}`)
}

export async function snapshotDirectory(
  root,
  directory = root,
  snapshot = {}
) {
  const entries = await fs.readdir(directory, { withFileTypes: true })
  entries.sort((left, right) => left.name.localeCompare(right.name))

  for (const entry of entries) {
    const target = path.join(directory, entry.name)
    const relativeTarget = path.relative(root, target).replaceAll("\\", "/")

    if (entry.isDirectory()) {
      snapshot[`${relativeTarget}/`] = null
      await snapshotDirectory(root, target, snapshot)
      continue
    }

    snapshot[relativeTarget] = (await fs.readFile(target)).toString("base64")
  }

  return snapshot
}

export async function assertMissing(targetPath) {
  await assert.rejects(fs.access(targetPath), { code: "ENOENT" })
}

export async function writeMinimalProject(
  root,
  { globalCss, packageJson, tsconfig, viteConfig } = {}
) {
  await fs.mkdir(path.join(root, "src", "app"), { recursive: true })
  await fs.writeFile(
    path.join(root, "src", "app", "globals.css"),
    globalCss ?? "@import \"tailwindcss\";\n",
    "utf8"
  )
  await fs.writeFile(
    path.join(root, "tsconfig.app.json"),
    tsconfig ?? `{
  "compilerOptions": {
    "target": "es2022",
    "moduleResolution": "bundler"
  },
  "include": ["src"]
}
`,
    "utf8"
  )

  if (viteConfig) {
    await fs.writeFile(path.join(root, "vite.config.ts"), viteConfig, "utf8")
  }

  if (packageJson) {
    await fs.writeFile(
      path.join(root, "package.json"),
      `${JSON.stringify(packageJson, null, 2)}\n`,
      "utf8"
    )
  }
}
