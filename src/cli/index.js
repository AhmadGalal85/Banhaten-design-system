#!/usr/bin/env node

import { createHash } from "node:crypto"
import fs from "node:fs/promises"
import path from "node:path"
import process from "node:process"
import { fileURLToPath } from "node:url"
import {
  parseJsonc,
  updateJsoncAliasSource,
  updateViteConfigSource,
} from "./config-editors.js"
import {
  deferUntilApplied,
  formatUnifiedDiff,
  runFileTransaction,
  writeFile,
} from "./file-transaction.js"
import {
  findPackageDependency,
  semverRangesOverlap,
} from "./package-version.js"
import {
  ensureGlobalCssImports,
  removeExistingTokenBlock,
} from "./global-css.js"
import { printInstallHint, printResult } from "./reporting.js"
import { assertSchema } from "./schema-validation.js"
import {
  listComponents,
  searchComponents,
  showComponentDocs,
  viewComponent,
} from "./registry-query.js"

const packageRoot = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "..",
  ".."
)
const registryRoot = path.join(packageRoot, "registry")
const registryIndexPath = path.join(registryRoot, "index.json")
const packageJsonPath = path.join(packageRoot, "package.json")
const schemaRoot = path.join(packageRoot, "schema")

const CONFIG_FILE = "banhaten.config.json"
const INSTALL_RECEIPT_FILE = ".banhaten/installed.json"
const SETUP_DEV_DEPENDENCIES = {
  tailwindcss: "^4.0.0",
}
const VITE_DEV_DEPENDENCIES = {
  "@tailwindcss/vite": "^4.0.0",
}
const syncExistsCache = new Map()
const VALUE_FLAGS = new Set(["cwd", "file"])
let runtimeOptions = {
  json: false,
  silent: false,
}

const DEFAULT_CONFIG = {
  $schema: ".banhaten/schema/config.schema.json",
  tailwind: {
    css: "app/globals.css",
  },
  aliases: {
    ui: "@/components/ui",
    utils: "@/lib/utils",
    hooks: "@/hooks",
  },
}

const registry = await readJson(registryIndexPath)
const packageManifest = await readJson(packageJsonPath)
const registrySchema = await readJson(path.join(schemaRoot, "registry.schema.json"))
const configSchema = await readJson(path.join(schemaRoot, "config.schema.json"))
assertSchema(registry, registrySchema, "registry/index.json")

main().catch((error) => {
  console.error(`banhaten: ${error.message}`)
  process.exitCode = 1
})

async function main() {
  const { command, positionals, flags } = parseArgs(process.argv.slice(2))
  runtimeOptions = {
    json: Boolean(flags.json),
    silent: Boolean(flags.silent || flags.s),
  }

  if (command === "version" || flags.version || flags.v) {
    console.log(packageManifest.version)
    return
  }

  if (!command || command === "help" || flags.help || flags.h) {
    printHelp()
    return
  }

  if (command === "list") {
    listComponents(registry, runtimeOptions)
    return
  }

  if (command === "search") {
    searchComponents(registry, positionals, runtimeOptions)
    return
  }

  if (command === "docs") {
    await showComponentDocs(registry, packageRoot, positionals, runtimeOptions)
    return
  }

  if (command === "view") {
    await viewComponent(
      registry,
      registryRoot,
      positionals,
      flags,
      runtimeOptions
    )
    return
  }

  if (command === "init") {
    await runFileTransaction(() => initProject(flags))
    return
  }

  if (command === "add") {
    await runFileTransaction(() => addComponents(positionals, flags))
    return
  }

  if (command === "diff") {
    await runFileTransaction(() => diffComponents(positionals, flags))
    return
  }

  if (command === "update") {
    await runFileTransaction(() => updateComponents(positionals, flags))
    return
  }

  throw new Error(`unknown command "${command}"`)
}

