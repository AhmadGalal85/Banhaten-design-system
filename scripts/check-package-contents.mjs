#!/usr/bin/env node

import assert from "node:assert/strict"
import { execFileSync } from "node:child_process"
import path from "node:path"
import process from "node:process"
import { fileURLToPath } from "node:url"

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const output = execFileSync(
  process.platform === "win32" ? "npm.cmd" : "npm",
  ["pack", "--dry-run", "--json", "--ignore-scripts"],
  { cwd: repoRoot, encoding: "utf8", maxBuffer: 1024 * 1024 * 8 }
)
const [pack] = JSON.parse(output)
const files = new Map(pack.files.map((file) => [file.path, file]))

for (const required of [
  "README.md",
  "CHANGELOG.md",
  "CONTRIBUTING.md",
  "SECURITY.md",
  "src/cli/command-line.js",
  "src/cli/index.js",
  "src/cli/install-plan.js",
  "src/cli/install-receipt.js",
  "src/cli/package-install-state.js",
  "src/cli/package-manager.js",
  "src/cli/package-plan.js",
  "src/cli/package-version.js",
  "registry/index.json",
  "registry.json",
  "registry/styles/globals.css",
  "tokens/banhaten.tokens.json",
  "schema/config.schema.json",
  "docs/design-system/launch-comparison-shadcn.md",
]) {
  assert.ok(files.has(required), `packed artifact is missing ${required}`)
}

assert.equal(
  [...files.keys()].some((file) => file.startsWith("playground/")),
  false,
  "packed artifact must not include the playground"
)
assert.equal(
  [...files.keys()].some((file) => file.startsWith("tokens/") && file.endsWith(".zip")),
  false,
  "packed artifact must not include design-source ZIP archives"
)
assert.ok(pack.size < 700_000, `packed artifact exceeds 700 KB: ${pack.size}`)
assert.ok((files.get("src/cli/index.js")?.mode ?? 0) & 0o100, "CLI entry must be executable")

console.log(
  `Package contents passed: ${pack.entryCount} files, ${pack.size} packed bytes, ${pack.unpackedSize} unpacked bytes.`
)
