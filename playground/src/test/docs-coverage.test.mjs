import assert from "node:assert/strict"
import fs from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const playgroundRoot = path.resolve(__dirname, "../..")
const repoRoot = path.resolve(playgroundRoot, "..")

const navigationPath = path.join(playgroundRoot, "src/app/navigation.tsx")
const pageDefinitionsPath = path.join(playgroundRoot, "src/app/page-definitions.ts")
const pageRouterPath = path.join(playgroundRoot, "src/app/page-router.tsx")
const componentMatrixPath = path.join(playgroundRoot, "src/app/component-matrix.tsx")
const newComponentsPagePath = path.join(playgroundRoot, "src/new-components-page.tsx")
const registryDocsPath = path.join(playgroundRoot, "src/pages/shared/registry-docs.tsx")
const registryLivePreviewsPath = path.join(
  playgroundRoot,
  "src/pages/shared/registry-live-previews.tsx"
)
const registryPath = path.join(repoRoot, "registry/index.json")
const navigationSource = fs.readFileSync(navigationPath, "utf8")
const pageDefinitionsSource = fs.readFileSync(pageDefinitionsPath, "utf8")
const pageRouterSource = fs.readFileSync(pageRouterPath, "utf8")
const componentMatrixSource = fs.readFileSync(componentMatrixPath, "utf8")
const newComponentsPageSource = fs.readFileSync(newComponentsPagePath, "utf8")
const registryDocsSource = fs.readFileSync(registryDocsPath, "utf8")
const registryLivePreviewsSource = fs.readFileSync(registryLivePreviewsPath, "utf8")
const registry = JSON.parse(fs.readFileSync(registryPath, "utf8"))

const registryComponentCoverageAliases = {}
// Pages that render through ComponentDocPage or RegistryComponentDocs get these
// from the shared shell; a hand-built page must carry each id itself.
const requiredDocsSections = {
  preview: (pageId) => `${pageId}-base`,
  installation: (pageId) => `${pageId}-installation`,
  examples: (pageId) => `${pageId}-alternatives`,
  api: (pageId) => `${pageId}-api`,
  rtl: (pageId) => `${pageId}-rtl-api`,
}

const componentPageIds = getComponentPageIds(pageDefinitionsSource)
const registryComponentIds = Object.keys(registry.components)
const documentedRegistryPages = componentPageIds.filter((pageId) =>
  registryComponentIds.includes(pageId)
)
const componentMatrixRows = getComponentMatrixRows(componentMatrixSource)
const unownedRegistryComponents = registryComponentIds.filter(
  (pageId) =>
    !documentedRegistryPages.includes(pageId) &&
    !Object.prototype.hasOwnProperty.call(registryComponentCoverageAliases, pageId)
)

assert.ok(
  componentPageIds.includes("button"),
  "canonical page definitions must include the Button page"
)
assert.ok(
  navigationSource.includes("staticPageDefinitions") &&
    navigationSource.includes("staticPageGroupDefinitions"),
  "navigation must derive static pages and groups from canonical page definitions"
)
assert.ok(
  pageRouterSource.includes("staticPageDefinitions") &&
    pageRouterSource.includes(
      '.filter((definition) => definition.kind !== "new-component")'
    ) &&
    pageRouterSource.includes("staticPageRoutes[definition.id]"),
  "page-router must derive its route map from canonical page definitions"
)
assert.ok(
  !pageRouterSource.includes('if (page === "button")') &&
    !pageRouterSource.includes('if (newComponentPageIds.has(page))'),
  "page-router must not use the old page-id route ladder"
)
assert.ok(
  newComponentsPageSource.includes("getNewComponentPageDefinition") &&
    !newComponentsPageSource.includes("const pageCopy"),
  "new component page copy must come from canonical page definitions"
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
    registryDocsSource.includes("CodeBlock") &&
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
assert.ok(
  componentMatrixSource.includes("registry.components") &&
    componentMatrixSource.includes("resolveBanhatenStatus"),
  "component matrix must derive registry-backed Banhaten status from registry metadata"
)
assert.deepEqual(
  componentMatrixRows
    .filter((row) => row.registryId && !registryComponentIds.includes(row.registryId))
    .map((row) => `${row.id}->${row.registryId}`),
  [],
  "component matrix registryId aliases must point at registry components"
)
assert.deepEqual(
  componentMatrixRows
    .filter(
      (row) =>
        row.hasBanhatenStatus &&
        (registryComponentIds.includes(row.id) || row.registryId)
    )
    .map((row) => row.id),
  [],
  "component matrix must not manually set Banhaten status for registry-backed rows"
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
        (sectionName === "rtl" && pageSource.includes("RegistryApiSection")),
      `${pageId} docs must include ${sectionName} section id "${sectionId}"`
    )
  }

  if (usesSharedDocs) {
    assert.ok(
      registryDocsSource.includes('component.since === "unreleased"') &&
        registryDocsSource.includes("${cli} add ${componentId}"),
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
    `Registry bundle aliases: ${Object.keys(registryComponentCoverageAliases).join(", ") || "none"}.`,
  ].join("\n")
)

// Registry-backed pages are the component and pattern pages, whichever
// navigation group they sit in, so a new group needs no change here. Each
// page entry is read on its own, so key order and extra keys do not matter.
function getComponentPageIds(source) {
  const pageIds = []
  const entries = source.replace(/\r\n/g, "\n").matchAll(/^ {2}\{\n([\s\S]*?)^ {2}\},?$/gm)

  for (const [, entry] of entries) {
    const id = entry.match(/^ {4}id: "([^"]+)"/m)?.[1]
    const kind = entry.match(/^ {4}kind: "([^"]+)"/m)?.[1]
    if (id && (kind === "component" || kind === "new-component")) pageIds.push(id)
  }

  assert.ok(pageIds.length > 0, "could not find component page definitions")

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
  // ComponentDocPage is the page shell: it renders every section, from Preview
  // to Recent changes, using the shared registry sections.
  if (
    pageSource.includes("ComponentDocPage") &&
    pageSource.includes(`componentId="${pageId}"`)
  ) {
    return true
  }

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

function getComponentMatrixRows(source) {
  const matrixStart = source.indexOf("const matrixSourceRows")
  const matrixEnd = source.indexOf("\nconst registryComponents", matrixStart)

  assert.ok(matrixStart !== -1, "component matrix source rows must exist")
  assert.ok(matrixEnd !== -1, "component matrix registry resolver must exist")

  return Array.from(
    source
      .slice(matrixStart, matrixEnd)
      .matchAll(/\{\s*id:\s*"([^"]+)",([\s\S]*?)\n  \}/g),
    (match) => {
      const body = match[0]
      return {
        id: match[1],
        registryId: body.match(/registryId:\s*"([^"]+)"/)?.[1],
        hasBanhatenStatus: /banhaten:\s*"/.test(body),
      }
    }
  )
}

function toPascalCase(value) {
  return value
    .split("-")
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join("")
}
