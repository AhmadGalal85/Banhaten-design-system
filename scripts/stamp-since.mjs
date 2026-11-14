#!/usr/bin/env node

// Replaces every "since": "unreleased" in the component contracts with the
// release version (package.json's by default). Run it while cutting a release,
// after the version bump, then rebuild the registry and the docs:
//
//   node scripts/stamp-since.mjs --write [--version 0.12.0]
//   npm run registry:build && npm run docs:normalize

import fs from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const catalogRoot = path.join(repoRoot, "registry", "catalog", "components")
const shouldWrite = process.argv.includes("--write")
const versionFlag = process.argv.indexOf("--version")
const version =
  versionFlag === -1
    ? JSON.parse(fs.readFileSync(path.join(repoRoot, "package.json"), "utf8")).version
    : process.argv[versionFlag + 1]

if (!/^\d+\.\d+\.\d+$/.test(version ?? "")) {
  console.error(`stamp-since needs a release version like 0.12.0, got "${version}".`)
  process.exit(1)
}

const stamped = []

for (const file of fs.readdirSync(catalogRoot).filter((name) => name.endsWith(".json")).sort()) {
  const filePath = path.join(catalogRoot, file)
  const contract = JSON.parse(fs.readFileSync(filePath, "utf8"))
  const id = file.replace(/\.json$/, "")
  const names = []

  if (contract.since === "unreleased") {
    contract.since = version
    names.push(id)
  }
  for (const [name, prop] of Object.entries(contract.props ?? {})) {
    if (prop.since === "unreleased") {
      prop.since = version
      names.push(`${id}.${name}`)
    }
  }

  if (names.length === 0) continue
  stamped.push(...names)
  if (shouldWrite) fs.writeFileSync(filePath, `${JSON.stringify(contract, null, 2)}\n`, "utf8")
}

if (stamped.length === 0) {
  console.log(`Nothing is unreleased; no since values to stamp with ${version}.`)
} else {
  console.log(`${shouldWrite ? "Stamped" : "Would stamp"} ${stamped.length} since value(s) with ${version}:`)
  for (const name of stamped) console.log(`- ${name}`)
  if (!shouldWrite) console.log("Run with --write to apply.")
}
