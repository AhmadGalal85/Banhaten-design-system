#!/usr/bin/env node

import fs from "node:fs/promises"
import os from "node:os"
import path from "node:path"
import { fileURLToPath, pathToFileURL } from "node:url"

import { createPackedArtifact } from "./package-artifact.mjs"
import {
  compileRegistryCatalog,
  readRegistryCatalog,
  writeRegistryComponent,
  writeRegistryIndex,
} from "./registry-catalog.mjs"
import { getRuntimeExportNames } from "./registry-runtime-exports.mjs"

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const shouldUsePackedArtifact = process.argv.includes("--packed")
const shouldWriteExports = process.argv.includes("--write-exports")
if (shouldUsePackedArtifact && shouldWriteExports) {
  throw new Error("--packed and --write-exports cannot be used together")
}

const dependencyNodeModules = path.resolve(
  readOption("--node-modules") ||
    process.env.BANHATEN_TEST_NODE_MODULES ||
    path.join(repoRoot, "playground", "node_modules")
)
let packedArtifact = null
let registry
let registryIndexPath
let registryRoot
let tempRoot = null
let ts
const failures = []
const exportUpdates = new Map()

try {
  packedArtifact = shouldUsePackedArtifact
    ? await createPackedArtifact(repoRoot)
    : null
  const sourcePackageRoot = packedArtifact?.packageRoot || repoRoot
  registryRoot = path.join(sourcePackageRoot, "registry")
  registryIndexPath = path.join(registryRoot, "index.json")
  if (shouldWriteExports) {
    registry = compileRegistryCatalog(await readRegistryCatalog())
  } else {
    registry = JSON.parse(await fs.readFile(registryIndexPath, "utf8"))
  }
  const typescriptPath = path.join(
    dependencyNodeModules,
    "typescript",
    "lib",
    "typescript.js"
  )
  ts = (await import(pathToFileURL(typescriptPath).href)).default
  tempRoot = await fs.mkdtemp(path.join(os.tmpdir(), "banhaten-isolated-"))

  for (const name of Object.keys(registry.components)) {
    const component = registry.components[name]
    const projectRoot = path.join(tempRoot, name)
    await fs.mkdir(projectRoot, { recursive: true })
    await fs.symlink(
      dependencyNodeModules,
      path.join(projectRoot, "node_modules"),
      "junction"
    )

    const entries = [registry.base, ...resolveRegistryEntries(name)]
    for (const entry of entries) {
      for (const file of entry.files || []) {
        const target = resolveTarget(file.target)
        const targetPath = path.join(projectRoot, target)
        const source = await fs.readFile(path.join(registryRoot, file.source))
        await fs.mkdir(path.dirname(targetPath), { recursive: true })
        await fs.writeFile(targetPath, source)
      }
    }

    const supportedExportsConsumerPath = shouldWriteExports
      ? null
      : await writeSupportedExportsConsumer(projectRoot, component)
    const fileNames = (await listSourceFiles(path.join(projectRoot, "src")))
      .filter((file) => /\.[cm]?[jt]sx?$/.test(file))
    if (supportedExportsConsumerPath) {
      fileNames.push(supportedExportsConsumerPath)
    }
    const program = ts.createProgram(fileNames, {
      allowSyntheticDefaultImports: true,
      esModuleInterop: true,
      jsx: ts.JsxEmit.ReactJSX,
      lib: ["lib.es2022.d.ts", "lib.dom.d.ts", "lib.dom.iterable.d.ts"],
      module: ts.ModuleKind.ESNext,
      moduleResolution: ts.ModuleResolutionKind.Bundler,
      noEmit: true,
      paths: { "@/*": [path.join(projectRoot, "src", "*")] },
      skipLibCheck: true,
      strict: true,
      target: ts.ScriptTarget.ES2022,
    })
    const diagnostics = ts.getPreEmitDiagnostics(program)

    if (diagnostics.length > 0) {
      failures.push(`${name}:\n${formatDiagnostics(diagnostics, projectRoot)}`)
    }

    const actualSupportedExports = readRuntimeExportContract(
      component,
      program,
      projectRoot
    )
    const exportFailures = validateRuntimeExportContract(
      component,
      actualSupportedExports,
      { skipManifestComparison: shouldWriteExports }
    )

    if (exportFailures.length > 0) {
      failures.push(
        `${name} export contract:\n${exportFailures
          .map((failure) => `  ${failure}`)
          .join("\n")}`
      )
    }

    if (shouldWriteExports) {
      const nextComponent = withSupportedExports(
        component,
        actualSupportedExports
      )
      registry.components[name] = nextComponent
      if (JSON.stringify(nextComponent) !== JSON.stringify(component)) {
        exportUpdates.set(name, nextComponent)
      }
    }
  }
} finally {
  await Promise.all([
    tempRoot
      ? fs.rm(tempRoot, { force: true, recursive: true })
      : Promise.resolve(),
    packedArtifact?.cleanup() || Promise.resolve(),
  ])
}

