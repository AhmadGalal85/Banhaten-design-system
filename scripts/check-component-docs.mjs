#!/usr/bin/env node

import fs from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"
import {
  accessibilityStatusBlock,
  previewInstall,
  recentChangesBlock,
  componentStatusBlock,
  doDontBlock,
  doDontStart,
  figmaLibraryFileKey,
  keyboardBlock,
  keyboardStart,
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
const accessibilityStatus = JSON.parse(
  fs.readFileSync(path.join(repoRoot, "registry", "accessibility-status.json"), "utf8")
)
const componentChanges = JSON.parse(
  fs.readFileSync(path.join(repoRoot, "registry", "component-changes.json"), "utf8")
)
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

  const hasCommand = docSource.includes(`npx banhaten add ${componentId}`)
  const preview = registry.components[componentId].since === "unreleased"
  if (preview === hasCommand || preview !== docSource.includes(previewInstall)) {
    failures.push(`${componentId}: ${relativeDocPath} installation must match release availability`)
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

  failures.push(...lifecycleFailures(componentId, component))
  failures.push(...figmaFailures(componentId, component))

  if (!docSource.includes(componentStatusBlock(component))) {
    failures.push(`${componentId}: ${relativeDocPath} status line is missing or stale`)
  }

  const status = accessibilityStatus.components[componentId]
  if (!status) {
    failures.push(`${componentId}: registry/accessibility-status.json has no entry; run npm run a11y:status`)
  } else if (!docSource.includes(accessibilityStatusBlock(status))) {
    failures.push(`${componentId}: ${relativeDocPath} Accessibility status section is missing or stale`)
  }

  if (!docSource.includes(recentChangesBlock(componentChanges.components[componentId]))) {
    failures.push(`${componentId}: ${relativeDocPath} Recent changes section is missing or stale`)
  }

  const expectedDoDont = doDontBlock(component)
  if (expectedDoDont ? !docSource.includes(expectedDoDont) : docSource.includes(doDontStart)) {
    failures.push(`${componentId}: ${relativeDocPath} Do and don't section is missing or stale`)
  }
  const pairIds = (component.doDont ?? []).map((pair) => pair.id)
  if (new Set(pairIds).size !== pairIds.length) {
    failures.push(`${componentId}: doDont pair ids must be unique`)
  }

  const expectedKeyboard = keyboardBlock(component)
  if (expectedKeyboard ? !docSource.includes(expectedKeyboard) : docSource.includes(keyboardStart)) {
    failures.push(`${componentId}: ${relativeDocPath} Keyboard section is missing or stale`)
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

// A since version is the first release that shipped the component or prop, so
// it can never be newer than the package, and a prop can't predate its
// component. "unreleased" waits for the next release to stamp it.
function lifecycleFailures(componentId, component) {
  const result = []
  const packageVersion = JSON.parse(
    fs.readFileSync(path.join(repoRoot, "package.json"), "utf8")
  ).version

  if (!["stable", "beta", "deprecated"].includes(component.lifecycle)) {
    result.push(`${componentId}: registry contract needs lifecycle stable, beta, or deprecated`)
  }

  const checkSince = (label, since, floor) => {
    if (since === "unreleased") return
    if (!isVersion(since)) {
      result.push(`${componentId}: ${label} since must be a version or "unreleased"`)
      return
    }
    if (compareVersions(since, packageVersion) > 0) {
      result.push(`${componentId}: ${label} since ${since} is newer than package ${packageVersion}`)
    }
    if (floor === "unreleased" || (isVersion(floor) && compareVersions(since, floor) < 0)) {
      result.push(`${componentId}: ${label} since ${since} predates the component (${floor})`)
    }
  }

  checkSince("component", component.since)
  for (const [name, prop] of Object.entries(component.props ?? {})) {
    if (prop.since !== undefined) checkSince(`prop ${name}`, prop.since, component.since)
  }

  return result
}

// Every Figma link points into the one Banhaten library file, and a contract
// names each main component once.
function figmaFailures(componentId, component) {
  if (!component.figma) return []
  const result = []
  const links = [
    ["page", component.figma.page],
    ...(component.figma.components ?? []).map((entry) => [entry.name, entry.url]),
  ]
  for (const [label, url] of links) {
    if (!url.startsWith(`https://www.figma.com/design/${figmaLibraryFileKey}/`)) {
      result.push(`${componentId}: Figma ${label} link is not in the library file ${figmaLibraryFileKey}`)
    }
  }
  const urls = links.map(([, url]) => url)
  if (new Set(urls).size !== urls.length) {
    result.push(`${componentId}: Figma links repeat a node`)
  }
  return result
}

function isVersion(value) {
  return typeof value === "string" && /^\d+\.\d+\.\d+$/.test(value)
}

function compareVersions(a, b) {
  const [left, right] = [a, b].map((value) => value.split(".").map(Number))
  for (let index = 0; index < 3; index += 1) {
    if (left[index] !== right[index]) return left[index] - right[index]
  }
  return 0
}

function hasHeading(source, heading) {
  return new RegExp(`^## ${escapeRegExp(heading)}\\s*$`, "m").test(source)
}

function hasAnyHeading(source, headings) {
  return headings.some((heading) => hasHeading(source, heading))
}

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
}
