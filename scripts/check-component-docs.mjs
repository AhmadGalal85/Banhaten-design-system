#!/usr/bin/env node

import fs from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const registryPath = path.join(repoRoot, "registry", "index.json")
const docsRoot = path.join(repoRoot, "docs", "design-system", "components")
const docsIndexPath = path.join(docsRoot, "README.md")

const docAliases = {
  "onboarding-step": "onboarding-step-list-item",
}

const registry = JSON.parse(fs.readFileSync(registryPath, "utf8"))
const componentIds = Object.keys(registry.components).sort()
const docsIndex = fs.readFileSync(docsIndexPath, "utf8")
const failures = []

for (const componentId of componentIds) {
  const docId = docAliases[componentId] ?? componentId
  const docPath = path.join(docsRoot, `${docId}.md`)
  const relativeDocPath = path.relative(repoRoot, docPath)

  if (!fs.existsSync(docPath)) {
    failures.push(`${componentId}: missing ${relativeDocPath}`)
    continue
  }

  const docSource = fs.readFileSync(docPath, "utf8")
  if (!docSource.trimStart().startsWith("# ")) {
    failures.push(`${componentId}: ${relativeDocPath} must start with an H1`)
  }

  if (!docsIndex.includes(`./${docId}.md`)) {
    failures.push(`${componentId}: missing link to ./${docId}.md in docs/design-system/components/README.md`)
  }
}

if (failures.length > 0) {
  console.error("Component markdown docs check failed:")
  for (const failure of failures) {
    console.error(`- ${failure}`)
  }
  process.exit(1)
}

console.log(`Component markdown docs check passed for ${componentIds.length} registry component(s).`)
