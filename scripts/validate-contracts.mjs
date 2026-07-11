#!/usr/bin/env node

import fs from "node:fs/promises"
import path from "node:path"
import { fileURLToPath } from "node:url"

import { assertSchema } from "../src/cli/schema-validation.js"
import { compileTokenCatalog } from "./compile-token-catalog.mjs"
import {
  compileRegistryIndex,
  serializeRegistryJson,
} from "./registry-catalog.mjs"

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const contracts = [
  ["registry/index.json", "schema/registry.schema.json"],
  ["tokens/banhaten.tokens.json", "schema/tokens.schema.json"],
  ["banhaten.config.example.json", "schema/config.schema.json"],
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
