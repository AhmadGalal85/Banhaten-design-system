#!/usr/bin/env node

import fs from "node:fs/promises"
import path from "node:path"
import { fileURLToPath } from "node:url"

import { assertTokenCatalog } from "./token-schema.mjs"

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const defaultCatalogRoot = path.join(repoRoot, "tokens", "source")
const defaultOutputPath = path.join(repoRoot, "tokens", "banhaten.tokens.json")
const manifestFilename = "manifest.json"

export const MAX_TOKEN_SOURCE_LINES = 900

export async function compileTokenCatalog({
  catalogRoot = defaultCatalogRoot,
} = {}) {
  const absoluteCatalogRoot = path.resolve(catalogRoot)
  const realCatalogRoot = await fs.realpath(absoluteCatalogRoot)
  const manifestPath = path.join(absoluteCatalogRoot, manifestFilename)
  const manifestFile = await readContainedFile(
    manifestPath,
    realCatalogRoot,
    "token catalog manifest",
  )
  const manifest = parseJson(manifestFile.raw, "token catalog manifest")
  assertObjectKeys(
    manifest,
    ["contract", "tokens", "cssVariables"],
    "token catalog manifest",
  )

  if (typeof manifest.contract !== "string") {
    throw new Error("Token catalog manifest contract must be a source path.")
  }
  if (!Array.isArray(manifest.tokens) || manifest.tokens.length === 0) {
    throw new Error("Token catalog manifest tokens must be a non-empty array.")
  }
  if (
    !Array.isArray(manifest.cssVariables) ||
    manifest.cssVariables.length === 0
  ) {
    throw new Error(
      "Token catalog manifest cssVariables must be a non-empty array.",
    )
  }

  const referencedSources = new Map()
  const referencedSourceIdentities = new Map()
  const sourceFiles = []
  const loadedFragments = []
  const consumedProjections = new Set()
  const projectionStats = []

  async function loadSource(relativePath, outputMap) {
    if (typeof relativePath !== "string" || relativePath.length === 0) {
      throw new Error("Token source paths must be non-empty strings.")
    }
    if (path.extname(relativePath) !== ".json") {
      throw new Error(`Token source must be JSON: ${relativePath}`)
    }

    const absolutePath = path.resolve(absoluteCatalogRoot, relativePath)
    const catalogRelativePath = path.relative(absoluteCatalogRoot, absolutePath)
    if (pathLeavesRoot(catalogRelativePath)) {
      throw new Error(`Token source escapes tokens/source: ${relativePath}`)
    }

    const normalizedPath = toPosixPath(catalogRelativePath)
    const previousReference = referencedSources.get(normalizedPath)
    if (previousReference) {
      throw new Error(
        `Token source ${normalizedPath} is referenced more than once (${previousReference} and ${outputMap}). Split its values into independently owned fragments.`,
      )
    }

    const sourceFile = await readContainedFile(
      absolutePath,
      realCatalogRoot,
      normalizedPath,
    )
    const previousIdentity = referencedSourceIdentities.get(sourceFile.identity)
    if (previousIdentity) {
      throw new Error(
        `Token source ${normalizedPath} aliases the same canonical file as ${previousIdentity.relativePath} (${previousIdentity.outputMap}). Each source identity may be referenced exactly once.`,
      )
    }

    referencedSources.set(normalizedPath, outputMap)
    referencedSourceIdentities.set(sourceFile.identity, {
      relativePath: normalizedPath,
      outputMap,
    })

    const lineCount = sourceFile.raw.split(/\r?\n/).length
    if (lineCount > MAX_TOKEN_SOURCE_LINES) {
      throw new Error(
        `Token source ${normalizedPath} has ${lineCount} lines; split it below the ${MAX_TOKEN_SOURCE_LINES}-line ownership limit.`,
      )
    }

    const source = parseJson(sourceFile.raw, normalizedPath)
    assertObjectKeys(
      source,
      ["owner", "values"],
      normalizedPath,
      ["projections"],
    )
    if (typeof source.owner !== "string" || source.owner.trim().length === 0) {
      throw new Error(`Token source ${normalizedPath} must declare an owner.`)
    }
    if (!isPlainObject(source.values) || Object.keys(source.values).length === 0) {
      throw new Error(
        `Token source ${normalizedPath} values must be a non-empty object.`,
      )
    }
    const projections = validateProjectionDeclarations(
      source.projections,
      source.values,
      normalizedPath,
    )

    sourceFiles.push({
      relativePath: normalizedPath,
      realPath: sourceFile.realPath,
      identity: sourceFile.identity,
      owner: source.owner,
      lineCount,
    })
    const fragment = {
      relativePath: normalizedPath,
      identity: sourceFile.identity,
      owner: source.owner,
      values: source.values,
      projections,
    }
    loadedFragments.push(fragment)
    return fragment
  }

  const contractSource = await loadSource(manifest.contract, "contract")
  assertNoProjections([contractSource], "contract")
  if (
    Object.hasOwn(contractSource.values, "tokens") ||
    Object.hasOwn(contractSource.values, "cssVariables")
  ) {
    throw new Error(
      `${contractSource.relativePath} may not own tokens or cssVariables; those belong to split catalog sources.`,
    )
  }

  const tokens = {}
  const tokenGroupNames = new Set()
  for (const group of manifest.tokens) {
    validateGroupDefinition(group, "tokens")
    if (tokenGroupNames.has(group.name)) {
      throw new Error(`Duplicate tokens group in manifest: ${group.name}`)
    }
    tokenGroupNames.add(group.name)

    if (group.sources) {
      const result = await loadAndMergeSources(
        group.sources,
        `tokens.${group.name}`,
        loadSource,
      )
      assertNoProjections(result.fragments, `tokens.${group.name}`)
      tokens[group.name] = result.values
      continue
    }

    const maps = {}
    const mapNames = new Set()
    for (const mapDefinition of group.maps) {
      assertObjectKeys(
        mapDefinition,
        ["name", "sources"],
        `tokens.${group.name} map definition`,
      )
      if (
        typeof mapDefinition.name !== "string" ||
        mapDefinition.name.length === 0
      ) {
        throw new Error(`tokens.${group.name} map names must be non-empty.`)
      }
      if (mapNames.has(mapDefinition.name)) {
        throw new Error(
          `Duplicate tokens.${group.name} map in manifest: ${mapDefinition.name}`,
        )
      }
      mapNames.add(mapDefinition.name)
      const result = await loadAndMergeSources(
        mapDefinition.sources,
        `tokens.${group.name}.${mapDefinition.name}`,
        loadSource,
      )
      assertNoProjections(
        result.fragments,
        `tokens.${group.name}.${mapDefinition.name}`,
      )
      maps[mapDefinition.name] = result.values
    }
    tokens[group.name] = maps
  }

  const cssVariables = {}
  const cssVariableGroups = new Map()
  const cssVariableGroupNames = new Set()
  for (const group of manifest.cssVariables) {
    validateCssVariableGroupDefinition(group)
    if (cssVariableGroupNames.has(group.name)) {
      throw new Error(`Duplicate cssVariables group in manifest: ${group.name}`)
    }
    cssVariableGroupNames.add(group.name)

    if (group.sources) {
      const result = await loadAndMergeSources(
        group.sources,
        `cssVariables.${group.name}`,
        loadSource,
      )
      cssVariables[group.name] = result.values
      cssVariableGroups.set(group.name, { ...result, authored: true })
      continue
    }

    const projectedFragments = []
    for (const sourceGroupName of group.derivedFrom) {
      const sourceGroup = cssVariableGroups.get(sourceGroupName)
      if (!sourceGroup) {
        throw new Error(
          `cssVariables.${group.name} must derive from an earlier group; ${sourceGroupName} is unavailable.`,
        )
      }
      if (!sourceGroup.authored) {
        throw new Error(
          `cssVariables.${group.name} cannot derive from derived group ${sourceGroupName}. Project from its authored source instead.`,
        )
      }

      let projectionCount = 0
      for (const fragment of sourceGroup.fragments) {
        const projectedKeys = fragment.projections[group.name]
        if (!projectedKeys) continue
        const projectedValues = selectValues(fragment.values, projectedKeys)
        const projectedProvenance = new Map()
        for (const key of Object.keys(projectedValues)) {
          projectedProvenance.set(key, sourceGroup.provenance.get(key))
        }
        projectedFragments.push({
          ...fragment,
          relativePath: `${fragment.relativePath} -> ${group.name}`,
          values: projectedValues,
          provenance: projectedProvenance,
        })
        consumedProjections.add(projectionIdentity(fragment, group.name))
        projectionCount += Object.keys(projectedValues).length
      }
      if (projectionCount === 0) {
        throw new Error(
          `cssVariables.${group.name} derives from ${sourceGroupName}, but no ${sourceGroupName} source projects into it.`,
        )
      }
      projectionStats.push({
        from: sourceGroupName,
        to: group.name,
        count: projectionCount,
      })
    }

    const projected = mergeOwnedFragmentRecords(
      projectedFragments,
      `cssVariables.${group.name}`,
    )
    const overrides = group.overrides
      ? await loadAndMergeSources(
          group.overrides,
          `cssVariables.${group.name} overrides`,
          loadSource,
        )
      : emptyMergeResult()
    assertNoProjections(
      overrides.fragments,
      `cssVariables.${group.name} overrides`,
    )

    const unknownOverrides = Object.keys(overrides.values).filter(
      (key) => !Object.hasOwn(projected.values, key),
    )
    if (unknownOverrides.length > 0) {
      throw new Error(
        `cssVariables.${group.name} overrides keys that are not projected from ${group.derivedFrom.join(", ")}: ${unknownOverrides.join(", ")}`,
      )
    }

    const values = {}
    const provenance = new Map()
    for (const [key, projectedValue] of Object.entries(projected.values)) {
      const hasOverride = Object.hasOwn(overrides.values, key)
      values[key] = hasOverride ? overrides.values[key] : projectedValue
      provenance.set(
        key,
        hasOverride
          ? mergeProvenance(
              projected.provenance.get(key),
              overrides.provenance.get(key),
            )
          : projected.provenance.get(key),
      )
    }
    cssVariables[group.name] = values
    cssVariableGroups.set(group.name, {
      authored: false,
      fragments: [],
      provenance,
      values,
    })
    const overrideCount = Object.keys(overrides.values).length
    if (overrideCount > 0) {
      projectionStats.push({
        from: "overrides",
        to: group.name,
        count: overrideCount,
      })
    }
  }

  assertEveryProjectionConsumed(loadedFragments, consumedProjections)
  assertExplicitCrossMapCollisions(cssVariables, cssVariableGroups)

  await assertCompleteSourceCoverage(absoluteCatalogRoot, referencedSources)

  const catalog = {
    ...contractSource.values,
    tokens,
    cssVariables,
  }
  assertTokenCatalog(catalog)

  return {
    catalog,
    output: `${JSON.stringify(catalog, null, 2)}\n`,
    sourceFiles,
    projectionStats,
  }
}

