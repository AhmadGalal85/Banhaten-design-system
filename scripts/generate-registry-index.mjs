#!/usr/bin/env node

import fs from "node:fs/promises"
import path from "node:path"
import { fileURLToPath } from "node:url"

import { assertSchema } from "../src/cli/schema-validation.js"
import {
  compileRegistryIndex,
  registryIndexPath,
  serializeRegistryJson,
} from "./registry-catalog.mjs"

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const args = process.argv.slice(2)
const shouldWrite = args.includes("--write")

if (
  args.some((arg) => arg !== "--check" && arg !== "--write") ||
  (args.includes("--check") && shouldWrite)
) {
  throw new Error("Usage: generate-registry-index.mjs [--check | --write]")
}

const [registry, schema] = await Promise.all([
  compileRegistryIndex(),
  readJson(path.join(repoRoot, "schema", "registry.schema.json")),
])
assertSchema(registry, schema, "compiled registry catalog")

const next = serializeRegistryJson(registry)

if (shouldWrite) {
  await fs.writeFile(registryIndexPath, next, "utf8")
  console.log(
    `Compiled registry/index.json from ${Object.keys(registry.components).length} component catalog entries.`
  )
  process.exit(0)
}

const current = await fs.readFile(registryIndexPath, "utf8")
if (current !== next) {
  console.error(
    "registry/index.json is out of date. Run `node scripts/generate-registry-index.mjs --write`."
  )
  process.exit(1)
}

console.log(
  `registry/index.json matches ${Object.keys(registry.components).length} component catalog entries.`
)

async function readJson(filePath) {
  return JSON.parse(await fs.readFile(filePath, "utf8"))
}
