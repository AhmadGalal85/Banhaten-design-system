import fs from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"
import ts from "typescript"

import {
  readBackgroundScenarioSources,
  verifyBackgroundCatalog,
} from "./generate-catalog.mjs"

const playgroundRoot = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "../../.."
)
const srcRoot = path.join(playgroundRoot, "src")
const backgroundsDir = path.join(srcRoot, "app", "backgrounds")

const failures = []
const expectedReviewModes = ["implementation", "reference", "rtl", "inspection", "split"]

const manifestPath = path.join(backgroundsDir, "manifest.ts")
const registryPath = path.join(backgroundsDir, "registry.ts")
const scenarioDefinitionPath = path.join(backgroundsDir, "scenario-definition.ts")
const comparisonPath = path.join(backgroundsDir, "comparison.tsx")
const stylesPath = path.join(backgroundsDir, "styles.css")
const sharedPath = path.join(backgroundsDir, "shared.tsx")
const navigationPath = path.join(srcRoot, "app", "navigation.tsx")
const routerPath = path.join(srcRoot, "app", "page-router.tsx")
const reviewModesPath = path.join(backgroundsDir, "review-modes.ts")
const backgroundPagesPath = path.join(backgroundsDir, "pages.tsx")

const manifestSource = readFile(manifestPath)
const registrySource = readFile(registryPath)
const scenarioDefinitionSource = readFile(scenarioDefinitionPath)
const comparisonSource = readFile(comparisonPath)
const stylesSource = readFile(stylesPath)
const sharedSource = readFile(sharedPath)
const navigationSource = readFile(navigationPath)
const routerSource = readFile(routerPath)
const reviewModesSource = readFile(reviewModesPath)
const backgroundPagesSource = readFile(backgroundPagesPath)
let scenarioSources = []
try {
  verifyBackgroundCatalog()
  scenarioSources = readBackgroundScenarioSources()
} catch (error) {
  fail(error instanceof Error ? error.message : String(error))
}
const backgroundTests = extractBackgroundTests(scenarioSources)

validateRegistry(backgroundTests)
validateReviewModeContracts(backgroundTests, reviewModesSource, backgroundPagesSource)
validateRouteAndNavigationContracts(
  manifestSource,
  registrySource,
  scenarioDefinitionSource,
  navigationSource,
  routerSource
)
validateRemovedReviewModes(
  reviewModesSource,
  backgroundPagesSource,
  comparisonSource,
  stylesSource,
  sharedSource
)
validateGapTargets(backgroundTests)
validateThemeTokenContracts(backgroundTests)

if (failures.length > 0) {
  console.error(`Background audit checks failed (${failures.length}):`)
  for (const failure of failures) {
    console.error(`- ${failure}`)
  }
  process.exit(1)
}

console.log(
  `Background audit checks passed: ${backgroundTests.length} backgrounds, ${backgroundTests.reduce(
    (total, test) => total + test.gaps.length,
    0
  )} gaps.`
)

function readFile(filePath) {
  return fs.readFileSync(filePath, "utf8")
}

function parseSource(filePath, source) {
  return ts.createSourceFile(
    filePath,
    source,
    ts.ScriptTarget.Latest,
    true,
    filePath.endsWith(".tsx") ? ts.ScriptKind.TSX : ts.ScriptKind.TS
  )
}