export function mergeOwnedFragments(fragments, outputMap) {
  return mergeOwnedFragmentRecords(fragments, outputMap).values
}

function mergeOwnedFragmentRecords(fragments, outputMap) {
  const merged = {}
  const provenance = new Map()
  const ownersByKey = new Map()

  for (const fragment of fragments) {
    for (const [key, value] of Object.entries(fragment.values)) {
      const previousOwner = ownersByKey.get(key)
      if (previousOwner) {
        throw new Error(
          `Duplicate token ownership in ${outputMap}: ${key} is owned by both ${previousOwner.owner} (${previousOwner.relativePath}) and ${fragment.owner} (${fragment.relativePath}).`,
        )
      }
      ownersByKey.set(key, fragment)
      merged[key] = value
      provenance.set(
        key,
        fragment.provenance?.get(key) ?? {
          lineage: new Set([
            `${fragment.identity ?? fragment.relativePath}#${key}`,
          ]),
        },
      )
    }
  }

  return { values: merged, provenance, fragments }
}

async function loadAndMergeSources(sourcePaths, outputMap, loadSource) {
  if (!Array.isArray(sourcePaths) || sourcePaths.length === 0) {
    throw new Error(`${outputMap} sources must be a non-empty array.`)
  }

  const fragments = []
  for (const sourcePath of sourcePaths) {
    const fragment = await loadSource(sourcePath, outputMap)
    fragments.push(fragment)
  }
  return mergeOwnedFragmentRecords(fragments, outputMap)
}