function parseArgs(argv) {
  const flags = {}
  const positionals = []

  for (let index = 0; index < argv.length; index += 1) {
    const arg = argv[index]

    if (arg === "-h") {
      flags.h = true
      continue
    }

    if (arg === "-s") {
      flags.s = true
      continue
    }

    if (arg === "-v") {
      flags.v = true
      continue
    }

    if (arg === "-y") {
      flags.yes = true
      continue
    }

    if (!arg.startsWith("--")) {
      positionals.push(arg)
      continue
    }

    const [rawKey, inlineValue] = arg.slice(2).split("=")
    const key = rawKey.trim()

    if (inlineValue !== undefined) {
      flags[key] = inlineValue
      continue
    }

    const next = argv[index + 1]
    if (VALUE_FLAGS.has(key) && next && !next.startsWith("-")) {
      flags[key] = next
      index += 1
      continue
    }

    flags[key] = true
  }

  const [command, ...rest] = positionals
  return { command, positionals: rest, flags }
}

function printHelp() {
  console.log(`Banhaten design system

Usage:
  banhaten init [--cwd <path>] [--force] [--dry-run]
  banhaten add <component...> [--cwd <path>] [--force] [--dry-run]
  banhaten diff [component...] [--cwd <path>]
  banhaten update [component...] [--cwd <path>] [--force] [--dry-run]
  banhaten list [--json]
  banhaten search <query> [--json]
  banhaten docs <component> [--json]
  banhaten view <component> [--file <registry-source>] [--json]
  banhaten version

Examples:
  npx banhaten init
  npx banhaten add button
  npx banhaten diff
  npx banhaten update button
  npx banhaten search input
  npx banhaten docs button
  npx banhaten view button

Global flags:
  --cwd <path>     Run against a project directory.
  --dry-run        Preview writes without changing files.
  --force          Replace locally modified generated files after review.
  --json           Print machine-readable output where supported.
  --silent, -s     Suppress normal command output.
  --yes, -y        Accepted for non-interactive scripts.
  --version, -v    Print the installed CLI version.
`)
}

async function initProject(flags) {
  const cwd = path.resolve(String(flags.cwd || process.cwd()))
  const dryRun = Boolean(flags["dry-run"])
  const force = Boolean(flags.force)
  await warmPathHints(cwd)
  const config = await loadConfig(cwd)
  const receipt = await readInstallReceipt(cwd)
  const managedOptions = { dryRun, force, receipt }
  const writes = []

  writes.push(
    ...(await writeConfig(cwd, config, { dryRun, force })),
    ...(await writeProjectSchemaFiles(cwd, { dryRun, force })),
    ...(await writeBaseFiles(cwd, config, managedOptions)),
    ...(await writeGlobalCss(cwd, config, managedOptions)),
    ...(await writeAliasConfig(cwd, config, { dryRun, force }))
  )

  const dependencyWrites = await updatePackageJson(
    cwd,
    await getPackageChanges(cwd, registry.base.dependencies || {}),
    { dryRun }
  )
  writes.push(...dependencyWrites)
  writes.push(...(await writeInstallReceipt(cwd, config, [], { dryRun })))

  deferUntilApplied(async () => {
    printResult("Initialized Banhaten design system", writes, dryRun, runtimeOptions)
    await printInstallHint(cwd, writes, dryRun, runtimeOptions)
  })
}

async function addComponents(names, flags) {
  if (names.length === 0) {
    throw new Error("missing component name. Try `banhaten add button`.")
  }

  await writeComponents(names, flags, {
    inferInstalled: false,
    title: `Added ${names.join(", ")}`,
  })
}

async function diffComponents(names, flags) {
  await writeComponents(names, { ...flags, "dry-run": true, "show-diff": true }, {
    inferInstalled: true,
    title: names.length
      ? `Checked ${names.join(", ")} for updates`
      : "Checked installed components for updates",
  })
}

async function updateComponents(names, flags) {
  await writeComponents(names, flags, {
    inferInstalled: true,
    title: names.length
      ? `Updated ${names.join(", ")}`
      : "Updated installed components",
  })
}

