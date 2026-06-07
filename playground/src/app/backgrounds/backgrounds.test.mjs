import fs from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"
import ts from "typescript"

const playgroundRoot = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "../../.."
)
const srcRoot = path.join(playgroundRoot, "src")
const backgroundsDir = path.join(srcRoot, "app", "backgrounds")

const failures = []
const expectedReviewModes = ["implementation", "rtl", "reference", "inspection", "split"]

const registryPath = path.join(backgroundsDir, "registry.ts")
const navigationPath = path.join(srcRoot, "app", "navigation.tsx")
const routerPath = path.join(srcRoot, "app", "page-router.tsx")
const reviewModesPath = path.join(backgroundsDir, "review-modes.ts")
const backgroundPagesPath = path.join(backgroundsDir, "pages.tsx")

const registrySource = readFile(registryPath)
const navigationSource = readFile(navigationPath)
const routerSource = readFile(routerPath)
const reviewModesSource = readFile(reviewModesPath)
const backgroundPagesSource = readFile(backgroundPagesPath)
const registryFile = parseSource(registryPath, registrySource)
const backgroundTests = extractBackgroundTests(registryFile)

validateRegistry(backgroundTests)
validateReviewModeContracts(backgroundTests, reviewModesSource, backgroundPagesSource)
validateRouteAndNavigationContracts(registrySource, navigationSource, routerSource)
validateGapTargets(backgroundTests)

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

function extractBackgroundTests(sourceFile) {
  const declaration = findVariableDeclaration(sourceFile, "backgroundTests")
  if (!declaration?.initializer) {
    fail("registry.ts must export backgroundTests")
    return []
  }

  const initializer = unwrapExpression(declaration.initializer)
  if (!ts.isArrayLiteralExpression(initializer)) {
    fail("backgroundTests must be an array literal")
    return []
  }

  return initializer.elements.flatMap((element, testIndex) => {
    const testObject = unwrapExpression(element)
    if (!ts.isObjectLiteralExpression(testObject)) {
      fail(`backgroundTests[${testIndex}] must be an object literal`)
      return []
    }

    const id = readStringProperty(testObject, "id")
    const href = readStringProperty(testObject, "href")
    const title = readStringProperty(testObject, "title")
    const aliases = readStringArrayProperty(testObject, "aliases")
    const referenceImage = readStringProperty(testObject, "referenceImage")
    const reviewModes = readStringArrayProperty(testObject, "reviewModes")
    const gapsProperty = readProperty(testObject, "gaps")
    const gapsInitializer = gapsProperty
      ? unwrapExpression(gapsProperty.initializer)
      : null

    if (!id) fail(`backgroundTests[${testIndex}] is missing id`)
    if (!href) fail(`backgroundTests[${testIndex}] is missing href`)
    if (!title) fail(`backgroundTests[${testIndex}] is missing title`)
    if (!referenceImage) fail(`${id || `backgroundTests[${testIndex}]`} is missing referenceImage`)
    if (!gapsInitializer || !ts.isArrayLiteralExpression(gapsInitializer)) {
      fail(`${id || `backgroundTests[${testIndex}]`} is missing gaps array`)
    }

    return [
      {
        aliases,
        href,
        id,
        index: testIndex,
        referenceImage,
        reviewModes,
        title,
        gaps:
          gapsInitializer && ts.isArrayLiteralExpression(gapsInitializer)
            ? extractGaps(gapsInitializer, id || `backgroundTests[${testIndex}]`)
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
      }
    }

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

function validateReviewModeContracts(tests, reviewModesSourceText, backgroundPagesSourceText) {
  for (const mode of expectedReviewModes) {
    expectSource(
      reviewModesSourceText,
      new RegExp(`id:\\s*"${mode}"`),
      `review-modes.ts must include "${mode}" mode`
    )
  }

  for (const test of tests) {
    if (test.reviewModes.length === 0) continue

    const missingModes = expectedReviewModes.filter(
      (mode) => !test.reviewModes.includes(mode)
    )
    const extraModes = test.reviewModes.filter(
      (mode) => !expectedReviewModes.includes(mode)
    )

    if (missingModes.length > 0 || extraModes.length > 0) {
      fail(
        `${test.id} reviewModes must include exactly ${expectedReviewModes.join(
          ", "
        )}; missing [${missingModes.join(", ")}], extra [${extraModes.join(", ")}]`
      )
    }
  }

  expectSource(
    backgroundPagesSourceText,
    /const\s+defaultReviewModes\s*=\s*reviewModes\b/,
    "pages.tsx must use all shared review modes by default"
  )
  expectSource(
    backgroundPagesSourceText,
    /mode\.id\s*!==\s*["']rtl["']/,
    "pages.tsx must not filter RTL out of default review modes",
    { negate: true }
  )
}

function validateRouteAndNavigationContracts(
  registrySourceText,
  navigationSourceText,
  routerSourceText
) {
  expectSource(
    registrySourceText,
    /backgroundPageItems\s*=\s*backgroundTests\.map/,
    "registry.ts must derive backgroundPageItems from backgroundTests"
  )
  expectSource(
    registrySourceText,
    /\.\.\.backgroundPageItems/,
    "registry.ts must include all backgroundPageItems in backgroundTestingNavItems"
  )
  expectSource(
    registrySourceText,
    /backgroundTestingPageIds\s*=\s*backgroundTestingNavItems\.map/,
    "registry.ts must derive backgroundTestingPageIds from backgroundTestingNavItems"
  )
  expectSource(
    navigationSourceText,
    /backgroundTestingNavItems/,
    "navigation.tsx must consume backgroundTestingNavItems"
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

function findVariableDeclaration(sourceFile, name) {
  let found = null

  visit(sourceFile, (node) => {
    if (
      ts.isVariableDeclaration(node) &&
      ts.isIdentifier(node.name) &&
      node.name.text === name
    ) {
      found = node
    }
  })

  return found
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

function relative(filePath) {
  return path.relative(playgroundRoot, filePath)
}

function fail(message) {
  failures.push(message)
}
