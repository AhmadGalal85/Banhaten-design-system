#!/usr/bin/env node

import fs from "node:fs/promises"
import path from "node:path"
import { fileURLToPath } from "node:url"

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const registryPath = path.join(repoRoot, "registry", "index.json")
const write = process.argv.includes("--write")
const registry = JSON.parse(await fs.readFile(registryPath, "utf8"))
const failures = []

for (const [componentName, component] of Object.entries(registry.components)) {
  const tokenNames = new Set()

  for (const file of component.files ?? []) {
    if (!/\.(?:css|tsx)$/.test(file.source)) continue

    const sourcePath = path.join(repoRoot, "registry", file.source)
    const source = await fs.readFile(sourcePath, "utf8")
    for (const match of source.matchAll(/--(?:bh|shadow)-[A-Za-z0-9_-]+/g)) {
      if (!match[0].endsWith("-")) tokenNames.add(match[0])
    }
  }

  const expected = [...tokenNames].sort()
  const actual = [...(component.tokens ?? [])].sort()

  if (write) {
    component.tokens = expected
    continue
  }

  if (JSON.stringify(actual) !== JSON.stringify(expected)) {
    const missing = expected.filter((token) => !actual.includes(token))
    const stale = actual.filter((token) => !expected.includes(token))
    failures.push(
      `${componentName}: token metadata is stale` +
        (missing.length ? `; missing ${missing.join(", ")}` : "") +
        (stale.length ? `; remove ${stale.join(", ")}` : ""),
    )
  }
}

if (write) {
  await fs.writeFile(registryPath, `${JSON.stringify(registry, null, 2)}\n`)
  console.log(
    `Synchronized token metadata for ${Object.keys(registry.components).length} registry components.`,
  )
} else if (failures.length) {
  console.error("Component token metadata check failed:")
  for (const failure of failures) console.error(`- ${failure}`)
  process.exit(1)
} else {
  console.log(
    `Component token metadata is current for ${Object.keys(registry.components).length} registry components.`,
  )
}