function emptyMergeResult() {
  return { values: {}, provenance: new Map(), fragments: [] }
}

function validateProjectionDeclarations(projections, values, relativePath) {
  if (projections === undefined) return {}
  if (!isPlainObject(projections) || Object.keys(projections).length === 0) {
    throw new Error(
      `Token source ${relativePath} projections must be a non-empty object.`,
    )
  }

  const validated = {}
  for (const [target, selection] of Object.entries(projections)) {
    if (target.length === 0) {
      throw new Error(
        `Token source ${relativePath} has an empty projection target.`,
      )
    }
    if (selection === true) {
      validated[target] = Object.keys(values)
      continue
    }
    if (!Array.isArray(selection) || selection.length === 0) {
      throw new Error(
        `Token source ${relativePath} projection ${target} must be true or a non-empty key array.`,
      )
    }
    const uniqueKeys = new Set(selection)
    if (
      uniqueKeys.size !== selection.length ||
      selection.some(
        (key) => typeof key !== "string" || !Object.hasOwn(values, key),
      )
    ) {
      throw new Error(
        `Token source ${relativePath} projection ${target} must list unique keys owned by that source.`,
      )
    }
    validated[target] = selection
  }
  return validated
}

function selectValues(values, keys) {
  const selected = new Set(keys)
  return Object.fromEntries(
    Object.entries(values).filter(([key]) => selected.has(key)),
  )
}