if (failures.length > 0) {
  console.error("Isolated registry install compilation failed:")
  console.error(failures.join("\n\n"))
  process.exit(1)
}

if (shouldWriteExports) {
  await Promise.all(
    [...exportUpdates].map(([name, component]) =>
      writeRegistryComponent(name, component)
    )
  )
  await writeRegistryIndex()
  console.log(
    `Synchronized supported runtime exports in ${exportUpdates.size} component catalog entries and compiled registry/index.json.`
  )
} else {
  console.log(
    `Isolated ${shouldUsePackedArtifact ? "packed " : ""}registry compilation and runtime export contracts passed for ${Object.keys(registry.components).length} component(s).`
  )
}

function readOption(name) {
  const index = process.argv.indexOf(name)
  if (index < 0) return undefined
  const value = process.argv[index + 1]
  if (!value || value.startsWith("--")) {
    throw new Error(`${name} requires a path`)
  }
  return value
}

function readRuntimeExportContract(component, program, projectRoot) {
  const checker = program.getTypeChecker()
  const modules = []

  for (const file of component.files || []) {
    if (!/\.[cm]?[jt]sx?$/.test(file.source || "")) continue
    // Internal modules compile with the component but only serve its public
    // modules, so their exports stay out of the supported import contract.
    if (file.internal) continue

    const installedPath = path.join(projectRoot, resolveTarget(file.target))
    const sourceFile = program.getSourceFile(installedPath)
    if (!sourceFile) {
      throw new Error(`TypeScript program is missing ${installedPath}`)
    }
    if (sourceFile.isDeclarationFile) {
      throw new Error(
        `Supported export module ${file.source} must emit runtime JavaScript`
      )
    }

    const moduleSymbol = checker.getSymbolAtLocation(sourceFile)
    if (!moduleSymbol) {
      throw new Error(`TypeScript could not resolve module ${file.source}`)
    }

    const values = getRuntimeExportNames(ts, checker, moduleSymbol)

    if (values.length > 0) {
      modules.push({ source: file.source, values })
    }
  }

  return modules
}

function validateRuntimeExportContract(
  component,
  actualSupportedExports,
  { skipManifestComparison }
) {
  const failures = []
  const actualNames = new Set(
    actualSupportedExports.flatMap((module) => module.values)
  )

  if (
    actualSupportedExports.some((module) => module.values.includes("default"))
  ) {
    failures.push(
      "default exports are not supported; registry modules must expose stable named runtime exports"
    )
  }

  for (const part of component.parts || []) {
    if (!actualNames.has(part)) {
      failures.push(
        `anatomy part "${part}" is not a runtime export of a component-owned module`
      )
    }
  }

  if (skipManifestComparison) return failures

  if (!Array.isArray(component.supportedExports)) {
    failures.push(
      "missing supportedExports; run `npm run registry:exports` to create the module-aware manifest"
    )
    return failures
  }

  const declaredBySource = new Map()
  for (const module of component.supportedExports) {
    if (!module || typeof module.source !== "string") {
      failures.push("supportedExports entries must declare a source module")
      continue
    }
    if (declaredBySource.has(module.source)) {
      failures.push(`supportedExports repeats source "${module.source}"`)
      continue
    }
    declaredBySource.set(module.source, Array.isArray(module.values) ? module.values : [])
  }

  const actualBySource = new Map(
    actualSupportedExports.map((module) => [module.source, module.values])
  )
  for (const [source, actualValues] of actualBySource) {
    const declaredValues = declaredBySource.get(source)
    if (!declaredValues) {
      failures.push(
        `missing runtime export module "${source}" (${actualValues.join(", ")})`
      )
      continue
    }

    const missing = actualValues.filter((value) => !declaredValues.includes(value))
    const stale = declaredValues.filter((value) => !actualValues.includes(value))
    if (missing.length > 0) {
      failures.push(`module "${source}" is missing exports: ${missing.join(", ")}`)
    }
    if (stale.length > 0) {
      failures.push(`module "${source}" has stale exports: ${stale.join(", ")}`)
    }
    if (
      missing.length === 0 &&
      stale.length === 0 &&
      declaredValues.some((value, index) => value !== actualValues[index])
    ) {
      failures.push(`module "${source}" exports must be sorted alphabetically`)
    }
  }

  for (const source of declaredBySource.keys()) {
    if (!actualBySource.has(source)) {
      failures.push(`unsupported or non-runtime export module "${source}"`)
    }
  }

  return failures
}