async function writeComponents(requestedNames, flags, options) {
  const cwd = path.resolve(String(flags.cwd || process.cwd()))
  const dryRun = Boolean(flags["dry-run"])
  const force = Boolean(flags.force)
  const showDiff = Boolean(flags["show-diff"])
  await warmPathHints(cwd)
  const config = await loadConfig(cwd)
  const receipt = await readInstallReceipt(cwd)
  const managedOptions = { dryRun, force, receipt, showDiff }
  const selectedNames =
    requestedNames.length > 0
      ? requestedNames
      : options.inferInstalled
        ? await findInstalledComponents(cwd, config)
        : requestedNames

  if (selectedNames.length === 0) {
    throw new Error(
      "no installed components found. Run `banhaten add button` first, or pass component names."
    )
  }

  const names = resolveRegistryDependencies(selectedNames)

  const writes = []
  const deps = { ...(registry.base.dependencies || {}) }

  writes.push(
    ...(await writeConfig(cwd, config, { dryRun, force })),
    ...(await writeProjectSchemaFiles(cwd, { dryRun, force })),
    ...(await writeBaseFiles(cwd, config, managedOptions)),
    ...(await writeGlobalCss(cwd, config, managedOptions)),
    ...(await writeAliasConfig(cwd, config, { dryRun, force }))
  )

  for (const name of names) {
    const component = registry.components[name]
    if (!component) {
      throw new Error(`unknown component "${name}". Run \`banhaten list\`.`)
    }

    Object.assign(deps, component.dependencies || {})
    writes.push(
      ...(await writeRegistryFiles(cwd, config, component.files || [], {
        ...managedOptions,
        owner: name,
      }))
    )
  }

  writes.push(...(await updatePackageJson(
    cwd,
    await getPackageChanges(cwd, deps),
    { dryRun }
  )))
  writes.push(...(await writeInstallReceipt(cwd, config, names, { dryRun })))

  deferUntilApplied(async () => {
    printResult(options.title, writes, dryRun, runtimeOptions)
    await printInstallHint(cwd, writes, dryRun, runtimeOptions)
  })
}

async function readInstallReceipt(cwd) {
  const receipt = await readJsonIfExists(path.join(cwd, INSTALL_RECEIPT_FILE))
  if (!receipt) return null
  if (receipt.schemaVersion !== 1 || !receipt.components) {
    throw new Error(
      `${INSTALL_RECEIPT_FILE} is invalid. Re-run an explicit \`banhaten add <component> --force\` command to rebuild it.`
    )
  }
  return receipt
}

async function findInstalledComponents(cwd, config) {
  const receiptPath = path.join(cwd, INSTALL_RECEIPT_FILE)
  const receipt = await readInstallReceipt(cwd)
  if (receipt) {
    const installed = []
    for (const [name, record] of Object.entries(receipt.components)) {
      if (!registry.components[name] || !Array.isArray(record.files)) continue
      if (
        record.files.length > 0 &&
        (await allPathsExist(record.files.map((file) => path.join(cwd, file.target))))
      ) {
        installed.push(name)
      }
    }

    return installed
  }

  const installed = []

  for (const [name, component] of Object.entries(registry.components)) {
    const files = component.files || []
    if (files.length === 0) continue

    const targetPaths = files.map((file) =>
      path.join(cwd, resolveTarget(cwd, config, file.target))
    )
    if (await allPathsExist(targetPaths)) {
      installed.push(name)
    }
  }

  return installed
}

async function writeInstallReceipt(cwd, config, names, options) {
  const receiptPath = path.join(cwd, INSTALL_RECEIPT_FILE)
  const current = (await readJsonIfExists(receiptPath)) || {
    schemaVersion: 1,
    components: {},
  }
  const components = { ...(current.components || {}) }
  const managedFiles = { ...(current.managedFiles || {}) }

  await addManagedFileRecords(managedFiles, cwd, config, registry.base.files || [], "base")

  for (const name of names) {
    const component = registry.components[name]
    await addManagedFileRecords(
      managedFiles,
      cwd,
      config,
      component.files || [],
      name
    )
    components[name] = {
      files: await Promise.all(
        (component.files || []).map(async (file) => {
          const sourcePath = path.join(registryRoot, file.source)
          const source = await fs.readFile(sourcePath)
          const content = isTextRegistryFile(file.source)
            ? applyTemplate(source.toString("utf8"), config)
            : source

          return {
            target: resolveTarget(cwd, config, file.target),
            sha256: createHash("sha256").update(content).digest("hex"),
          }
        })
      ),
    }
  }

  const next = {
    schemaVersion: 1,
    registryVersion: packageManifest.version,
    components: sortObject(components),
    managedFiles: sortObject(managedFiles),
    tokenCss: await createTokenCssReceipt(cwd, config),
  }
  const status = await writeFile(
    receiptPath,
    `${JSON.stringify(next, null, 2)}\n`,
    { dryRun: options.dryRun, force: true }
  )

  return [`${status} ${INSTALL_RECEIPT_FILE}`]
}

