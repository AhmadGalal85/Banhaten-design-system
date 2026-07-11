#!/usr/bin/env node

import assert from "node:assert/strict"
import { execFile } from "node:child_process"
import fs from "node:fs/promises"
import os from "node:os"
import path from "node:path"
import { promisify } from "node:util"
import { fileURLToPath } from "node:url"

const execFileAsync = promisify(execFile)
const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const tempRoot = await fs.mkdtemp(path.join(os.tmpdir(), "banhaten-token-css-"))
const sourceFiles = [
  "scripts/compile-token-catalog.mjs",
  "scripts/generate-token-css.mjs",
  "tokens/banhaten.utilities.css",
]

try {
  for (const relativePath of sourceFiles) {
    const targetPath = path.join(tempRoot, relativePath)
    await fs.mkdir(path.dirname(targetPath), { recursive: true })
    await fs.copyFile(path.join(repoRoot, relativePath), targetPath)
  }
  await fs.cp(
    path.join(repoRoot, "tokens", "source"),
    path.join(tempRoot, "tokens", "source"),
    { recursive: true },
  )

  const compilerPath = path.join(
    tempRoot,
    "scripts",
    "compile-token-catalog.mjs",
  )
  await execFileAsync(process.execPath, [compilerPath, "--write"], {
    cwd: tempRoot,
    encoding: "utf8",
  })

  const [compiledTokens, expectedTokens] = await Promise.all([
    fs.readFile(path.join(tempRoot, "tokens", "banhaten.tokens.json"), "utf8"),
    fs.readFile(path.join(repoRoot, "tokens", "banhaten.tokens.json"), "utf8"),
  ])
  assert.equal(
    normalizeLineEndings(compiledTokens),
    normalizeLineEndings(expectedTokens),
    "clean-room token catalog compilation must match tokens/banhaten.tokens.json",
  )

  const generatorPath = path.join(tempRoot, "scripts", "generate-token-css.mjs")
  const { stdout } = await execFileAsync(process.execPath, [generatorPath], {
    cwd: tempRoot,
    encoding: "utf8",
    maxBuffer: 1024 * 1024 * 8,
  })
  const expectedCss = await fs.readFile(
    path.join(repoRoot, "registry", "styles", "globals.css"),
    "utf8",
  )

  assert.equal(
    normalizeLineEndings(stdout),
    normalizeLineEndings(expectedCss),
    "clean-room token CSS generation must match registry/styles/globals.css",
  )
  await assert.rejects(
    fs.access(path.join(tempRoot, "registry", "styles", "globals.css")),
    { code: "ENOENT" },
    "stdout generation must not require or create a previous globals.css",
  )
} finally {
  await fs.rm(tempRoot, { force: true, recursive: true })
}

console.log(
  "Clean-room token catalog and CSS generation passed without previous aggregate artifacts.",
)

function normalizeLineEndings(value) {
  return value.replace(/\r\n?/g, "\n")
}