function extractBackgroundTests(scenarios) {
  return scenarios.flatMap((scenario, testIndex) => {
    const testObject = scenario.descriptor
    const sourceFile = scenario.sourceFile

    const id = readStringProperty(testObject, "id")
    const href = readStringProperty(testObject, "href")
    const title = readStringProperty(testObject, "title")
    const aliases = readStringArrayProperty(testObject, "aliases")
    const testLabel = id || `${scenario.directory}/scenario.ts`
    const frame = readFrameProperty(testObject, testLabel)
    const referenceImage = readStringProperty(testObject, "referenceImage")
    const reviewModes = readStringArrayProperty(testObject, "reviewModes")
    const gapsProperty = readProperty(testObject, "gaps")
    const gapsInitializer = gapsProperty
      ? unwrapExpression(gapsProperty.initializer)
      : null

    if (!id) fail(`${testLabel} is missing id`)
    if (!href) fail(`${testLabel} is missing href`)
    if (!title) fail(`${testLabel} is missing title`)
    if (!referenceImage) fail(`${testLabel} is missing referenceImage`)
    if (!gapsInitializer || !ts.isArrayLiteralExpression(gapsInitializer)) {
      fail(`${testLabel} is missing gaps array`)
    }

    return [
      {
        aliases,
        frame,
        href,
        id,
        index: testIndex,
        referenceImage,
        reviewModes,
        title,
        gaps:
          gapsInitializer && ts.isArrayLiteralExpression(gapsInitializer)
            ? extractGaps(gapsInitializer, testLabel)
            : [],
      },
    ]
  })
}

function extractGaps(gapsArray, testId) {
  return gapsArray.elements.flatMap((element, gapIndex) => {
    const gapObject = unwrapExpression(element)
    if (!ts.isObjectLiteralExpression(gapObject)) {
      fail(`${testId}.gaps[${gapIndex}] must be an object literal`)
      return []
    }

    const id = readStringProperty(gapObject, "id")
    const targetId = readStringProperty(gapObject, "targetId")
    const kind = readStringProperty(gapObject, "kind")
    const label = readStringProperty(gapObject, "label")

    if (!id) fail(`${testId}.gaps[${gapIndex}] is missing id`)
    if (!kind) fail(`${testId}.gaps[${gapIndex}] is missing kind`)
    if (!label) fail(`${testId}.gaps[${gapIndex}] is missing label`)

    return [{ id, targetId, kind, label, index: gapIndex }]
  })
}

function readFrameProperty(testObject, testId) {
  const property = readProperty(testObject, "frame")
  if (!property) {
    fail(`${testId} is missing frame`)
    return null
  }

  const frameObject = unwrapExpression(property.initializer)
  if (!ts.isObjectLiteralExpression(frameObject)) {
    fail(`${testId}.frame must be an object literal`)
    return null
  }

  const width = readNumberProperty(frameObject, "width")
  const height = readNumberProperty(frameObject, "height")
  const artboardProperty = readProperty(frameObject, "artboard")
  const artboardObject = artboardProperty
    ? unwrapExpression(artboardProperty.initializer)
    : null
  const sourceProperty = readProperty(frameObject, "source")
  const sourceObject = sourceProperty
    ? unwrapExpression(sourceProperty.initializer)
    : null

  if (!width) fail(`${testId}.frame is missing width`)
  if (!height) fail(`${testId}.frame is missing height`)

  if (!sourceObject || !ts.isObjectLiteralExpression(sourceObject)) {
    fail(`${testId}.frame must include source image dimensions`)
    return { height, source: null, width }
  }

  const sourceWidth = readNumberProperty(sourceObject, "width")
  const sourceHeight = readNumberProperty(sourceObject, "height")
  const artboard =
    artboardObject && ts.isObjectLiteralExpression(artboardObject)
      ? {
          height: readNumberProperty(artboardObject, "height"),
          width: readNumberProperty(artboardObject, "width"),
        }
      : null

  if (!sourceWidth) fail(`${testId}.frame.source is missing width`)
  if (!sourceHeight) fail(`${testId}.frame.source is missing height`)

  return {
    artboard,
    height,
    source:
      sourceWidth && sourceHeight
        ? { height: sourceHeight, width: sourceWidth }
        : null,
    width,
  }
}

