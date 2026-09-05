#!/usr/bin/env node

import fs from "node:fs/promises"
import path from "node:path"
import { fileURLToPath } from "node:url"

import { assertSchema } from "../src/cli/schema-validation.js"
import { compileTokenCatalog } from "./compile-token-catalog.mjs"
import { tokenSchema } from "./token-schema.mjs"
import {
  compileRegistryIndex,
  serializeRegistryJson,
} from "./registry-catalog.mjs"

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const [registrySchema, configSchema] = await Promise.all([
  readJson("schema/registry.schema.json"),
  readJson("schema/config.schema.json"),
])
const contracts = [
  ["registry/index.json", registrySchema],
  ["tokens/banhaten.tokens.json", tokenSchema],
  ["banhaten.config.example.json", configSchema],
]

const [compiledRegistry, publishedRegistry, compiledTokens, publishedTokens] =
  await Promise.all([
    compileRegistryIndex(),
    fs.readFile(path.join(repoRoot, "registry", "index.json"), "utf8"),
    compileTokenCatalog(),
    fs.readFile(path.join(repoRoot, "tokens", "banhaten.tokens.json"), "utf8"),
  ])
if (publishedRegistry !== serializeRegistryJson(compiledRegistry)) {
  throw new Error(
    "registry/index.json does not match registry/catalog; run `node scripts/generate-registry-index.mjs --write`"
  )
}
if (publishedTokens !== compiledTokens.output) {
  throw new Error(
    "tokens/banhaten.tokens.json does not match tokens/source; run `node scripts/compile-token-catalog.mjs --write`"
  )
}

for (const [dataFile, schema] of contracts) {
  const data = await readJson(dataFile)
  assertSchema(data, schema, dataFile)
}

console.log(`Schema validation passed for ${contracts.length} canonical contract(s).`)

async function readJson(relativePath) {
  return JSON.parse(await fs.readFile(path.join(repoRoot, relativePath), "utf8"))
}