async function addManagedFileRecords(records, cwd, config, files, owner) {
  for (const file of files) {
    const source = await fs.readFile(path.join(registryRoot, file.source))
    const content = isTextRegistryFile(file.source)
      ? applyTemplate(source.toString("utf8"), config)
      : source
    const target = resolveTarget(cwd, config, file.target)
    records[target] = {
      owner,
      sha256: hashContent(content),
    }
  }
}

async function createTokenCssReceipt(cwd, config) {
  const tokenCss = await fs.readFile(
    path.join(registryRoot, "styles", "globals.css"),
    "utf8"
  )
  return {
    target: config.tailwind.css,
    sha256: hashNormalizedText(tokenCss),
  }
}

async function allPathsExist(paths) {
  const results = await Promise.all(paths.map((targetPath) => exists(targetPath)))
  return results.every(Boolean)
}

function resolveRegistryDependencies(names) {
  const resolved = []
  const seen = new Set()
  const visiting = new Set()

  for (const name of names) {
    visit(name)
  }

  return resolved

  function visit(name) {
    const component = registry.components[name]
    if (!component) {
      throw new Error(`unknown component "${name}". Run \`banhaten list\`.`)
    }

    if (seen.has(name)) return
    if (visiting.has(name)) {
      throw new Error(`circular registry dependency detected at "${name}".`)
    }

    visiting.add(name)
    for (const dependency of component.registryDependencies || []) {
      visit(dependency)
    }
    visiting.delete(name)

    seen.add(name)
    resolved.push(name)
  }
}

async function loadConfig(cwd) {
  const configPath = path.join(cwd, CONFIG_FILE)
  const componentsPath = path.join(cwd, "components.json")
  const config = structuredClone(DEFAULT_CONFIG)

  const componentsConfig = await readJsonIfExists(componentsPath)
  let hasExplicitCssPath = false
  if (componentsConfig) {
    if (componentsConfig.tailwind?.css) {
      config.tailwind.css = componentsConfig.tailwind.css
      hasExplicitCssPath = true
    }
    config.aliases.utils = componentsConfig.aliases?.utils || config.aliases.utils
    config.aliases.hooks = componentsConfig.aliases?.hooks || config.aliases.hooks
    config.aliases.ui =
      componentsConfig.aliases?.ui ||
      appendAliasSegment(componentsConfig.aliases?.components, "ui") ||
      config.aliases.ui
  }

  const localConfig = await readJsonIfExists(configPath)
  if (localConfig) {
    if (localConfig.tailwind?.css) hasExplicitCssPath = true
    config.tailwind = { ...config.tailwind, ...(localConfig.tailwind || {}) }
    config.aliases = { ...config.aliases, ...(localConfig.aliases || {}) }
  }

  if (!hasExplicitCssPath) {
    config.tailwind.css = await detectCssPath(cwd, config.tailwind.css)
  }

  assertSchema(config, configSchema, CONFIG_FILE)

  return config
}

async function detectCssPath(cwd, fallback) {
  const candidates = [
    "app/globals.css",
    "src/app/globals.css",
    "src/index.css",
    "src/globals.css",
    "styles/globals.css",
  ]

  for (const candidate of candidates) {
    if (await exists(path.join(cwd, candidate))) return candidate
  }

  if (await exists(path.join(cwd, "src", "app"))) return "src/app/globals.css"

  return fallback
}

async function writeConfig(cwd, config, options) {
  const configPath = path.join(cwd, CONFIG_FILE)
  if ((await exists(configPath)) && !options.force) {
    const current = await fs.readFile(configPath, "utf8")
    const currentConfig = JSON.parse(current)
    const nextConfig = {
      $schema: DEFAULT_CONFIG.$schema,
      tailwind: config.tailwind,
      aliases: config.aliases,
    }

    if (JSON.stringify(currentConfig) !== JSON.stringify(nextConfig)) {
      const status = await writeFile(
        configPath,
        `${JSON.stringify(nextConfig, null, 2)}\n`,
        { dryRun: options.dryRun }
      )

      return [`${status} ${relative(cwd, configPath)}`]
    }

    return [`kept ${relative(cwd, configPath)}`]
  }

  const status = await writeFile(
    configPath,
    `${JSON.stringify(config, null, 2)}\n`,
    options
  )
  return [`${status} ${relative(cwd, configPath)}`]
}