function validateRegistry(tests) {
  const backgroundIds = new Set()
  const aliases = new Set()

  for (const test of tests) {
    if (backgroundIds.has(test.id)) {
      fail(`Duplicate background id "${test.id}"`)
    }
    backgroundIds.add(test.id)

    const expectedHref = `#background-${test.id}`
    if (test.href !== expectedHref) {
      fail(`${test.id} href must be "${expectedHref}", found "${test.href}"`)
    }

    if (test.referenceImage) {
      if (!test.referenceImage.startsWith("/references/")) {
        fail(`${test.id} referenceImage must live under /references/`)
      }

      const referencePath = path.join(
        playgroundRoot,
        "public",
        test.referenceImage.replace(/^\//, "")
      )
      if (!fs.existsSync(referencePath)) {
        fail(`${test.id} referenceImage is missing at ${relative(referencePath)}`)
      } else {
        validateReferenceImageSize(test, referencePath)
      }
    }

    validateReferenceScale(test)

    for (const alias of test.aliases) {
      if (aliases.has(alias)) {
        fail(`Duplicate background alias "${alias}"`)
      }
      aliases.add(alias)
    }

    const gapIds = new Set()
    for (const gap of test.gaps) {
      if (gapIds.has(gap.id)) {
        fail(`${test.id} has duplicate gap id "${gap.id}"`)
      }
      gapIds.add(gap.id)
    }

    for (const gap of test.gaps) {
      if (gap.targetId && !gapIds.has(gap.targetId)) {
        fail(
          `${test.id}.${gap.id} targetId "${gap.targetId}" must reference a gap id in the same background`
        )
      }
    }
  }
}

function validateReferenceImageSize(test, referencePath) {
  const actualSize = readImageSize(referencePath)
  if (!actualSize) {
    fail(`${test.id} referenceImage dimensions could not be read from ${relative(referencePath)}`)
    return
  }

  if (!test.frame?.source) {
    fail(`${test.id} frame must include source image dimensions`)
    return
  }

  if (
    test.frame.source.width !== actualSize.width ||
    test.frame.source.height !== actualSize.height
  ) {
    fail(
      `${test.id} frame.source must match ${relative(referencePath)} dimensions (${actualSize.width}x${actualSize.height}), found ${test.frame.source.width}x${test.frame.source.height}`
    )
  }
}

function validateReferenceScale(test) {
  if (!test.frame?.source) return

  const sourceMax = Math.max(test.frame.source.width, test.frame.source.height)
  const frameMax = Math.max(test.frame.width, test.frame.height)

  if (test.frame.width > 1440) {
    fail(
      `${test.id} frame.width must be normalized to a realistic web viewport (1440px or less), found ${test.frame.width}px`
    )
  }

  if (sourceMax >= 2400 && frameMax / sourceMax > 0.9) {
    fail(
      `${test.id} frame appears to use raw high-resolution source pixels (${test.frame.source.width}x${test.frame.source.height}); normalize frame.width/frame.height to the intended design viewport before recreating the reference`
    )
  }

  if (!test.frame.artboard) return

  if (!test.frame.artboard.width || !test.frame.artboard.height) {
    fail(`${test.id} frame.artboard must include width and height`)
    return
  }

  if (
    test.frame.artboard.width < test.frame.width ||
    test.frame.artboard.height < test.frame.height
  ) {
    fail(`${test.id} frame.artboard must be at least as large as frame`)
  }

  const frameAspect = test.frame.width / test.frame.height
  const artboardAspect = test.frame.artboard.width / test.frame.artboard.height

  if (Math.abs(frameAspect - artboardAspect) > 0.01) {
    fail(`${test.id} frame.artboard must preserve the normalized frame aspect`)
  }
}

function validateReviewModeContracts(tests, reviewModesSourceText, backgroundPagesSourceText) {
  for (const mode of expectedReviewModes) {
    expectSource(
      reviewModesSourceText,
      new RegExp(`id:\\s*"${mode}"`),
      `review-modes.ts must include "${mode}" mode`
    )
  }

  for (const test of tests) {
    if (test.reviewModes.length > 0) {
      fail(
        `${test.id} must inherit the shared review-mode catalog instead of declaring reviewModes`
      )
    }
  }

  expectSource(
    backgroundPagesSourceText,
    /reviewModes\.map\(/,
    "pages.tsx must render the shared review-mode catalog"
  )
  expectSource(
    backgroundPagesSourceText,
    /mode\.id\s*!==\s*["']rtl["']/,
    "pages.tsx must not filter RTL out of default review modes",
    { negate: true }
  )
}

function validateRouteAndNavigationContracts(
  manifestSourceText,
  registrySourceText,
  scenarioDefinitionSourceText,
  navigationSourceText,
  routerSourceText
) {
  expectSource(
    manifestSourceText,
    /backgroundTestManifest\s*=\s*backgroundNavTuple\b/,
    "manifest.ts must derive backgroundTestManifest from the generated nav catalog"
  )
  expectSource(
    manifestSourceText,
    /from\s+["']\.\/(?:catalog|registry|scenario-definition)["']/,
    "manifest.ts must not import full scenario metadata into the app shell",
    { negate: true }
  )
  expectSource(
    manifestSourceText,
    /backgroundPageItems\s*=\s*backgroundTestManifest\.map/,
    "manifest.ts must derive backgroundPageItems from backgroundTestManifest"
  )
  expectSource(
    manifestSourceText,
    /\.\.\.backgroundPageItems/,
    "manifest.ts must include all backgroundPageItems in backgroundTestingNavItems"
  )
  expectSource(
    manifestSourceText,
    /backgroundTestingPageIds\s*=\s*backgroundTestingNavItems\.map/,
    "manifest.ts must derive backgroundTestingPageIds from backgroundTestingNavItems"
  )
  expectSource(
    registrySourceText,
    /backgroundScenarios\.map\(\s*createBackgroundTest\s*\)/,
    "registry.ts must derive backgroundTests from the scenario catalog"
  )
  expectSource(
    registrySourceText,
    /backgroundImplementations/,
    "registry.ts must not define a parallel implementation map",
    { negate: true }
  )
  expectSource(
    scenarioDefinitionSourceText,
    /React\.lazy\(scenario\.loadImplementation\)/,
    "scenario-definition.ts must lazy-load each co-located implementation"
  )
  expectSource(
    registrySourceText,
    /from\s+["']\.\/(?:accounting-workspace-setup|ai-growth-marketing|audit-log|bauhow-room-planning|benefits-enrollment|crm-intelligence|data-source-browser|debt-payoff|delivery-tracking|email-compose|inference-providers|investment-savings|investor-profile|marcohr-people|mcp-settings|model-overview|mora-attio-integration|order-shipment-timeline|people-add-member|profile-menu|recent-orders|refund-simulation|school-assignments|share-of-voice|shipment-list|sku-management|stripe-demo-account|transaction-details)["']/,
    "registry.ts must not statically import background implementation modules",
    { negate: true }
  )
  expectSource(
    navigationSourceText,
    /from\s+["']\.\/backgrounds\/manifest["']/,
    "navigation.tsx must consume background metadata from manifest.ts"
  )
  expectSource(
    navigationSourceText,
    /\.\.\.backgroundTestingNavItems/,
    "navigation.tsx navItems must spread backgroundTestingNavItems"
  )
  expectSource(
    navigationSourceText,
    /\.\.\.backgroundTestingPageIds/,
    "navigation.tsx navGroups must spread backgroundTestingPageIds"
  )
  expectSource(
    routerSourceText,
    /isBackgroundPageId\(page\)/,
    "page-router.tsx must route generated background page ids"
  )
  expectSource(
    routerSourceText,
    /getBackgroundIdFromPageId\(page\)/,
    "page-router.tsx must derive active background ids from generated page ids"
  )
}

function validateRemovedReviewModes(...sourceTexts) {
  const retiredMode = ["close", "enough"].join("-")

  for (const sourceText of sourceTexts) {
    if (sourceText.includes(retiredMode)) {
      fail("The retired review-mode protocol must not remain in playground source")
      return
    }
  }
}

function validateGapTargets(tests) {
  for (const test of tests) {
    const modulePath = path.join(backgroundsDir, test.id, "index.tsx")
    if (!fs.existsSync(modulePath)) {
      fail(`${test.id} must have a background module at ${relative(modulePath)}`)
      continue
    }

    const source = readFile(modulePath)
    const sourceFile = parseSource(modulePath, source)
    const targetIds = collectTargetIds(sourceFile)

    for (const gap of test.gaps) {
      const targetId = gap.targetId || gap.id
      if (!targetIds.has(targetId)) {
        fail(
          `${test.id}.${gap.id} must resolve to data-gap-id "${targetId}" in ${relative(
            modulePath
          )}`
        )
      }
    }
  }
}

function validateThemeTokenContracts(tests) {
  for (const test of tests) {
    const modulePath = path.join(backgroundsDir, test.id, "index.tsx")
    if (!fs.existsSync(modulePath)) continue

    const source = readFile(modulePath)
    const sourceFile = parseSource(modulePath, source)

    visit(sourceFile, (node) => {
      if (!ts.isJsxAttribute(node)) return

      const name = node.name.getText(sourceFile)
      if (name === "data-theme" || name === "data-brand") {
        fail(
          `${test.id} must inherit Customize token scope; remove local ${name} from ${relative(
            modulePath
          )}`
        )
        return
      }

      if (name !== "className") return

      for (const value of readJsxAttributeStringValues(node)) {
        if (hasClassToken(value, "dark")) {
          fail(
            `${test.id} must inherit the document color mode; remove local "dark" class from ${relative(
              modulePath
            )}`
          )
        }
      }
    })
  }
}

function hasClassToken(value, token) {
  return value.split(/\s+/).includes(token)
}

function collectTargetIds(sourceFile) {
  const ids = new Set()
  let forwardsTargetIdProp = false

  visit(sourceFile, (node) => {
    if (!ts.isJsxAttribute(node)) return

    const name = node.name.getText(sourceFile)
    if (name === "data-gap-id") {
      for (const value of readJsxAttributeStringValues(node)) {
        ids.add(value)
      }
      if (node.initializer?.getText(sourceFile).includes("targetId")) {
        forwardsTargetIdProp = true
      }
    }
  })

  if (forwardsTargetIdProp) {
    visit(sourceFile, (node) => {
      if (!ts.isJsxAttribute(node)) return
      if (node.name.getText(sourceFile) !== "targetId") return

      for (const value of readJsxAttributeStringValues(node)) {
        ids.add(value)
      }
    })
  }

  return ids
}

function readJsxAttributeStringValues(attribute) {
  const values = []
  const initializer = attribute.initializer
  if (!initializer) return values

  if (ts.isStringLiteral(initializer)) {
    values.push(initializer.text)
    return values
  }

  if (ts.isJsxExpression(initializer) && initializer.expression) {
    visit(initializer.expression, (node) => {
      if (ts.isStringLiteral(node)) values.push(node.text)
    })
  }

  return values
}

function readProperty(objectLiteral, propertyName) {
  return objectLiteral.properties.find(
    (property) =>
      ts.isPropertyAssignment(property) &&
      getPropertyName(property.name) === propertyName
  )
}

function readStringProperty(objectLiteral, propertyName) {
  const property = readProperty(objectLiteral, propertyName)
  if (!property) return null

  const initializer = unwrapExpression(property.initializer)
  return ts.isStringLiteral(initializer) ? initializer.text : null
}

function readNumberProperty(objectLiteral, propertyName) {
  const property = readProperty(objectLiteral, propertyName)
  if (!property) return null

  const initializer = unwrapExpression(property.initializer)
  return ts.isNumericLiteral(initializer) ? Number(initializer.text) : null
}

function readStringArrayProperty(objectLiteral, propertyName) {
  const property = readProperty(objectLiteral, propertyName)
  if (!property) return []

  const initializer = unwrapExpression(property.initializer)
  if (!ts.isArrayLiteralExpression(initializer)) return []

  return initializer.elements.flatMap((element) => {
    const value = unwrapExpression(element)
    return ts.isStringLiteral(value) ? [value.text] : []
  })
}

function getPropertyName(name) {
  if (ts.isIdentifier(name) || ts.isStringLiteral(name)) return name.text
  return null
}

function unwrapExpression(expression) {
  let current = expression
  while (
    ts.isParenthesizedExpression(current) ||
    ts.isAsExpression(current) ||
    ts.isSatisfiesExpression(current) ||
    ts.isTypeAssertionExpression(current)
  ) {
    current = current.expression
  }
  return current
}

function visit(node, callback) {
  callback(node)
  ts.forEachChild(node, (child) => visit(child, callback))
}

function expectSource(source, pattern, message, options = {}) {
  const found = pattern.test(source)

  if (options.negate ? found : !found) fail(message)
}

function readImageSize(filePath) {
  const extension = path.extname(filePath).toLowerCase()

  if (extension === ".png") return readPngSize(fs.readFileSync(filePath))
  if (extension === ".jpg" || extension === ".jpeg") {
    return readJpegSize(fs.readFileSync(filePath))
  }
  if (extension === ".svg") return readSvgSize(readFile(filePath))

  return null
}

function readPngSize(buffer) {
  const pngSignature = "89504e470d0a1a0a"
  if (buffer.length < 24 || buffer.subarray(0, 8).toString("hex") !== pngSignature) {
    return null
  }

  return {
    height: buffer.readUInt32BE(20),
    width: buffer.readUInt32BE(16),
  }
}

function readJpegSize(buffer) {
  if (buffer.length < 4 || buffer[0] !== 0xff || buffer[1] !== 0xd8) {
    return null
  }

  let offset = 2

  while (offset < buffer.length) {
    while (buffer[offset] === 0xff) offset += 1

    const marker = buffer[offset]
    offset += 1

    if (marker === 0xd9 || marker === 0xda) break
    if (offset + 2 > buffer.length) return null

    const segmentLength = buffer.readUInt16BE(offset)
    if (segmentLength < 2 || offset + segmentLength > buffer.length) {
      return null
    }

    if (isJpegStartOfFrameMarker(marker)) {
      return {
        height: buffer.readUInt16BE(offset + 3),
        width: buffer.readUInt16BE(offset + 5),
      }
    }

    offset += segmentLength
  }

  return null
}

function isJpegStartOfFrameMarker(marker) {
  return (
    marker >= 0xc0 &&
    marker <= 0xcf &&
    marker !== 0xc4 &&
    marker !== 0xc8 &&
    marker !== 0xcc
  )
}

function readSvgSize(source) {
  const svgTag = source.match(/<svg\b[^>]*>/i)?.[0]
  if (!svgTag) return null

  const viewBox = svgTag.match(/\bviewBox=(["'])(.*?)\1/i)?.[2]
  if (viewBox) {
    const parts = viewBox.trim().split(/[\s,]+/).map(Number)
    if (parts.length === 4 && parts.every(Number.isFinite)) {
      return { height: parts[3], width: parts[2] }
    }
  }

  const width = readSvgNumberAttribute(svgTag, "width")
  const height = readSvgNumberAttribute(svgTag, "height")

  return width && height ? { height, width } : null
}

function readSvgNumberAttribute(svgTag, attributeName) {
  const value = svgTag.match(new RegExp(`\\b${attributeName}=(["'])(.*?)\\1`, "i"))?.[2]
  if (!value) return null

  const parsed = Number.parseFloat(value)
  return Number.isFinite(parsed) ? parsed : null
}

function relative(filePath) {
  return path.relative(playgroundRoot, filePath)
}

function fail(message) {
  failures.push(message)
}