function assertNoProjections(fragments, outputMap) {
  const projected = fragments.filter(
    (fragment) => Object.keys(fragment.projections).length > 0,
  )
  if (projected.length > 0) {
    throw new Error(
      `${outputMap} may not declare CSS-variable projections: ${projected
        .map(({ relativePath }) => relativePath)
        .join(", ")}`,
    )
  }
}

function projectionIdentity(fragment, target) {
  return `${fragment.identity}:${target}`
}

function assertEveryProjectionConsumed(fragments, consumedProjections) {
  const unused = []
  for (const fragment of fragments) {
    for (const target of Object.keys(fragment.projections)) {
      if (!consumedProjections.has(projectionIdentity(fragment, target))) {
        unused.push(`${fragment.relativePath} -> ${target}`)
      }
    }
  }
  if (unused.length > 0) {
    throw new Error(
      `Unused token projections:\n${unused
        .map((item) => `- ${item}`)
        .join("\n")}`,
    )
  }
}

function mergeProvenance(left, right) {
  return {
    lineage: new Set([...left.lineage, ...right.lineage]),
  }
}

function assertExplicitCrossMapCollisions(cssVariables, cssVariableGroups) {
  const groups = Object.keys(cssVariables)
  for (let leftIndex = 0; leftIndex < groups.length; leftIndex += 1) {
    for (
      let rightIndex = leftIndex + 1;
      rightIndex < groups.length;
      rightIndex += 1
    ) {
      const leftName = groups[leftIndex]
      const rightName = groups[rightIndex]
      const leftValues = cssVariables[leftName]
      const rightValues = cssVariables[rightName]
      for (const key of Object.keys(leftValues)) {
        if (!Object.hasOwn(rightValues, key)) continue
        const leftProvenance = cssVariableGroups
          .get(leftName)
          .provenance.get(key)
        const rightProvenance = cssVariableGroups
          .get(rightName)
          .provenance.get(key)
        const explicitlyRelated = [...leftProvenance.lineage].some((identity) =>
          rightProvenance.lineage.has(identity),
        )
        if (!explicitlyRelated) {
          throw new Error(
            `Unexpected cross-map token collision: ${key} is independently authored in cssVariables.${leftName} and cssVariables.${rightName}. Declare a projection from its canonical owner.`,
          )
        }
      }
    }
  }
}

