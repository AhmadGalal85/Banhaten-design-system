#!/usr/bin/env node

import assert from "node:assert/strict"
import fs from "node:fs/promises"
import os from "node:os"
import path from "node:path"
import { fileURLToPath, pathToFileURL } from "node:url"

import { getRuntimeExportNames } from "./registry-runtime-exports.mjs"

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const typescriptPath = path.join(
  repoRoot,
  "playground",
  "node_modules",
  "typescript",
  "lib",
  "typescript.js"
)
const ts = (await import(pathToFileURL(typescriptPath).href)).default
const tempRoot = await fs.mkdtemp(path.join(os.tmpdir(), "banhaten-exports-"))

try {
  const valuesPath = path.join(tempRoot, "values.ts")
  const starPath = path.join(tempRoot, "star.ts")
  const ambientPath = path.join(tempRoot, "ambient.ts")
  const barrelPath = path.join(tempRoot, "barrel.ts")

  await Promise.all([
    fs.writeFile(
      valuesPath,
      [
        "export class TypeOnlyClass {}",
        "export class InlineTypeOnlyClass {}",
        "export type ValueType = { value: string }",
        "export const runtimeValue = 1",
      ].join("\n")
    ),
    fs.writeFile(starPath, "export class StarTypeOnlyClass {}\n"),
    fs.writeFile(
      ambientPath,
      "export declare const reexportedAmbientValue: string\n"
    ),
    fs.writeFile(
      barrelPath,
      [
        'export type { TypeOnlyClass } from "./values"',
        'export { runtimeValue, type InlineTypeOnlyClass, type ValueType } from "./values"',
        'export type * from "./star"',
        'export { reexportedAmbientValue } from "./ambient"',
        "export declare const ambientValue: string",
        "export const localRuntime = true",
      ].join("\n")
    ),
  ])

  const program = ts.createProgram(
    [valuesPath, starPath, ambientPath, barrelPath],
    {
      module: ts.ModuleKind.ESNext,
      moduleResolution: ts.ModuleResolutionKind.Bundler,
      noEmit: true,
      skipLibCheck: true,
      strict: true,
      target: ts.ScriptTarget.ES2022,
    }
  )
  const diagnostics = ts.getPreEmitDiagnostics(program)
  assert.deepEqual(
    diagnostics.map((diagnostic) =>
      ts.flattenDiagnosticMessageText(diagnostic.messageText, "\n")
    ),
    []
  )

  const checker = program.getTypeChecker()
  const sourceFile = program.getSourceFile(barrelPath)
  assert.ok(sourceFile)
  const moduleSymbol = checker.getSymbolAtLocation(sourceFile)
  assert.ok(moduleSymbol)

  assert.deepEqual(getRuntimeExportNames(ts, checker, moduleSymbol), [
    "localRuntime",
    "runtimeValue",
  ])
} finally {
  await fs.rm(tempRoot, { force: true, recursive: true })
}

console.log("Registry runtime export classifier test passed.")