function withSupportedExports(component, supportedExports) {
  const next = {}

  for (const [key, value] of Object.entries(component)) {
    if (key === "supportedExports") continue
    next[key] = value
    if (key === "parts") next.supportedExports = supportedExports
  }

  if (!("supportedExports" in next)) {
    next.supportedExports = supportedExports
  }

  return next
}

function resolveRegistryEntries(name) {
  const resolved = []
  const seen = new Set()

  visit(name)
  return resolved

  function visit(currentName) {
    if (seen.has(currentName)) return
    const entry = registry.components[currentName]
    if (!entry) throw new Error(`Unknown registry dependency: ${currentName}`)
    for (const dependency of entry.registryDependencies || []) visit(dependency)
    seen.add(currentName)
    resolved.push(entry)
  }
}

async function writeSupportedExportsConsumer(projectRoot, component) {
  if (!Array.isArray(component.supportedExports)) return null

  const lines = []
  const valueReferences = []

  for (const [index, module] of component.supportedExports.entries()) {
    const file = (component.files || []).find(
      (entry) => entry.source === module.source
    )
    if (!file || !Array.isArray(module.values)) continue

    const alias = `supportedModule${index}`
    const installedTarget = resolveTarget(file.target).replace(
      /\.[cm]?[jt]sx?$/,
      ""
    )
    const importPath = `./${normalizeSlashes(installedTarget)}`
    lines.push(`import * as ${alias} from ${JSON.stringify(importPath)}`)
    valueReferences.push(
      ...module.values.map((value) => `${alias}.${value}`)
    )
  }

  const consumerPath = path.join(projectRoot, "supported-exports-contract.ts")
  lines.push("", `void [${valueReferences.join(", ")}]`, "")
  await fs.writeFile(consumerPath, lines.join("\n"), "utf8")
  return consumerPath
}

function resolveTarget(target) {
  return target
    .replaceAll("{{ui}}", "src/components/ui")
    .replaceAll("{{utils}}", "src/lib/utils")
    .replaceAll("{{hooks}}", "src/hooks")
}

function normalizeSlashes(value) {
  return value.split(path.sep).join("/")
}

async function listSourceFiles(root) {
  const files = []
  for (const entry of await fs.readdir(root, { withFileTypes: true })) {
    const entryPath = path.join(root, entry.name)
    if (entry.isDirectory()) files.push(...(await listSourceFiles(entryPath)))
    else if (entry.isFile()) files.push(entryPath)
  }
  return files
}

function formatDiagnostics(diagnostics, projectRoot) {
  return diagnostics
    .slice(0, 12)
    .map((diagnostic) => {
      const message = ts.flattenDiagnosticMessageText(diagnostic.messageText, "\n")
      if (!diagnostic.file || diagnostic.start === undefined) return `  ${message}`
      const position = diagnostic.file.getLineAndCharacterOfPosition(diagnostic.start)
      const file = path.relative(projectRoot, diagnostic.file.fileName)
      return `  ${file}:${position.line + 1}:${position.character + 1} ${message}`
    })
    .join("\n")
}