async function writeProjectSchemaFiles(cwd, options) {
  const schemaFiles = [
    "config.schema.json",
    "registry.schema.json",
    "tokens.schema.json",
  ]
  const writes = []

  for (const schemaFile of schemaFiles) {
    const sourcePath = path.join(schemaRoot, schemaFile)
    const targetPath = path.join(cwd, ".banhaten", "schema", schemaFile)
    const source = await fs.readFile(sourcePath, "utf8")
    const status = await writeFile(targetPath, source, options)

    writes.push(`${status} ${relative(cwd, targetPath)}`)
  }

  return writes
}

async function writeBaseFiles(cwd, config, options) {
  return writeRegistryFiles(cwd, config, registry.base.files || [], {
    ...options,
    owner: "base",
  })
}

async function writeRegistryFiles(cwd, config, files, options) {
  const writes = []

  for (const file of files) {
    const sourcePath = path.join(registryRoot, file.source)
    const targetPath = path.join(cwd, resolveTarget(cwd, config, file.target))
    const source = await fs.readFile(sourcePath)
    const content = isTextRegistryFile(file.source)
      ? applyTemplate(source.toString("utf8"), config)
      : source
    const target = relative(cwd, targetPath)

    await assertManagedFileSafe(targetPath, content, target, options)

    const status = await writeFile(targetPath, content, options)
    writes.push(`${status} ${target}`)
    if (options.showDiff && status === "would update") {
      const current = await fs.readFile(
        targetPath,
        isTextRegistryFile(file.source) ? "utf8" : undefined
      )
      writes.push(formatUnifiedDiff(target, current, content))
    }
  }

  return writes
}

async function writeGlobalCss(cwd, config, options) {
  const cssPath = path.join(cwd, config.tailwind.css)
  const sourcePath = path.join(registryRoot, "styles", "globals.css")
  const tokenCss = await fs.readFile(sourcePath, "utf8")
  const current = await readTextIfExists(cssPath)
  const tokenBlock = current
    ? removeExistingTokenBlock(current, relative(cwd, cssPath))
    : { content: "", found: false }

  const nextCss = current
    ? `${tokenBlock.content.trimEnd()}\n\n${tokenCss}\n`
    : `${tokenCss}\n`
  const next = ensureGlobalCssImports(nextCss)

  if (
    current &&
    tokenBlock.found &&
    next !== current &&
    !options.dryRun &&
    !options.force
  ) {
    const expectedHash = options.receipt?.tokenCss?.sha256
    const currentHash = hashNormalizedText(tokenBlock.block)
    if (!expectedHash || currentHash !== expectedHash) {
      throw new Error(
        `${relative(cwd, cssPath)} contains local changes inside the generated Banhaten token block. ` +
        "Run `banhaten diff` to inspect them, move intentional overrides outside the generated block, or re-run with `--force`."
      )
    }
  }

  const status = await writeFile(cssPath, next, options)
  const writes = [`${status} ${relative(cwd, cssPath)}`]
  if (options.showDiff && status === "would update" && current !== null) {
    writes.push(formatUnifiedDiff(relative(cwd, cssPath), current, next))
  }
  return writes
}

async function writeAliasConfig(cwd, config, options) {
  if (!usesRootAlias(config, "@")) return []

  const writes = []
  writes.push(...(await writeTypescriptAliasConfig(cwd, "@", options)))
  writes.push(...(await writeViteAliasConfig(cwd, "@", options)))
  return writes
}

function usesRootAlias(config, aliasRoot) {
  return Object.values(config.aliases || {}).some((alias) =>
    alias === aliasRoot || alias?.startsWith(`${aliasRoot}/`)
  )
}

