import assert from "node:assert/strict"
import fs from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const playgroundRoot = path.resolve(__dirname, "../..")
const repoRoot = path.resolve(playgroundRoot, "..")

const navigationPath = path.join(playgroundRoot, "src/app/navigation.tsx")
const registryPath = path.join(repoRoot, "registry/index.json")
const navigationSource = fs.readFileSync(navigationPath, "utf8")
const registry = JSON.parse(fs.readFileSync(registryPath, "utf8"))

const enforcedDocsPages = ["button", "slider", "progress", "modal", "toolbar"]
const requiredDocsSections = {
  preview: (pageId) => `${pageId}-preview`,
  installation: (pageId) => `${pageId}-installation`,
  usage: (pageId) => `${pageId}-usage`,
  examples: (pageId) => `${pageId}-examples`,
  composition: (pageId) => `${pageId}-composition`,
  api: (pageId) => `${pageId}-api`,
  rtl: (pageId) => `${pageId}-rtl-api`,
  visualReference: (pageId) => `${pageId}-matrix`,
}

const componentPageIds = getComponentPageIds(navigationSource)
const registryComponentIds = Object.keys(registry.components)
const documentedRegistryPages = componentPageIds.filter((pageId) =>
  registryComponentIds.includes(pageId)
)

assert.ok(
  componentPageIds.includes("button"),
  "component navigation must include the Button page"
)
assert.ok(
  registryComponentIds.includes("button"),
  "registry must include the Button component"
)

for (const pageId of enforcedDocsPages) {
  const pageSource = fs.readFileSync(getPagePath(pageId), "utf8")

  for (const [sectionName, getSectionId] of Object.entries(requiredDocsSections)) {
    const sectionId = getSectionId(pageId)

    assert.ok(
      pageSource.includes(sectionId),
      `${pageId} docs must include ${sectionName} section id "${sectionId}"`
    )
  }

  assert.match(
    pageSource,
    new RegExp(`npx banhaten add ${pageId}`),
    `${pageId} docs must include an installation command`
  )
  assert.ok(
    pageSource.includes("DocsExampleCard"),
    `${pageId} docs must use preview/code example cards`
  )
  assert.ok(
    pageSource.includes("DocsCodePanel"),
    `${pageId} docs must use code panels`
  )
  assert.ok(
    pageSource.includes("ApiTable") || pageSource.includes("DocsDataTable"),
    `${pageId} docs must include API/reference tables`
  )
}

const pendingDocsPages = documentedRegistryPages.filter(
  (pageId) => !enforcedDocsPages.includes(pageId)
)

console.log(
  [
    `Component docs coverage audit passed for ${enforcedDocsPages.length} converted page(s): ${enforcedDocsPages.join(", ")}.`,
    `Registry-backed component pages pending rollout: ${pendingDocsPages.length}.`,
    pendingDocsPages.length > 0
      ? `Pending: ${pendingDocsPages.join(", ")}.`
      : "Pending: none.",
  ].join("\n")
)

function getComponentPageIds(source) {
  const componentsGroupMatch = source.match(
    /title:\s*"Components"[\s\S]*?pages:\s*\[([\s\S]*?)\]\s*,/
  )

  assert.ok(componentsGroupMatch, "could not find Components nav group")

  const pageIds = Array.from(
    componentsGroupMatch[1].matchAll(/"([^"]+)"/g),
    (match) => match[1]
  )

  if (registry.components.icons) {
    pageIds.push("icons")
  }

  return [...new Set(pageIds)]
}

function getPagePath(pageId) {
  const pageFileName = `${toPascalCase(pageId)}Page.tsx`
  const directPath = path.join(playgroundRoot, "src/pages", pageFileName)
  const newComponentPath = path.join(
    playgroundRoot,
    "src/pages/new-components",
    pageFileName
  )

  if (fs.existsSync(directPath)) {
    return directPath
  }

  if (fs.existsSync(newComponentPath)) {
    return newComponentPath
  }

  throw new Error(`could not locate page file for ${pageId}`)
}

function toPascalCase(value) {
  return value
    .split("-")
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join("")
}
