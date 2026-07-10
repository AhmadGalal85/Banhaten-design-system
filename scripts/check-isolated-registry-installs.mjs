#!/usr/bin/env node

import fs from "node:fs/promises"
import os from "node:os"
import path from "node:path"
import { fileURLToPath, pathToFileURL } from "node:url"

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const registryRoot = path.join(repoRoot, "registry")
const registry = JSON.parse(await fs.readFile(path.join(registryRoot, "index.json"), "utf8"))
const typescriptPath = path.join(
  repoRoot,
  "playground",
  "node_modules",
  "typescript",
  "lib",
  "typescript.js"
)
const ts = (await import(pathToFileURL(typescriptPath).href)).default
const tempRoot = await fs.mkdtemp(path.join(os.tmpdir(), "banhaten-isolated-"))
const failures = []

try {
  for (const name of Object.keys(registry.components)) {
    const projectRoot = path.join(tempRoot, name)
    await fs.mkdir(projectRoot, { recursive: true })
    await fs.symlink(
      path.join(repoRoot, "playground", "node_modules"),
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

    const fileNames = (await listSourceFiles(path.join(projectRoot, "src"))).filter(
      (file) => /\.[cm]?[jt]sx?$/.test(file)
    )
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
  }
} finally {
  await fs.rm(tempRoot, { force: true, recursive: true })
}

if (failures.length > 0) {
  console.error("Isolated registry install compilation failed:")
  console.error(failures.join("\n\n"))
  process.exit(1)
}

console.log(`Isolated registry install compilation passed for ${Object.keys(registry.components).length} component(s).`)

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

function resolveTarget(target) {
  return target
    .replaceAll("{{ui}}", "src/components/ui")
    .replaceAll("{{utils}}", "src/lib/utils")
    .replaceAll("{{hooks}}", "src/hooks")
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