async function writeTypescriptAliasConfig(cwd, aliasRoot, options) {
  const tsconfigPath = await findTypescriptConfigPath(cwd)
  if (!tsconfigPath) return []

  const current = await fs.readFile(tsconfigPath, "utf8")
  const config = parseJsonc(current)
  const compilerOptions = config.compilerOptions || {}
  const paths = compilerOptions.paths || {}
  const sourceRoot = shouldUseSrcDirectory(cwd) ? "./src" : "."
  const aliasPattern = `${aliasRoot}/*`
  const targetPattern = `${sourceRoot}/*`

  if (Array.isArray(paths[aliasPattern]) && paths[aliasPattern].includes(targetPattern)) {
    return [`kept ${relative(cwd, tsconfigPath)}`]
  }

  const next = updateJsoncAliasSource(current, { aliasPattern, targetPattern })
  parseJsonc(next)

  const status = await writeFile(tsconfigPath, next, {
    dryRun: options.dryRun,
    force: true,
  })
  return [`${status} ${relative(cwd, tsconfigPath)}`]
}

async function findTypescriptConfigPath(cwd) {
  const candidates = [
    "tsconfig.app.json",
    "tsconfig.json",
    "jsconfig.json",
  ]

  for (const candidate of candidates) {
    const target = path.join(cwd, candidate)
    if (await exists(target)) return target
  }

  return null
}

async function writeViteAliasConfig(cwd, aliasRoot, options) {
  const viteConfigPath = await findViteConfigPath(cwd)
  if (!viteConfigPath) return []

  const current = await fs.readFile(viteConfigPath, "utf8")
  const sourceRoot = shouldUseSrcDirectory(cwd) ? "./src" : "."
  let next

  try {
    next = updateViteConfigSource(current, { aliasRoot, sourceRoot })
  } catch (error) {
    throw new Error(`${relative(cwd, viteConfigPath)}: ${error.message}`)
  }

  if (next === current) {
    return [`kept ${relative(cwd, viteConfigPath)}`]
  }

  const status = await writeFile(viteConfigPath, next, {
    dryRun: options.dryRun,
    force: true,
  })
  return [`${status} ${relative(cwd, viteConfigPath)}`]
}

async function findViteConfigPath(cwd) {
  const candidates = [
    "vite.config.ts",
    "vite.config.mts",
    "vite.config.js",
    "vite.config.mjs",
  ]

  for (const candidate of candidates) {
    const target = path.join(cwd, candidate)
    if (await exists(target)) return target
  }

  return null
}

async function getPackageChanges(cwd, dependencies) {
  const devDependencies = { ...SETUP_DEV_DEPENDENCIES }
  if (await findViteConfigPath(cwd)) {
    Object.assign(devDependencies, VITE_DEV_DEPENDENCIES)
  }

  return {
    dependencies,
    devDependencies,
  }
}

async function updatePackageJson(cwd, changes, options) {
  const packagePath = path.join(cwd, "package.json")
  const dependencies = changes.dependencies || {}
  const devDependencies = changes.devDependencies || {}
  const packageJson = (await readJsonIfExists(packagePath)) || {
    name: path.basename(cwd).toLowerCase(),
    version: "0.0.0",
    private: true,
  }
  const added = [
    ...addPackageSection(packageJson, "dependencies", dependencies),
    ...addPackageSection(packageJson, "devDependencies", devDependencies),
  ]

  if (added.length === 0 && (await exists(packagePath))) {
    return [`kept ${relative(cwd, packagePath)}`]
  }

  const status = await writeFile(packagePath, `${JSON.stringify(packageJson, null, 2)}\n`, {
    dryRun: options.dryRun,
    force: true,
  })

  return [
    `${status} ${relative(cwd, packagePath)}`,
  ]
}

function addPackageSection(packageJson, section, dependencies) {
  const added = []
  const existing = packageJson[section] || {}

  for (const [name, version] of Object.entries(dependencies)) {
    const declared = findPackageDependency(packageJson, name)
    if (declared) {
      if (!semverRangesOverlap(declared.version, version)) {
        throw new Error(
          `dependency version conflict for "${name}": ${declared.section} declares "${declared.version}", but Banhaten requires "${version}".`
        )
      }
      continue
    }

    existing[name] = version
    added.push(name)
  }

  if (added.length > 0 || packageJson[section]) {
    packageJson[section] = sortObject(existing)
  }

  return added
}

function applyTemplate(source, config) {
  return source
    .replaceAll("@/lib/utils", config.aliases.utils)
    .replaceAll("@/hooks", config.aliases.hooks)
}

