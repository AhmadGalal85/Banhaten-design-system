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
import { readRegistryCatalog } from "./registry-catalog.mjs"
import {
  assertTokenCatalog,
  isTokenCustomProperty,
} from "./token-schema.mjs"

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
assert.doesNotThrow(() => assertTokenCatalog(firstCompilation.catalog))
for (const name of ["--bh-bg-default", "--elevation-01", "--elevation-popover"]) {
  assert.equal(isTokenCustomProperty(name), true, `${name} is a public token name`)
}
assert(
  firstCompilation.sourceFiles.every(
    ({ lineCount }) => lineCount <= MAX_TOKEN_SOURCE_LINES,
  ),
  "authored token sources must stay below the ownership line limit",
)

// Playground pages that own tokens without being registry components.
const playgroundTokenOwners = new Set(["expanded-components", "icon-explorer"])
const { components: registryComponents } = await readRegistryCatalog()
for (const { owner, relativePath } of firstCompilation.sourceFiles) {
  const folder = relativePath.match(/^components\/([^/]+)\//)?.[1]
  if (!folder) continue
  assert.equal(owner, folder, `${relativePath} must be owned by its folder name`)
  assert(
    Object.hasOwn(registryComponents, owner) || playgroundTokenOwners.has(owner),
    `${relativePath} is owned by ${owner}, which is not a registry component; give each component its own source and put shared values in foundations/`,
  )
}

assert.deepEqual(
  firstCompilation.projectionStats,
  [
    { from: "effects", to: "darkEffects", count: 76 },
    { from: "overrides", to: "darkEffects", count: 25 },
    { from: "components", to: "scopedAliases", count: 101 },
    { from: "effects", to: "scopedAliases", count: 7 },
  ],
  "derived CSS-variable maps must retain their reviewed projection boundaries",
)

const { effects, components, darkEffects, scopedAliases } =
  firstCompilation.catalog.cssVariables
const legacyShadowPrefix = ["--", "shadow-"].join("")
for (const [mapName, tokenMap] of Object.entries({
  effects,
  components,
  darkEffects,
  scopedAliases,
})) {
  assert.deepEqual(
    Object.keys(tokenMap).filter((token) => token.startsWith(legacyShadowPrefix)),
    [],
    `${mapName} must publish elevation tokens instead of the legacy shadow namespace`,
  )
}
assert.equal(
  sharedEntries(components, scopedAliases).length,
  101,
  "scoped aliases must project 101 component variables",
)
assert.deepEqual(
  partitionSharedEntries(effects, darkEffects),
  { exact: 51, overridden: 25 },
  "dark effects must project 51 exact effects and explicitly override 25",
)

const figmaLightElevationScale = {
  "--elevation-01": {
    type: "shadow",
    value:
      "0px 0px 0px 1px rgb(0 0 0 / 0.06), inset 0px 0px 0px 1px rgb(255 255 255 / 0)",
  },
  "--elevation-02": {
    type: "shadow",
    value:
      "0px 0px 0px 1px rgb(0 0 0 / 0.06), 0px 1px 1px -0.5px rgb(0 0 0 / 0.06), inset 0px 1px 0px 0px rgb(255 255 255 / 0), inset 0px 0px 0px 1px rgb(255 255 255 / 0)",
  },
  "--elevation-03": {
    type: "shadow",
    value:
      "0px 0px 0px 1px rgb(0 0 0 / 0.06), 0px 1px 1px -0.5px rgb(0 0 0 / 0.06), 0px 3px 3px -1.5px rgb(0 0 0 / 0.06), inset 0px 1px 0px 0px rgb(255 255 255 / 0), inset 0px 0px 0px 1px rgb(255 255 255 / 0)",
  },
  "--elevation-04": {
    type: "shadow",
    value:
      "0px 0px 0px 1px rgb(0 0 0 / 0.06), 0px 1px 1px -0.5px rgb(0 0 0 / 0.06), 0px 3px 3px -1.5px rgb(0 0 0 / 0.06), 0px 6px 6px -3px rgb(0 0 0 / 0.06), inset 0px 1px 0px 0px rgb(255 255 255 / 0), inset 0px 0px 0px 1px rgb(255 255 255 / 0)",
  },
  "--elevation-05": {
    type: "shadow",
    value:
      "0px 0px 0px 1px rgb(0 0 0 / 0.06), 0px 1px 1px -0.5px rgb(0 0 0 / 0.06), 0px 3px 3px -1.5px rgb(0 0 0 / 0.06), 0px 6px 6px -3px rgb(0 0 0 / 0.06), 0px 12px 12px -6px rgb(0 0 0 / 0.06), inset 0px 1px 0px 0px rgb(255 255 255 / 0), inset 0px 0px 0px 1px rgb(255 255 255 / 0)",
  },
  "--elevation-06": {
    type: "shadow",
    value:
      "0px 0px 0px 1px rgb(0 0 0 / 0.06), 0px 1px 1px -0.5px rgb(0 0 0 / 0.06), 0px 3px 3px -1.5px rgb(0 0 0 / 0.06), 0px 6px 6px -3px rgb(0 0 0 / 0.06), 0px 12px 12px -6px rgb(0 0 0 / 0.06), 0px 24px 24px -12px rgb(0 0 0 / 0.06), inset 0px 1px 0px 0px rgb(255 255 255 / 0), inset 0px 0px 0px 1px rgb(255 255 255 / 0)",
  },
  "--elevation-07": {
    type: "shadow",
    value:
      "0px 0px 0px 1px rgb(0 0 0 / 0.06), 0px 1px 1px -0.5px rgb(0 0 0 / 0.06), 0px 3px 3px -1.5px rgb(0 0 0 / 0.06), 0px 6px 6px -3px rgb(0 0 0 / 0.06), 0px 12px 12px -6px rgb(0 0 0 / 0.06), 0px 24px 24px -12px rgb(0 0 0 / 0.06), 0px 48px 48px -24px rgb(0 0 0 / 0.06), inset 0px 1px 0px 0px rgb(255 255 255 / 0), inset 0px 0px 0px 1px rgb(255 255 255 / 0)",
  },
}
assert.deepEqual(
  pickEntries(effects, Object.keys(figmaLightElevationScale)),
  figmaLightElevationScale,
  "light effects must retain Figma elevation/01 through elevation/07 exactly",
)

const figmaDarkElevationScale = {
  "--elevation-01": {
    type: "shadow",
    value:
      "0px 0px 0px 1px rgb(0 0 0 / 0), inset 0px 0px 0px 1px rgb(255 255 255 / 0.04)",
  },
  "--elevation-02": {
    type: "shadow",
    value:
      "0px 0px 0px 1px rgb(0 0 0 / 0), 0px 1px 1px -0.5px rgb(0 0 0 / 0.18), inset 0px 1px 0px 0px rgb(255 255 255 / 0.04), inset 0px 0px 0px 1px rgb(255 255 255 / 0.04)",
  },
  "--elevation-03": {
    type: "shadow",
    value:
      "0px 0px 0px 1px rgb(0 0 0 / 0.16), 0px 1px 1px -0.5px rgb(0 0 0 / 0.18), 0px 3px 3px -1.5px rgb(0 0 0 / 0.18), inset 0px 1px 0px 0px rgb(255 255 255 / 0.06), inset 0px 0px 0px 1px rgb(255 255 255 / 0.04)",
  },
  "--elevation-04": {
    type: "shadow",
    value:
      "0px 0px 0px 1px rgb(0 0 0 / 0.16), 0px 1px 1px -0.5px rgb(0 0 0 / 0.18), 0px 3px 3px -1.5px rgb(0 0 0 / 0.18), 0px 6px 6px -3px rgb(0 0 0 / 0.18), inset 0px 1px 0px 0px rgb(255 255 255 / 0.06), inset 0px 0px 0px 1px rgb(255 255 255 / 0.04)",
  },
  "--elevation-05": {
    type: "shadow",
    value:
      "0px 0px 0px 1px rgb(0 0 0 / 0.16), 0px 1px 1px -0.5px rgb(0 0 0 / 0.18), 0px 3px 3px -1.5px rgb(0 0 0 / 0.18), 0px 6px 6px -3px rgb(0 0 0 / 0.18), 0px 12px 12px -6px rgb(0 0 0 / 0.18), inset 0px 1px 0px 0px rgb(255 255 255 / 0.08), inset 0px 0px 0px 1px rgb(255 255 255 / 0.04)",
  },
  "--elevation-06": {
    type: "shadow",
    value:
      "0px 0px 0px 1px rgb(0 0 0 / 0.16), 0px 1px 1px -0.5px rgb(0 0 0 / 0.18), 0px 3px 3px -1.5px rgb(0 0 0 / 0.18), 0px 6px 6px -3px rgb(0 0 0 / 0.18), 0px 12px 12px -6px rgb(0 0 0 / 0.18), 0px 24px 24px -12px rgb(0 0 0 / 0.18), inset 0px 1px 0px 0px rgb(255 255 255 / 0.08), inset 0px 0px 0px 1px rgb(255 255 255 / 0.06)",
  },
  "--elevation-07": {
    type: "shadow",
    value:
      "0px 0px 0px 1px rgb(0 0 0 / 0.2), 0px 1px 1px -0.5px rgb(0 0 0 / 0.18), 0px 3px 3px -1.5px rgb(0 0 0 / 0.18), 0px 6px 6px -3px rgb(0 0 0 / 0.18), 0px 12px 12px -6px rgb(0 0 0 / 0.18), 0px 24px 24px -12px rgb(0 0 0 / 0.18), 0px 48px 48px -24px rgb(0 0 0 / 0.18), inset 0px 1px 0px 0px rgb(255 255 255 / 0.11), inset 0px 0px 0px 1px rgb(255 255 255 / 0.06)",
  },
}
assert.deepEqual(
  pickEntries(darkEffects, Object.keys(figmaDarkElevationScale)),
  figmaDarkElevationScale,
  "dark effects must retain Figma's bound elevation color variables exactly",
)

// Figma elevation/01-07 also carry an Overlay-blended copy of the ring, bound
// to shadow/drop-ring-overlay (Light 6% black, Dark 0%).
assert.deepEqual(
  pickEntries(effects, ["--elevation-overlay-ring"]),
  {
    "--elevation-overlay-ring": {
      type: "shadow",
      value: "0px 0px 0px 1px rgb(0 0 0 / 0.06)",
    },
  },
  "light effects must retain the Figma elevation Overlay ring",
)
assert.deepEqual(
  pickEntries(darkEffects, ["--elevation-overlay-ring"]),
  {
    "--elevation-overlay-ring": {
      type: "shadow",
      value: "0px 0px 0px 1px rgb(0 0 0 / 0)",
    },
  },
  "dark effects must keep the elevation Overlay ring off",
)

const figmaElevationConsumers = {
  "--elevation-date-surface": {
    type: "alias",
    value: "var(--elevation-04)",
  },
  "--elevation-date-surface-ring": {
    type: "alias",
    value: "var(--elevation-04-ring)",
  },
  "--elevation-date-surface-shadow": {
    type: "alias",
    value: "var(--elevation-04-shadow)",
  },
  "--elevation-menu": {
    type: "alias",
    value: "var(--elevation-04)",
  },
  "--elevation-menu-ring": {
    type: "alias",
    value: "var(--elevation-04-ring)",
  },
  "--elevation-menu-shadow": {
    type: "alias",
    value: "var(--elevation-04-shadow)",
  },
  "--elevation-popover": {
    type: "alias",
    value: "var(--elevation-04)",
  },
  "--elevation-popover-ring": {
    type: "alias",
    value: "var(--elevation-04-ring)",
  },
  "--elevation-popover-shadow": {
    type: "alias",
    value: "var(--elevation-04-shadow)",
  },
  "--elevation-select-menu": {
    type: "alias",
    value: "var(--elevation-04)",
  },
  "--elevation-select-menu-ring": {
    type: "alias",
    value: "var(--elevation-04-ring)",
  },
  "--elevation-select-menu-shadow": {
    type: "alias",
    value: "var(--elevation-04-shadow)",
  },
  "--elevation-slider-thumb": {
    type: "alias",
    value: "var(--elevation-03)",
  },
  "--elevation-slider-thumb-ring": {
    type: "alias",
    value: "var(--elevation-03-ring)",
  },
  "--elevation-slider-thumb-shadow": {
    type: "alias",
    value: "var(--elevation-03-shadow)",
  },
  "--elevation-slider-tooltip": {
    type: "alias",
    value: "var(--elevation-04)",
  },
  "--elevation-slider-tooltip-ring": {
    type: "alias",
    value: "var(--elevation-04-ring)",
  },
  "--elevation-slider-tooltip-shadow": {
    type: "alias",
    value: "var(--elevation-04-shadow)",
  },
}
assert.deepEqual(
  pickEntries(effects, Object.keys(figmaElevationConsumers)),
  figmaElevationConsumers,
  "semantic elevation consumers must retain their reviewed Figma scale assignments",
)

const componentElevationContracts = [
  {
    path: "registry/components/modal.tsx",
    expected: /--elevation-modal-shadow:var\(--elevation-06-shadow\)\][^"\n]*--elevation-modal-ring:var\(--elevation-06-ring\)/,
    message: "modal must use Figma elevation/06 (shadow and outline ring)",
  },
  {
    path: "registry/components/alert-dialog.tsx",
    expected: /--elevation-modal-shadow:var\(--elevation-06-shadow\)\][^"\n]*--elevation-modal-ring:var\(--elevation-06-ring\)/,
    message: "alert dialog must use Figma elevation/06 (shadow and outline ring)",
  },
  {
    path: "registry/components/tooltip.tsx",
    expected: /--bh-tooltip-elevation-shadow:var\(--elevation-04-shadow\)\][^"\n]*--bh-tooltip-ring:var\(--elevation-04-ring\)/,
    message: "default tooltip must use Figma elevation/04 (shadow and outline ring)",
  },
  {
    path: "registry/components/toggle.tsx",
    expected: /shadow-\[var\(--elevation-03-shadow\)\][^"\n]*--bh-surface-ring:var\(--elevation-03-ring\)/,
    message: "toggle handle must use Figma elevation/03 (shadow and outline ring)",
  },
  {
    path: "registry/components/expanded/banner.css",
    expected: /--banner-elevation-floating-shadow:\s*var\(--elevation-05-shadow\);\s*--banner-elevation-floating-ring:\s*var\(--elevation-05-ring\);/,
    message: "floating banner must use Figma elevation/05 (shadow and outline ring)",
  },
  {
    path: "registry/components/expanded/fileUpload.css",
    expected: /--ds-file-upload-row-elevation:[^;]*var\(--elevation-component-default\)/,
    message: "file-upload rows, including errors, must use Figma component/default",
  },
  {
    path: "registry/components/navigation-menu.tsx",
    expected:
      /data-slot="navigation-menu-indicator"[\s\S]*shadow-\[inset_0_0_0_var\(--bh-border-width-default\)_var\(--bh-border-subtle\)\]/,
    message: "navigation menu indicator must keep its inset border effect",
  },
]
for (const contract of componentElevationContracts) {
  const source = await fs.readFile(path.join(repoRoot, contract.path), "utf8")
  assert.match(source, contract.expected, contract.message)
}

const uncontrolledShadowUtilityPattern =
  /(?<![-\w])shadow-(?:sm|md|lg|xl|2xl|3xl)(?![-\w])/
const uncontrolledShadowUtilities = []
for (const sourceRoot of [
  path.join(repoRoot, "playground", "src"),
  path.join(repoRoot, "registry", "components"),
  path.join(repoRoot, "registry", "examples"),
]) {
  for (const sourcePath of await collectSourceFiles(sourceRoot)) {
    const source = await fs.readFile(sourcePath, "utf8")
    const match = source.match(uncontrolledShadowUtilityPattern)
    if (match) {
      uncontrolledShadowUtilities.push(
        `${path.relative(repoRoot, sourcePath)}: ${match[0]}`,
      )
    }
  }
}
assert.deepEqual(
  uncontrolledShadowUtilities,
  [],
  "component and playground sources must use explicit Banhaten elevation variables",
)

const legacyShadowConsumers = []
for (const sourceRoot of [
  path.join(repoRoot, "playground", "src"),
  path.join(repoRoot, "registry", "components"),
  path.join(repoRoot, "registry", "examples"),
]) {
  for (const sourcePath of await collectSourceFiles(sourceRoot)) {
    const source = await fs.readFile(sourcePath, "utf8")
    if (source.includes(legacyShadowPrefix)) {
      legacyShadowConsumers.push(path.relative(repoRoot, sourcePath))
    }
  }
}
assert.deepEqual(
  legacyShadowConsumers,
  [],
  "component and playground sources must not reference the removed shadow-token namespace",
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
    if (process.platform === "win32") {
      await fs.symlink(path.dirname(root), path.join(root, "escaped-dir"), "junction")
      manifest.cssVariables[0].sources = [`escaped-dir/${path.basename(outsidePath)}`]
    } else {
      await fs.symlink(outsidePath, path.join(root, "escaped.json"), "file")
      manifest.cssVariables[0].sources = ["escaped.json"]
    }
    await fs.rm(path.join(root, "system.json"))
    return { extraCleanup: outsidePath }
  },
  /resolves outside tokens\/source/,
  "source symlinks may not escape the catalog root",
)

await assertRejectsFixture(
  async ({ root, manifest }) => {
    if (process.platform === "win32") {
      await fs.symlink(root, path.join(root, "alias-dir"), "junction")
      manifest.cssVariables[0].sources.push("alias-dir/system.json")
    } else {
      await fs.symlink("system.json", path.join(root, "system-alias.json"), "file")
      manifest.cssVariables[0].sources.push("system-alias.json")
    }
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

for (const name of [
  "--shadow-fixture",
  "--ds-fixture",
  "--bh-Fixture",
  "--bh-fixture_invalid",
  "--elevation-",
]) {
  assert.equal(isTokenCustomProperty(name), false, `${name} is not a public token name`)
  await assertRejectsFixture(
    async ({ root }) => {
      await writeJson(path.join(root, "system.json"), ownedSource("system", {
        [name]: { type: "number", value: "1" },
      }))
    },
    /Compiled token catalog failed schema validation:.*\/cssVariables\/system.*property name must be valid/,
    `compilation must reject the unsupported public token name ${name}`,
  )
}

await assertRejectsFixture(
  async ({ root }) => {
    await writeJson(path.join(root, "system.json"), ownedSource("system", cssValue(1)))
  },
  /Compiled token catalog failed schema validation:.*\/cssVariables\/system\/--bh-fixture\/value must be string/,
  "compilation must enforce token values as well as naming rules",
)

await assertRejectsFixture(
  async ({ root }) => {
    const contractPath = path.join(root, "contract.json")
    const contract = JSON.parse(await fs.readFile(contractPath, "utf8"))
    delete contract.values.sourceStatus
    await writeJson(contractPath, contract)
  },
  /Compiled token catalog failed schema validation:.*must have required property 'sourceStatus'/,
  "compilation must enforce the entire public catalog schema",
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

function pickEntries(source, keys) {
  return Object.fromEntries(keys.map((key) => [key, source[key]]))
}

async function collectSourceFiles(root) {
  const entries = await fs.readdir(root, { withFileTypes: true })
  const files = await Promise.all(
    entries.map(async (entry) => {
      const entryPath = path.join(root, entry.name)
      if (entry.isDirectory()) return collectSourceFiles(entryPath)
      if (/\.(?:css|ts|tsx)$/.test(entry.name)) return [entryPath]
      return []
    }),
  )
  return files.flat()
}

async function assertRejectsFixture(configure, expected, message) {
  const root = await fs.mkdtemp(path.join(os.tmpdir(), "banhaten-token-source-"))
  const manifest = {
    contract: "contract.json",
    tokens: [
      { name: "numbers", sources: ["tokens.json"] },
      ...Object.entries({ colorMode: "light", theme: "gray", radius: "default" })
        .map(([name, mode]) => ({
          name,
          maps: [{ name: mode, sources: [`${name}.json`] }],
        })),
    ],
    cssVariables: ["system", "typography", "effects", "components", "darkEffects", "scopedAliases"]
      .map((name) => ({ name, sources: [`${name}.json`] })),
  }
  const contract = { ...firstCompilation.catalog, name: "fixture" }
  delete contract.tokens
  delete contract.cssVariables
  let extraCleanup
  try {
    await Promise.all([
      writeJson(
        path.join(root, "contract.json"),
        ownedSource("contract", contract),
      ),
      writeJson(
        path.join(root, "tokens.json"),
        ownedSource("tokens", {
          "space/none": { type: "number", value: 0 },
        }),
      ),
      ...["colorMode", "theme", "radius"].map((name) => writeJson(
        path.join(root, `${name}.json`),
        ownedSource(name, { "fixture/value": { type: "number", value: 0 } }),
      )),
      ...manifest.cssVariables.map(({ name }) => writeJson(
        path.join(root, `${name}.json`),
        ownedSource(name, name === "system" ? cssValue("1") : {
          [`--bh-fixture-${name.toLowerCase()}`]: { type: "number", value: "1" },
        }),
      )),
    ])
    await writeJson(path.join(root, "manifest.json"), manifest)
    await compileTokenCatalog({ catalogRoot: root })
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
