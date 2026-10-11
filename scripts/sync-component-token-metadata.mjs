#!/usr/bin/env node

import fs from "node:fs/promises"
import path from "node:path"
import { fileURLToPath } from "node:url"

import { isTokenCustomProperty } from "./token-schema.mjs"

import {
  compileRegistryCatalog,
  readRegistryCatalog,
  writeRegistryComponent,
  writeRegistryIndex,
} from "./registry-catalog.mjs"

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const write = process.argv.includes("--write")
const catalog = await readRegistryCatalog()
const registry = compileRegistryCatalog(catalog)
const failures = []
const updates = new Map()

for (const [componentName, component] of Object.entries(registry.components)) {
  const tokenNames = new Set()

  for (const file of component.files ?? []) {
    if (!/\.(?:css|tsx?)$/.test(file.source)) continue

    const sourcePath = path.join(repoRoot, "registry", file.source)
    const source = await fs.readFile(sourcePath, "utf8")
    for (const [name] of source.matchAll(/--[A-Za-z0-9_-]+/g)) {
      if (isTokenCustomProperty(name) && !name.endsWith("-")) tokenNames.add(name)
    }
  }

  const expected = [...tokenNames].sort()
  const actual = [...(component.tokens ?? [])].sort()

  if (write) {
    if (JSON.stringify(component.tokens ?? []) !== JSON.stringify(expected)) {
      component.tokens = expected
      updates.set(componentName, component)
    }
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
  await Promise.all(
    [...updates].map(([name, component]) =>
      writeRegistryComponent(name, component)
    )
  )
  await writeRegistryIndex()
  console.log(
    `Synchronized token metadata in ${updates.size} component catalog entries and compiled registry/index.json.`,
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
