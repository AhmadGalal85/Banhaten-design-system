#!/usr/bin/env node

import fs from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"
import {
  registryContractBlock,
  usageGuidanceBlock,
  usageGuidanceKeys,
} from "./component-doc-contract.mjs"

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const registryPath = path.join(repoRoot, "registry", "index.json")
const docsRoot = path.join(repoRoot, "docs", "design-system", "components")
const docsIndexPath = path.join(docsRoot, "README.md")

const docAliases = {
  "onboarding-step": "onboarding-step-list-item",
}
const requiredSections = [
  "API",
  "Examples",
  "Token Contract",
  "RTL Rules",
  "Accessibility",
]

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

  if (!hasAnyHeading(docSource, ["Install", "Installation"])) {
    failures.push(`${componentId}: ${relativeDocPath} must document installation`)
  }

  if (!docSource.includes(`npx banhaten add ${componentId}`)) {
    failures.push(`${componentId}: ${relativeDocPath} must include its CLI add command`)
  }

  for (const section of requiredSections) {
    if (!hasHeading(docSource, section)) {
      failures.push(`${componentId}: ${relativeDocPath} missing ## ${section}`)
    }
  }

  const component = registry.components[componentId]
  for (const key of usageGuidanceKeys) {
    const values = component[key]
    if (!Array.isArray(values) || values.filter((value) => String(value).trim()).length === 0) {
      failures.push(`${componentId}: registry contract needs at least one ${key} entry`)
    }
  }

  if (!docSource.includes(usageGuidanceBlock(component))) {
    failures.push(`${componentId}: ${relativeDocPath} When to use section is missing or stale`)
  }

  const expectedContract = registryContractBlock(component)
  if (!docSource.includes(expectedContract)) {
    failures.push(`${componentId}: ${relativeDocPath} registry contract is stale`)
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

function hasHeading(source, heading) {
  return new RegExp(`^## ${escapeRegExp(heading)}\\s*$`, "m").test(source)
}

function hasAnyHeading(source, headings) {
  return headings.some((heading) => hasHeading(source, heading))
}

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
}
