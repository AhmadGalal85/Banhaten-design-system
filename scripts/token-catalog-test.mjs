#!/usr/bin/env node

import assert from "node:assert/strict"
import fs from "node:fs/promises"
import os from "node:os"
import path from "node:path"
import { fileURLToPath } from "node:url"

import {
  compileTokenCatalog,
  MAX_TOKEN_SOURCE_LINES,
  mergeOwnedFragments,
} from "./compile-token-catalog.mjs"

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const aggregatePath = path.join(repoRoot, "tokens", "banhaten.tokens.json")

const [firstCompilation, secondCompilation, aggregate] = await Promise.all([
  compileTokenCatalog(),
  compileTokenCatalog(),
  fs.readFile(aggregatePath, "utf8"),
])

assert.equal(
  firstCompilation.output,
  secondCompilation.output,
  "catalog compilation must be deterministic",
)
assert.equal(
  firstCompilation.output,
  aggregate,
  "the published aggregate must be compiled from owned token sources",
)
assert(
  firstCompilation.sourceFiles.every(
    ({ lineCount }) => lineCount <= MAX_TOKEN_SOURCE_LINES,
  ),
  "authored token sources must stay below the ownership line limit",
)
assert.deepEqual(
  firstCompilation.projectionStats,
  [
    { from: "effects", to: "darkEffects", count: 42 },
    { from: "overrides", to: "darkEffects", count: 8 },
    { from: "components", to: "scopedAliases", count: 85 },
    { from: "effects", to: "scopedAliases", count: 5 },
  ],
  "derived CSS-variable maps must retain their reviewed projection boundaries",
)

const { effects, components, darkEffects, scopedAliases } =
  firstCompilation.catalog.cssVariables
assert.equal(
  sharedEntries(components, scopedAliases).length,
  85,
  "scoped aliases must project 85 component variables",
)
assert.deepEqual(
  partitionSharedEntries(effects, darkEffects),
  { exact: 34, overridden: 8 },
  "dark effects must project 34 exact effects and explicitly override 8",
)

assert.throws(
  () =>
    mergeOwnedFragments(
      [
        {
          relativePath: "components/first.json",
          owner: "first",
          values: { "--bh-shared": { type: "number", value: "1" } },
        },
        {
          relativePath: "components/second.json",
          owner: "second",
          values: { "--bh-shared": { type: "number", value: "2" } },
        },
      ],
      "cssVariables.components",
    ),
  /Duplicate token ownership.*--bh-shared.*first.*second/,
  "duplicate token ownership must fail with both owners",
)

await assertRejectsFixture(
  async ({ root, manifest }) => {
    const outsidePath = path.join(
      path.dirname(root),
      `${path.basename(root)}-outside-source.json`,
    )
    await writeJson(outsidePath, ownedSource("outside", cssValue("2")))
    await fs.symlink(outsidePath, path.join(root, "escaped.json"), "file")
    manifest.cssVariables[0].sources = ["escaped.json"]
    await fs.rm(path.join(root, "system.json"))
    return { extraCleanup: outsidePath }
  },
  /resolves outside tokens\/source/,
  "source symlinks may not escape the catalog root",
)

await assertRejectsFixture(
  async ({ root, manifest }) => {
    await fs.symlink("system.json", path.join(root, "system-alias.json"), "file")
    manifest.cssVariables[0].sources.push("system-alias.json")
  },
  /aliases the same canonical file as system\.json/,
  "two paths may not alias one canonical source file",
)

await assertRejectsFixture(
  async ({ root, manifest }) => {
    await fs.link(
      path.join(root, "system.json"),
      path.join(root, "system-hardlink.json"),
    )
    manifest.cssVariables[0].sources.push("system-hardlink.json")
  },
  /aliases the same canonical file as system\.json/,
  "hard links may not reuse one source identity",
)

await assertRejectsFixture(
  async ({ root, manifest }) => {
    await writeJson(
      path.join(root, "parallel.json"),
      ownedSource("parallel", cssValue("1")),
    )
    manifest.cssVariables.push({ name: "parallel", sources: ["parallel.json"] })
  },
  /Unexpected cross-map token collision.*--bh-fixture.*system.*parallel/,
  "cross-map token collisions require an explicit projection",
)

console.log(
  `Token catalog ownership passed for ${firstCompilation.sourceFiles.length} deterministic sources.`,
)

function sharedEntries(left, right) {
  return Object.keys(right).filter((key) => Object.hasOwn(left, key))
}

function partitionSharedEntries(left, right) {
  let exact = 0
  let overridden = 0
  for (const key of sharedEntries(left, right)) {
    if (JSON.stringify(left[key]) === JSON.stringify(right[key])) exact += 1
    else overridden += 1
  }
  return { exact, overridden }
}

async function assertRejectsFixture(configure, expected, message) {
  const root = await fs.mkdtemp(path.join(os.tmpdir(), "banhaten-token-source-"))
  const manifest = {
    contract: "contract.json",
    tokens: [{ name: "numbers", sources: ["tokens.json"] }],
    cssVariables: [{ name: "system", sources: ["system.json"] }],
  }
  let extraCleanup
  try {
    await Promise.all([
      writeJson(
        path.join(root, "contract.json"),
        ownedSource("contract", { name: "fixture" }),
      ),
      writeJson(
        path.join(root, "tokens.json"),
        ownedSource("tokens", {
          "space/none": { type: "number", value: 0 },
        }),
      ),
      writeJson(
        path.join(root, "system.json"),
        ownedSource("system", cssValue("1")),
      ),
    ])
    const configured = await configure({ root, manifest })
    extraCleanup = configured?.extraCleanup
    await writeJson(path.join(root, "manifest.json"), manifest)
    await assert.rejects(
      () => compileTokenCatalog({ catalogRoot: root }),
      expected,
      message,
    )
  } finally {
    await fs.rm(root, { force: true, recursive: true })
    if (extraCleanup) await fs.rm(extraCleanup, { force: true, recursive: true })
  }
}

function ownedSource(owner, values) {
  return { owner, values }
}

function cssValue(value) {
  return {
    "--bh-fixture": { type: "number", value },
  }
}

async function writeJson(filePath, value) {
  await fs.writeFile(filePath, `${JSON.stringify(value, null, 2)}\n`)
}
