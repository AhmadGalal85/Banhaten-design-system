#!/usr/bin/env node

import fs from "node:fs/promises"
import path from "node:path"
import { fileURLToPath } from "node:url"

import { assertSchema } from "../src/cli/schema-validation.js"

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const contracts = [
  ["registry/index.json", "schema/registry.schema.json"],
  ["tokens/banhaten.tokens.json", "schema/tokens.schema.json"],
  ["banhaten.config.example.json", "schema/config.schema.json"],
]

for (const [dataFile, schemaFile] of contracts) {
  const [data, schema] = await Promise.all([
    readJson(dataFile),
    readJson(schemaFile),
  ])
  assertSchema(data, schema, dataFile)
}

console.log(`Schema validation passed for ${contracts.length} canonical contract(s).`)

async function readJson(relativePath) {
  return JSON.parse(await fs.readFile(path.join(repoRoot, relativePath), "utf8"))
}
