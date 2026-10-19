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
  "package.json",
  "schema/tokens.schema.json",
  "src/cli/schema-validation.js",
  "scripts/compile-token-catalog.mjs",
  "scripts/generate-token-css.mjs",
  "scripts/token-schema.mjs",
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
  await fs.symlink(path.join(repoRoot, "node_modules"), path.join(tempRoot, "node_modules"), process.platform === "win32" ? "junction" : "dir")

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

  const contractPath = path.join(tempRoot, "tokens", "source", "contract.json")
  const contract = JSON.parse(await fs.readFile(contractPath, "utf8"))
  delete contract.values.sourceStatus
  await fs.writeFile(contractPath, JSON.stringify(contract))
  for (const flag of ["--check", "--write"]) {
    await assert.rejects(
      execFileAsync(process.execPath, [compilerPath, flag], { cwd: tempRoot }),
      (error) => {
        assert.match(error.stderr, /Compiled token catalog failed schema validation:.*sourceStatus/)
        return true
      },
      `${flag} must validate the compiled catalog before comparing or writing artifacts`,
    )
    assert.equal(await fs.readFile(path.join(tempRoot, "tokens", "banhaten.tokens.json"), "utf8"), compiledTokens)
  }

  const invalidTokens = JSON.parse(compiledTokens)
  invalidTokens.cssVariables.system["--shadow-fixture"] = { type: "shadow", value: "none" }
  await fs.writeFile(path.join(tempRoot, "tokens", "banhaten.tokens.json"), JSON.stringify(invalidTokens))
  const outputCssPath = path.join(tempRoot, "registry", "styles", "globals.css")
  await fs.mkdir(path.dirname(outputCssPath), { recursive: true })
  await fs.writeFile(outputCssPath, expectedCss)
  for (const flags of [[], ["--check"], ["--write"]]) {
    await assert.rejects(
      execFileAsync(process.execPath, [generatorPath, ...flags], { cwd: tempRoot }),
      (error) => {
        assert.match(error.stderr, /tokens\/banhaten.tokens.json failed schema validation:.*property name must be valid/)
        assert.equal(error.stdout, "", "invalid tokens must not emit CSS")
        return true
      },
      "direct CSS generation must reject invalid published tokens",
    )
    assert.equal(await fs.readFile(outputCssPath, "utf8"), expectedCss)
  }
} finally {
  await fs.rm(tempRoot, { force: true, recursive: true })
}

console.log(
  "Clean-room token catalog and CSS generation passed; invalid contracts cannot publish artifacts.",
)

function normalizeLineEndings(value) {
  return value.replace(/\r\n?/g, "\n")
}
