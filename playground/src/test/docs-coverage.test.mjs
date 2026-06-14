import assert from "node:assert/strict"
import fs from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const playgroundRoot = path.resolve(__dirname, "../..")
const repoRoot = path.resolve(playgroundRoot, "..")

const navigationPath = path.join(playgroundRoot, "src/app/navigation.tsx")
const newComponentsPagePath = path.join(playgroundRoot, "src/new-components-page.tsx")
const registryDocsPath = path.join(playgroundRoot, "src/pages/shared/registry-docs.tsx")
const registryLivePreviewsPath = path.join(
  playgroundRoot,
  "src/pages/shared/registry-live-previews.tsx"
)
const registryPath = path.join(repoRoot, "registry/index.json")
const navigationSource = fs.readFileSync(navigationPath, "utf8")
const newComponentsPageSource = fs.readFileSync(newComponentsPagePath, "utf8")
const registryDocsSource = fs.readFileSync(registryDocsPath, "utf8")
const registryLivePreviewsSource = fs.readFileSync(registryLivePreviewsPath, "utf8")
const registry = JSON.parse(fs.readFileSync(registryPath, "utf8"))

const registryComponentCoverageAliases = {
  "catalog-components":
    "Covered by the Breadcrumbs, File Upload, Table, and Tag component pages.",
}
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
const unownedRegistryComponents = registryComponentIds.filter(
  (pageId) =>
    !documentedRegistryPages.includes(pageId) &&
    !Object.prototype.hasOwnProperty.call(registryComponentCoverageAliases, pageId)
)

assert.ok(
  componentPageIds.includes("button"),
  "component navigation must include the Button page"
)
assert.ok(
  registryComponentIds.includes("button"),
  "registry must include the Button component"
)
assert.deepEqual(
  unownedRegistryComponents,
  [],
  `every registry component must have a docs page or an explicit coverage alias; missing ${unownedRegistryComponents.join(", ")}`
)
assert.ok(
  registryDocsSource.includes("function RegistryComponentDocs"),
  "shared registry docs renderer must exist"
)
assert.ok(
  registryDocsSource.includes("DocsExampleCard") &&
    registryDocsSource.includes("DocsCodePanel") &&
    registryDocsSource.includes("ApiTable"),
  "shared registry docs renderer must use the ShadCN-style docs building blocks"
)
assert.ok(
  registryDocsSource.includes("RegistryLivePreview"),
  "shared registry docs renderer must render live registry previews"
)
assert.ok(
  !registryDocsSource.includes("/component-previews") &&
    !registryDocsSource.includes("RegistryPreviewImage") &&
    !registryDocsSource.includes("<img"),
  "shared registry docs renderer must not render static component preview images"
)
assert.ok(
  !registryLivePreviewsSource.includes("/component-previews"),
  "live registry previews must not depend on static component preview images"
)

for (const pageId of documentedRegistryPages) {
  const pagePath = getPagePath(pageId)
  const pageSource = fs.readFileSync(pagePath, "utf8")
  const usesSharedDocs = pageUsesSharedDocs(pageId, pagePath, pageSource)

  for (const [sectionName, getSectionId] of Object.entries(requiredDocsSections)) {
    const sectionId = getSectionId(pageId)

    assert.ok(
      usesSharedDocs ||
        pageSource.includes(sectionId) ||
        (sectionName === "rtl" && pageSource.includes("RegistryComponentRtlApi")),
      `${pageId} docs must include ${sectionName} section id "${sectionId}"`
    )
  }

  if (usesSharedDocs) {
    assert.ok(
      registryDocsSource.includes("npx banhaten add ${componentId}"),
      `${pageId} docs must include a shared installation command`
    )
  } else {
    assert.match(
      pageSource,
      new RegExp(`npx banhaten add ${pageId}`),
      `${pageId} docs must include an installation command`
    )
  }
  assert.ok(
    usesSharedDocs || pageSource.includes("DocsExampleCard"),
    `${pageId} docs must use preview/code example cards`
  )
  assert.ok(
    usesSharedDocs || pageSource.includes("DocsCodePanel"),
    `${pageId} docs must use code panels`
  )
  assert.ok(
    usesSharedDocs ||
      pageSource.includes("ApiTable") ||
      pageSource.includes("DocsDataTable"),
    `${pageId} docs must include API/reference tables`
  )
}

console.log(
  [
    `Component docs coverage audit passed for ${documentedRegistryPages.length} registry-backed page(s).`,
    "Registry-backed component pages pending rollout: 0.",
    `Registry bundle aliases: ${Object.keys(registryComponentCoverageAliases).join(", ")}.`,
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

function pageUsesSharedDocs(pageId, pagePath, pageSource) {
  if (
    pageSource.includes("RegistryComponentDocs") &&
    pageSource.includes(`componentId="${pageId}"`)
  ) {
    return true
  }

  if (
    pagePath.includes(`${path.sep}pages${path.sep}new-components${path.sep}`) &&
    newComponentsPageSource.includes("RegistryComponentDocs") &&
    newComponentsPageSource.includes("componentId={page}")
  ) {
    return true
  }

  return false
}

function toPascalCase(value) {
  return value
    .split("-")
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join("")
}