function validateGroupDefinition(group, namespace) {
  if (!isPlainObject(group)) {
    throw new Error(`${namespace} group definitions must be objects.`)
  }
  const hasSources = Object.hasOwn(group, "sources")
  const hasMaps = Object.hasOwn(group, "maps")
  assertObjectKeys(
    group,
    hasSources ? ["name", "sources"] : ["name", "maps"],
    `${namespace} group definition`,
  )
  if (typeof group.name !== "string" || group.name.length === 0) {
    throw new Error(`${namespace} group names must be non-empty.`)
  }
  if (hasSources === hasMaps) {
    throw new Error(
      `${namespace}.${group.name} must declare exactly one of sources or maps.`,
    )
  }
  if (hasMaps && (!Array.isArray(group.maps) || group.maps.length === 0)) {
    throw new Error(`${namespace}.${group.name} maps must be a non-empty array.`)
  }
}

function validateCssVariableGroupDefinition(group) {
  if (!isPlainObject(group)) {
    throw new Error("cssVariables group definitions must be objects.")
  }
  if (typeof group.name !== "string" || group.name.length === 0) {
    throw new Error("cssVariables group names must be non-empty.")
  }

  const hasSources = Object.hasOwn(group, "sources")
  const hasDerivedFrom = Object.hasOwn(group, "derivedFrom")
  if (hasSources === hasDerivedFrom) {
    throw new Error(
      `cssVariables.${group.name} must declare exactly one of sources or derivedFrom.`,
    )
  }

  if (hasSources) {
    assertObjectKeys(group, ["name", "sources"], "cssVariables group definition")
    if (!Array.isArray(group.sources) || group.sources.length === 0) {
      throw new Error(`cssVariables.${group.name} sources must be non-empty.`)
    }
    return
  }

  assertObjectKeys(
    group,
    ["name", "derivedFrom"],
    "cssVariables derived group definition",
    ["overrides"],
  )
  if (
    !Array.isArray(group.derivedFrom) ||
    group.derivedFrom.length === 0 ||
    new Set(group.derivedFrom).size !== group.derivedFrom.length ||
    group.derivedFrom.some(
      (groupName) => typeof groupName !== "string" || groupName.length === 0,
    )
  ) {
    throw new Error(
      `cssVariables.${group.name} derivedFrom must list unique source groups.`,
    )
  }
  if (
    group.overrides !== undefined &&
    (!Array.isArray(group.overrides) || group.overrides.length === 0)
  ) {
    throw new Error(
      `cssVariables.${group.name} overrides must be a non-empty source array when present.`,
    )
  }
}

async function assertCompleteSourceCoverage(catalogRoot, referencedSources) {
  const discoveredSources = await listJsonFiles(catalogRoot)
  const unreferenced = discoveredSources.filter(
    (relativePath) =>
      relativePath !== manifestFilename && !referencedSources.has(relativePath),
  )
  if (unreferenced.length > 0) {
    throw new Error(
      `Unreferenced token source files:\n${unreferenced
        .map((relativePath) => `- ${relativePath}`)
        .join("\n")}`,
    )
  }
}

async function listJsonFiles(rootPath, relativeDirectory = "") {
  const absoluteDirectory = path.join(rootPath, relativeDirectory)
  const entries = await fs.readdir(absoluteDirectory, { withFileTypes: true })
  const files = []

  for (const entry of entries.sort((left, right) =>
    left.name.localeCompare(right.name),
  )) {
    const relativePath = path.join(relativeDirectory, entry.name)
    if (entry.isDirectory()) {
      files.push(...(await listJsonFiles(rootPath, relativePath)))
    } else if (
      (entry.isFile() || entry.isSymbolicLink()) &&
      entry.name.endsWith(".json")
    ) {
      files.push(toPosixPath(relativePath))
    } else if (entry.isSymbolicLink()) {
      throw new Error(
        `Unsupported symlink in token source tree: ${toPosixPath(relativePath)}`,
      )
    }
  }

  return files
}

