#!/usr/bin/env node

import { execFile } from "node:child_process"
import fs from "node:fs/promises"
import os from "node:os"
import path from "node:path"
import process from "node:process"
import { fileURLToPath } from "node:url"
import { promisify } from "node:util"

const execFileAsync = promisify(execFile)
const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const playgroundNodeModules = path.join(repoRoot, "playground", "node_modules")
const versions = {
  "@types/react": readRequiredOption("--react-types"),
  "@types/react-dom": readRequiredOption("--react-dom-types"),
  react: readRequiredOption("--react"),
  "react-dom": readRequiredOption("--react-dom"),
}
const tempRoot = await fs.mkdtemp(path.join(os.tmpdir(), "banhaten-react-"))

try {
  await fs.writeFile(
    path.join(tempRoot, "package.json"),
    `${JSON.stringify(
      {
        name: "banhaten-react-compatibility",
        private: true,
        version: "0.0.0",
        dependencies: versions,
      },
      null,
      2
    )}\n`,
    "utf8"
  )
  await execFileAsync(
    process.platform === "win32" ? "npm.cmd" : "npm",
    [
      "install",
      "--ignore-scripts",
      "--no-audit",
      "--no-fund",
      "--package-lock=false",
    ],
    {
      cwd: tempRoot,
      encoding: "utf8",
      maxBuffer: 1024 * 1024 * 8,
    }
  )

  const stagedNodeModules = path.join(tempRoot, "node_modules")
  const packagePaths = await listInstalledPackagePaths(stagedNodeModules)
  for (const packagePath of packagePaths) {
    const source = path.join(stagedNodeModules, packagePath)
    const target = path.join(playgroundNodeModules, packagePath)
    await fs.rm(target, { force: true, recursive: true })
    await fs.mkdir(path.dirname(target), { recursive: true })
    await fs.cp(source, target, { recursive: true })
  }

  console.log(
    `Selected React ${versions.react} / React DOM ${versions["react-dom"]} compatibility packages (${packagePaths.length} package directories replaced).`
  )
} finally {
  await fs.rm(tempRoot, { force: true, recursive: true })
}

async function listInstalledPackagePaths(nodeModulesRoot) {
  const packagePaths = []

  for (const entry of await fs.readdir(nodeModulesRoot, {
    withFileTypes: true,
  })) {
    if (!entry.isDirectory() || entry.name.startsWith(".")) continue

    if (entry.name.startsWith("@")) {
      const scopeRoot = path.join(nodeModulesRoot, entry.name)
      for (const scopedEntry of await fs.readdir(scopeRoot, {
        withFileTypes: true,
      })) {
        if (scopedEntry.isDirectory()) {
          packagePaths.push(path.join(entry.name, scopedEntry.name))
        }
      }
      continue
    }

    packagePaths.push(entry.name)
  }

  return packagePaths.sort()
}

function readRequiredOption(name) {
  const index = process.argv.indexOf(name)
  const value = index >= 0 ? process.argv[index + 1] : undefined
  if (!value || value.startsWith("--")) {
    throw new Error(`${name} requires an exact version`)
  }
  return value
}