function isTextRegistryFile(source) {
  return !/\.(avif|eot|gif|ico|jpe?g|otf|png|ttf|webp|woff2?)$/i.test(source)
}

function resolveTarget(cwd, config, target) {
  const replacements = {
    "{{ui}}": aliasToPath(cwd, config.aliases.ui),
    "{{utils}}": stripExtension(aliasToPath(cwd, config.aliases.utils)),
    "{{hooks}}": aliasToPath(cwd, config.aliases.hooks),
  }

  let resolved = target
  for (const [placeholder, value] of Object.entries(replacements)) {
    resolved = resolved.replaceAll(placeholder, value)
  }

  return resolved
}

function aliasToPath(cwd, alias) {
  if (!alias) return ""
  if (path.isAbsolute(alias)) return alias
  if (alias.startsWith("./")) return alias.slice(2)
  if (alias.startsWith("../")) return alias

  if (alias.startsWith("@/") || alias.startsWith("~/")) {
    const rest = alias.slice(2)
    return path.join(shouldUseSrcDirectory(cwd) ? "src" : "", rest)
  }

  return alias
}

function shouldUseSrcDirectory(cwd) {
  return pathExistsSyncHint(cwd, "src/app") || pathExistsSyncHint(cwd, "src")
}

function pathExistsSyncHint(cwd, segment) {
  return Boolean(syncExistsCache.get(path.join(cwd, segment)))
}

async function warmPathHints(cwd) {
  for (const segment of ["src", "src/app"]) {
    const target = path.join(cwd, segment)
    syncExistsCache.set(target, await exists(target))
  }
}

async function readJson(filePath) {
  return JSON.parse(await fs.readFile(filePath, "utf8"))
}

async function readJsonIfExists(filePath) {
  try {
    return await readJson(filePath)
  } catch (error) {
    if (error.code === "ENOENT") return null
    throw error
  }
}

async function readTextIfExists(filePath) {
  try {
    return await fs.readFile(filePath, "utf8")
  } catch (error) {
    if (error.code === "ENOENT") return null
    throw error
  }
}

async function assertManagedFileSafe(targetPath, nextContent, target, options) {
  if (options.dryRun || options.force || !(await exists(targetPath))) return

  const current = await fs.readFile(targetPath)
  const next = Buffer.isBuffer(nextContent)
    ? nextContent
    : Buffer.from(nextContent, "utf8")
  if (current.equals(next)) return

  const expectedHash = findManagedFileHash(options.receipt, target)
  const currentHash = hashContent(current)
  if (expectedHash && currentHash === expectedHash) return

  const owner = options.owner ? ` (${options.owner})` : ""
  const reason = expectedHash
    ? "has local changes since Banhaten installed it"
    : "already exists without a Banhaten ownership receipt"
  const diffCommand = ["banhaten", "diff", options.owner === "base" ? "" : options.owner]
    .filter(Boolean)
    .join(" ")
  throw new Error(
    `${target}${owner} ${reason}. Run \`${diffCommand}\` to inspect the registry version, ` +
    "or re-run the command with `--force` to replace the file."
  )
}

function findManagedFileHash(receipt, target) {
  const direct = receipt?.managedFiles?.[target]?.sha256
  if (direct) return direct

  for (const component of Object.values(receipt?.components || {})) {
    const match = component.files?.find((file) => file.target === target)
    if (match?.sha256) return match.sha256
  }

  return null
}

function hashContent(content) {
  return createHash("sha256").update(content).digest("hex")
}

function hashNormalizedText(content) {
  return hashContent(String(content).replace(/\r\n/g, "\n").trim())
}

async function exists(filePath) {
  try {
    await fs.access(filePath)
    return true
  } catch {
    return false
  }
}

function appendAliasSegment(alias, segment) {
  if (!alias) return null
  return `${alias.replace(/\/$/, "")}/${segment}`
}

function stripExtension(filePath) {
  return filePath.replace(/\.(t|j)sx?$/, "")
}

function sortObject(value) {
  return Object.fromEntries(
    Object.entries(value).sort(([left], [right]) => left.localeCompare(right))
  )
}

function relative(cwd, targetPath) {
  return path.relative(cwd, targetPath).replaceAll("\\", "/")
}