function assertObjectKeys(value, requiredKeys, label, optionalKeys = []) {
  if (!isPlainObject(value)) {
    throw new Error(`${label} must be an object.`)
  }
  const allowed = new Set([...requiredKeys, ...optionalKeys])
  const unexpected = Object.keys(value).filter((key) => !allowed.has(key))
  const missing = requiredKeys.filter((key) => !Object.hasOwn(value, key))
  if (unexpected.length > 0 || missing.length > 0) {
    const details = [
      unexpected.length > 0 ? `unexpected: ${unexpected.join(", ")}` : null,
      missing.length > 0 ? `missing: ${missing.join(", ")}` : null,
    ]
      .filter(Boolean)
      .join("; ")
    throw new Error(`${label} has invalid keys (${details}).`)
  }
}

function isPlainObject(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value)
}

function parseJson(raw, label) {
  try {
    return JSON.parse(raw)
  } catch (error) {
    throw new Error(`Invalid JSON in ${label}: ${error.message}`, { cause: error })
  }
}

async function readContainedFile(filePath, realCatalogRoot, label) {
  const fileMetadata = await fs.lstat(filePath)
  if (!fileMetadata.isFile() && !fileMetadata.isSymbolicLink()) {
    throw new Error(`${label} must be a regular file or a file symlink.`)
  }

  const realPath = await fs.realpath(filePath)
  const relativeRealPath = path.relative(realCatalogRoot, realPath)
  if (relativeRealPath === "" || pathLeavesRoot(relativeRealPath)) {
    throw new Error(`${label} resolves outside tokens/source: ${realPath}`)
  }

  // bigint: NTFS file IDs are 64-bit, and a plain number rounds them, so two
  // different files could share an identity and be reported as aliases.
  const resolvedMetadata = await fs.stat(realPath, { bigint: true })
  if (!resolvedMetadata.isFile()) {
    throw new Error(`${label} must resolve to a regular file.`)
  }

  return {
    raw: await fs.readFile(realPath, "utf8"),
    realPath,
    identity: `${resolvedMetadata.dev}:${resolvedMetadata.ino}`,
  }
}

function pathLeavesRoot(relativePath) {
  return (
    relativePath === ".." ||
    relativePath.startsWith(`..${path.sep}`) ||
    path.isAbsolute(relativePath)
  )
}

function toPosixPath(filePath) {
  return filePath.split(path.sep).join("/")
}

async function runCli() {
  const args = process.argv.slice(2)
  if (
    args.length !== 1 ||
    (args[0] !== "--check" && args[0] !== "--write")
  ) {
    console.error("Usage: node scripts/compile-token-catalog.mjs --check|--write")
    process.exitCode = 2
    return
  }

  const { output, sourceFiles } = await compileTokenCatalog()
  if (args[0] === "--check") {
    const current = await fs.readFile(defaultOutputPath, "utf8")
    if (current !== output) {
      console.error(
        "Compiled token catalog is out of date. Run node scripts/compile-token-catalog.mjs --write.",
      )
      process.exitCode = 1
      return
    }
    console.log(
      `Compiled token catalog is current (${sourceFiles.length} owned sources).`,
    )
    return
  }

  const temporaryOutputPath = `${defaultOutputPath}.${process.pid}.tmp`
  try {
    await fs.writeFile(temporaryOutputPath, output)
    await fs.rename(temporaryOutputPath, defaultOutputPath)
  } finally {
    await fs.rm(temporaryOutputPath, { force: true })
  }
  console.log(
    `Compiled tokens/banhaten.tokens.json from ${sourceFiles.length} owned sources.`,
  )
}

const invokedPath = process.argv[1]
  ? await fs.realpath(path.resolve(process.argv[1])).catch(() => null)
  : null
const modulePath = await fs.realpath(fileURLToPath(import.meta.url))
if (invokedPath === modulePath) {
  await runCli()
}
